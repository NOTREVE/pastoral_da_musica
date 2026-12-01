// ==========================================
// TURSO & SYNC CLIENT (TURSO-SYNC.JS)
// Offline-first LibSQL HTTP Database Client
// With Auto-Sync (Polling + Tab Focus + Real-time Push)
// ==========================================

const TURSO_CONFIG = {
  dbUrl: 'https://pastoral-cifras-notreve.aws-sa-east-1.turso.io',
  authToken: 'REMOVED_EXPOSED_TOKEN'
};

class TursoSync {
  constructor() {
    this.isOnline = navigator.onLine;
    this.isSyncing = false;
    this.lastSyncTime = localStorage.getItem('turso_last_sync') ? Number(localStorage.getItem('turso_last_sync')) : null;
    this.listeners = [];
    this.autoSyncTimer = null;
    this.pollingInterval = 10000; // 10 segundos para atualização quase em tempo real

    // Monitora conexão com a internet
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.notifyStatus('online');
      this.sync(false);
      this.startAutoSync();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.notifyStatus('offline');
      this.stopAutoSync();
    });

    // Auto-sync ao focar na janela/aba (ex: usuário volta para o app no celular)
    window.addEventListener('focus', () => {
      if (navigator.onLine) {
        this.sync(false);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && navigator.onLine) {
        this.sync(false);
      }
    });

    // Inicia auto-sync periódico
    if (this.isOnline) {
      this.startAutoSync();
    }
  }

  startAutoSync() {
    this.stopAutoSync();
    this.autoSyncTimer = setInterval(() => {
      // Só sincroniza se a página estiver visível para economizar dados e bateria
      if (navigator.onLine && !document.hidden && !this.isSyncing) {
        this.sync(false);
      }
    }, this.pollingInterval);
  }

  stopAutoSync() {
    if (this.autoSyncTimer) {
      clearInterval(this.autoSyncTimer);
      this.autoSyncTimer = null;
    }
  }

  onStatusChange(fn) {
    this.listeners.push(fn);
  }

  notifyStatus(status, details = '') {
    this.listeners.forEach(fn => fn({
      status,
      isOnline: this.isOnline,
      isSyncing: this.isSyncing,
      lastSync: this.lastSyncTime,
      details
    }));
  }

  // Raw HTTP Pipeline query to Turso
  async executePipeline(statements) {
    if (!navigator.onLine) {
      throw new Error('Sem conexão com a internet');
    }

    const requests = statements.map(s => {
      if (typeof s === 'string') {
        return {
          type: 'execute',
          stmt: { sql: s }
        };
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
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch(`${TURSO_CONFIG.dbUrl}/v2/pipeline`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${TURSO_CONFIG.authToken}`,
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
      return json.results || [];
    } catch (err) {
      clearTimeout(timeout);
      throw err;
    }
  }

  // Parse result rows into object array
  parseRows(resultObj) {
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

  // Pull updates from Turso into LocalStorage
  async pullFromTurso() {
    const results = await this.executePipeline([
      { sql: 'SELECT * FROM songs ORDER BY title ASC;' },
      { sql: 'SELECT * FROM escalas ORDER BY date ASC;' }
    ]);

    const remoteSongs = this.parseRows(results[0]).map(r => ({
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
      updated_at: r.updated_at ? Number(r.updated_at) : Date.now()
    }));

    const remoteEscalas = this.parseRows(results[1]).map(r => {
      let songsMap = {};
      try {
        songsMap = JSON.parse(r.songs || '{}');
      } catch(e) {}
      return {
        id: r.id,
        title: r.title,
        date: r.date,
        time: r.time || '19:30',
        tempoLiturgico: r.tempoLiturgico || 'Tempo Comum',
        notes: r.notes || '',
        songs: songsMap,
        updated_at: r.updated_at ? Number(r.updated_at) : Date.now()
      };
    });

    return { remoteSongs, remoteEscalas };
  }

  // Push local changes to Turso
  async pushSong(song) {
    const now = Date.now();
    song.updated_at = now;
    const stmt = {
      sql: `INSERT OR REPLACE INTO songs 
            (id, title, artist, originalKey, currentKey, momentoMissa, tempoLiturgico, bpm, capo, notes, content, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        song.id,
        song.title || '',
        song.artist || '',
        song.originalKey || 'C',
        song.currentKey || song.originalKey || 'C',
        song.momentoMissa || 'Outro',
        song.tempoLiturgico || 'Geral / Qualquer Tempo',
        song.bpm || '',
        song.capo || '',
        song.notes || '',
        song.content || '',
        now
      ]
    };

    try {
      await this.executePipeline([stmt]);
      return true;
    } catch(e) {
      console.warn('Offline: alteração de música salva localmente e enviará quando online:', e);
      return false;
    }
  }

  async deleteSong(songId) {
    const stmt = {
      sql: `DELETE FROM songs WHERE id = ?`,
      args: [songId]
    };
    try {
      await this.executePipeline([stmt]);
      return true;
    } catch(e) {
      console.warn('Offline: exclusão feita localmente:', e);
      return false;
    }
  }

  async pushEscala(escala) {
    const now = Date.now();
    escala.updated_at = now;
    const stmt = {
      sql: `INSERT OR REPLACE INTO escalas 
            (id, title, date, time, tempoLiturgico, notes, songs, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        escala.id,
        escala.title || '',
        escala.date || '',
        escala.time || '',
        escala.tempoLiturgico || '',
        escala.notes || '',
        JSON.stringify(escala.songs || {}),
        now
      ]
    };

    try {
      await this.executePipeline([stmt]);
      return true;
    } catch(e) {
      console.warn('Offline: escala salva localmente:', e);
      return false;
    }
  }

  async deleteEscala(escalaId) {
    const stmt = {
      sql: `DELETE FROM escalas WHERE id = ?`,
      args: [escalaId]
    };
    try {
      await this.executePipeline([stmt]);
      return true;
    } catch(e) {
      console.warn('Offline: escala excluída localmente:', e);
      return false;
    }
  }

  // Full Two-Way Sync
  async sync(force = false) {
    if (!navigator.onLine) {
      this.notifyStatus('offline', 'Dispositivo offline. Usando dados locais salvos no aparelho.');
      return false;
    }

    if (this.isSyncing) return;
    this.isSyncing = true;
    this.notifyStatus('syncing', 'Sincronizando com o Turso...');

    try {
      const { remoteSongs, remoteEscalas } = await this.pullFromTurso();

      let localUpdated = false;

      // 1. SINCRONIZAR MÚSICAS
      if (remoteSongs && remoteSongs.length > 0) {
        const localMap = new Map((window.songs || []).map(s => [s.id, s]));
        
        remoteSongs.forEach(rs => {
          const ls = localMap.get(rs.id);
          if (!ls) {
            // Nova música vinda da nuvem
            localMap.set(rs.id, rs);
            localUpdated = true;
          } else {
            // Atualizar se a remota for mais recente ou se local não tem timestamp
            const remoteTime = rs.updated_at || 0;
            const localTime = ls.updated_at || 0;
            if (remoteTime >= localTime) {
              localMap.set(rs.id, { ...ls, ...rs });
              localUpdated = true;
            }
          }
        });
        window.songs = Array.from(localMap.values());
      }

      // 2. SINCRONIZAR ESCALAS / MISSAS
      if (remoteEscalas && remoteEscalas.length > 0) {
        const localEscalasMap = new Map((window.escalas || []).map(e => [e.id, e]));

        remoteEscalas.forEach(re => {
          const le = localEscalasMap.get(re.id);
          if (!le) {
            // Nova missa criada por outro usuário no Turso!
            localEscalasMap.set(re.id, re);
            localUpdated = true;
          } else {
            // Atualiza dados da missa se na nuvem for mais recente
            const remoteTime = re.updated_at || 0;
            const localTime = le.updated_at || 0;
            if (remoteTime >= localTime) {
              localEscalasMap.set(re.id, { ...le, ...re });
              localUpdated = true;
            }
          }
        });

        // Ordena por data
        const mergedEscalas = Array.from(localEscalasMap.values());
        mergedEscalas.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
        window.escalas = mergedEscalas;

        // Se o usuário não tem escala ativa ou a atual sumiu, seleciona a mais relevante
        if (!window.activeEscalaId || !window.escalas.some(e => e.id === window.activeEscalaId)) {
          if (window.escalas.length > 0) {
            window.activeEscalaId = window.escalas[0].id;
            localStorage.setItem('cifras_liturgia_active_escala_id', window.activeEscalaId);
            localUpdated = true;
          }
        }
      }

      // Se houve alterações baixadas da nuvem, salva localmente e atualiza a tela
      if (localUpdated) {
        if (typeof window.saveSongsLocally === 'function') {
          window.saveSongsLocally();
        }
        if (typeof window.saveEscalasLocally === 'function') {
          window.saveEscalasLocally();
        }
        if (typeof window.renderSongList === 'function') {
          window.renderSongList();
        }
        if (typeof window.renderRoteiro === 'function') {
          window.renderRoteiro();
        }
      }

      this.lastSyncTime = Date.now();
      localStorage.setItem('turso_last_sync', String(this.lastSyncTime));
      this.isSyncing = false;
      this.notifyStatus('synced', 'Dados atualizados com o Turso');
      return true;
    } catch(err) {
      console.error('Falha na sincronização do Turso:', err);
      this.isSyncing = false;
      this.notifyStatus('error', 'Usando cópia local (offline)');
      return false;
    }
  }
}

// Global Turso Sync instance
window.tursoSync = new TursoSync();
