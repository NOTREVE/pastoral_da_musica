// Vercel API: /api/push
// ADM-only Web Push subscription management

const { executePipeline, ensureDatabaseSchema } = require('./_lib/db');
const { setCorsHeaders } = require('./_lib/auth');
const { readJsonBody, authenticateRequest } = require('./_lib/session');
const { getVapidKeys } = require('./_lib/push');

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    await ensureDatabaseSchema();

    const auth = await authenticateRequest(req, ['adm']);
    if (auth.error) {
      return res.status(auth.errorStatus).json({ error: auth.error });
    }

    if (req.method === 'GET') {
      const { publicKey } = await getVapidKeys();
      return res.status(200).json({ ok: true, publicKey });
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const sub = body.subscription;
      if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
        return res.status(400).json({ error: 'Inscrição push inválida.' });
      }

      const now = Date.now();
      await executePipeline([
        {
          sql: `INSERT OR REPLACE INTO push_subscriptions (endpoint, user_id, subscription_json, updated_at)
                VALUES (?, ?, ?, ?);`,
          args: [sub.endpoint, auth.user.id, JSON.stringify(sub), now]
        }
      ]);

      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const body = await readJsonBody(req);
      const endpoint = String(body.endpoint || (req.query && req.query.endpoint) || '').trim();
      if (endpoint) {
        await executePipeline([
          { sql: `DELETE FROM push_subscriptions WHERE endpoint = ? AND user_id = ?;`, args: [endpoint, auth.user.id] }
        ]);
      } else {
        await executePipeline([
          { sql: `DELETE FROM push_subscriptions WHERE user_id = ?;`, args: [auth.user.id] }
        ]);
      }
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Push API error:', err);
    return res.status(500).json({ error: err.message || 'Erro no serviço de notificações push.' });
  }
};
