// Vercel API: /api/sync
// GET  -> Public read-only access for songs & escalas (used by all musicians & offline cache)
// POST -> Authenticated write access (only coord & adm)

const { executePipeline, parseRows, ensureDatabaseSchema } = require('./_lib/db');
const { setCorsHeaders } = require('./_lib/auth');
const { readJsonBody, authenticateRequest } = require('./_lib/session');
const { applyDefaultSongSync } = require('./_lib/migrations');

function buildUpsertSongStmt(song, now) {
  const partituras = Array.isArray(song.partituras) ? song.partituras : [];
  return {
    sql: `INSERT OR REPLACE INTO songs
          (id, title, artist, originalKey, currentKey, momentoMissa, tempoLiturgico, bpm, capo, notes, content, partituras, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    args: [
      String(song.id),
      String(song.title || ''),
      String(song.artist || ''),
      String(song.originalKey || 'C'),
      String(song.currentKey || song.originalKey || 'C'),
      String(song.momentoMissa || 'Outro'),
      String(song.tempoLiturgico || 'Geral / Qualquer Tempo'),
      String(song.bpm || ''),
      String(song.capo || ''),
      String(song.notes || ''),
      String(song.content || ''),
      JSON.stringify(partituras),
      now
    ]
  };
}

function isEscalaCompletedFlag(value) {
  return value === true || value === 1 || value === '1' || value === 'true';
}

function buildUpsertEscalaStmt(escala, now) {
  return {
    sql: `INSERT OR REPLACE INTO escalas
          (id, title, date, time, tempoLiturgico, notes, songs, completed, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    args: [
      String(escala.id),
      String(escala.title || ''),
      String(escala.date || ''),
      String(escala.time || ''),
      String(escala.tempoLiturgico || ''),
      String(escala.notes || ''),
      JSON.stringify(escala.songs || {}),
      isEscalaCompletedFlag(escala.completed) ? 1 : 0,
      now
    ]
  };
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    await ensureDatabaseSchema();

    // Public GET: free read access for musicians
    if (req.method === 'GET') {
      await applyDefaultSongSync();
      const results = await executePipeline([
        { sql: 'SELECT * FROM songs ORDER BY title ASC;' },
        { sql: 'SELECT * FROM escalas ORDER BY date ASC;' }
      ]);

      const songs = parseRows(results[0]).map(r => {
        let partituras = [];
        try {
          partituras = JSON.parse(r.partituras || '[]');
          if (!Array.isArray(partituras)) partituras = [];
        } catch (e) {}
        return {
          id: r.id,
          title: r.title,
          artist: r.artist || '',
          originalKey: r.originalKey || 'C',
          currentKey: r.currentKey || r.originalKey || 'C',
          momentoMissa: r.momentoMissa || 'Outro',
          tempoLiturgico: r.tempoLiturgico || 'Geral / Qualquer Tempo',
          bpm: r.bpm || '',
          capo: r.capo || '',
          notes: r.notes || '',
          content: r.content || '',
          partituras,
          updated_at: r.updated_at ? Number(r.updated_at) : Date.now()
        };
      });

      const escalas = parseRows(results[1]).map(r => {
        let songsMap = {};
        try {
          songsMap = JSON.parse(r.songs || '{}');
        } catch (e) {}
        return {
          id: r.id,
          title: r.title,
          date: r.date,
          time: r.time || '19:30',
          tempoLiturgico: r.tempoLiturgico || 'Tempo Comum',
          notes: r.notes || '',
          songs: songsMap,
          completed: isEscalaCompletedFlag(r.completed),
          updated_at: r.updated_at ? Number(r.updated_at) : Date.now()
        };
      });

      return res.status(200).json({ ok: true, songs, escalas, timestamp: Date.now() });
    }

    // Protected POST: requires Coord or ADM session
    if (req.method === 'POST') {
      const auth = await authenticateRequest(req, ['coord', 'adm']);
      if (auth.error) {
        return res.status(auth.errorStatus).json({ error: auth.error });
      }

      const body = await readJsonBody(req);
      const action = body.action;
      const now = Date.now();

      if (action === 'upsertSong' && body.song && body.song.id) {
        await executePipeline([buildUpsertSongStmt(body.song, now)]);
        return res.status(200).json({ ok: true, updated_at: now });
      }

      if (action === 'deleteSong' && body.songId) {
        await executePipeline([{ sql: 'DELETE FROM songs WHERE id = ?;', args: [String(body.songId)] }]);
        return res.status(200).json({ ok: true, updated_at: now });
      }

      if (action === 'upsertEscala' && body.escala && body.escala.id) {
        await executePipeline([buildUpsertEscalaStmt(body.escala, now)]);
        return res.status(200).json({ ok: true, updated_at: now });
      }

      if (action === 'deleteEscala' && body.escalaId) {
        await executePipeline([{ sql: 'DELETE FROM escalas WHERE id = ?;', args: [String(body.escalaId)] }]);
        return res.status(200).json({ ok: true, updated_at: now });
      }

      if (action === 'bulkUpload') {
        const stmts = [];
        if (Array.isArray(body.songs)) {
          body.songs.forEach(s => {
            if (s && s.id) stmts.push(buildUpsertSongStmt(s, now));
          });
        }
        if (Array.isArray(body.escalas)) {
          body.escalas.forEach(e => {
            if (e && e.id) stmts.push(buildUpsertEscalaStmt(e, now));
          });
        }
        if (stmts.length > 0) {
          // Run in chunks of 40 statements to keep pipeline payloads compact
          for (let i = 0; i < stmts.length; i += 40) {
            await executePipeline(stmts.slice(i, i + 40));
          }
        }
        return res.status(200).json({ ok: true, count: stmts.length, updated_at: now });
      }

      return res.status(400).json({ error: 'Ação de sincronização inválida.' });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Sync API error:', err);
    return res.status(500).json({ error: err.message || 'Erro ao sincronizar com o banco.' });
  }
};
