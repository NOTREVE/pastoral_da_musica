'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const APP_PATH = path.join(__dirname, '..', '..', 'app.js');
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
    removeEventListener() {},
    scrollTo() {},
    scrollBy() {}
  };

  const documentStub = {
    body: { setAttribute() {} },
    documentElement: {
      getAttribute() { return 'dark'; },
      setAttribute() {}
    },
    visibilityState: 'visible',
    title: '',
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

module.exports = { createAppContext };
