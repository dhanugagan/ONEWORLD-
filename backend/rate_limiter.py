"""
ONEWORLD Security Engine - Python In-Memory Sliding Window Rate Limiter
Prevents denial-of-service, brute force, and automated scraping across API routes.
"""

import time
from typing import Dict, List

class SlidingWindowRateLimiter:
    def __init__(self, window_seconds: int = 60, max_requests: int = 120):
        self.window_seconds = window_seconds
        self.max_requests = max_requests
        self.clients: Dict[str, List[float]] = {}

    def is_allowed(self, client_ip: str) -> bool:
        now = time.time()
        cutoff = now - self.window_seconds

        if client_ip not in self.clients:
            self.clients[client_ip] = [now]
            return True

        # Purge older timestamps
        self.clients[client_ip] = [t for t in self.clients[client_ip] if t > cutoff]

        if len(self.clients[client_ip]) >= self.max_requests:
            return False

        self.clients[client_ip].append(now)
        return True

    def reset(self):
        self.clients.clear()
