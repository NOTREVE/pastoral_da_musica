// Vercel Serverless Function: /api/fetch-cifra
// Fetches and parses chord sheets from Cifra Club links without CORS issues.

const ALLOWED_HOSTS = new Set([
  'cifraclub.com.br',
  'www.cifraclub.com.br',
  'm.cifraclub.com.br',
  'cifraclub.com',
  'www.cifraclub.com'
]);

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function normalizeMusicalKey(keyStr) {
  if (!keyStr) return '';
  const trimmed = keyStr.trim();
  const match = trimmed.match(/^([A-Ga-g])([#b]?)([mM]?)$/);
  if (!match) return trimmed;
  return match[1].toUpperCase() + (match[2] || '') + (match[3] ? 'm' : '');
}

function parseCifraClubHtml(html) {
  const titleRaw = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
  let title = decodeHtmlEntities(titleRaw.replace(/<[^>]+>/g, '').trim());

  let artist = '';
  const h1End = html.indexOf('</h1>');
  if (h1End > -1) {
    const afterH1 = html.slice(h1End, h1End + 600);
    const artistRaw = afterH1.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)?.[1] || '';
    artist = decodeHtmlEntities(artistRaw.replace(/<[^>]+>/g, '').trim());
  }

  // Fallback from <title>: "Song - Artist - Cifra Club"
  if (!title || !artist) {
    const pageTitle = decodeHtmlEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
    const parts = pageTitle.split(' - ').map(p => p.trim());
    if (!title && parts[0]) title = parts[0];
    if (!artist && parts[1] && !parts[1].toLowerCase().includes('cifra club')) {
      artist = parts[1];
    }
  }

  // Extract Key (Tom) & handle "Ab (com forma de G)" when capo is active
  let rawKey = '';
  const chordToneMatch = html.match(/data-anchor="--chord-tone"[^>]*>([\s\S]*?)<\/button>/i);
  if (chordToneMatch) {
    rawKey = decodeHtmlEntities(chordToneMatch[1].replace(/<[^>]+>/g, '').trim());
  }
  if (!rawKey) {
    const keyIdx = html.indexOf('id="key"');
    if (keyIdx > -1) {
      const slice = html.slice(keyIdx, keyIdx + 1000);
      const pMatch = slice.match(/<span[^>]*class="[^"]*Hkrrv[^"]*"[^>]*>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i);
      if (pMatch) rawKey = decodeHtmlEntities(pMatch[1].replace(/<[^>]+>/g, '').trim());
    }
  }

  let key = '';
  let realKey = '';
  const formaMatch = rawKey.match(/^([A-G][#b]?m?)\s*\((?:com\s+)?forma\s+de\s+([A-G][#b]?m?)\)$/i);
  if (formaMatch) {
    realKey = normalizeMusicalKey(formaMatch[1]);
    key = normalizeMusicalKey(formaMatch[2]);
  } else {
    const simpleMatch = rawKey.match(/^([A-G][#b]?m?)/i);
    key = simpleMatch ? normalizeMusicalKey(simpleMatch[1]) : 'C';
  }

  // Extract Capo (Capotraste)
  let capo = '';
  const capoIdx = html.indexOf('id="capo"');
  if (capoIdx > -1) {
    const slice = html.slice(capoIdx, capoIdx + 1000);
    const pTexts = [...slice.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map(m => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '').trim()));
    if (pTexts.length >= 2 && pTexts[1] && !/sem\s+capotraste/i.test(pTexts[1])) {
      capo = pTexts[1];
    }
  }

  // Extract Tuning (Afinação)
  let tuning = '';
  const tuningIdx = html.indexOf('id="tuning"');
  if (tuningIdx > -1) {
    const slice = html.slice(tuningIdx, tuningIdx + 1000);
    const pTexts = [...slice.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map(m => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '').trim()));
    if (pTexts.length >= 2 && pTexts[1] && !/padr[aã]o/i.test(pTexts[1])) {
      tuning = pTexts[1];
    }
  }

  // Extract Chord Sheet <pre>
  const rawPre =
    html.match(/<pre[^>]*data-chord-content="true"[^>]*>([\s\S]*?)<\/pre>/i)?.[1] ||
    html.match(/<pre[^>]*>([\s\S]*?)<\/pre>/i)?.[1] ||
    '';

  let content = rawPre
    .replace(/\u200b/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\n<\/div>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<div[^>]*>/gi, '')
    .replace(/<[^>]+>/g, '');

  content = decodeHtmlEntities(content)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return {
    title,
    artist,
    key: key || 'C',
    realKey,
    capo,
    tuning,
    content
  };
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const rawUrl = (req.query && req.query.url) ? String(req.query.url).trim() : '';
  if (!rawUrl) {
    return res.status(400).json({ error: 'Informe o link da cifra.' });
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
  } catch (e) {
    return res.status(400).json({ error: 'Link inválido. Verifique o endereço colado.' });
  }

  if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
    return res.status(400).json({ error: 'Protocolo inválido.' });
  }

  const host = parsedUrl.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.has(host)) {
    return res.status(400).json({
      error: 'Por enquanto a importação por link suporta links do Cifra Club (cifraclub.com.br). Para outros sites, cole a cifra manualmente abaixo.'
    });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const response = await fetch(parsedUrl.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
      }
    });
    clearTimeout(timeout);

    if (!response.ok) {
      return res.status(502).json({
        error: `Não foi possível abrir esse link (HTTP ${response.status}). Confira se o endereço está correto.`
      });
    }

    const html = await response.text();
    const parsed = parseCifraClubHtml(html);

    if (!parsed.content || parsed.content.length < 15) {
      return res.status(422).json({
        error: 'Não foi possível localizar a cifra nesta página. Copie e cole manualmente abaixo.'
      });
    }

    return res.status(200).json({
      ok: true,
      ...parsed
    });
  } catch (err) {
    return res.status(502).json({
      error: 'Erro ao buscar a cifra do site. Verifique sua conexão ou cole manualmente abaixo.'
    });
  }
};

module.exports.parseCifraClubHtml = parseCifraClubHtml;
