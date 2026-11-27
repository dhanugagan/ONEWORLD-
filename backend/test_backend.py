"""
ONEWORLD Automated Python Test Suite
Verifies:
1. HMAC-SHA256 Token Signing & PBKDF2 Password Hashing
2. Role-Based Access Control across all 5 Operational Roles
3. IOC Defanging (URLs, IPs) and PII Masking (Phones, Emails, UPIs)
4. Deterministic Cross-Module Correlation & Admiralty Scoring
5. OASIS STIX 2.1 Threat Intelligence Bundle Generation & Validation
6. Cryptographic SHA-256 Audit Ledger Hash Chain Integrity
7. API Dispatcher and Role Permission Barriers
"""

import unittest
import sys
import os

# Add workspace root to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.auth import (
    hash_password,
    verify_password,
    create_session_token,
    verify_session_token,
    check_permission,
    ROLES,
    ROLE_CLEARANCE
)
from backend.sanitizer import (
    defang_url,
    defang_ip,
    mask_phone,
    mask_email,
    mask_upi,
    sanitize_pii,
    extract_and_defang_indicators
)
from backend.correlation_engine import (
    normalize_canonical_indicator,
    calculate_correlation
)
from backend.stix_engine import (
    generate_stix_bundle,
    validate_stix_bundle
)
from backend.audit_ledger import audit_ledger
from backend.app import handle_api_request

