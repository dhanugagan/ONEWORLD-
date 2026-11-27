"""
ONEWORLD Security Engine - Python OASIS STIX 2.1 Threat Intelligence Bundle Generator
Creates standards-compliant STIX 2.1 JSON bundles with Identity, Attack Pattern (MITRE ATT&CK),
Indicator, and Relationship SDOs.
"""

import time
import uuid
from typing import Dict, List, Any

STIX_SPEC_VERSION = "2.1"

def generate_stix_bundle(indicators: List[Dict[str, Any]], bundle_name: str = "ONEWORLD Cyber Threat Intelligence") -> Dict[str, Any]:
    """Generates an OASIS STIX 2.1 bundle containing SDOs and SROs."""
    now_iso = time.strftime('%Y-%m-%dT%H:%M:%S.000Z', time.gmtime())
    bundle_id = f"bundle--{str(uuid.uuid4())}"

    # 1. Identity SDO (ONEWORLD Organization)
    identity_id = f"identity--{str(uuid.uuid4())}"
    identity_sdo = {
        "type": "identity",
        "spec_version": STIX_SPEC_VERSION,
        "id": identity_id,
        "created": now_iso,
        "modified": now_iso,
        "name": "ONEWORLD Cyber & Community Defense Network",
        "identity_class": "organization",
        "sectors": ["non-profit", "public-safety", "technology"],
        "description": "Collaborative fraud and threat intelligence nexus."
    }

    # 2. Attack Pattern SDO (MITRE ATT&CK T1566.002 Spearphishing Link)
    attack_pattern_id = f"attack-pattern--{str(uuid.uuid4())}"
    attack_pattern_sdo = {
        "type": "attack-pattern",
        "spec_version": STIX_SPEC_VERSION,
        "id": attack_pattern_id,
        "created": now_iso,
        "modified": now_iso,
        "name": "Spearphishing Link (MITRE ATT&CK T1566.002)",
        "description": "Adversaries send spearphishing messages with a link directed at individual citizens or SMEs.",
        "external_references": [
            {
                "source_name": "mitre-attack",
                "external_id": "T1566.002",
                "url": "https://attack.mitre.org/techniques/T1566/002/"
            }
        ]
    }

    objects = [identity_sdo, attack_pattern_sdo]

    for item in indicators:
        val = item.get('value', '').replace('[.]', '.')
        itype = item.get('type', 'url')

        stix_pattern = f"[url:value = '{val}']"
        if itype == 'ip':
            stix_pattern = f"[ipv4-addr:value = '{val}']"
        elif itype == 'hash':
            stix_pattern = f"[file:hashes.'SHA-256' = '{val}']"

        ind_id = f"indicator--{str(uuid.uuid4())}"
        indicator_sdo = {
            "type": "indicator",
            "spec_version": STIX_SPEC_VERSION,
            "id": ind_id,
            "created": now_iso,
            "modified": now_iso,
            "name": f"Defanged {itype.upper()} Indicator: {item.get('value')}",
            "description": f"Observed via {item.get('sourceModule', 'collectivedefense')} with {item.get('occurrences', 1)} sightings.",
            "indicator_types": ["malicious-activity"],
            "pattern": stix_pattern,
            "pattern_type": "stix",
            "valid_from": now_iso,
            "created_by_ref": identity_id
        }
        objects.append(indicator_sdo)

        # Relationship SRO (Indicator indicates Attack Pattern)
        rel_id = f"relationship--{str(uuid.uuid4())}"
        rel_sro = {
            "type": "relationship",
            "spec_version": STIX_SPEC_VERSION,
            "id": rel_id,
            "created": now_iso,
            "modified": now_iso,
            "relationship_type": "indicates",
            "source_ref": ind_id,
            "target_ref": attack_pattern_id
        }
        objects.append(rel_sro)

    return {
        "type": "bundle",
        "id": bundle_id,
        "name": bundle_name,
        "spec_version": STIX_SPEC_VERSION,
        "objects": objects
    }

def validate_stix_bundle(bundle: Dict[str, Any]) -> Dict[str, Any]:
    """Validates that a STIX bundle meets the OASIS STIX 2.1 specification requirements."""
    if not isinstance(bundle, dict):
        return {'valid': False, 'errors': ['Bundle must be a JSON object']}
    
    errors = []
    if bundle.get('type') != 'bundle':
        errors.append("Bundle root type must be 'bundle'")
    if not bundle.get('id', '').startswith('bundle--'):
        errors.append("Bundle ID must start with 'bundle--'")
    if 'objects' not in bundle or not isinstance(bundle['objects'], list):
        errors.append("Bundle must contain an 'objects' list")
    
    for idx, obj in enumerate(bundle.get('objects', [])):
        if 'type' not in obj:
            errors.append(f"Object at index {idx} missing 'type'")
        if 'id' not in obj or not obj['id'].startswith(f"{obj.get('type', '')}--"):
            errors.append(f"Object at index {idx} has invalid ID prefix")
        if obj.get('spec_version') != STIX_SPEC_VERSION:
            errors.append(f"Object at index {idx} invalid spec_version (expected {STIX_SPEC_VERSION})")

    return {
        'valid': len(errors) == 0,
        'objectCount': len(bundle.get('objects', [])),
        'errors': errors
    }
