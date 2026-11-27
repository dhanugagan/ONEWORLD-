import { describe, it, expect } from 'vitest';
import { ASSESSMENT_QUESTIONS } from '../src/data/initialData';

describe('Scoring Algorithms & Boundary Conditions', () => {
  describe('CyberCare Hygiene Score Formula', () => {
    it('calculates 100% hygiene when all questions pass', () => {
      let totalMax = 0;
      let earned = 0;

      ASSESSMENT_QUESTIONS.forEach(q => {
        totalMax += q.weight;
        earned += q.weight; // all pass
      });

      const score = Math.round((earned / totalMax) * 100);
      expect(score).toBe(100);
    });

    it('calculates 0% hygiene when all questions fail', () => {
      let totalMax = 0;
      let earned = 0;

      ASSESSMENT_QUESTIONS.forEach(q => {
        totalMax += q.weight;
      });

      const score = Math.round((earned / totalMax) * 100);
      expect(score).toBe(0);
    });

    it('applies correct weightings across domains', () => {
      // Test only Account Security domain passing
      let totalMax = 0;
      let earned = 0;

      ASSESSMENT_QUESTIONS.forEach(q => {
        totalMax += q.weight;
        if (q.domain === 'account_security') {
          earned += q.weight;
        }
      });

      const score = Math.round((earned / totalMax) * 100);
      expect(score).toBeGreaterThan(0);
      expect(score).toBeLessThan(100);
      expect(score).toBe(23); // Account Security is 12 out of 52 points (23%)
    });
  });

  describe('ScamShield Heuristic Risk Classification', () => {
    function evaluateRisk(content: string) {
      const lower = content.toLowerCase();
      const hasUrgency = /(urgent|immediately|within 24 hours|blocked|suspended|deactivated|expire|act now|arrest)/i.test(lower);
      const hasPayment = /(upi|paytm|gpay|phonepe|send money|transfer|refund|deposit|fees|crypto|gift card)/i.test(lower);
      const hasImpersonation = /(bank|police|cbi|customs|fedex|trai|income tax|sbi|hdfc|icici|airtel|jio|manager|hr)/i.test(lower);
      const hasJobClaim = /(part-time|work from home|telegram task|youtube like|earn daily|guaranteed return)/i.test(lower);

      const evidence: string[] = [];
      if (hasUrgency) evidence.push('urgency');
      if (hasPayment) evidence.push('payment');
      if (hasImpersonation) evidence.push('impersonation');
      if (hasJobClaim) evidence.push('job_claim');

      if (evidence.length >= 3 || (hasPayment && hasUrgency)) {
        return 'Critical';
      } else if (evidence.length === 2) {
        return 'High';
      } else if (evidence.length === 1) {
        return 'Moderate';
      }
      return 'Low';
    }

    it('classifies compounding urgency + payment as Critical', () => {
      const text = 'Electricity blocked tonight. Pay ₹10 immediately via UPI';
      expect(evaluateRisk(text)).toBe('Critical');
    });

    it('classifies authority impersonation with urgency as High', () => {
      const text = 'CBI Police alert: Join Skype immediately regarding your Aadhaar';
      expect(evaluateRisk(text)).toBe('High');
    });

    it('classifies single urgency warning as Moderate', () => {
      const text = 'Urgent notice: Scheduled maintenance update required';
      expect(evaluateRisk(text)).toBe('Moderate');
    });

    it('classifies harmless text as Low', () => {
      const text = 'Good morning, meeting is rescheduled to tomorrow afternoon at 3 PM';
      expect(evaluateRisk(text)).toBe('Low');
    });
  });
});
