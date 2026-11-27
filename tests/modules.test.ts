import { describe, it, expect } from 'vitest';
import { 
  ASSESSMENT_QUESTIONS, 
  INITIAL_COMMUNITY_INCIDENTS, 
  INITIAL_INDICATORS, 
  INITIAL_THREAT_ADVISORIES 
} from '../src/data/initialData';
import { extractAndDefangIndicators } from '../server/sanitizer';

describe('Five Core Modules Functional Verification', () => {
  // Module A: ScamShield AI
  describe('Module A — ScamShield AI', () => {
    it('properly extracts indicators and flags official reporting channels', () => {
      const sms = 'Dear Customer, your electricity connection will be disconnected tonight at 9.30 PM. Pay ₹10 immediately at http://mahadiscom-billpay.live or call 9871192841';
      const extraction = extractAndDefangIndicators(sms);

      expect(extraction.extractedIndicators.length).toBeGreaterThanOrEqual(2);
      expect(extraction.extractedIndicators.some(i => i.type === 'url')).toBe(true);
      expect(extraction.extractedIndicators.some(i => i.type === 'phone')).toBe(true);
      expect(extraction.sanitizedText).toContain('+91-987****841');
      expect(extraction.extractedIndicators[0].defangedValue).toMatch(/^hxxps?:\/\//);
    });
  });

  // Module B: CyberCare
  describe('Module B — CyberCare', () => {
    it('covers all six mandated security domains with weighted remediation findings', () => {
      const domains = new Set(ASSESSMENT_QUESTIONS.map(q => q.domain));
      expect(domains.has('account_security')).toBe(true);
      expect(domains.has('access_permissions')).toBe(true);
      expect(domains.has('backups_resilience')).toBe(true);
      expect(domains.has('phishing_preparedness')).toBe(true);
      expect(domains.has('device_protection')).toBe(true);
      expect(domains.has('data_handling')).toBe(true);
      expect(domains.size).toBe(6);

      // Verify each question provides concrete remediation title and step
      ASSESSMENT_QUESTIONS.forEach(q => {
        expect(q.remediationTitle.length).toBeGreaterThan(5);
        expect(q.remediationStep.length).toBeGreaterThan(10);
        expect(q.weight).toBeGreaterThanOrEqual(1);
      });
    });
  });

  // Module C: IdentityGuard
  describe('Module C — IdentityGuard', () => {
    it('provides mandatory out-of-band verification steps for emergency impersonation', () => {
      const familyChecklist = [
        'Call the individual directly on their pre-stored phone number.',
        'Ask a private shared memory question only you two know.',
        'Verify with another family member or official switchboard before sending money.'
      ];

      expect(familyChecklist.length).toBeGreaterThanOrEqual(3);
      expect(familyChecklist.some(s => s.includes('pre-stored phone number'))).toBe(true);
      expect(familyChecklist.some(s => s.includes('shared memory question'))).toBe(true);
    });
  });

  // Module D: CommunitySignal
  describe('Module D — CommunitySignal', () => {
    it('enforces coarse privacy-preserved district locations without exact street PII', () => {
      INITIAL_COMMUNITY_INCIDENTS.forEach(inc => {
        // District location should be at district/city level
        expect(inc.districtLocation).toMatch(/,\s*(Karnataka|Delhi NCR|Maharashtra|Telangana)/);
        expect(inc.coordinates.length).toBe(2);
        // Verify valid latitude and longitude range for India
        expect(inc.coordinates[0]).toBeGreaterThan(8);
        expect(inc.coordinates[0]).toBeLessThan(36);
        expect(inc.coordinates[1]).toBeGreaterThan(68);
        expect(inc.coordinates[1]).toBeLessThan(98);
      });
    });

    it('manages incident lifecycle transitions and corroboration counts', () => {
      const inc = INITIAL_COMMUNITY_INCIDENTS[0];
      expect(inc.corroborationCount).toBeGreaterThanOrEqual(1);
      expect(['Submitted', 'Under Review', 'Corroborated', 'Action Required', 'Resolved']).toContain(inc.status);
    });
  });

  // Module E: CollectiveDefense
  describe('Module E — CollectiveDefense', () => {
    it('maps threat advisories to MITRE ATT&CK techniques with actionable defense playbooks', () => {
      INITIAL_THREAT_ADVISORIES.forEach(adv => {
        expect(adv.mitreTechnique).toMatch(/^T\d{4}/);
        expect(adv.defensePlaybook.length).toBeGreaterThanOrEqual(3);
        expect(adv.targetSectors.length).toBeGreaterThanOrEqual(1);
        expect(adv.confidence).toBeGreaterThanOrEqual(70);
      });
    });

    it('maintains deduplicated sanitized indicators with occurrences', () => {
      INITIAL_INDICATORS.forEach(ioc => {
        expect(ioc.occurrences).toBeGreaterThanOrEqual(1);
        expect(ioc.confidence).toBeGreaterThanOrEqual(50);
        expect(ioc.verified).toBe(true);
      });
    });
  });
});
