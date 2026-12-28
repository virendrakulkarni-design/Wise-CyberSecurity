const crypto = require('node:crypto');
const https = require('node:https');
const jwt = require('jsonwebtoken');

function badEcb(key) {
  // ruleid: wise-cybersecurity.aes-ecb-mode-js
  return crypto.createCipheriv('aes-256-ecb', key, null);
}

function badStaticIv(key) {
  // ruleid: wise-cybersecurity.static-iv-nonce-js
  const iv = Buffer.alloc(12, 0);
  return crypto.createCipheriv('aes-256-gcm', key, iv);
}

function badStringIv(key) {
  // ruleid: wise-cybersecurity.static-iv-nonce-js
  return crypto.createCipheriv('aes-256-gcm', key, Buffer.from('static123456'));
}

function badRawStringIv(key) {
  // ruleid: wise-cybersecurity.static-iv-nonce-js
  return crypto.createCipheriv('aes-256-gcm', key, 'static123456');
}

function okRandomIv(key) {
  // ok: wise-cybersecurity.static-iv-nonce-js
  const iv = crypto.randomBytes(12);
  // ok: wise-cybersecurity.aes-ecb-mode-js
  return crypto.createCipheriv('aes-256-gcm', key, iv);
}

function badHash(pw) {
  // ruleid: wise-cybersecurity.weak-password-hash-js
  return crypto.createHash('md5').update(pw).digest('hex');
}

function badTls() {
  // ruleid: wise-cybersecurity.tls-verify-disabled-js
  return new https.Agent({ rejectUnauthorized: false });
}

function badJwt(tok, pubKey) {
  // ruleid: wise-cybersecurity.jwt-unverified-or-unpinned-js
  return jwt.verify(tok, pubKey);
}

function okJwt(tok, pubKey) {
  // ok: wise-cybersecurity.jwt-unverified-or-unpinned-js
  return jwt.verify(tok, pubKey, { algorithms: ['ES256'], audience: 'api.myapp.com' });
}

function badHmac(sig, expected) {
  // ruleid: wise-cybersecurity.non-constant-time-hmac-js
  return sig === expected;
}

function okHmac(sigBuf, expectedBuf) {
  // ok: wise-cybersecurity.non-constant-time-hmac-js
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}
