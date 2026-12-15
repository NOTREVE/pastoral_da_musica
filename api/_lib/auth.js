// Authentication helpers: scrypt password hashing & HMAC-SHA256 session tokens

const crypto = require('crypto');

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days (ADM)
const COORD_SESSION_TTL_MS = 30 * 60 * 1000; // 30 minutes (Coord)

function getSigningSecret() {
  const configured = (process.env.AUTH_SECRET || '').trim();
  if (configured) return configured;

  // Fallback derivado do token do Turso (continua secreto), mas nunca use o
  // literal público abaixo em produção: ele permitiria forjar sessões.
  const tursoSeed = (process.env.TURSO_AUTH_TOKEN || '').trim();
  if (tursoSeed) {
    return crypto.createHash('sha256').update('ejc-session-key:' + tursoSeed).digest('hex');
  }

  if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
    throw new Error('AUTH_SECRET não configurado. Defina uma chave secreta nas variáveis de ambiente.');
  }

  return crypto.createHash('sha256').update('ejc-dev-only-secret').digest('hex');
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, originalHex] = parts;
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  const originalBuf = Buffer.from(originalHex, 'hex');
  if (derivedBuf.length !== originalBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

function getVaultKey() {
  return crypto.createHash('sha256').update('ejc-pw-vault:' + getSigningSecret()).digest();
}

function encryptPassword(plainPassword) {
  if (!plainPassword) return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getVaultKey(), iv);
  const encrypted = Buffer.concat([cipher.update(String(plainPassword), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `aes256gcm:${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

function decryptPassword(payload) {
  if (!payload || typeof payload !== 'string') return null;
  const parts = payload.split(':');
  if (parts.length !== 4 || parts[0] !== 'aes256gcm') return null;
  try {
    const [, ivHex, tagHex, dataHex] = parts;
    const decipher = crypto.createDecipheriv('aes-256-gcm', getVaultKey(), Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    const decrypted = Buffer.concat([decipher.update(Buffer.from(dataHex, 'hex')), decipher.final()]);
    return decrypted.toString('utf8');
  } catch (e) {
    return null;
  }
}

function toBase64Url(strOrBuf) {
  return Buffer.from(strOrBuf)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(b64u) {
  let b64 = b64u.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  return Buffer.from(b64, 'base64').toString('utf8');
}

function signSessionToken(user) {
  const ttlMs = user.role === 'coord' ? COORD_SESSION_TTL_MS : SESSION_TTL_MS;
  const payload = {
    sub: user.id,
    username: user.username,
    role: user.role,
    exp: Date.now() + ttlMs
  };
  const encodedPayload = toBase64Url(JSON.stringify(payload));
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest();
  return `${encodedPayload}.${toBase64Url(sig)}`;
}

function decodeAndVerifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, sigPart] = parts;
  const expectedSig = toBase64Url(
    crypto.createHmac('sha256', getSigningSecret()).update(encodedPayload).digest()
  );

  const a = Buffer.from(sigPart);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(fromBase64Url(encodedPayload));
    if (!payload || !payload.sub || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch (e) {
    return null;
  }
}

function extractBearerToken(req) {
  const header = req.headers && (req.headers.authorization || req.headers.Authorization);
  if (!header || typeof header !== 'string') return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

function setCorsHeaders(req, res) {
  // CORS restrito: mesmo origin não precisa de cabeçalho; origens externas
  // só são liberadas se estiverem em APP_ORIGIN, forem previews da Vercel
  // ou localhost (desenvolvimento).
  if (!req || !res || typeof res.setHeader !== 'function') return;

  const rawOrigin = req.headers && (req.headers.origin || req.headers.Origin);
  const origin = typeof rawOrigin === 'string' ? rawOrigin.trim() : '';
  if (!origin) return;

  const configured = (process.env.APP_ORIGIN || '')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);

  const isAllowed =
    configured.includes(origin) ||
    /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);

  if (!isAllowed) return;

  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

module.exports = {
  hashPassword,
  verifyPassword,
  encryptPassword,
  decryptPassword,
  signSessionToken,
  decodeAndVerifyToken,
  extractBearerToken,
  setCorsHeaders
};
