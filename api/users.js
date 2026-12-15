// Vercel API: /api/users
// Strictly ADM-only management of Coord / ADM accounts

const { executePipeline, parseRows, ensureDatabaseSchema } = require('./_lib/db');
const { hashPassword, encryptPassword, decryptPassword, setCorsHeaders } = require('./_lib/auth');
const { readJsonBody, authenticateRequest } = require('./_lib/session');

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    await ensureDatabaseSchema();

    // Only ADM can access user management
    const auth = await authenticateRequest(req, ['adm']);
    if (auth.error) {
      return res.status(auth.errorStatus).json({ error: auth.error });
    }

    if (req.method === 'GET') {
      if (req.query && req.query.logs === '1') {
        const logsRes = await executePipeline([
          { sql: `SELECT id, user_id, username, name, role, logged_at FROM login_logs ORDER BY logged_at DESC LIMIT 50;` }
        ]);
        const logs = parseRows(logsRes[0]).map(l => ({
          id: l.id,
          user_id: l.user_id,
          username: l.username,
          name: l.name || l.username,
          role: l.role,
          logged_at: Number(l.logged_at)
        }));
        return res.status(200).json({ ok: true, logs });
      }

      if (req.query && req.query.reveal === '1' && req.query.id) {
        const targetId = String(req.query.id).trim();
        const detailRes = await executePipeline([
          {
            sql: `SELECT id, username, name, role, active, encryptedPassword FROM users WHERE id = ? LIMIT 1;`,
            args: [targetId]
          }
        ]);
        const detailRows = parseRows(detailRes[0]);
        if (detailRows.length === 0) {
          return res.status(404).json({ error: 'Usuário não encontrado.' });
        }
        const u = detailRows[0];
        const plainPassword = decryptPassword(u.encryptedPassword);
        return res.status(200).json({
          ok: true,
          user: {
            id: u.id,
            username: u.username,
            name: u.name || u.username,
            role: u.role,
            active: Number(u.active) === 1,
            password: plainPassword
          }
        });
      }

      const result = await executePipeline([
        { sql: `SELECT id, username, name, role, active, encryptedPassword, created_at, updated_at FROM users ORDER BY role ASC, name ASC;` }
      ]);
      const users = parseRows(result[0]).map(u => ({
        id: u.id,
        username: u.username,
        name: u.name || u.username,
        role: u.role,
        active: Number(u.active) === 1,
        hasSavedPassword: Boolean(u.encryptedPassword),
        created_at: u.created_at ? Number(u.created_at) : null,
        updated_at: u.updated_at ? Number(u.updated_at) : null
      }));
      return res.status(200).json({ ok: true, users });
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const username = String(body.username || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const password = String(body.password || '');
      const role = body.role === 'adm' ? 'adm' : 'coord';

      if (!username || username.length < 3 || !/^[a-z0-9._-]+$/.test(username)) {
        return res.status(400).json({ error: 'O login deve ter ao menos 3 caracteres (letras, números, . _ -).' });
      }
      if (!password || password.length < 4) {
        return res.status(400).json({ error: 'A senha deve ter pelo menos 4 caracteres.' });
      }

      const dupCheck = await executePipeline([
        { sql: `SELECT id FROM users WHERE lower(username) = ? LIMIT 1;`, args: [username] }
      ]);
      if (parseRows(dupCheck[0]).length > 0) {
        return res.status(409).json({ error: 'Já existe um usuário com esse login.' });
      }

      const now = Date.now();
      const id = 'user-' + now + '-' + Math.random().toString(36).slice(2, 6);
      const passwordHash = hashPassword(password);
      const encryptedPassword = encryptPassword(password);

      await executePipeline([
        {
          sql: `INSERT INTO users (id, username, name, role, passwordHash, encryptedPassword, active, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?);`,
          args: [id, username, name || username, role, passwordHash, encryptedPassword, now, now]
        }
      ]);

      return res.status(201).json({
        ok: true,
        user: { id, username, name: name || username, role, active: true, created_at: now }
      });
    }

    if (req.method === 'PATCH') {
      const body = await readJsonBody(req);
      const targetId = String(body.id || '').trim();
      if (!targetId) {
        return res.status(400).json({ error: 'ID do usuário obrigatório.' });
      }

      const existingRes = await executePipeline([
        { sql: `SELECT id, username, name, role, active FROM users WHERE id = ? LIMIT 1;`, args: [targetId] }
      ]);
      const rows = parseRows(existingRes[0]);
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Usuário não encontrado.' });
      }
      const target = rows[0];

      // Prevent ADM from deactivating or demoting themselves
      if (target.id === auth.user.id && (body.active === false || (body.role && body.role !== 'adm'))) {
        return res.status(400).json({ error: 'Você não pode desativar ou rebaixar o seu próprio usuário ADM.' });
      }

      const now = Date.now();
      const updates = [];
      const args = [];

      if (body.name !== undefined) {
        updates.push('name = ?');
        args.push(String(body.name).trim() || target.username);
      }
      if (body.role === 'adm' || body.role === 'coord') {
        updates.push('role = ?');
        args.push(body.role);
      }
      if (typeof body.active === 'boolean') {
        updates.push('active = ?');
        args.push(body.active ? 1 : 0);
      }
      if (body.newPassword) {
        const pw = String(body.newPassword);
        if (pw.length < 4) {
          return res.status(400).json({ error: 'A nova senha deve ter pelo menos 4 caracteres.' });
        }
        updates.push('passwordHash = ?');
        args.push(hashPassword(pw));
        updates.push('encryptedPassword = ?');
        args.push(encryptPassword(pw));
      }

      if (updates.length === 0) {
        return res.status(400).json({ error: 'Nenhuma alteração informada.' });
      }

      updates.push('updated_at = ?');
      args.push(now);
      args.push(targetId);

      await executePipeline([
        { sql: `UPDATE users SET ${updates.join(', ')} WHERE id = ?;`, args }
      ]);

      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      if (req.query && req.query.logs === '1') {
        await executePipeline([`DELETE FROM login_logs;`]);
        return res.status(200).json({ ok: true });
      }

      const body = await readJsonBody(req);
      const targetId = String((req.query && req.query.id) || body.id || '').trim();
      if (!targetId) {
        return res.status(400).json({ error: 'ID do usuário obrigatório.' });
      }
      if (targetId === auth.user.id) {
        return res.status(400).json({ error: 'Você não pode excluir a sua própria conta ADM em uso.' });
      }

      await executePipeline([{ sql: `DELETE FROM users WHERE id = ?;`, args: [targetId] }]);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Users API error:', err);
    return res.status(500).json({ error: err.message || 'Erro ao gerenciar usuários.' });
  }
};