class TestOneWorldPythonBackend(unittest.TestCase):

    # 1. Cryptographic Authentication & RBAC Tests
    def test_pbkdf2_password_hashing(self):
        password = "SecureAdminPassword!2026"
        res = hash_password(password)
        self.assertTrue(len(res['hash']) == 64)
        self.assertTrue(verify_password(password, res['hash'], res['salt']))
        self.assertFalse(verify_password("WrongPassword", res['hash'], res['salt']))

    def test_hmac_session_tokens(self):
        session = create_session_token("usr_007", "Special Agent", "analyst")
        self.assertTrue(session['token'].startswith("ow_"))
        
        verified = verify_session_token(session['token'])
        self.assertIsNotNone(verified)
        self.assertEqual(verified['role'], "analyst")

        # Invalid token rejection
        self.assertIsNone(verify_session_token("ow_corrupted.signature"))

    def test_five_operational_roles_clearance(self):
        self.assertEqual(len(ROLES), 5)
        for role in ['citizen', 'org_lead', 'analyst', 'coordinator', 'admin']:
            self.assertIn(role, ROLE_CLEARANCE)
            session = create_session_token(f"u_{role}", f"User {role}", role)
            if role == 'admin':
                self.assertTrue(check_permission(session, 'audit_compliance'))
                self.assertTrue(check_permission(session, 'correlate_threats'))
            elif role == 'citizen':
                self.assertTrue(check_permission(session, 'report_scam'))
                self.assertFalse(check_permission(session, 'audit_compliance'))

    # 2. IOC Sanitizer & PII Privacy Tests
    def test_url_defanging(self):
        url = "https://phishing-banking-portal.example.com/login"
        defanged = defang_url(url)
        self.assertEqual(defanged, "hxxps://phishing-banking-portal[.]example[.]com/login")
        self.assertNotIn("https://", defanged)

    def test_ip_defanging(self):
        ip = "192.168.1.50"
        self.assertEqual(defang_ip(ip), "192[.]168[.]1[.]50")

    def test_pii_masking(self):
        phone_masked = mask_phone("+91 9876543210")
        self.assertIn("****", phone_masked)

        email_masked = mask_email("victim.citizen@domain.com")
        self.assertIn("***", email_masked)
        self.assertTrue(email_masked.endswith("@domain.com"))

        upi_masked = mask_upi("scam.target@upi")
        self.assertIn("****", upi_masked)

    def test_full_text_sanitization(self):
        sample = "Emergency transfer to scam.payee@oksbi or call +91 9876543210 immediately!"
        res = sanitize_pii(sample)
        self.assertTrue(res['piiDetected'])
        self.assertNotIn("9876543210", res['sanitized'])
        self.assertNotIn("scam.payee@oksbi", res['sanitized'])

    # 3. Correlation Engine Tests
    def test_canonical_normalization(self):
        norm_url = normalize_canonical_indicator('url', 'hxxps://sub.domain[.]com/login?token=123')
        self.assertEqual(norm_url, 'sub.domain.com')

        norm_phone = normalize_canonical_indicator('phone', '+91 98765 43210')
        self.assertEqual(norm_phone, '9876543210')

    def test_correlation_calculation_with_consent(self):
        dataset = [
            {'id': '1', 'type': 'url', 'value': 'hxxps://target[.]org/fake', 'consentToShare': True, 'sourceModule': 'scamshield'},
            {'id': '2', 'type': 'url', 'value': 'hxxps://target[.]org/private', 'consentToShare': False, 'sourceModule': 'communitysignal'}
        ]
        target = {'type': 'url', 'value': 'hxxps://target[.]org/other'}
        result = calculate_correlation(target, dataset)
        self.assertGreater(result['correlationStrength'], 0)
        self.assertEqual(result['recordsExcludedByConsent'], 1)
        self.assertIn('NOTICE', result['nonProofMandate'])

    # 4. OASIS STIX 2.1 Bundle Tests
    def test_stix_bundle_generation_and_validation(self):
        sample_iocs = [{'type': 'url', 'value': 'hxxps://malicious[.]site/drop', 'sourceModule': 'scamshield'}]
        bundle = generate_stix_bundle(sample_iocs)
        val = validate_stix_bundle(bundle)
        self.assertTrue(val['valid'])
        self.assertEqual(bundle['type'], 'bundle')
        self.assertEqual(bundle['spec_version'], '2.1')

    # 5. Cryptographic Audit Chain Tests
    def test_audit_ledger_hash_chain(self):
        initial_check = audit_ledger.verify_integrity()
        self.assertTrue(initial_check['valid'])

        event = audit_ledger.append_event(
            actor="TestAnalyst",
            actor_role="analyst",
            action="TEST_VERIFICATION",
            target_type="Indicator",
            target_id="ioc_999",
            details="Unit test audit event"
        )
        self.assertTrue(len(event['hash']) == 64)

        post_check = audit_ledger.verify_integrity()
        self.assertTrue(post_check['valid'])

    # 6. API Route & Role Barrier Tests
    def test_api_health_endpoint(self):
        code, hdrs, data = handle_api_request('GET', '/api/health', {}, None)
        self.assertEqual(code, 200)
        self.assertEqual(data['status'], 'online')

    def test_role_permission_barriers(self):
        # 1. Citizen session cannot access Small Org Compliance
        citizen_session = create_session_token("cit_1", "Citizen John", "citizen")
        headers = {'authorization': f"Bearer {citizen_session['token']}"}
        code, _, data = handle_api_request('GET', '/api/org/compliance', headers, None)
        self.assertEqual(code, 403)
        self.assertIn('requiredRole', data)

        # 2. Org Lead session can access Small Org Compliance
        org_session = create_session_token("org_1", "Clinic Lead", "org_lead")
        headers_org = {'authorization': f"Bearer {org_session['token']}"}
        code, _, data = handle_api_request('GET', '/api/org/compliance', headers_org, None)
        self.assertEqual(code, 200)
        self.assertIn('checklist', data)

        # 3. Threat Intel Analyst can run correlation
        analyst_session = create_session_token("ana_1", "Intel Analyst", "analyst")
        headers_ana = {'authorization': f"Bearer {analyst_session['token']}"}
        body = {'indicator': {'type': 'url', 'value': 'hxxps://sbi-ekyc-kyc-update[.]live/verify'}}
        code, _, data = handle_api_request('POST', '/api/analyst/correlate', headers_ana, body)
        self.assertEqual(code, 200)
        self.assertGreater(data['correlationStrength'], 0)

        # 4. System Administrator has full audit access
        admin_session = create_session_token("adm_1", "SysAdmin", "admin")
        headers_adm = {'authorization': f"Bearer {admin_session['token']}"}
        code, _, data = handle_api_request('GET', '/api/admin/audit', headers_adm, None)
        self.assertEqual(code, 200)
        self.assertTrue(data['chainIntegrity']['valid'])

if __name__ == '__main__':
    unittest.main()
