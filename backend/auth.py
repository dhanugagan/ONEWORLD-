"""
ONEWORLD Security Engine - Python Auth & Cryptographic RBAC
Implements HMAC-SHA256 session token generation and verification,
constant-time comparisons, PBKDF2 password hashing, and 5-tier Operational Role access control.
"""

import hmac
import hashlib
import time
import base64
import os
from typing import Optional, Dict, Any, List

# 5 Operational Roles
ROLES: List[str] = ['citizen', 'org_lead', 'analyst', 'coordinator', 'admin']

ROLE_CLEARANCE: Dict[str, Dict[str, Any]] = {
    'citizen': {
        'tier': 'Tier 1 - Public Defense',
        'title': 'Citizen / Individual',
        'scope': 'Personal fraud defense & community reporting',
        'permissions': ['read_advisories', 'report_scam', 'triage_threat', 'lookup_ioc']
    },
    'org_lead': {
        'tier': 'Tier 2 - Small Org Security',
        'title': 'Small Org Administrator',
        'scope': 'Clinic, school, SME security audit & compliance',
        'permissions': ['read_advisories', 'report_scam', 'manage_org_assessments', 'audit_compliance', 'asset_inventory']
    },
    'analyst': {
        'tier': 'Tier 3 - Threat Intelligence',
        'title': 'Threat Intelligence Analyst',
        'scope': 'IOC sanitization & cross-module correlation',
        'permissions': ['read_advisories', 'report_scam', 'defang_ioc', 'correlate_threats', 'export_stix', 'review_ioc']
    },
    'coordinator': {
        'tier': 'Tier 4 - Incident Crisis Ops',
        'title': 'Incident Coordinator',
        'scope': 'Community triage, corroboration & partner routing',
        'permissions': ['read_advisories', 'report_scam', 'corroborate_incidents', 'triage_queue', 'route_partners', 'broadcast_alerts']
    },
    'admin': {
        'tier': 'Tier 5 - Root Governance',
        'title': 'System Administrator',
        'scope': 'Governance, audit logging & review queue',
        'permissions': ['*']  # Full clearance across all modules and audit ledgers
    }
}

SESSION_SECRET = os.getenv('SESSION_SECRET', 'oneworld_secure_python_hmac_secret_2026')

# In-memory session registry for fast lookup
_SESSION_REGISTRY: Dict[str, Dict[str, Any]] = {}

def hash_password(password: str, salt: Optional[str] = None) -> Dict[str, str]:
    """Hashes password using PBKDF2-HMAC-SHA256 with 100,000 iterations."""
    if not salt:
        salt = os.urandom(16).hex()
    hashed = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt.encode('utf-8'), 100000).hex()
    return {'hash': hashed, 'salt': salt}

def verify_password(password: str, stored_hash: str, salt: str) -> bool:
    """Verifies password using constant-time comparison."""
    computed = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt.encode('utf-8'), 100000).hex()
    return hmac.compare_digest(computed, stored_hash)

def create_session_token(user_id: str, name: str, role: str, org_id: Optional[str] = None) -> Dict[str, Any]:
    """Creates a cryptographically signed HMAC-SHA256 session token."""
    if role not in ROLES:
        role = 'citizen'
    
    timestamp = int(time.time() * 1000)
    payload = f"{user_id}:{role}:{timestamp}"
    signature = hmac.new(SESSION_SECRET.encode('utf-8'), payload.encode('utf-8'), hashlib.sha256).hexdigest()
    encoded_payload = base64.urlsafe_b64encode(payload.encode('utf-8')).decode('utf-8').rstrip('=')
    token = f"ow_{encoded_payload}.{signature}"

    session = {
        'userId': user_id,
        'name': name,
        'role': role,
        'orgId': org_id,
        'token': token,
        'createdAt': timestamp,
        'clearance': ROLE_CLEARANCE[role]
    }
    _SESSION_REGISTRY[token] = session
    return session

def verify_session_token(token: str) -> Optional[Dict[str, Any]]:
    """Verifies HMAC signature of session token and extracts validated claims."""
    if not token or not token.startswith('ow_'):
        return None

    if token in _SESSION_REGISTRY:
        return _SESSION_REGISTRY[token]

    try:
        raw = token[3:]
        if '.' not in raw:
            return None
        encoded_payload, signature = raw.split('.', 1)

        # Pad base64 if needed
        padding = 4 - (len(encoded_payload) % 4)
        if padding and padding != 4:
            encoded_payload_padded = encoded_payload + ('=' * padding)
        else:
            encoded_payload_padded = encoded_payload

        payload_bytes = base64.urlsafe_b64decode(encoded_payload_padded)
        expected_sig = hmac.new(SESSION_SECRET.encode('utf-8'), payload_bytes, hashlib.sha256).hexdigest()

        if not hmac.compare_digest(signature, expected_sig):
            return None

        payload_str = payload_bytes.decode('utf-8')
        parts = payload_str.split(':')
        if len(parts) < 3:
            return None

        user_id, role, timestamp_str = parts[0], parts[1], parts[2]
        if role not in ROLES:
            return None

        session = {
            'userId': user_id,
            'name': 'Authenticated User',
            'role': role,
            'token': token,
            'createdAt': int(timestamp_str),
            'clearance': ROLE_CLEARANCE.get(role, ROLE_CLEARANCE['citizen'])
        }
        _SESSION_REGISTRY[token] = session
        return session
    except Exception:
        return None

def check_permission(session: Dict[str, Any], required_permission: str) -> bool:
    """Checks whether the session's role holds the requested permission."""
    role = session.get('role', 'citizen')
    if role == 'admin':
        return True
    clearance = ROLE_CLEARANCE.get(role, {})
    permissions = clearance.get('permissions', [])
    return ('*' in permissions) or (required_permission in permissions)
