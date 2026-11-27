"""
ONEWORLD — Python Security Backend & Operational Role Emulation Nexus
Supports dual deployment:
- Render Web Service (FastAPI / ASGI via Uvicorn)
- Vercel Serverless Function (ASGI / WSGI Handler via api/index.py)
- Standalone Local execution (Built-in HTTP server fallback)
"""

import os
import json
import time
import urllib.parse
from typing import Dict, Any, List, Optional

# Core Security Modules
from backend.auth import (
    ROLES,
    ROLE_CLEARANCE,
    create_session_token,
    verify_session_token,
    check_permission
)
from backend.sanitizer import (
    defang_url,
    defang_ip,
    sanitize_pii,
    extract_and_defang_indicators
)
from backend.correlation_engine import (
    calculate_correlation,
    normalize_canonical_indicator
)
from backend.stix_engine import (
    generate_stix_bundle,
    validate_stix_bundle
)
from backend.audit_ledger import audit_ledger
from backend.rate_limiter import SlidingWindowRateLimiter

# In-memory operational state
STORE = {
    'indicators': [
        {
            'id': 'ioc-001',
            'type': 'url',
            'value': 'hxxps://sbi-ekyc-kyc-update[.]live/verify',
            'sourceModule': 'scamshield',
            'confidence': 95,
            'occurrences': 14,
            'consentToShare': True,
            'reliabilityRating': 'A_Completely_Reliable'
        },
        {
            'id': 'ioc-002',
            'type': 'phone',
            'value': '9876543210',
            'sourceModule': 'identityguard',
            'confidence': 90,
            'occurrences': 8,
            'consentToShare': True,
            'reliabilityRating': 'B_Usually_Reliable'
        },
        {
            'id': 'ioc-003',
            'type': 'payment_handle',
            'value': 'cybercrime.refund@paytm',
            'sourceModule': 'communitysignal',
            'confidence': 98,
            'occurrences': 23,
            'consentToShare': True,
            'reliabilityRating': 'A_Completely_Reliable'
        },
        {
            'id': 'ioc-004',
            'type': 'ip',
            'value': '198.51.100.45',
            'sourceModule': 'collectivedefense',
            'confidence': 88,
            'occurrences': 5,
            'consentToShare': True,
            'reliabilityRating': 'B_Usually_Reliable'
        }
    ],
    'incidents': [
        {
            'id': 'inc-101',
            'title': 'Ransomware Outbreak Threatening Medical Records',
            'districtLocation': 'District Hospital, Ward 4',
            'status': 'Submitted',
            'corroborationCount': 3,
            'severity': 'Critical',
            'assignedTo': None
        },
        {
            'id': 'inc-102',
            'title': 'Tampered Merchant QR Codes at Bus Terminal',
            'districtLocation': 'Central Bus Terminal',
            'status': 'Under Review',
            'corroborationCount': 5,
            'severity': 'High',
            'assignedTo': 'Officer Priya S.'
        }
    ],
    'org_assessments': [
        {
            'id': 'asm-201',
            'orgName': 'Apex Community Health Clinic',
            'sector': 'Healthcare SME',
            'complianceScore': 82,
            'backupVerified': True,
            'mfaEnforced': True,
            'pendingRemediations': 2
        }
    ]
}

rate_limiter = SlidingWindowRateLimiter(window_seconds=60, max_requests=120)

