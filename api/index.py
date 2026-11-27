"""
Vercel Serverless Function Entry Point for ONEWORLD Python Defense Backend
Directly exposes ASGI app for Vercel Python runtime.
"""

import sys
import os

# Add parent directory to sys.path so backend modules are imported reliably
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.app import app

# Export ASGI app as handler
handler = app
