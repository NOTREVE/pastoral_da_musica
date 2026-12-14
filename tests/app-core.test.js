'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const APP_PATH = path.join(__dirname, '..', 'app.js');
const source = fs.readFileSync(APP_PATH, 'utf8');

function createStorage() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => { data.set(key, String(value)); },
    removeItem: (key) => { data.delete(key); }
  };
}

function createAppContext() {
  const windowStub = {
    location: { origin: 'http://localhost:8080', pathname: '/', search: '' },
    history: { replaceState() {} },
    addEventListener() {},
    scrollTo() {},
    scrollBy() {}
  };

  const documentStub = {
    body: { setAttribute() {} },
    documentElement: { getAttribute() { return 'dark'; }, setAttribute() {} },
    visibilityState: 'visible',
    addEventListener() {},
    getElementById() { return null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement() {
      return {
        style: {},
        dataset: {},
        setAttribute() {},
        appendChild() {},
        addEventListener() {},
        querySelector() { return null; },
        querySelectorAll() { return []; }
      };
    }
  };

  const context = vm.createContext({
    window: windowStub,
    document: documentStub,
    localStorage: createStorage(),
    navigator: { onLine: true },
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Date,
    Math,
    JSON,
    URL,
    URLSearchParams,
    fetch: () => Promise.reject(new Error('fetch indisponível nos testes'))
  });

  vm.runInContext(source, context, { filename: 'app.js' });
  return context;
}

const context = createAppContext();
const evaluate = (expression) => vm.runInContext(expression, context);

test('transposeNote sobe e desce semitons', () => {
  assert.equal(evaluate('transposeNote("C", 2)'), 'D');
  assert.equal(evaluate('transposeNote("A", 3)'), 'C');
  assert.equal(evaluate('transposeNote("F#", 1)'), 'G');
  assert.equal(evaluate('transposeNote("Bb", 2)'), 'C');
  assert.equal(evaluate('transposeNote("Em", 1)'), 'Fm');
  assert.equal(evaluate('transposeNote("C", -1)'), 'B');
});

test('transposeChordToken preserva qualidade e baixo invertido', () => {
  assert.equal(evaluate('transposeChordToken("A/C#", 2)'), 'B/D#');
  assert.equal(evaluate('transposeChordToken("D/F#", -2)'), 'C/E');
  assert.equal(evaluate('transposeChordToken("C#m7/G#", 1)'), 'Dm7/A');
  assert.equal(evaluate('transposeChordToken("G", 0)'), 'G');
});

test('normalizeMusicalKey padroniza o tom', () => {
  assert.equal(evaluate('normalizeMusicalKey(" g ")'), 'G');
  assert.equal(evaluate('normalizeMusicalKey("f#m")'), 'F#m');
  assert.equal(evaluate('normalizeMusicalKey("Bm")'), 'Bm');
});

test('isChordLine distingue acordes de letra', () => {
  assert.equal(evaluate('isChordLine("C G Am F")'), true);
  assert.equal(evaluate('isChordLine("[Intro] E A E D")'), true);
  assert.equal(evaluate('isChordLine("Todos reunidos na casa de Deus")'), false);
  assert.equal(evaluate('isChordLine("1. A alegria nos vem do Senhor")'), false);
});

test('parsePastedCifraText detecta metadados do Cifra Club', () => {
  const pasted = [
    'Cifra Club',
    'Vamos Celebrar',
    'Amor e Adoração',
    'Tom: E',
    'Capotraste na 2ª casa',
    '',
    '[Intro] E A E D',
    '',
    'E            A',
    'Todos reunidos na casa de Deus'
  ].join('\n');

  const parsed = evaluate(`parsePastedCifraText(${JSON.stringify(pasted)})`);
  assert.equal(parsed.title, 'Vamos Celebrar');
  assert.equal(parsed.artist, 'Amor e Adoração');
  assert.equal(parsed.key, 'E');
  assert.match(parsed.capo, /2ª casa/);
  assert.match(parsed.content, /\[Intro\] E A E D/);
  assert.match(parsed.notes, /Capotraste/);
});

test('helpers de data e liturgia', () => {
  assert.equal(evaluate('formatEscalaDate("2026-12-08")'), '08/12/2026');
  assert.equal(evaluate('getDayOfWeekName("2026-12-08")'), 'Terça-feira');
  assert.equal(evaluate('getLiturgicalBadgeClass("Advento")'), 'liturgic-roxo');
  assert.equal(evaluate('getLiturgicalBadgeClass("Tempo Comum")'), 'liturgic-verde');
  assert.equal(evaluate('getMomentoColor("Entrada")'), '#3b82f6');
});
