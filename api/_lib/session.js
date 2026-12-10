// Request session validation & JSON body parser

const { executePipeline, parseRows, ensureDatabaseSchema } = require('./db');
const { decodeAndVerifyToken, extractBearerToken } = require('./auth');

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch (e) {
      return {};
    }
  }
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

async function authenticateRequest(req, allowedRoles = ['coord', 'adm']) {
  await ensureDatabaseSchema();

  const token = extractBearerToken(req);
  if (!token) {
    return { errorStatus: 401, error: 'Autenticação necessária. Faça login primeiro.' };
  }

  const decoded = decodeAndVerifyToken(token);
  if (!decoded) {
    return { errorStatus: 401, error: 'Sessão expirada ou inválida. Entre novamente.' };
  }

  const userRes = await executePipeline([
    {
      sql: `SELECT id, username, name, role, active FROM users WHERE id = ? LIMIT 1;`,
      args: [decoded.sub]
    }
  ]);
  const rows = parseRows(userRes[0]);
  if (rows.length === 0) {
    return { errorStatus: 401, error: 'Usuário não encontrado.' };
  }

  const user = rows[0];
  if (Number(user.active) !== 1) {
    return { errorStatus: 403, error: 'Este usuário foi desativado pelo administrador.' };
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return { errorStatus: 403, error: 'Você não tem permissão para realizar esta ação.' };
  }

  return {
    expiresAt: decoded.exp,
    user: {
      id: user.id,
      username: user.username,
      name: user.name || user.username,
      role: user.role
    }
  };
}

module.exports = {
  readJsonBody,
  authenticateRequest
};
