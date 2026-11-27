"""
ONEWORLD Security Engine - Python IOC Sanitizer & Privacy Filter
Converts live malicious vectors into harmless defanged observables (hxxps://, [.]),
and redacts sensitive PII (Indian & international phone numbers, email addresses, UPI IDs).
"""

import re
from typing import Dict, List, Any

# Regex patterns for PII detection
PHONE_REGEX = re.compile(r'(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\b[6-9]\d{9}\b')
EMAIL_REGEX = re.compile(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}')
UPI_REGEX = re.compile(r'[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}')
URL_REGEX = re.compile(r'https?://[^\s/$.?#].[^\s]*', re.IGNORECASE)
IP_REGEX = re.compile(r'\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b')

def defang_url(url: str) -> str:
    """Replaces http/https protocols with hxxp/hxxps and brackets dots to prevent accidental navigation."""
    if not url:
        return ""
    result = re.sub(r'^https://', 'hxxps://', url, flags=re.IGNORECASE)
    result = re.sub(r'^http://', 'hxxp://', result, flags=re.IGNORECASE)
    return result.replace('.', '[.]')

def refang_url(defanged: str) -> str:
    """Restores defanged URL for internal hash calculation."""
    if not defanged:
        return ""
    result = defanged.replace('[.]', '.')
    result = re.sub(r'^hxxps://', 'https://', result, flags=re.IGNORECASE)
    result = re.sub(r'^hxxp://', 'http://', result, flags=re.IGNORECASE)
    return result

def defang_ip(ip: str) -> str:
    """Brackets the dots in IP addresses."""
    return ip.replace('.', '[.]')

def mask_phone(phone: str) -> str:
    """Masks middle digits of a phone number (e.g. +91 98765 43210 -> +91 98****3210)."""
    digits = re.sub(r'\D', '', phone)
    if len(digits) < 6:
        return "[PHONE_REDACTED]"
    return f"{digits[:3]}****{digits[-3:]}"

def mask_email(email: str) -> str:
    """Masks email mailbox prefix (e.g. victim@example.com -> v***m@example.com)."""
    if '@' not in email:
        return "[EMAIL_REDACTED]"
    parts = email.split('@')
    name, domain = parts[0], parts[1]
    if len(name) <= 2:
        masked_name = name[0] + '*'
    else:
        masked_name = name[0] + ('*' * (len(name) - 2)) + name[-1]
    return f"{masked_name}@{domain}"

def mask_upi(upi: str) -> str:
    """Masks payment handle prefix."""
    if '@' not in upi:
        return "[UPI_REDACTED]"
    parts = upi.split('@')
    handle, provider = parts[0], parts[1]
    masked_handle = handle[:2] + '****' if len(handle) > 2 else '**'
    return f"{masked_handle}@{provider}"

def sanitize_pii(text: str) -> Dict[str, Any]:
    """Scans and masks PII in text content, returning sanitized text and extraction counts."""
    if not text:
        return {'sanitized': '', 'piiDetected': False, 'stats': {'phones': 0, 'emails': 0, 'upis': 0}}

    phones = PHONE_REGEX.findall(text)
    emails = EMAIL_REGEX.findall(text)
    upis = UPI_REGEX.findall(text)

    sanitized = text

    for phone in phones:
        sanitized = sanitized.replace(phone, mask_phone(phone))
    for email in emails:
        sanitized = sanitized.replace(email, mask_email(email))
    for upi in upis:
        sanitized = sanitized.replace(upi, mask_upi(upi))

    pii_detected = bool(phones or emails or upis)
    return {
        'sanitized': sanitized,
        'piiDetected': pii_detected,
        'stats': {
            'phones': len(phones),
            'emails': len(emails),
            'upis': len(upis)
        }
    }

def extract_and_defang_indicators(text: str) -> List[Dict[str, str]]:
    """Extracts indicators from text and safely defangs them."""
    indicators = []

    urls = URL_REGEX.findall(text)
    for u in urls:
        indicators.append({
            'type': 'url',
            'raw': u,
            'defanged': defang_url(u)
        })

    ips = IP_REGEX.findall(text)
    for ip in ips:
        indicators.append({
            'type': 'ip',
            'raw': ip,
            'defanged': defang_ip(ip)
        })

    return indicators
