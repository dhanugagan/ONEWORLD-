/**
 * ONEWORLD Threat Intelligence & Privacy Sanitization Engine
 * Provides deterministic URL defanging, Indian PII redaction, and indicator normalization.
 */

export interface SanitizedResult {
  originalLength: number;
  sanitizedText: string;
  redactedPiiCount: number;
  extractedIndicators: Array<{
    type: 'url' | 'phone' | 'email' | 'payment_handle' | 'aadhaar' | 'pan';
    defangedValue: string;
    originalRedacted: string;
  }>;
}

/**
 * Defangs URLs to prevent accidental clicking or execution
 * Converts http(s):// -> hxxp(s)://, dots to [.]
 */
export function defangUrl(url: string): string {
  if (!url || typeof url !== 'string') return '';
  return url
    .trim()
    .replace(/^https?:\/\//i, (match) => match.toLowerCase().startsWith('https') ? 'hxxps://' : 'hxxp://')
    .replace(/\./g, '[.]')
    .replace(/@/g, '[@]');
}

/**
 * Context-aware Indian and Global PII Redaction
 * Redacts:
 * - 10-digit Indian Mobile Numbers (with +91 or leading 0)
 * - 12-digit Indian Aadhaar Numbers (\d{4}\s?\d{4}\s?\d{4})
 * - Indian PAN Numbers ([A-Z]{5}[0-9]{4}[A-Z])
 * - Email Addresses
 * - Credit/Debit Card sequences (13-19 digits)
 */
export function sanitizePii(rawText: string): { sanitized: string; redactions: number } {
  if (!rawText || typeof rawText !== 'string') {
    return { sanitized: '', redactions: 0 };
  }

  let text = rawText;
  let count = 0;

  // 1. Redact Credit/Debit Card sequences (16 digits: 4 groups of 4 digits)
  text = text.replace(/\b(?:\d{4}[-\s]?){3}\d{4}\b/g, () => {
    count++;
    return '[CARD-REDACTED-XXXX]';
  });

  // 2. Redact Indian Aadhaar numbers: 3 groups of 4 digits starting with 2-9
  text = text.replace(/\b([2-9]\d{3})[\s-]?(\d{4})[\s-]?(\d{4})\b/g, () => {
    count++;
    return '[AADHAAR-REDACTED-XXXX]';
  });

  // 3. Redact Indian PAN card numbers: 5 letters + 4 digits + 1 letter (e.g. ABCDE1234F)
  text = text.replace(/\b([A-Z]{5}\d{4}[A-Z])\b/gi, () => {
    count++;
    return '[PAN-REDACTED]';
  });

  // 4. Redact Indian Mobile Numbers: +91 or 0 prefix optional, 10 digits starting with 6,7,8,9
  text = text.replace(/(?:\+91[\s-]?)?(?:\b0)?([6-9]\d{2})[\s-]?\d{4}[\s-]?(\d{3})\b/g, (_m, p1, p2) => {
    count++;
    return `+91-${p1}****${p2}`;
  });

  // 5. Redact Generic Email Addresses (partial mask preserving domain context for threat analysis)
  text = text.replace(/\b([a-zA-Z0-9_.+-]{2})[a-zA-Z0-9_.+-]*(@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)\b/g, (_m, prefix, domain) => {
    count++;
    return `${prefix}***${domain}`;
  });

  return { sanitized: text, redactions: count };
}

/**
 * Safely extracts and defangs indicators from untrusted input text
 */
export function extractAndDefangIndicators(rawText: string): SanitizedResult {
  if (!rawText || typeof rawText !== 'string') {
    return {
      originalLength: 0,
      sanitizedText: '',
      redactedPiiCount: 0,
      extractedIndicators: []
    };
  }

  const { sanitized: cleanText, redactions } = sanitizePii(rawText);

  const indicators: SanitizedResult['extractedIndicators'] = [];

  // Match URLs
  const urlMatches = rawText.match(/https?:\/\/[^\s"'<>]+/gi) || [];
  for (const url of urlMatches) {
    indicators.push({
      type: 'url',
      defangedValue: defangUrl(url),
      originalRedacted: defangUrl(url)
    });
  }

  // Match Phone numbers
  const phoneMatches = rawText.match(/(?:\+91[\s-]?)?[6-9]\d{9}/g) || [];
  for (const phone of phoneMatches) {
    const masked = phone.slice(0, 3) + '****' + phone.slice(-3);
    indicators.push({
      type: 'phone',
      defangedValue: masked,
      originalRedacted: masked
    });
  }

  // Match UPI handles (e.g. user@okhdfc, paytm-fraud@fakeupi)
  const upiMatches = rawText.match(/[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/g) || [];
  for (const upi of upiMatches) {
    // Avoid double counting emails as UPIs if they end in .com, .org, etc.
    if (!/\.(com|org|net|in|gov|edu|co)$/i.test(upi)) {
      indicators.push({
        type: 'payment_handle',
        defangedValue: upi.replace(/@/g, '[@]'),
        originalRedacted: upi.replace(/@/g, '[@]')
      });
    }
  }

  return {
    originalLength: rawText.length,
    sanitizedText: cleanText,
    redactedPiiCount: redactions,
    extractedIndicators: indicators
  };
}
