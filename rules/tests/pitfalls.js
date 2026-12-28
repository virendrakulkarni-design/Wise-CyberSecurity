const crypto = require('node:crypto');
const https = require('node:https');
const jwt = require('jsonwebtoken');

function badEcb(key, pt) {
  // ruleid: wise-cybersecurity.aes-ecb-mode
  return crypto.createCipheriv('aes-256-ecb', key, null);
}

function badStaticIv(key) {
  // ruleid: wise-cybersecurity.static-iv-nonce
  const iv = Buffer.alloc(12, 0);
  return crypto.createCipheriv('aes-256-gcm', key, iv);
}

function okRandomIv(key) {
  // ok: wise-cybersecurity.static-iv-nonce
  const iv = crypto.randomBytes(12);
  // ok: wise-cybersecurity.aes-ecb-mode
  return crypto.createCipheriv('aes-256-gcm', key, iv);
}

function badHash(pw) {
  // ruleid: wise-cybersecurity.weak-password-hash
  return crypto.createHash('md5').update(pw).digest('hex');
}

function badTls() {
  // ruleid: wise-cybersecurity.tls-verify-disabled
  return new https.Agent({ rejectUnauthorized: false });
}

function badJwt(tok, pubKey) {
  // ruleid: wise-cybersecurity.jwt-unverified-or-unpinned
  return jwt.verify(tok, pubKey);
}

function okJwt(tok, pubKey) {
  // ok: wise-cybersecurity.jwt-unverified-or-unpinned
  return jwt.verify(tok, pubKey, { algorithms: ['ES256'], audience: 'api.myapp.com' });
}

function badHmac(sig, expected) {
  // ruleid: wise-cybersecurity.non-constant-time-hmac
  return sig === expected;
}

function okHmac(sigBuf, expectedBuf) {
  // ok: wise-cybersecurity.non-constant-time-hmac
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}
