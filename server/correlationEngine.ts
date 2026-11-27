/**
 * ONEWORLD Explainable Threat Intelligence Correlation Engine
 * Deterministic, privacy-preserving cross-module correlation across ScamShield,
 * CyberCare, IdentityGuard, CommunitySignal, and CollectiveDefense.
 */

import { 
  ThreatIndicator, 
  ScamReport, 
  CommunityIncident, 
  ImpersonationCase,
  ThreatCorrelation, 
  SourceReliabilityCode,
  IntelligenceVerificationStatus,
  RiskLevel
} from '../src/types';

export const CORRELATION_METHODOLOGY_VERSION = 'v1.4-deterministic';

export interface CorrelationQueryTarget {
  id: string;
  type: 'url' | 'phone' | 'email' | 'payment_handle' | 'sms_header' | 'hash' | 'ip' | 'campaign_fingerprint' | 'phrase';
  value: string;
  firstSeen: string;
  sourceModule: 'scamshield' | 'cybercare' | 'identityguard' | 'communitysignal' | 'collectivedefense';
  consentShared: boolean;
}

/**
 * Normalizes indicators to strict canonical representations for matching
 */
export function canonicalizeIndicator(type: string, value: string): string {
  if (!value || typeof value !== 'string') return '';
  const trimmed = value.trim();

  switch (type) {
    case 'url': {
      // Strip defanging hxxps:// or https://, lowercase hostname, remove queries
      let clean = trimmed.replace(/^hxxps?:\/\//i, '').replace(/^https?:\/\//i, '').replace(/\[\.\]/g, '.');
      clean = clean.split('/')[0].split(':')[0].toLowerCase(); // extract hostname only
      clean = clean.replace(/^www\./i, '');
      return clean;
    }
    case 'phone': {
      // Digits only, extract last 10 digits for Indian standard
      const digits = trimmed.replace(/\D/g, '');
      return digits.slice(-10);
    }
    case 'email': {
      // Lowercase, trimmed
      return trimmed.replace(/\[@\]/g, '@').replace(/\[\.\]/g, '.').toLowerCase();
    }
    case 'payment_handle': {
      // Lowercase UPI handle
      return trimmed.replace(/\[@\]/g, '@').toLowerCase();
    }
    case 'sms_header': {
      // Uppercase alphanumeric (e.g. VM-PWRUPD -> VMPWRUPD)
      return trimmed.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    }
    case 'ip': {
      // Clean brackets, trim
      return trimmed.replace(/\[\.\]/g, '.').replace(/[^0-9.]/g, '');
    }
    case 'hash': {
      // Lowercase hex
      return trimmed.replace(/[^a-fA-F0-9]/g, '').toLowerCase();
    }
    case 'campaign_fingerprint':
    case 'phrase': {
      // Tokenize, filter stopwords, sort
      return trimmed
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(w => w.length > 3)
        .slice(0, 8)
        .sort()
        .join(' ');
    }
    default:
      return trimmed.toLowerCase();
  }
}

/**
 * Evaluates match type between two canonical values
 */
export function evaluateFeatureMatch(
  type: string, 
  canonA: string, 
  canonB: string
): 'exact_canonical' | 'domain_cluster' | 'phone_prefix' | 'payment_handle' | 'sms_header' | 'subnet_cluster' | 'hash_match' | 'fingerprint_overlap' | null {
  if (!canonA || !canonB) return null;

  if (canonA === canonB) {
    if (type === 'hash') return 'hash_match';
    return 'exact_canonical';
  }

  // Domain cluster match:
  // Either same registered root domain (e.g. login.sbi-kyc.top and pay.sbi-kyc.top)
  // Or shared spoofing brand prefix on suspicious domains (e.g. sbi-kyc.top and sbi-billpay.top)
  if (type === 'url') {
    const partsA = canonA.split('.');
    const partsB = canonB.split('.');
    if (partsA.length >= 2 && partsB.length >= 2) {
      const rootA = partsA.slice(-2).join('.');
      const rootB = partsB.slice(-2).join('.');
      if (rootA === rootB) return 'domain_cluster';

      // Check if SLD names share common hyphenated brand token (e.g. "sbi-kyc" and "sbi-billpay")
      const sldA = partsA[partsA.length - 2];
      const sldB = partsB[partsB.length - 2];
      const sldAprefix = sldA.split('-')[0];
      const sldBprefix = sldB.split('-')[0];
      if (sldAprefix && sldAprefix.length >= 3 && sldAprefix === sldBprefix) {
        return 'domain_cluster';
      }
    }
  }

  // Phone prefix match (e.g. same telecom circle and carrier exchange: first 5 digits)
  if (type === 'phone' && canonA.length === 10 && canonB.length === 10) {
    if (canonA.slice(0, 5) === canonB.slice(0, 5)) {
      return 'phone_prefix';
    }
  }

  // Payment handle match (e.g. same payment gateway suffix: @fakeupi)
  if (type === 'payment_handle') {
    const sufA = canonA.split('@')[1];
    const sufB = canonB.split('@')[1];
    if (sufA && sufB && sufA === sufB) {
      return 'payment_handle';
    }
  }

  // IP Subnet cluster (/24 match: first 3 octets)
  if (type === 'ip') {
    const octA = canonA.split('.');
    const octB = canonB.split('.');
    if (octA.length === 4 && octB.length === 4) {
      if (octA[0] === octB[0] && octA[1] === octB[1] && octA[2] === octB[2]) {
        return 'subnet_cluster';
      }
    }
  }

  // Fingerprint word overlap
  if (type === 'campaign_fingerprint' || type === 'phrase') {
    const wordsA = new Set(canonA.split(' '));
    const wordsB = canonB.split(' ');
    const shared = wordsB.filter(w => wordsA.has(w));
    if (shared.length >= 2) {
      return 'fingerprint_overlap';
    }
  }

  return null;
}

/**
 * Deterministically correlates a target indicator against the network's records
 */
export function correlateIndicatorAcrossModules(
  target: CorrelationQueryTarget,
  indicatorsPool: ThreatIndicator[],
  scamReportsPool: ScamReport[] = [],
  communityIncidentsPool: CommunityIncident[] = [],
  impersonationCasesPool: ImpersonationCase[] = [],
  options: { maxTimeWindowDays?: number } = {}
): ThreatCorrelation[] {
  const timeWindowDays = options.maxTimeWindowDays || 365;
  const targetCanonical = canonicalizeIndicator(target.type, target.value);
  const targetDate = new Date(target.firstSeen).getTime() || Date.now();

  const correlations: ThreatCorrelation[] = [];
  let eligibleCount = 0;
  let excludedByConsentCount = 0;

  // 1. Correlate against ThreatIndicators pool
  for (const candidate of indicatorsPool) {
    if (candidate.id === target.id) continue;
    eligibleCount++;

    const candCanonical = canonicalizeIndicator(candidate.type, candidate.value);
    const matchType = evaluateFeatureMatch(target.type, targetCanonical, candCanonical);

    if (matchType) {
      const candDate = new Date(candidate.lastSeen || candidate.firstSeen).getTime() || Date.now();
      const diffDays = Math.abs(targetDate - candDate) / (1000 * 60 * 60 * 24);

      if (diffDays <= timeWindowDays) {
        // Calculate explainable correlation strength
        let strength = 0;
        const signals: string[] = [];

        if (matchType === 'exact_canonical') {
          strength += 55;
          signals.push(`Exact canonical match on normalized ${target.type} (${targetCanonical})`);
        } else if (matchType === 'domain_cluster') {
          strength += 35;
          signals.push(`Shared root domain cluster match (${targetCanonical} ~ ${candCanonical})`);
        } else if (matchType === 'phone_prefix') {
          strength += 25;
          signals.push(`Shared carrier prefix / exchange block (${targetCanonical.slice(0, 5)})`);
        } else if (matchType === 'payment_handle') {
          strength += 20;
          signals.push(`Shared payment destination handle suffix`);
        } else if (matchType === 'subnet_cluster') {
          strength += 30;
          signals.push(`Shared /24 network subnet block`);
        } else if (matchType === 'hash_match') {
          strength += 60;
          signals.push(`Cryptographic file hash verification match`);
        } else if (matchType === 'fingerprint_overlap') {
          strength += 25;
          signals.push(`Shared linguistic pattern / campaign keyword fingerprint`);
        }

        // Temporal proximity bonus
        if (diffDays <= 7) {
          strength += 25;
          signals.push(`High temporal proximity: sighted within ${Math.max(1, Math.round(diffDays))} days`);
        } else if (diffDays <= 30) {
          strength += 15;
          signals.push(`Moderate temporal proximity: sighted within ${Math.round(diffDays)} days`);
        }

        // Cross-module diversity bonus
        if (candidate.sourceModule !== target.sourceModule) {
          strength += 20;
          signals.push(`Multi-module corroboration: links ${target.sourceModule} to ${candidate.sourceModule}`);
        }

        const finalStrength = Math.min(100, strength);

        // Separate 5 dimensions:
        const severity: RiskLevel = candidate.confidence >= 90 ? 'Critical' : candidate.confidence >= 75 ? 'High' : 'Moderate';
        const sourceReliability: SourceReliabilityCode = candidate.verified ? 'A_Completely_Reliable' : 'C_Fairly_Reliable';
        const verificationStatus: IntelligenceVerificationStatus = candidate.verified ? 'analyst_confirmed' : 'heuristically_flagged';

        correlations.push({
          id: `corr-${target.id}-${candidate.id}`,
          targetIndicatorId: target.id,
          targetValue: target.value,
          matchedIndicatorId: candidate.id,
          matchedValue: candidate.value,
          matchedFeature: matchType,
          sourceModules: Array.from(new Set([target.sourceModule, candidate.sourceModule])) as any,
          timeWindowDays,
          correlationStrength: finalStrength,
          threatSeverity: severity,
          evidenceConfidence: Math.round((targetCanonical.length > 0 ? 85 : 60)),
          sourceReliability,
          verificationStatus,
          methodologyVersion: CORRELATION_METHODOLOGY_VERSION,
          explanation: `Automated correlation established via ${matchType} (${target.sourceModule} ↔ ${candidate.sourceModule}). Temporal delta: ${Math.round(diffDays)} days.`,
          contributingSignals: signals,
          recordsCompared: eligibleCount,
          recordsExcludedByConsent: excludedByConsentCount,
          isAnalystConfirmed: candidate.verified
        });
      }
    }
  }

  // 2. Correlate against ScamReports with strict consent filtering
  for (const report of scamReportsPool) {
    if (!report.consentShared) {
      excludedByConsentCount++;
      continue;
    }
    eligibleCount++;

    for (const reportIoc of report.indicators) {
      const repCanonical = canonicalizeIndicator(reportIoc.type, reportIoc.value);
      const matchType = evaluateFeatureMatch(target.type, targetCanonical, repCanonical);

      if (matchType && target.id !== report.id) {
        const repDate = new Date(report.timestamp).getTime();
        const diffDays = Math.abs(targetDate - repDate) / (1000 * 60 * 60 * 24);

        if (diffDays <= timeWindowDays) {
          correlations.push({
            id: `corr-${target.id}-rep-${report.id}`,
            targetIndicatorId: target.id,
            targetValue: target.value,
            matchedIndicatorId: report.id,
            matchedValue: reportIoc.value,
            matchedFeature: matchType,
            sourceModules: Array.from(new Set(['scamshield', target.sourceModule])) as any,
            timeWindowDays,
            correlationStrength: 75,
            threatSeverity: report.analysis.riskLevel,
            evidenceConfidence: report.analysis.confidenceScore,
            sourceReliability: 'B_Usually_Reliable',
            verificationStatus: 'heuristically_flagged',
            methodologyVersion: CORRELATION_METHODOLOGY_VERSION,
            explanation: `Cross-linked to consenting ScamShield report #${report.id.slice(-6)} (${report.analysis.category}).`,
            contributingSignals: [
              `Matched indicator on ${matchType}`,
              `Confirmed victim report under explicit voluntary threat sharing consent`
            ],
            recordsCompared: eligibleCount,
            recordsExcludedByConsent: excludedByConsentCount,
            isAnalystConfirmed: false
          });
        }
      }
    }
  }

  // 3. Correlate against CommunityIncidents
  for (const inc of communityIncidentsPool) {
    eligibleCount++;
    for (const iocVal of inc.sanitizedIocs) {
      const incCanonical = canonicalizeIndicator(target.type, iocVal);
      const matchType = evaluateFeatureMatch(target.type, targetCanonical, incCanonical);

      if (matchType && target.id !== inc.id) {
        const incDate = new Date(inc.reportedAt).getTime();
        const diffDays = Math.abs(targetDate - incDate) / (1000 * 60 * 60 * 24);

        if (diffDays <= timeWindowDays) {
          correlations.push({
            id: `corr-${target.id}-inc-${inc.id}`,
            targetIndicatorId: target.id,
            targetValue: target.value,
            matchedIndicatorId: inc.id,
            matchedValue: iocVal,
            matchedFeature: matchType,
            sourceModules: Array.from(new Set(['communitysignal', target.sourceModule])) as any,
            timeWindowDays,
            correlationStrength: inc.status === 'Corroborated' ? 82 : 68,
            threatSeverity: inc.urgency === 'Immediate' ? 'Critical' : inc.urgency === 'High' ? 'High' : 'Moderate',
            evidenceConfidence: 80,
            sourceReliability: inc.corroborationCount >= 3 ? 'A_Completely_Reliable' : 'C_Fairly_Reliable',
            verificationStatus: inc.status === 'Corroborated' ? 'analyst_confirmed' : 'unverified_report',
            methodologyVersion: CORRELATION_METHODOLOGY_VERSION,
            explanation: `Linked to CommunitySignal incident "${inc.title}" in ${inc.districtLocation} (${inc.corroborationCount} corroborations).`,
            contributingSignals: [
              `District level location corroboration: ${inc.districtLocation}`,
              `Matched feature: ${matchType}`,
              `Community incident status: ${inc.status}`
            ],
            recordsCompared: eligibleCount,
            recordsExcludedByConsent: excludedByConsentCount,
            isAnalystConfirmed: inc.status === 'Corroborated'
          });
        }
      }
    }
  }

  // Update recordsCompared & consent exclusion metadata for all items
  return correlations.map(c => ({
    ...c,
    recordsCompared: eligibleCount,
    recordsExcludedByConsent: excludedByConsentCount
  }));
}
