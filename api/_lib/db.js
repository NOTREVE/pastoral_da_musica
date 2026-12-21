// Shared Turso HTTP Pipeline client & schema bootstrap
// Runs exclusively on the Vercel server; secrets stay in Environment Variables.

const { hashPassword, encryptPassword } = require('./auth');

function getTursoConfig() {
  const dbUrl = (process.env.TURSO_DB_URL || '').trim().replace(/\/+$/, '');
  const authToken = (process.env.TURSO_AUTH_TOKEN || '').trim();
  const missing = [];
  if (!dbUrl) missing.push('TURSO_DB_URL');
  if (!authToken) missing.push('TURSO_AUTH_TOKEN');
  if (missing.length > 0) {
    throw new Error(`Variável não carregada na Vercel: ${missing.join(' e ')}. Confira o nome em Settings → Environment Variables e faça um Redeploy.`);
  }
  return { dbUrl, authToken };
}

async function executePipeline(statements) {
  const { dbUrl, authToken } = getTursoConfig();

  const requests = statements.map(s => {
    if (typeof s === 'string') {
      return { type: 'execute', stmt: { sql: s } };
    }
    return {
      type: 'execute',
      stmt: {
        sql: s.sql,
        args: (s.args || []).map(arg => {
          if (arg === null || arg === undefined) return { type: 'null' };
          if (typeof arg === 'number') return { type: 'integer', value: String(arg) };
          return { type: 'text', value: String(arg) };
        })
      }
    };
  });

  requests.push({ type: 'close' });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const res = await fetch(`${dbUrl}/v2/pipeline`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ requests }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`Erro Turso HTTP: ${res.status}`);
    }

    const json = await res.json();
    const results = json.results || [];
    for (const r of results) {
      if (r && r.type === 'error') {
        throw new Error(r.error?.message || 'Erro ao executar comando no Turso.');
      }
    }
    return results;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

function parseRows(resultObj) {
  if (!resultObj || !resultObj.response || !resultObj.response.result) return [];
  const { cols, rows } = resultObj.response.result;
  return rows.map(row => {
    const obj = {};
    cols.forEach((col, idx) => {
      const cell = row[idx];
      obj[col.name] = cell ? cell.value : null;
    });
    return obj;
  });
}

let schemaInitialized = false;

async function ensureDatabaseSchema() {
  if (schemaInitialized) return;

  await executePipeline([
    `CREATE TABLE IF NOT EXISTS songs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      artist TEXT,
      originalKey TEXT,
      currentKey TEXT,
      momentoMissa TEXT,
      tempoLiturgico TEXT,
      bpm TEXT,
      capo TEXT,
      notes TEXT,
      content TEXT,
      partituras TEXT,
      updated_at INTEGER
    );`,
    `CREATE TABLE IF NOT EXISTS escalas (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      date TEXT,
      time TEXT,
      tempoLiturgico TEXT,
      notes TEXT,
      songs TEXT,
      completed INTEGER DEFAULT 0,
      updated_at INTEGER
    );`,
    `CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      name TEXT,
      role TEXT NOT NULL,
      passwordHash TEXT NOT NULL,
      encryptedPassword TEXT,
      active INTEGER DEFAULT 1,
      created_at INTEGER,
      updated_at INTEGER
    );`,
    `CREATE TABLE IF NOT EXISTS login_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      username TEXT NOT NULL,
      name TEXT,
      role TEXT NOT NULL,
      logged_at INTEGER NOT NULL
    );`,
    `CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );`,
    `CREATE TABLE IF NOT EXISTS push_subscriptions (
      endpoint TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      subscription_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );`
  ]);

  // Migrate existing tables if new columns weren't present yet
  const [userColRes, songColRes, escalaColRes] = await executePipeline([
    `PRAGMA table_info(users);`,
    `PRAGMA table_info(songs);`,
    `PRAGMA table_info(escalas);`
  ]);
  const userCols = parseRows(userColRes);
  if (userCols.length > 0 && !userCols.some(c => c.name === 'encryptedPassword')) {
    await executePipeline([`ALTER TABLE users ADD COLUMN encryptedPassword TEXT;`]);
  }
  const songCols = parseRows(songColRes);
  if (songCols.length > 0 && !songCols.some(c => c.name === 'partituras')) {
    await executePipeline([`ALTER TABLE songs ADD COLUMN partituras TEXT;`]);
  }
  const escalaCols = parseRows(escalaColRes);
  if (escalaCols.length > 0 && !escalaCols.some(c => c.name === 'completed')) {
    await executePipeline([`ALTER TABLE escalas ADD COLUMN completed INTEGER DEFAULT 0;`]);
  }

  // Bootstrap initial ADM account if none exists yet
  const admRes = await executePipeline([
    { sql: `SELECT id FROM users WHERE role = 'adm' LIMIT 1;` }
  ]);
  const admRows = parseRows(admRes[0]);

  if (admRows.length === 0) {
    const defaultUser = (process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
    const configuredPass = (process.env.ADMIN_PASSWORD || '').trim();
    const isProduction = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');

    if (!configuredPass && isProduction) {
      throw new Error('ADMIN_PASSWORD não configurado. Defina a senha inicial do ADM nas variáveis de ambiente antes de criar o primeiro usuário.');
    }

    const defaultPass = configuredPass || 'Ejc@2026';
    if (!configuredPass) {
      console.warn('ADMIN_PASSWORD não definido: usando senha padrão apenas em ambiente local. Troque-a antes de publicar.');
    }

    const now = Date.now();
    const admHash = hashPassword(defaultPass);
    const admEnc = encryptPassword(defaultPass);

    await executePipeline([
      {
        sql: `INSERT OR IGNORE INTO users (id, username, name, role, passwordHash, encryptedPassword, active, created_at, updated_at)
              VALUES (?, ?, ?, 'adm', ?, ?, 1, ?, ?);`,
        args: ['user-adm-1', defaultUser, 'Administrador EJC', admHash, admEnc, now, now]
      }
    ]);
  }

  schemaInitialized = true;
}

module.exports = {
  executePipeline,
  parseRows,
  ensureDatabaseSchema
};
