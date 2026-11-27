"""
ONEWORLD Security Engine - Python Deterministic Cross-Module Threat Correlation
Calculates explainable correlation links across 5 modules (ScamShield, CyberCare, IdentityGuard, CommunitySignal, CollectiveDefense).
Enforces consent filtering and strict Non-Proof of Malice disclosures.
"""

import re
import hashlib
from typing import Dict, List, Any, Optional

CORRELATION_VERSION = "2.1.0-deterministic-cross-module"

ADMIRALTY_RELIABILITY_RATINGS = [
    'A_Completely_Reliable',
    'B_Usually_Reliable',
    'C_Fairly_Reliable',
    'D_Not_Usually_Reliable',
    'E_Unreliable',
    'F_Cannot_Judge'
]

def normalize_canonical_indicator(raw_type: str, raw_value: str) -> str:
    """Standardizes heterogeneous indicators into canonical mathematical representations."""
    val = (raw_value or "").strip().lower()

    if raw_type == 'url':
        # Defang, strip protocol, remove queries and ports
        val = re.sub(r'^https?://|^hxxps?://', '', val)
        val = val.split('?')[0].split('#')[0].split('/')[0]
        val = val.replace('[.]', '.')
        return val

    elif raw_type == 'phone':
        # Keep trailing 10 digits
        digits = re.sub(r'\D', '', val)
        return digits[-10:] if len(digits) >= 10 else digits

    elif raw_type == 'payment_handle':
        # Normalize UPI format user@bank
        return val.replace('[', '').replace(']', '')

    elif raw_type == 'sms_header':
        # Normalize 6-char alpha SMS headers
        return re.sub(r'[^a-z0-9]', '', val).upper()

    elif raw_type == 'hash':
        # Lowercase hex
        return val.lower()

    elif raw_type == 'ip':
        # Normalized octets
        val = val.replace('[.]', '.')
        parts = val.split('.')
        if len(parts) == 4:
            return f"{parts[0]}.{parts[1]}.{parts[2]}.0/24"  # Subnet cluster
        return val

    return val

def calculate_correlation(
    target_indicator: Dict[str, Any],
    dataset: List[Dict[str, Any]],
    require_consent: bool = True
) -> Dict[str, Any]:
    """
    Executes multi-feature correlation across active indicator records.
    Returns correlation score (0-100), contributing signals, and consent exclusion count.
    """
    target_type = target_indicator.get('type', 'url')
    target_val = target_indicator.get('value', '')
    target_canonical = normalize_canonical_indicator(target_type, target_val)

    matched_records = []
    excluded_by_consent = 0
    signals = []

    for item in dataset:
        # Consent check: citizens who opted out of threat sharing are excluded
        if require_consent and item.get('consentToShare') is False:
            excluded_by_consent += 1
            continue

        item_type = item.get('type', '')
        item_val = item.get('value', '')
        item_canonical = normalize_canonical_indicator(item_type, item_val)

        score_increment = 0
        match_reason = []

        # 1. Exact Canonical Match
        if target_canonical and item_canonical and target_canonical == item_canonical:
            score_increment += 60
            match_reason.append('EXACT_CANONICAL_MATCH')

        # 2. Same Indicator Type
        if target_type == item_type and target_val != item_val:
            score_increment += 15
            match_reason.append('TYPE_CONVERGENCE')

        # 3. Domain or Subnet Cluster
        if target_type == 'url' and target_canonical and item_canonical:
            t_root = ".".join(target_canonical.split('.')[-2:])
            i_root = ".".join(item_canonical.split('.')[-2:])
            if t_root == i_root and t_root != '':
                score_increment += 25
                match_reason.append('ROOT_DOMAIN_CLUSTER')

        if target_type == 'ip' and target_canonical == item_canonical:
            score_increment += 20
            match_reason.append('SUBNET_CLASS_C_CLUSTER')

        # 4. Multi-Module Cross Reference
        source_module = item.get('sourceModule', 'collectivedefense')
        if score_increment > 0:
            matched_records.append({
                'id': item.get('id', ''),
                'sourceModule': source_module,
                'canonicalValue': item_canonical,
                'reasons': match_reason,
                'reliability': item.get('reliabilityRating', 'B_Usually_Reliable')
            })

    total_matches = len(matched_records)
    base_score = 0
    if total_matches > 0:
        base_score = min(95, 30 + (total_matches * 15))

    # Explainability breakdown
    if total_matches > 0:
        modules_seen = list(set(r['sourceModule'] for r in matched_records))
        signals.append(f"Linked across {len(modules_seen)} defense modules: {', '.join(modules_seen)}")
        signals.append(f"Found {total_matches} cross-correlated observations in repository")
    else:
        signals.append("Zero correlation links discovered in current threat graph")

    return {
        'version': CORRELATION_VERSION,
        'targetCanonical': target_canonical,
        'correlationStrength': base_score,
        'matchedRecordsCount': total_matches,
        'matchedRecords': matched_records[:10],
        'contributingSignals': signals,
        'recordsExcludedByConsent': excluded_by_consent,
        'nonProofMandate': (
            "NOTICE: Correlation indicates probabilistic structural/mathematical similarity across observation records. "
            "It does NOT constitute legal proof of malicious intent. Independent corroboration is required."
        ),
        'admiraltyRating': 'B_Usually_Reliable' if total_matches >= 3 else 'C_Fairly_Reliable'
    }
