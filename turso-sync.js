// ==========================================
// TURSO & SYNC CLIENT (TURSO-SYNC.JS)
// Offline-first Sync Client via Vercel Secure API (/api/sync)
// Read: Public (free access) | Write: Authenticated (coord / adm)
// ==========================================

const OUTBOX_KEY = 'turso_outbox';

// Hashes (FNV-1a) de conteúdos antigos das cifras padrão (placeholders originais
// e versões principais do Cifra Club antes da simplificação). Se a nuvem ainda
// tiver um desses conteúdos intactos, o app usa a versão nova; se alguém editou
// na nuvem, a edição é preservada.
const LEGACY_DEFAULT_CONTENT_HASHES = {
  'ejc-3': ['aaa68448', '980104bf'],
  'ejc-4': ['7d7761d7', 'ebb5485a'],
  'ejc-5': ['4c99e249', '1191a148'],
  'ejc-8': ['541a0987', '61a19771'],
  'ejc-16': ['b0c64d28', '131d735e'],
  'ejc-21': ['05330ba5'],
  'ejc-24': ['79b74487', 'f596a7b5'],
  'ejc-26': ['da8c0e09', '2e1c8ebd'],
  'ejc-34': ['a5019364', 'e76c64e4'],
  'ejc-35': ['692b3220', '6ba413a4'],
  'cc-02': ['153650ac'],
  'cc-07': ['cb734718'],
  'cc-11': ['024f8346'],
  'cc-12': ['49737db5'],
  'cc-13': ['be69114c'],
  'cc-14': ['23f86dd4'],
  'cc-15': ['3bdd34ff'],
  'cc-18': ['f427b7f2'],
  'cc-19': ['5402ea97'],
  'cc-26': ['2fbfa537'],
  'cc-31': ['f627d272'],
  'cc-32': ['539d3e86'],
  'cc-35': ['701784af'],
  'cc-36': ['727bf181'],
  'cc-38': ['09107680'],
  'cc-39': ['e97b54dd'],
  'cc-45': ['19913b1d'],
  'cc-47': ['19325933']
};

