// Migração idempotente do repertório padrão para o banco Turso.
// Atualiza cifras que ainda estão com o conteúdo antigo (placeholders ou versão
// principal do Cifra Club) para as versões simplificadas atuais e insere as
// músicas novas que ainda não existem na nuvem. Conteúdos editados por alguém
// na nuvem são preservados.

const { executePipeline, parseRows } = require('./db');
const migrationData = require('./default-songs-sync.json');

const MIGRATION_KEY = 'default_songs_sync_2026_12_v11';
let migrationChecked = false;

function contentHash(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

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

async function applyDefaultSongSync() {
  if (migrationChecked) return;

  try {
    const markerRes = await executePipeline([
      { sql: 'SELECT value FROM app_settings WHERE key = ? LIMIT 1;', args: [MIGRATION_KEY] }
    ]);
    if (parseRows(markerRes[0]).length > 0) {
      migrationChecked = true;
      return;
    }

    const existingRes = await executePipeline([
      { sql: 'SELECT id, content FROM songs;' }
    ]);
    const existingContent = new Map(
      parseRows(existingRes[0]).map(row => [row.id, row.content || ''])
    );

    const staleHashes = migrationData.staleHashes || {};
    const songs = Array.isArray(migrationData.songs) ? migrationData.songs : [];
    const now = Date.now();
    const statements = [];

    for (const song of songs) {
      if (!song || !song.id) continue;
      if (existingContent.has(song.id)) {
        const accepted = staleHashes[song.id];
        if (!Array.isArray(accepted) || !accepted.includes(contentHash(existingContent.get(song.id)))) {
          continue; // conteúdo diferente do antigo: preserva edição da nuvem
        }
      }
      statements.push(buildUpsertSongStmt(song, now));
    }

    const momentUpdates = Array.isArray(migrationData.momentUpdates) ? migrationData.momentUpdates : [];
    for (const update of momentUpdates) {
      if (!update || !update.id || !update.to) continue;
      statements.push({
        sql: 'UPDATE songs SET momentoMissa = ?, updated_at = ? WHERE id = ? AND momentoMissa = ?;',
        args: [String(update.to), now, String(update.id), String(update.from || '')]
      });
    }

    for (let i = 0; i < statements.length; i += 40) {
      await executePipeline(statements.slice(i, i + 40));
    }

    await executePipeline([
      { sql: 'INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?);', args: [MIGRATION_KEY, String(now)] }
    ]);
    migrationChecked = true;
  } catch (err) {
    console.error('Falha na migração de cifras padrão:', err);
  }
}

module.exports = { applyDefaultSongSync };
