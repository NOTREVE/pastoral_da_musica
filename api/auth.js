// Vercel API: /api/auth
// GET  -> Verify current token & return user profile
// POST -> login OR changePassword / updateProfile

const { executePipeline, parseRows, ensureDatabaseSchema } = require('./_lib/db');
const { hashPassword, verifyPassword, encryptPassword, signSessionToken, decodeAndVerifyToken, setCorsHeaders } = require('./_lib/auth');
const { readJsonBody, authenticateRequest } = require('./_lib/session');
const { sendAdmLoginPushNotification } = require('./_lib/push');

// Limite simples de tentativas de login (por instância da função serverless).
// Protege contra força bruta sem depender de tabela extra no banco.
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 8;
const loginAttempts = new Map();

function getClientIp(req) {
  const forwarded = req.headers && (req.headers['x-forwarded-for'] || req.headers['X-Forwarded-For']);
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function isLoginBlocked(key) {
  const entry = loginAttempts.get(key);
  if (!entry) return false;
  if (Date.now() - entry.firstAt > LOGIN_WINDOW_MS) {
    loginAttempts.delete(key);
    return false;
  }
  return entry.count >= LOGIN_MAX_ATTEMPTS;
}

function registerLoginFailure(key) {
  if (loginAttempts.size > 5000) {
    const now = Date.now();
    for (const [entryKey, entry] of loginAttempts) {
      if (now - entry.firstAt > LOGIN_WINDOW_MS) loginAttempts.delete(entryKey);
    }
    if (loginAttempts.size > 5000) loginAttempts.clear();
  }

  const entry = loginAttempts.get(key);
  if (!entry || Date.now() - entry.firstAt > LOGIN_WINDOW_MS) {
    loginAttempts.set(key, { count: 1, firstAt: Date.now() });
    return;
  }
  entry.count += 1;
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    await ensureDatabaseSchema();

    if (req.method === 'GET') {
      const auth = await authenticateRequest(req, ['coord', 'adm']);
      if (auth.error) {
        return res.status(auth.errorStatus).json({ authenticated: false, error: auth.error });
      }
      return res.status(200).json({ authenticated: true, user: auth.user, expiresAt: auth.expiresAt });
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const action = body.action || 'login';

      if (action === 'login') {
        const username = String(body.username || '').trim().toLowerCase();
        const password = String(body.password || '');

        if (!username || !password) {
          return res.status(400).json({ error: 'Informe usuário e senha.' });
        }

        const rateKey = `${getClientIp(req)}|${username}`;
        if (isLoginBlocked(rateKey)) {
          res.setHeader('Retry-After', '900');
          return res.status(429).json({ error: 'Muitas tentativas de login. Aguarde alguns minutos e tente novamente.' });
        }

        const userRes = await executePipeline([
          {
            sql: `SELECT id, username, name, role, passwordHash, encryptedPassword, active FROM users WHERE lower(username) = ? LIMIT 1;`,
            args: [username]
          }
        ]);
        const rows = parseRows(userRes[0]);

        if (rows.length === 0) {
          registerLoginFailure(rateKey);
          return res.status(401).json({ error: 'Usuário ou senha incorretos.' });
        }

        const dbUser = rows[0];
        if (Number(dbUser.active) !== 1) {
          return res.status(403).json({ error: 'Este acesso foi desativado pelo administrador.' });
        }

        const ok = verifyPassword(password, dbUser.passwordHash);
        if (!ok) {
          registerLoginFailure(rateKey);
          return res.status(401).json({ error: 'Usuário ou senha incorretos.' });
        }

        loginAttempts.delete(rateKey);

        // Backfill encryptedPassword for legacy rows on successful login
        if (!dbUser.encryptedPassword) {
          const enc = encryptPassword(password);
          if (enc) {
            await executePipeline([
              { sql: `UPDATE users SET encryptedPassword = ? WHERE id = ?;`, args: [enc, dbUser.id] }
            ]).catch(() => {});
          }
        }

        const user = {
          id: dbUser.id,
          username: dbUser.username,
          name: dbUser.name || dbUser.username,
          role: dbUser.role
        };
        const token = signSessionToken(user);

        // Register login event for ADM notifications
        const now = Date.now();
        const logId = 'log-' + now + '-' + Math.random().toString(36).slice(2, 6);
        await executePipeline([
          {
            sql: `INSERT INTO login_logs (id, user_id, username, name, role, logged_at) VALUES (?, ?, ?, ?, ?, ?);`,
            args: [logId, dbUser.id, dbUser.username, dbUser.name || dbUser.username, dbUser.role, now]
          }
        ]).catch(() => {});

        await sendAdmLoginPushNotification({
          username: dbUser.username,
          name: dbUser.name || dbUser.username,
          role: dbUser.role,
          loggedAt: now
        }).catch(() => {});

        const decoded = decodeAndVerifyToken(token);
        return res.status(200).json({ ok: true, token, user, expiresAt: decoded ? decoded.exp : null });
      }

      if (action === 'changeOwnCredentials') {
        const auth = await authenticateRequest(req, ['coord', 'adm']);
        if (auth.error) {
          return res.status(auth.errorStatus).json({ error: auth.error });
        }

        const currentPassword = String(body.currentPassword || '');
        const newPassword = String(body.newPassword || '');
        const newUsernameRaw = body.newUsername !== undefined ? String(body.newUsername).trim().toLowerCase() : null;
        const newNameRaw = body.newName !== undefined ? String(body.newName).trim() : null;

        if (!currentPassword) {
          return res.status(400).json({ error: 'Informe sua senha atual para confirmar.' });
        }

        const userRes = await executePipeline([
          { sql: `SELECT id, username, name, role, passwordHash, encryptedPassword FROM users WHERE id = ? LIMIT 1;`, args: [auth.user.id] }
        ]);
        const rows = parseRows(userRes[0]);
        if (rows.length === 0 || !verifyPassword(currentPassword, rows[0].passwordHash)) {
          return res.status(401).json({ error: 'Senha atual incorreta.' });
        }

        const dbUser = rows[0];
        let nextUsername = dbUser.username;
        if (newUsernameRaw && newUsernameRaw !== dbUser.username) {
          if (newUsernameRaw.length < 3 || !/^[a-z0-9._-]+$/.test(newUsernameRaw)) {
            return res.status(400).json({ error: 'O usuário deve ter ao menos 3 caracteres (letras, números, . _ -).' });
          }
          const dupCheck = await executePipeline([
            { sql: `SELECT id FROM users WHERE lower(username) = ? AND id != ? LIMIT 1;`, args: [newUsernameRaw, auth.user.id] }
          ]);
          if (parseRows(dupCheck[0]).length > 0) {
            return res.status(409).json({ error: 'Já existe outro usuário com esse login.' });
          }
          nextUsername = newUsernameRaw;
        }

        const nextName = newNameRaw && newNameRaw.length > 0 ? newNameRaw : dbUser.name;
        let nextHash = dbUser.passwordHash;
        let nextEnc = dbUser.encryptedPassword || encryptPassword(currentPassword);
        if (newPassword) {
          if (newPassword.length < 4) {
            return res.status(400).json({ error: 'A nova senha deve ter pelo menos 4 caracteres.' });
          }
          nextHash = hashPassword(newPassword);
          nextEnc = encryptPassword(newPassword);
        }

        const now = Date.now();
        await executePipeline([
          {
            sql: `UPDATE users SET username = ?, name = ?, passwordHash = ?, encryptedPassword = ?, updated_at = ? WHERE id = ?;`,
            args: [nextUsername, nextName, nextHash, nextEnc, now, auth.user.id]
          }
        ]);

        const updatedUser = {
          id: auth.user.id,
          username: nextUsername,
          name: nextName,
          role: dbUser.role
        };
        const token = signSessionToken(updatedUser);
        const decoded = decodeAndVerifyToken(token);

        return res.status(200).json({ ok: true, token, user: updatedUser, expiresAt: decoded ? decoded.exp : null });
      }

      return res.status(400).json({ error: 'Ação inválida.' });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Auth API error:', err);
    return res.status(500).json({ error: err.message || 'Erro interno de autenticação.' });
  }
};
