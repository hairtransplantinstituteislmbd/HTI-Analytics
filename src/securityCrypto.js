// src/securityCrypto.js
// Client-side Web Crypto utilities (SHA-256 + PBKDF2 + AES-256-GCM)
// Keeps private login metadata encrypted at rest in Firestore and zero secrets in JS bundles.

const GATE_HASH_PREFIX = 'HTI_GATE_V1:';
const USER_HASH_PREFIX = 'HTI_USER_V1:';
const PBKDF2_ITERATIONS = 100000;

function getSubtleCrypto() {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    throw new Error('Secure browser cryptography is unavailable.');
  }
  return window.crypto;
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}

function base64ToBytes(b64) {
  const binary = window.atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function sha256Hex(input) {
  const cryptoObj = getSubtleCrypto();
  const data = new TextEncoder().encode(String(input || ''));
  const digest = await cryptoObj.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function hashGatePasscode(passcode) {
  return sha256Hex(`${GATE_HASH_PREFIX}${String(passcode || '').trim()}`);
}

export async function hashAdminUsername(username) {
  const cleaned = String(username || '').trim().toLowerCase();
  if (!cleaned) return '';
  return sha256Hex(`${USER_HASH_PREFIX}${cleaned}`);
}

async function deriveAesKey(passcode, saltBytes, usages) {
  const cryptoObj = getSubtleCrypto();
  const baseKey = await cryptoObj.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(passcode || '').trim()),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return cryptoObj.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    usages
  );
}

export async function encryptTextWithPasscode(plainText, passcode) {
  const cryptoObj = getSubtleCrypto();
  const saltBytes = cryptoObj.getRandomValues(new Uint8Array(16));
  const ivBytes = cryptoObj.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passcode, saltBytes, ['encrypt']);
  const encoded = new TextEncoder().encode(String(plainText || ''));
  const cipherBuffer = await cryptoObj.subtle.encrypt(
    { name: 'AES-GCM', iv: ivBytes },
    key,
    encoded
  );
  return {
    encEmail: bytesToBase64(new Uint8Array(cipherBuffer)),
    encIv: bytesToBase64(ivBytes),
    encSalt: bytesToBase64(saltBytes),
  };
}

export async function decryptTextWithPasscode(encEmail, encIv, encSalt, passcode) {
  if (!encEmail || !encIv || !encSalt || !passcode) return '';
  const cryptoObj = getSubtleCrypto();
  const saltBytes = base64ToBytes(encSalt);
  const ivBytes = base64ToBytes(encIv);
  const cipherBytes = base64ToBytes(encEmail);
  const key = await deriveAesKey(passcode, saltBytes, ['decrypt']);
  const plainBuffer = await cryptoObj.subtle.decrypt(
    { name: 'AES-GCM', iv: ivBytes },
    key,
    cipherBytes
  );
  return new TextDecoder().decode(plainBuffer);
}
