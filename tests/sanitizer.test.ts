import { describe, it, expect } from 'vitest';
import { defangUrl, sanitizePii, extractAndDefangIndicators } from '../server/sanitizer';

describe('Sanitizer & Defanging Module', () => {
  describe('defangUrl', () => {
    it('defangs standard http and https URLs', () => {
      expect(defangUrl('http://malicious-bank.com/login')).toBe('hxxp://malicious-bank[.]com/login');
      expect(defangUrl('https://sbi-kyc-quickupdate.top/verify')).toBe('hxxps://sbi-kyc-quickupdate[.]top/verify');
    });

    it('defangs URLs with embedded credentials or ports', () => {
      const defanged = defangUrl('http://admin:secret@192.168.1.1:8080/cmd');
      expect(defanged).toContain('hxxp://');
      expect(defanged).toContain('[@]');
      expect(defanged).toContain('192[.]168[.]1[.]1:8080/cmd');
    });

    it('returns empty string for null or non-string inputs', () => {
      expect(defangUrl('')).toBe('');
      expect(defangUrl(null as any)).toBe('');
    });
  });

  describe('sanitizePii (Indian Context & General)', () => {
    it('redacts 10-digit Indian mobile numbers', () => {
      const input = 'Call our fraud department at 9871192841 or +91 9871192841 immediately.';
      const { sanitized, redactions } = sanitizePii(input);
      expect(redactions).toBeGreaterThanOrEqual(2);
      expect(sanitized).not.toContain('9871192841');
      expect(sanitized).toContain('+91-987****841');
    });

    it('redacts 12-digit Indian Aadhaar numbers', () => {
      const input = 'Your Aadhaar 2345 6789 0123 has been linked to criminal charges.';
      const { sanitized, redactions } = sanitizePii(input);
      expect(redactions).toBe(1);
      expect(sanitized).toContain('[AADHAAR-REDACTED-XXXX]');
      expect(sanitized).not.toContain('2345 6789 0123');
    });

    it('redacts Indian PAN card numbers', () => {
      const input = 'Verify PAN card ABCDE1234F to avoid penalty.';
      const { sanitized, redactions } = sanitizePii(input);
      expect(redactions).toBe(1);
      expect(sanitized).toContain('[PAN-REDACTED]');
      expect(sanitized).not.toContain('ABCDE1234F');
    });

    it('partially masks email addresses preserving threat domain', () => {
      const input = 'Phishing email from hacker-lead@malicious-domain.in today.';
      const { sanitized, redactions } = sanitizePii(input);
      expect(redactions).toBe(1);
      expect(sanitized).toContain('ha***@malicious-domain.in');
      expect(sanitized).not.toContain('hacker-lead@');
    });

    it('redacts credit card numbers', () => {
      const input = 'Card number entered: 4111 2222 3333 4444 on fake portal.';
      const { sanitized, redactions } = sanitizePii(input);
      expect(redactions).toBe(1);
      expect(sanitized).toContain('[CARD-REDACTED-XXXX]');
    });
  });

  describe('extractAndDefangIndicators', () => {
    it('extracts defanged URLs, phone numbers, and payment handles', () => {
      const message = 'Pay ₹500 to urgent-bill@okhdfc or visit http://fake-pay.in or call 9123456789';
      const result = extractAndDefangIndicators(message);

      expect(result.extractedIndicators.some(i => i.type === 'url')).toBe(true);
      expect(result.extractedIndicators.some(i => i.type === 'phone')).toBe(true);
      expect(result.extractedIndicators.some(i => i.type === 'payment_handle')).toBe(true);
      expect(result.sanitizedText).toContain('+91-912****789');
    });
  });
});