def handle_api_request(method: str, path: str, headers: Dict[str, str], body: Optional[Dict[str, Any]], client_ip: str = "127.0.0.1") -> tuple[int, Dict[str, str], Dict[str, Any]]:
    """
    Core route dispatcher shared across FastAPI, WSGI, and standard HTTP server.
    Ensures identical behavior, headers, and cryptographic verification on every runtime.
    """
    resp_headers = {
        'Content-Type': 'application/json',
        'X-Content-Type-Options': 'nosniff',
        'X-XSS-Protection': '1; mode=block',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Session-Token',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    }

    if method == 'OPTIONS':
        return 204, resp_headers, {}

    # Rate limiting
    if not rate_limiter.is_allowed(client_ip):
        return 429, resp_headers, {
            'error': 'Too Many Requests',
            'message': 'Rate limit exceeded. Please wait 60 seconds.'
        }

    # Extract Auth Session
    auth_header = headers.get('authorization', '') or headers.get('Authorization', '') or headers.get('x-session-token', '')
    token = ""
    if auth_header.startswith('Bearer '):
        token = auth_header[7:].strip()
    elif auth_header.startswith('ow_'):
        token = auth_header.strip()

    session = verify_session_token(token) if token else None

    # Parse query parameters if present
    parsed_path = urllib.parse.urlparse(path)
    clean_path = parsed_path.path.rstrip('/')
    query_params = urllib.parse.parse_qs(parsed_path.query)

    # 1. Health check
    if clean_path in ['/api/health', '/health']:
        integrity = audit_ledger.verify_integrity()
        return 200, resp_headers, {
            'status': 'online',
            'engine': 'ONEWORLD Python Cyber Defense Engine',
            'version': '2.1.0',
            'auditLedger': {
                'verified': integrity['valid'],
                'eventsCount': integrity['eventsVerified']
            },
            'timestamp': int(time.time() * 1000)
        }

    # 2. Session creation / Role simulation switch
    if clean_path == '/api/auth/session' and method == 'POST':
        role = (body or {}).get('role', 'citizen')
        user_name = (body or {}).get('name', 'Operator')
        user_id = (body or {}).get('userId', f"usr_{int(time.time())}")
        new_session = create_session_token(user_id=user_id, name=user_name, role=role)
        
        audit_ledger.append_event(
            actor=new_session['name'],
            actor_role=new_session['role'],
            action="SESSION_ESTABLISHED",
            target_type="AuthSession",
            target_id=new_session['userId'],
            details=f"Issued session with {new_session['clearance']['tier']} clearance."
        )
        return 200, resp_headers, {
            'session': new_session,
            'rolesAvailable': ROLES,
            'clearanceMatrix': ROLE_CLEARANCE
        }

    # 3. Role clearance matrix & capabilities lookup
    if clean_path == '/api/roles/matrix' and method == 'GET':
        return 200, resp_headers, {
            'roles': ROLES,
            'matrix': ROLE_CLEARANCE,
            'activeRole': session['role'] if session else 'unauthenticated'
        }

    # 4. Operational Role 1: Citizen / Individual (Personal Fraud Defense)
    if clean_path == '/api/citizen/triage' and method == 'POST':
        content = (body or {}).get('content', '')
        sanitized_res = sanitize_pii(content)
        extracted_iocs = extract_and_defang_indicators(sanitized_res['sanitized'])

        audit_ledger.append_event(
            actor=session['name'] if session else 'Citizen',
            actor_role=session['role'] if session else 'citizen',
            action="CITIZEN_FRAUD_TRIAGE",
            target_type="ScamReport",
            target_id=f"triage_{int(time.time())}",
            details=f"Analyzed suspicious message. Defanged {len(extracted_iocs)} observables."
        )

        return 200, resp_headers, {
            'role': 'Citizen / Individual',
            'sanitizedContent': sanitized_res['sanitized'],
            'piiMasked': sanitized_res['piiDetected'],
            'extractedIndicators': extracted_iocs,
            'guidance': {
                'goldenHourRule': 'Report to national cyber helpline within 2 hours of payment.',
                'actionSteps': [
                    'Freeze affected payment card/account immediately via official banking app.',
                    'File report on national cybercrime portal with digital transaction reference.',
                    'Do NOT reply or call the scammer back.'
                ]
            }
        }

    if clean_path == '/api/citizen/report' and method == 'POST':
        raw_msg = (body or {}).get('message', '')
        consent = (body or {}).get('consentToShare', True)
        sanitized_data = sanitize_pii(raw_msg)
        iocs = extract_and_defang_indicators(sanitized_data['sanitized'])

        report_id = f"rpt-{int(time.time())}"
        for ioc in iocs:
            STORE['indicators'].append({
                'id': f"ioc-{int(time.time())}",
                'type': ioc['type'],
                'value': ioc['defanged'],
                'sourceModule': 'scamshield',
                'confidence': 85,
                'occurrences': 1,
                'consentToShare': consent,
                'reliabilityRating': 'C_Fairly_Reliable'
            })

        audit_ledger.append_event(
            actor=session['name'] if session else 'Anonymous Citizen',
            actor_role=session['role'] if session else 'citizen',
            action="CITIZEN_SUBMIT_REPORT",
            target_type="ScamReport",
            target_id=report_id,
            details=f"Citizen filed fraud report (ConsentToShare: {consent})."
        )

        return 201, resp_headers, {
            'reportId': report_id,
            'sanitized': sanitized_data['sanitized'],
            'indicatorsSaved': len(iocs),
            'consentRecorded': consent
        }

    # 5. Operational Role 2: Small Org Administrator (Compliance & Health Check)
    if clean_path == '/api/org/compliance' and method == 'GET':
        if not session or not check_permission(session, 'audit_compliance'):
            return 403, resp_headers, {
                'error': 'Permission Denied',
                'requiredRole': 'org_lead or admin',
                'message': 'Clearance Tier 2 (Small Org Administrator) required to view organizational compliance.'
            }
        return 200, resp_headers, {
            'role': 'Small Org Administrator',
            'organization': STORE['org_assessments'][0],
            'checklist': [
                {'item': '3-2-1 Offline Immutable Backups', 'status': 'PASS', 'weight': 25},
                {'item': 'Multi-Factor Authentication on Email & VPN', 'status': 'PASS', 'weight': 25},
                {'item': 'Network Segmentation (Guest vs EMR Systems)', 'status': 'WARN', 'weight': 25},
                {'item': 'Staff Anti-Phishing Simulation Drill', 'status': 'PASS', 'weight': 25}
            ]
        }

    # 6. Operational Role 3: Threat Intelligence Analyst (Correlation & STIX)
    if clean_path == '/api/analyst/correlate' and method == 'POST':
        if not session or not check_permission(session, 'correlate_threats'):
            return 403, resp_headers, {
                'error': 'Permission Denied',
                'requiredRole': 'analyst or admin',
                'message': 'Clearance Tier 3 (Threat Intelligence Analyst) required for correlation engine execution.'
            }

        target = (body or {}).get('indicator', {})
        result = calculate_correlation(target, STORE['indicators'])

        audit_ledger.append_event(
            actor=session['name'],
            actor_role=session['role'],
            action="ANALYST_CORRELATION_EXEC",
            target_type="Indicator",
            target_id=target.get('value', 'unknown'),
            details=f"Calculated correlation strength {result['correlationStrength']}% across {result['matchedRecordsCount']} records."
        )

        return 200, resp_headers, result

    if clean_path == '/api/stix/bundle' and method == 'GET':
        bundle = generate_stix_bundle(STORE['indicators'])
        validation = validate_stix_bundle(bundle)
        return 200, resp_headers, {
            'stixBundle': bundle,
            'validation': validation
        }

    # 7. Operational Role 4: Incident Coordinator (Community Triage & Corroboration)
    if clean_path == '/api/coordinator/triage' and method == 'GET':
        if not session or not check_permission(session, 'triage_queue'):
            return 403, resp_headers, {
                'error': 'Permission Denied',
                'requiredRole': 'coordinator or admin',
                'message': 'Clearance Tier 4 (Incident Coordinator) required to access crisis triage queue.'
            }
        return 200, resp_headers, {
            'role': 'Incident Coordinator',
            'incidents': STORE['incidents']
        }

    if clean_path == '/api/coordinator/corroborate' and method == 'POST':
        if not session or not check_permission(session, 'corroborate_incidents'):
            return 403, resp_headers, {
                'error': 'Permission Denied',
                'requiredRole': 'coordinator or admin',
                'message': 'Clearance Tier 4 required to corroborate incidents.'
            }

        incident_id = (body or {}).get('incidentId', '')
        for inc in STORE['incidents']:
            if inc['id'] == incident_id:
                inc['corroborationCount'] += 1
                if inc['corroborationCount'] >= 4:
                    inc['status'] = 'Corroborated'

                audit_ledger.append_event(
                    actor=session['name'],
                    actor_role=session['role'],
                    action="INCIDENT_CORROBORATED",
                    target_type="CommunityIncident",
                    target_id=incident_id,
                    details=f"Corroboration count elevated to {inc['corroborationCount']}. Status: {inc['status']}"
                )
                return 200, resp_headers, {'incident': inc}

        return 404, resp_headers, {'error': 'Incident not found'}

    # 8. Operational Role 5: System Administrator (Audit & Governance)
    if clean_path == '/api/admin/audit' and method == 'GET':
        if not session or session.get('role') != 'admin':
            return 403, resp_headers, {
                'error': 'Permission Denied',
                'requiredRole': 'admin',
                'message': 'Clearance Tier 5 (System Administrator) required to inspect immutable audit chain.'
            }

        events = audit_ledger.get_events(limit=50)
        integrity = audit_ledger.verify_integrity()
        return 200, resp_headers, {
            'auditTrail': events,
            'chainIntegrity': integrity
        }

    # 404 Fallback
    return 404, resp_headers, {
        'error': 'Endpoint Not Found',
        'path': path,
        'method': method
    }

# =====================================================================
# ASGI APP (Compatible with FastAPI / Uvicorn on Render & Vercel)
# =====================================================================

async def app(scope, receive, send):
    """ASGI 3.0 entry point."""
    if scope['type'] != 'http':
        return

    method = scope['method']
    path = scope['path']
    query_string = scope.get('query_string', b'').decode('utf-8')
    if query_string:
        path = f"{path}?{query_string}"

    headers = {}
    for raw_k, raw_v in scope.get('headers', []):
        headers[raw_k.decode('utf-8').lower()] = raw_v.decode('utf-8')

    client_ip = scope.get('client', ('127.0.0.1', 0))[0]

    body_bytes = b''
    while True:
        message = await receive()
        body_bytes += message.get('body', b'')
        if not message.get('more_body', False):
            break

    body_data = None
    if body_bytes:
        try:
            body_data = json.loads(body_bytes.decode('utf-8'))
        except Exception:
            body_data = None

    status_code, resp_headers, resp_data = handle_api_request(
        method=method,
        path=path,
        headers=headers,
        body=body_data,
        client_ip=client_ip
    )

    resp_body = json.dumps(resp_data).encode('utf-8') if resp_data else b''
    asgi_headers = [(k.encode('utf-8'), v.encode('utf-8')) for k, v in resp_headers.items()]
    asgi_headers.append((b'content-length', str(len(resp_body)).encode('utf-8')))

    await send({
        'type': 'http.response.start',
        'status': status_code,
        'headers': asgi_headers
    })
    await send({
        'type': 'http.response.body',
        'body': resp_body
    })

# =====================================================================
# STANDALONE SERVER EXECUTION (Local run or lightweight container)
# =====================================================================
if __name__ == '__main__':
    from http.server import HTTPServer, BaseHTTPRequestHandler
    port = int(os.getenv('PORT', 8000))

    class StandaloneHandler(BaseHTTPRequestHandler):
        def do_OPTIONS(self):
            self.send_response(204)
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Session-Token')
            self.end_headers()

        def do_GET(self):
            self._handle_req('GET')

        def do_POST(self):
            self._handle_req('POST')

        def _handle_req(self, method):
            content_length = int(self.headers.get('Content-Length', 0))
            body_data = None
            if content_length > 0:
                raw_body = self.rfile.read(content_length)
                try:
                    body_data = json.loads(raw_body.decode('utf-8'))
                except Exception:
                    pass

            headers_dict = {k.lower(): v for k, v in self.headers.items()}
            client_ip = self.client_address[0]

            code, hdrs, data = handle_api_request(method, self.path, headers_dict, body_data, client_ip)
            self.send_response(code)
            for k, v in hdrs.items():
                self.send_header(k, v)
            self.end_headers()
            if data:
                self.wfile.write(json.dumps(data).encode('utf-8'))

    server = HTTPServer(('0.0.0.0', port), StandaloneHandler)
    print(f"ONEWORLD Python Defense Engine running on http://0.0.0.0:{port}")
    server.serve_forever()