function legacyContentHash(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

class TursoSync {
  constructor() {
    this.isOnline = navigator.onLine;
    this.isSyncing = false;
    this.lastSyncTime = localStorage.getItem('turso_last_sync') ? Number(localStorage.getItem('turso_last_sync')) : null;
    this.listeners = [];
    this.autoSyncTimer = null;
    this.pollingInterval = 30000; // 30 segundos (era 10s: pesado para dados móveis)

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

  // ------------------------------------------
  // OUTBOX (fila de alterações feitas offline)
  // ------------------------------------------
  getOutbox() {
    try {
      const raw = localStorage.getItem(OUTBOX_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  saveOutbox(list) {
    try {
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Não foi possível salvar a fila de sincronização:', e.message);
    }
  }

  getOperationKey(payload) {
    if (!payload || typeof payload !== 'object') return '';
    if (payload.action === 'upsertSong') return (payload.song && payload.song.id) || '';
    if (payload.action === 'deleteSong') return payload.songId || '';
    if (payload.action === 'upsertEscala') return (payload.escala && payload.escala.id) || '';
    if (payload.action === 'deleteEscala') return payload.escalaId || '';
    return '';
  }

  queueOperation(payload) {
    const key = this.getOperationKey(payload);
    const list = this.getOutbox().filter(op => !key || this.getOperationKey(op.payload) !== key);
    list.push({ payload, ts: Date.now() });
    this.saveOutbox(list);
    this.notifyStatus('pending', `${list.length} alteração(ões) aguardando sincronização`);
  }

  removeFromOutbox(payload) {
    const key = this.getOperationKey(payload);
    if (!key) return;
    const list = this.getOutbox().filter(op => this.getOperationKey(op.payload) !== key);
    this.saveOutbox(list);
  }

  hasPending() {
    return this.getOutbox().length > 0;
  }

  pendingKeys(action) {
    return new Set(
      this.getOutbox()
        .filter(op => !action || op.payload.action === action)
        .map(op => this.getOperationKey(op.payload))
        .filter(Boolean)
    );
  }

  notifyWriteFailure(err) {
    const isAuth = err && (err.status === 401 || err.status === 403);
    if (isAuth) {
      if (typeof window.showToast === 'function') window.showToast(err.message || 'Sessão expirada. Faça login novamente.');
      return;
    }
    if (typeof window.showToast === 'function') {
      window.showToast('Salvo neste aparelho. Vai para a nuvem quando a conexão voltar.');
    }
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
      const offlineErr = new Error('Sem conexão com a internet.');
      offlineErr.offline = true;
      throw offlineErr;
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
        const authErr = new Error(json.error || 'Sem permissão ou sessão expirada.');
        authErr.status = res.status;
        throw authErr;
      }
      if (!res.ok || !json.ok) {
        const httpErr = new Error(json.error || `Erro HTTP ${res.status}`);
        httpErr.status = res.status;
        throw httpErr;
      }
      return json;
    } catch (err) {
      clearTimeout(timeout);
      throw err;
    }
  }

  async pushSong(song) {
    if (!song || !song.id) return false;
    const payload = { action: 'upsertSong', song };
    try {
      await this.postSyncAction(payload);
      this.removeFromOutbox(payload);
      return true;
    } catch (e) {
      console.warn('Música salva apenas no aparelho (será sincronizada depois):', e.message);
      this.queueOperation(payload);
      this.notifyWriteFailure(e);
      return false;
    }
  }

  async deleteSong(songId) {
    if (!songId) return false;
    const payload = { action: 'deleteSong', songId };
    try {
      await this.postSyncAction(payload);
      this.removeFromOutbox(payload);
      return true;
    } catch (e) {
      console.warn('Exclusão de música salva apenas no aparelho (será sincronizada depois):', e.message);
      this.queueOperation(payload);
      this.notifyWriteFailure(e);
      return false;
    }
  }

  async pushEscala(escala) {
    if (!escala || !escala.id) return false;
    const payload = { action: 'upsertEscala', escala };
    try {
      await this.postSyncAction(payload);
      this.removeFromOutbox(payload);
      return true;
    } catch (e) {
      console.warn('Escala salva apenas no aparelho (será sincronizada depois):', e.message);
      this.queueOperation(payload);
      this.notifyWriteFailure(e);
      return false;
    }
  }

  async deleteEscala(escalaId) {
    if (!escalaId) return false;
    const payload = { action: 'deleteEscala', escalaId };
    try {
      await this.postSyncAction(payload);
      this.removeFromOutbox(payload);
      return true;
    } catch (e) {
      console.warn('Exclusão de escala salva apenas no aparelho (será sincronizada depois):', e.message);
      this.queueOperation(payload);
      this.notifyWriteFailure(e);
      return false;
    }
  }

  async bulkUpload(songs, escalas) {
    const result = await this.postSyncAction({ action: 'bulkUpload', songs, escalas });
    // Tudo que estava pendente já foi enviado no upload completo.
    this.saveOutbox([]);
    return result;
  }

  // Envia as alterações pendentes. Retorna true se a fila ficou vazia.
  async flushOutbox() {
    const pending = this.getOutbox();
    if (pending.length === 0) return true;
    if (!navigator.onLine) return false;
    if (!this.getAuthToken()) return false;

    const remaining = [];
    for (let i = 0; i < pending.length; i++) {
      try {
        await this.postSyncAction(pending[i].payload);
      } catch (e) {
        // Mantém esta e as próximas operações na fila (a ordem importa).
        remaining.push(...pending.slice(i));
        break;
      }
    }

    this.saveOutbox(remaining);
    return remaining.length === 0;
  }

  // Combina a lista remota com o que está pendente no aparelho.
  // Itens com exclusão pendente ficam de fora (tombstone) e itens com
  // edição pendente usam a versão local, evitando perder alterações offline.
  mergePending(remoteList, localList, pendingUpserts, pendingDeletes) {
    const localById = new Map();
    (Array.isArray(localList) ? localList : []).forEach(item => {
      if (item && item.id) localById.set(item.id, item);
    });

    const result = [];
    const seen = new Set();

    (Array.isArray(remoteList) ? remoteList : []).forEach(item => {
      if (!item || !item.id || pendingDeletes.has(item.id)) return;
      if (pendingUpserts.has(item.id) && localById.has(item.id)) {
        result.push(localById.get(item.id));
      } else {
        result.push(item);
      }
      seen.add(item.id);
    });

    pendingUpserts.forEach(id => {
      if (!seen.has(id) && localById.has(id)) {
        result.push(localById.get(id));
        seen.add(id);
      }
    });

    return result;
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
      // 1) Envia primeiro tudo o que foi criado/editado sem conexão.
      await this.flushOutbox();

      // 2) Baixa a nuvem e combina sem sobrescrever alterações pendentes.
      const { remoteSongs, remoteEscalas } = await this.pullFromServer();
      let localUpdated = false;

      const songsPendingUpsert = this.pendingKeys('upsertSong');
      const songsPendingDelete = this.pendingKeys('deleteSong');
      const escalasPendingUpsert = this.pendingKeys('upsertEscala');
      const escalasPendingDelete = this.pendingKeys('deleteEscala');

      if (Array.isArray(remoteSongs) && (remoteSongs.length > 0 || songsPendingUpsert.size > 0)) {
        const defaultSongs = typeof DEFAULT_SONGS !== 'undefined' && Array.isArray(DEFAULT_SONGS) ? DEFAULT_SONGS : [];
        const defaultsById = new Map(defaultSongs.map(def => [def.id, def]));
        const remoteIds = new Set(remoteSongs.map(rs => rs && rs.id).filter(Boolean));
        // Cifras padrão que ainda não existem na nuvem (ex.: repertório novo do app)
        // continuam aparecendo no aparelho em vez de serem apagadas pelo sync.
        const missingDefaults = defaultSongs.filter(def =>
          def && def.id && !remoteIds.has(def.id) && !songsPendingDelete.has(def.id)
        );
        const mergedRemote = [...remoteSongs, ...missingDefaults].map(rs => {
          const def = defaultsById.get(rs.id);
          if (def) {
            const staleHashes = LEGACY_DEFAULT_CONTENT_HASHES[rs.id];
            if (staleHashes && staleHashes.includes(legacyContentHash(String(rs.content || '')))) {
              const remotePartituras = Array.isArray(rs.partituras) && rs.partituras.length > 0 ? rs.partituras : null;
              return { ...rs, ...def, partituras: remotePartituras || def.partituras || [] };
            }
            if ((!Array.isArray(rs.partituras) || rs.partituras.length === 0) && Array.isArray(def.partituras) && def.partituras.length > 0) {
              return { ...rs, partituras: def.partituras };
            }
          }
          return rs;
        });
        const mergedSongs = this.mergePending(
          mergedRemote,
          window.songs || [],
          songsPendingUpsert,
          songsPendingDelete
        );
        const localStr = JSON.stringify(window.songs || []);
        const remoteStr = JSON.stringify(mergedSongs);
        if (localStr !== remoteStr) {
          window.songs = mergedSongs;
          localUpdated = true;
        }
      }

      if (Array.isArray(remoteEscalas)) {
        const mergedEscalas = this.mergePending(
          remoteEscalas,
          window.escalas || [],
          escalasPendingUpsert,
          escalasPendingDelete
        );
        const sortedRemote = [...mergedEscalas].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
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

      const pendingCount = this.getOutbox().length;
      if (pendingCount > 0) {
        this.notifyStatus('pending', `${pendingCount} alteração(ões) aguardando sincronização`);
        return false;
      }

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
