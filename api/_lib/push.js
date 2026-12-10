// Web Push (VAPID) helper for ADM login notifications
const webpush = require('web-push');
const { executePipeline, parseRows } = require('./db');

async function getVapidKeys() {
  const envPublic = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const envPrivate = (process.env.VAPID_PRIVATE_KEY || '').trim();
  if (envPublic && envPrivate) {
    return { publicKey: envPublic, privateKey: envPrivate };
  }

  const res = await executePipeline([
    { sql: `SELECT value FROM app_settings WHERE key = 'vapid_keys' LIMIT 1;` }
  ]);
  const rows = parseRows(res[0]);
  if (rows.length > 0 && rows[0].value) {
    try {
      const parsed = JSON.parse(rows[0].value);
      if (parsed && parsed.publicKey && parsed.privateKey) {
        return parsed;
      }
    } catch (e) {}
  }

  const generated = webpush.generateVAPIDKeys();
  await executePipeline([
    {
      sql: `INSERT OR IGNORE INTO app_settings (key, value) VALUES ('vapid_keys', ?);`,
      args: [JSON.stringify(generated)]
    }
  ]);

  // Re-read in case of concurrent insert
  const checkRes = await executePipeline([
    { sql: `SELECT value FROM app_settings WHERE key = 'vapid_keys' LIMIT 1;` }
  ]);
  const checkRows = parseRows(checkRes[0]);
  if (checkRows.length > 0 && checkRows[0].value) {
    try {
      return JSON.parse(checkRows[0].value);
    } catch (e) {}
  }
  return generated;
}

function formatDateTimeBr(ts) {
  const d = new Date(Number(ts) || Date.now());
  const dateStr = d.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const timeStr = d.toLocaleTimeString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  return { dateStr, timeStr };
}

async function sendAdmLoginPushNotification({ username, name, role, loggedAt }) {
  const subsRes = await executePipeline([
    {
      sql: `SELECT p.endpoint, p.subscription_json
            FROM push_subscriptions p
            INNER JOIN users u ON u.id = p.user_id
            WHERE u.role = 'adm' AND u.active = 1;`
    }
  ]);
  const subs = parseRows(subsRes[0]);
  if (subs.length === 0) return;

  const { publicKey, privateKey } = await getVapidKeys();
  webpush.setVapidDetails('mailto:admin@cifras-liturgia.local', publicKey, privateKey);

  const { dateStr, timeStr } = formatDateTimeBr(loggedAt);
  const roleLabel = role === 'adm' ? 'ADM' : 'Coordenação';
  const displayName = name || username;
  const payload = JSON.stringify({
    title: 'Novo acesso no Cifras Liturgia',
    body: `${displayName} (@${username} • ${roleLabel}) entrou em ${dateStr} às ${timeStr}`,
    tag: `adm-login-${loggedAt}`,
    url: './'
  });

  const staleEndpoints = [];
  await Promise.all(
    subs.map(async (row) => {
      try {
        const sub = JSON.parse(row.subscription_json);
        await webpush.sendNotification(sub, payload, { TTL: 86400 });
      } catch (err) {
        if (err && (err.statusCode === 404 || err.statusCode === 410)) {
          staleEndpoints.push(row.endpoint);
        }
      }
    })
  );

  if (staleEndpoints.length > 0) {
    await executePipeline(
      staleEndpoints.map((ep) => ({
        sql: `DELETE FROM push_subscriptions WHERE endpoint = ?;`,
        args: [ep]
      }))
    ).catch(() => {});
  }
}

module.exports = {
  getVapidKeys,
  sendAdmLoginPushNotification
};
