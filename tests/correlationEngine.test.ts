import { describe, it, expect } from 'vitest';
import { 
  canonicalizeIndicator, 
  evaluateFeatureMatch, 
  correlateIndicatorAcrossModules, 
  CORRELATION_METHODOLOGY_VERSION 
} from '../server/correlationEngine';
import { generateStix21Bundle, validateStix21Bundle } from '../server/stixEngine';
import { ThreatIndicator, ScamReport, CommunityIncident } from '../src/types';

describe('ONEWORLD Explainable Correlation Engine & STIX 2.1', () => {
  describe('Canonicalization Rules', () => {
    it('normalizes URLs removing defanging, protocol, www, and query params', () => {
      const canonical = canonicalizeIndicator('url', 'hxxps://www.sbi-kyc-quickupdate[.]top/login?session=9812');
      expect(canonical).toBe('sbi-kyc-quickupdate.top');
    });

    it('normalizes phone numbers to standard 10 digits', () => {
      const canonical = canonicalizeIndicator('phone', '+91 (98711) 92841');
      expect(canonical).toBe('9871192841');
    });

    it('normalizes UPI handles and emails removing defanging', () => {
      const upi = canonicalizeIndicator('payment_handle', 'Indane-Gas[@]FakeICICI');
      expect(upi).toBe('indane-gas@fakeicici');

      const email = canonicalizeIndicator('email', 'Alert[@]Security-Bank[.]in');
      expect(email).toBe('alert@security-bank.in');
    });

    it('normalizes SMS headers to uppercase alphanumeric', () => {
      const sms = canonicalizeIndicator('sms_header', 'VM-PWRUPD');
      expect(sms).toBe('VMPWRUPD');
    });

    it('normalizes IP addresses and file hashes', () => {
      const ip = canonicalizeIndicator('ip', '103[.]21[.]244[.]12');
      expect(ip).toBe('103.21.244.12');

      const hash = canonicalizeIndicator('hash', 'E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855');
      expect(hash).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    });
  });

  describe('Multi-Feature Matching', () => {
    it('identifies exact canonical matches', () => {
      const match = evaluateFeatureMatch('url', 'sbi-update.top', 'sbi-update.top');
      expect(match).toBe('exact_canonical');
    });

    it('identifies root domain cluster matches', () => {
      const match = evaluateFeatureMatch('url', 'sbi-kyc.top', 'sbi-billpay.top');
      expect(match).toBe('domain_cluster');
    });

    it('identifies telephone carrier exchange prefix matches', () => {
      const match = evaluateFeatureMatch('phone', '9871192841', '9871144219');
      expect(match).toBe('phone_prefix');
    });

    it('identifies UPI payment gateway suffix matches', () => {
      const match = evaluateFeatureMatch('payment_handle', 'gas-booking@fakeupi', 'electricity-bill@fakeupi');
      expect(match).toBe('payment_handle');
    });

    it('identifies /24 subnet clusters for IP indicators', () => {
      const match = evaluateFeatureMatch('ip', '103.21.244.12', '103.21.244.99');
      expect(match).toBe('subnet_cluster');
    });
  });

  describe('Cross-Module Correlation & Privacy Consent Enforcing', () => {
    const mockIndicators: ThreatIndicator[] = [
      {
        id: 'ioc-1',
        type: 'url',
        value: 'hxxps://sbi-kyc-quickupdate[.]top/verify',
        confidence: 95,
        firstSeen: '2026-03-20T00:00:00Z',
        lastSeen: '2026-03-27T00:00:00Z',
        occurrences: 5,
        sourceModule: 'scamshield',
        verified: true
      }
    ];

    const consentingReport: ScamReport = {
      id: 'rep-consenting',
      userId: 'usr-1',
      userName: 'Citizen A',
      timestamp: '2026-03-22T00:00:00Z',
      inputType: 'sms',
      rawSnippet: 'SMS text',
      indicators: [{ type: 'url', value: 'hxxps://sbi-kyc-quickupdate[.]top/verify' }],
      analysis: {
        riskLevel: 'Critical',
        confidenceScore: 92,
        category: 'Financial Phishing',
        observableEvidence: ['Urgency'],
        urgencyManipulation: true,
        paymentManipulation: true,
        impersonationDetected: 'Bank',
        rationale: 'Phishing',
        uncertaintyNotice: 'Notice',
        recommendedSteps: ['Block'],
        officialReporting: { indiaHelpline: '1930', indiaPortal: 'cybercrime.gov.in', goldenHourWarning: '', sancharSaathiChakshu: '' }
      },
      status: 'Sanitized_Shared',
      consentShared: true,
      timeline: []
    };

    const nonConsentingReport: ScamReport = {
      ...consentingReport,
      id: 'rep-private',
      consentShared: false
    };

    it('excludes non-consenting reports from correlation pool', () => {
      const target = {
        id: 'query-1',
        type: 'url' as const,
        value: 'hxxps://sbi-kyc-quickupdate[.]top/login',
        firstSeen: '2026-03-23T00:00:00Z',
        sourceModule: 'communitysignal' as const,
        consentShared: true
      };

      const results = correlateIndicatorAcrossModules(
        target,
        mockIndicators,
        [consentingReport, nonConsentingReport],
        []
      );

      expect(results.length).toBeGreaterThanOrEqual(1);
      // Non-consenting report should be recorded in recordsExcludedByConsent
      expect(results[0].recordsExcludedByConsent).toBe(1);
      // Matched IDs should not include the private report
      const matchedIds = results.map(r => r.matchedIndicatorId);
      expect(matchedIds).not.toContain('rep-private');
    });

    it('produces explainable signals and distinct intelligence verification statuses', () => {
      const target = {
        id: 'query-2',
        type: 'url' as const,
        value: 'hxxps://sbi-kyc-quickupdate[.]top/verify',
        firstSeen: '2026-03-24T00:00:00Z',
        sourceModule: 'collectivedefense' as const,
        consentShared: true
      };

      const results = correlateIndicatorAcrossModules(
        target,
        mockIndicators,
        [],
        []
      );

      expect(results.length).toBe(1);
      const corr = results[0];
      expect(corr.matchedFeature).toBe('exact_canonical');
      expect(corr.methodologyVersion).toBe(CORRELATION_METHODOLOGY_VERSION);
      expect(corr.contributingSignals.length).toBeGreaterThan(0);
      expect(corr.sourceReliability).toBe('A_Completely_Reliable');
      expect(corr.verificationStatus).toBe('analyst_confirmed');
    });
  });

  describe('STIX 2.1 Bundle Generation and Validation', () => {
    it('generates schema-compliant STIX 2.1 bundles with valid indicators and relationships', () => {
      const advisories = [
        {
          id: 'adv-01',
          title: 'Power Bill Phishing Wave',
          category: 'Phishing',
          mitreTechnique: 'T1566.002 Spearphishing Link',
          severity: 'Critical' as const,
          freshness: 'Current' as const,
          reviewStatus: 'Verified' as const,
          sanitizedIndicators: ['hxxps://fake-power[.]top'],
          targetSectors: ['Residential'],
          defensePlaybook: ['Do not pay'],
          provenance: 'Citizen reports',
          confidence: 90,
          relatedReportCount: 14,
          publishedAt: '2026-03-20T00:00:00Z'
        }
      ];

      const indicators: ThreatIndicator[] = [
        {
          id: 'ioc-stix-1',
          type: 'url',
          value: 'hxxps://fake-power[.]top',
          confidence: 90,
          firstSeen: '2026-03-20T00:00:00Z',
          lastSeen: '2026-03-27T00:00:00Z',
          occurrences: 14,
          sourceModule: 'scamshield',
          verified: true
        }
      ];

      const bundle = generateStix21Bundle(advisories, indicators);
      const validation = validateStix21Bundle(bundle);

      expect(validation.valid).toBe(true);
      expect(validation.errors).toHaveLength(0);
      expect(bundle.type).toBe('bundle');
      expect(bundle.spec_version).toBe('2.1');
      expect(bundle.objects.some(o => o.type === 'identity')).toBe(true);
      expect(bundle.objects.some(o => o.type === 'indicator')).toBe(true);
      expect(bundle.objects.some(o => o.type === 'attack-pattern')).toBe(true);
      expect(bundle.objects.some(o => o.type === 'relationship')).toBe(true);
    });
  });
});
