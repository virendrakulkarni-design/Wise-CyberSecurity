import hashlib, hmac, requests, jwt
from Crypto.Cipher import AES
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def bad_ecb(key):
    # ruleid: wise-cybersecurity.aes-ecb-mode-py
    return AES.new(key, AES.MODE_ECB)

def bad_static_iv(key, data):
    # ruleid: wise-cybersecurity.static-iv-nonce-py
    nonce = b"\x00" * 12
    return AESGCM(key).encrypt(nonce, data, None)

def bad_hash(pw):
    # ruleid: wise-cybersecurity.weak-password-hash-py
    return hashlib.md5(pw).hexdigest()

def bad_tls(url):
    # ruleid: wise-cybersecurity.tls-verify-disabled-py
    return requests.get(url, verify=False)

def ok_tls(url):
    # ok: wise-cybersecurity.tls-verify-disabled-py
    return requests.get(url, timeout=5)

def bad_jwt(tok):
    # ruleid: wise-cybersecurity.jwt-unverified-or-unpinned-py
    return jwt.decode(tok, options={"verify_signature": False})

def ok_jwt(tok, pub):
    # ok: wise-cybersecurity.jwt-unverified-or-unpinned-py
    return jwt.decode(tok, pub, algorithms=["ES256"], audience="api.myapp.com")

def bad_hmac(sig, expected):
    # ruleid: wise-cybersecurity.non-constant-time-hmac-py
    return sig == expected

def ok_hmac(sig, expected):
    # ok: wise-cybersecurity.non-constant-time-hmac-py
    return hmac.compare_digest(sig, expected)
