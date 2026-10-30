import hashlib
import hmac
import secrets
from datetime import datetime, timedelta, timezone
from typing import Tuple, Optional

# Security utilities using Python standard library (FIPS-compliant PBKDF2-HMAC-SHA256)
ITERATIONS = 100_000

def hash_password(password: str, salt: Optional[str] = None) -> Tuple[str, str]:
    """
    Hash a password using PBKDF2-HMAC-SHA256 with 100,000 iterations and a cryptographically secure salt.
    Returns (hashed_hex, salt_hex).
    """
    if not salt:
        salt = secrets.token_hex(16)
    salt_bytes = bytes.fromhex(salt)
    key = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt_bytes,
        ITERATIONS
    )
    return key.hex(), salt

def verify_password(password: str, hashed_password: str, salt: str) -> bool:
    """
    Verify password against hashed value and salt using constant-time comparison.
    """
    try:
        salt_bytes = bytes.fromhex(salt)
        key = hashlib.pbkdf2_hmac(
            'sha256',
            password.encode('utf-8'),
            salt_bytes,
            ITERATIONS
        )
        return hmac.compare_digest(key.hex(), hashed_password)
    except Exception:
        return False

def generate_token(nbytes: int = 32) -> str:
    """Generate a cryptographically secure URL-safe token."""
    return secrets.token_urlsafe(nbytes)

def generate_reset_token_expiry(hours: int = 2) -> datetime:
    """Generate an expiration timestamp for password reset."""
    return datetime.now(timezone.utc) + timedelta(hours=hours)

