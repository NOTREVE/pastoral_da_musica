// ==========================================
// TURSO & SYNC CLIENT (TURSO-SYNC.JS)
// Offline-first Sync Client via Vercel Secure API (/api/sync)
// Read: Public (free access) | Write: Authenticated (coord / adm)
// ==========================================

class TursoSync {
  constructor() {
    this.isOnline = navigator.onLine;
    this.isSyncing = false;
    this.lastSyncTime = localStorage.getItem('turso_last_sync') ? Number(localStorage.getItem('turso_last_sync')) : null;
    this.listeners = [];
    this.autoSyncTimer = null;
    this.pollingInterval = 10000; // 10 segundos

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

    if (this.isOnline) {
      this.startAutoSync();
    }
  }

  getAuthToken() {
    return localStorage.getItem('cifras_auth_token') || '';
  }

  startAutoSync() {
    this.stopAutoSync();
    this.autoSyncTimer = setInterval(() => {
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

  async pullFromServer() {
    if (!navigator.onLine) {
      throw new Error('Sem conexão com a internet');
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    try {
      const res = await fetch('./api/sync', {
        method: 'GET',
        signal: controller.signal
      });
      clearTimeout(timeout);

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Servidor API não disponível neste endereço.');
      }

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Erro ao buscar dados (${res.status})`);
      }

      return {
        remoteSongs: json.songs || [],
        remoteEscalas: json.escalas || []
      };
    } catch (err) {
      clearTimeout(timeout);
      throw err;
    }
  }

  async postSyncAction(payload) {
    if (!navigator.onLine) {
      return { ok: false, offline: true };
    }

    const token = this.getAuthToken();
    if (!token) {
      throw new Error('Faça login como Coordenação ou ADM para salvar alterações na nuvem.');
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    try {
      const res = await fetch('./api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);

      const json = await res.json().catch(() => ({}));
      if (res.status === 401 || res.status === 403) {
        if (typeof window.handleAuthExpired === 'function' && res.status === 401) {
          window.handleAuthExpired();
        }
        throw new Error(json.error || 'Sem permissão ou sessão expirada.');
      }
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Erro HTTP ${res.status}`);
      }
      return json;
    } catch (err) {
      clearTimeout(timeout);
      throw err;
    }
  }

  async pushSong(song) {
    try {
      await this.postSyncAction({ action: 'upsertSong', song });
      return true;
    } catch (e) {
      console.warn('Não foi possível enviar música para a nuvem:', e.message);
      if (typeof window.showToast === 'function' && navigator.onLine) {
        window.showToast(e.message);
      }
      return false;
    }
  }

  async deleteSong(songId) {
    try {
      await this.postSyncAction({ action: 'deleteSong', songId });
      return true;
    } catch (e) {
      console.warn('Não foi possível excluir música na nuvem:', e.message);
      if (typeof window.showToast === 'function' && navigator.onLine) {
        window.showToast(e.message);
      }
      return false;
    }
  }

  async pushEscala(escala) {
    try {
      await this.postSyncAction({ action: 'upsertEscala', escala });
      return true;
    } catch (e) {
      console.warn('Não foi possível enviar escala para a nuvem:', e.message);
      if (typeof window.showToast === 'function' && navigator.onLine) {
        window.showToast(e.message);
      }
      return false;
    }
  }

  async deleteEscala(escalaId) {
    try {
      await this.postSyncAction({ action: 'deleteEscala', escalaId });
      return true;
    } catch (e) {
      console.warn('Não foi possível excluir escala na nuvem:', e.message);
      if (typeof window.showToast === 'function' && navigator.onLine) {
        window.showToast(e.message);
      }
      return false;
    }
  }

  async bulkUpload(songs, escalas) {
    return this.postSyncAction({ action: 'bulkUpload', songs, escalas });
  }

  // Pull & update local cache for offline use
  async sync(force = false) {
    if (!navigator.onLine) {
      this.notifyStatus('offline', 'Dispositivo offline. Usando dados salvos no aparelho.');
      return false;
    }

    if (this.isSyncing) return false;
    this.isSyncing = true;
    this.notifyStatus('syncing', 'Sincronizando com a nuvem...');

    try {
      const { remoteSongs, remoteEscalas } = await this.pullFromServer();
      let localUpdated = false;

      if (Array.isArray(remoteSongs) && remoteSongs.length > 0) {
        const mergedRemote = remoteSongs.map(rs => {
          if ((!Array.isArray(rs.partituras) || rs.partituras.length === 0) && typeof DEFAULT_SONGS !== 'undefined') {
            const def = DEFAULT_SONGS.find(d => d.id === rs.id);
            if (def && Array.isArray(def.partituras) && def.partituras.length > 0) {
              return { ...rs, partituras: def.partituras };
            }
          }
          return rs;
        });
        const localStr = JSON.stringify(window.songs || []);
        const remoteStr = JSON.stringify(mergedRemote);
        if (localStr !== remoteStr) {
          window.songs = mergedRemote;
          localUpdated = true;
        }
      }

      if (Array.isArray(remoteEscalas)) {
        const sortedRemote = [...remoteEscalas].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
        const localEscStr = JSON.stringify(window.escalas || []);
        const remoteEscStr = JSON.stringify(sortedRemote);
        if (localEscStr !== remoteEscStr) {
          window.escalas = sortedRemote;
          localUpdated = true;
        }

        if (window.escalas.length > 0) {
          if (!window.activeEscalaId || !window.escalas.some(e => e.id === window.activeEscalaId)) {
            window.activeEscalaId = window.escalas[0].id;
            localStorage.setItem('cifras_liturgia_active_escala_id', window.activeEscalaId);
            localUpdated = true;
          }
        } else {
          window.activeEscalaId = null;
          localStorage.removeItem('cifras_liturgia_active_escala_id');
        }
      }

      if (localUpdated) {
        if (typeof window.saveSongsLocally === 'function') window.saveSongsLocally();
        if (typeof window.saveEscalasLocally === 'function') window.saveEscalasLocally();
        if (typeof window.renderSongList === 'function') window.renderSongList();
        if (typeof window.renderRoteiro === 'function') window.renderRoteiro();
      }

      this.lastSyncTime = Date.now();
      localStorage.setItem('turso_last_sync', String(this.lastSyncTime));
      this.isSyncing = false;
      this.notifyStatus('synced', 'Dados sincronizados com a nuvem');
      return true;
    } catch (err) {
      console.error('Falha na sincronização:', err);
      this.isSyncing = false;
      this.notifyStatus('error', 'Usando cópia local (offline)');
      return false;
    }
  }
}

window.tursoSync = new TursoSync();
