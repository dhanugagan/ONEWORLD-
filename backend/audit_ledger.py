"""
ONEWORLD Security Engine - Cryptographic Hash Chain Audit Ledger
Each audit event contains a SHA-256 hash calculated over the prior block's hash,
ensuring tamper-evident integrity for all governance actions.
"""

import hashlib
import time
import uuid
from typing import List, Dict, Any, Optional

GENESIS_HASH = "0000000000000000000000000000000000000000000000000000000000000000"

class AuditLedger:
    def __init__(self):
        self.chain: List[Dict[str, Any]] = []
        self.append_event(
            actor="SYSTEM_INIT",
            actor_role="admin",
            action="GENESIS_SECURITY_LEDGER",
            target_type="System",
            target_id="one-world-core",
            details="Cryptographic SHA-256 audit ledger initialized."
        )

    def append_event(
        self,
        actor: str,
        actor_role: str,
        action: str,
        target_type: str,
        target_id: str,
        details: str
    ) -> Dict[str, Any]:
        """Appends a new event cryptographically linked to the previous block hash."""
        prev_hash = self.chain[-1]['hash'] if self.chain else GENESIS_HASH
        timestamp = int(time.time() * 1000)
        event_id = str(uuid.uuid4())

        block_data = f"{prev_hash}:{timestamp}:{actor}:{actor_role}:{action}:{target_type}:{target_id}:{details}"
        block_hash = hashlib.sha256(block_data.encode('utf-8')).hexdigest()

        event = {
            'id': event_id,
            'index': len(self.chain),
            'timestamp': timestamp,
            'actor': actor,
            'actorRole': actor_role,
            'action': action,
            'targetType': target_type,
            'targetId': target_id,
            'details': details,
            'prevHash': prev_hash,
            'hash': block_hash
        }
        self.chain.append(event)
        return event

    def verify_integrity(self) -> Dict[str, Any]:
        """Verifies mathematical validity of every link in the ledger chain."""
        if not self.chain:
            return {'valid': True, 'eventsVerified': 0}

        for idx, event in enumerate(self.chain):
            expected_prev = GENESIS_HASH if idx == 0 else self.chain[idx - 1]['hash']
            if event['prevHash'] != expected_prev:
                return {
                    'valid': False,
                    'corruptedIndex': idx,
                    'reason': f"Broken previous hash link at index {idx}"
                }

            block_data = f"{event['prevHash']}:{event['timestamp']}:{event['actor']}:{event['actorRole']}:{event['action']}:{event['targetType']}:{event['targetId']}:{event['details']}"
            computed_hash = hashlib.sha256(block_data.encode('utf-8')).hexdigest()

            if computed_hash != event['hash']:
                return {
                    'valid': False,
                    'corruptedIndex': idx,
                    'reason': f"Hash recalculation mismatch at index {idx}"
                }

        return {'valid': True, 'eventsVerified': len(self.chain)}

    def get_events(self, limit: int = 100) -> List[Dict[str, Any]]:
        return list(reversed(self.chain[-limit:]))

audit_ledger = AuditLedger()
