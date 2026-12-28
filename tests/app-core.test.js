'use strict';

const assert = require('node:assert/strict');
const vm = require('node:vm');
const { test } = require('node:test');

const { createAppContext } = require('./helpers/app-context');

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

test('isChordLine reconhece notação do Cifra Club (7M, parênteses e °)', () => {
  assert.equal(evaluate('isChordLine("D7M")'), true);
  assert.equal(evaluate('isChordLine("( D7M(6/9)  E7(4) )")'), true);
  assert.equal(evaluate('isChordLine("F7M/C")'), true);
  assert.equal(evaluate('isChordLine("  Bm7(5+)  A#°")'), true);
  assert.equal(evaluate('isChordLine("Do meu Senhor, (do meu se....nhor)")'), false);
  assert.equal(evaluate('isChordLine("Em Jesus")'), false);
  assert.equal(evaluate('isChordLine("A transformar")'), false);
  assert.equal(evaluate('isChordLine("Tom: Em")'), true);
  assert.equal(evaluate('transposeChordToken("F7M/C", 2)'), 'G7M/D');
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

test('música pode pertencer a mais de um momento da missa', () => {
  assert.equal(
    evaluate('JSON.stringify(getSongMomentos({ momentoMissa: "Entrada | Final / Envio" }))'),
    '["Entrada","Final / Envio"]'
  );
  assert.equal(
    evaluate('JSON.stringify(getSongMomentos({ momentoMissa: "Entrada" }))'),
    '["Entrada"]'
  );
  assert.equal(
    evaluate('formatMomentosMissa(["Entrada", "Final / Envio", "Entrada", "Inválido"])'),
    'Entrada | Final / Envio'
  );
  assert.equal(evaluate('formatMomentosMissa([])'), 'Outro');
  assert.equal(
    evaluate('sanitizeSongRecord({ id: "x", title: "Teste", content: "C", momentoMissa: "Entrada | Final / Envio" }).momentoMissa'),
    'Entrada | Final / Envio'
  );
});

test('normalizeCapoFromNotes acompanha a observação editada', () => {
  assert.equal(evaluate('normalizeCapoFromNotes("Capotraste na 2ª casa • Tom real: Bm")'), 'Capotraste na 2ª casa');
  assert.equal(evaluate('normalizeCapoFromNotes("Capo na 4ª casa")'), 'Capotraste na 4ª casa');
  assert.equal(evaluate('normalizeCapoFromNotes("Capotraste: 3ª casa")'), 'Capotraste na 3ª casa');
  assert.equal(evaluate('normalizeCapoFromNotes("")'), 'Sem capotraste');
  assert.equal(evaluate('normalizeCapoFromNotes("Solo no teclado")'), 'Sem capotraste');
});

test('extractLyricsOnly remove acordes e mantém a letra limpa', () => {
  const sample = [
    'Tom: G',
    '',
    '[Intro] G  D  Em  C',
    '',
    '[Refrão]',
    '',
    'G              D',
    'Canta essa letra',
    'Em     C',
    'A__mém, Senhor'
  ].join('\n');
  const result = evaluate(`extractLyricsOnly(${JSON.stringify(sample)})`);
  assert.equal(result, '[Refrão]\n\nCanta essa letra\nAmém, Senhor');
  assert.equal(evaluate('extractLyricsOnly("Tom: C\\n\\nC  G\\n")'), '[Música instrumental]');
});

test('busca ignora acentos e maiúsculas', () => {
  assert.equal(evaluate('normalizeSearchText("Glória, Glória Anjos do Céu")'), 'gloria, gloria anjos do ceu');
  assert.equal(evaluate('songMatchesSearch({ title: "Glória, Glória Anjos do Céu", artist: "CNBB", content: "Cantam todos" }, "gloria")'), true);
  assert.equal(evaluate('songMatchesSearch({ title: "Amém", artist: "Músicas Católicas", content: "Amém" }, "amem")'), true);
  assert.equal(evaluate('songMatchesSearch({ title: "Casa", artist: "Colo de Deus", content: "Andei falando de Você" }, "voce")'), true);
  assert.equal(evaluate('songMatchesSearch({ title: "Santo III", artist: "CNBB", content: "Santo" }, "gloria")'), false);
});

test('carrega preferências do visualizador salvas', () => {
  evaluate('localStorage.setItem("cifras_viewer_font_size", "21"); localStorage.setItem("cifras_viewer_scroll_speed", "5"); localStorage.setItem("cifras_viewer_lyrics_only", "1"); loadViewerPreferences();');
  assert.equal(evaluate('fontSize'), 21);
  assert.equal(evaluate('autoScrollSpeed'), 5);
  assert.equal(evaluate('viewerLyricsOnly'), true);
  evaluate('localStorage.removeItem("cifras_viewer_font_size"); localStorage.removeItem("cifras_viewer_scroll_speed"); localStorage.removeItem("cifras_viewer_lyrics_only"); fontSize = 15; autoScrollSpeed = 2; viewerLyricsOnly = false;');
});

test('transposeChordSheetText transpõe acordes e preserva seções e letra', () => {
  const sample = [
    'Tom: A',
    '',
    '[Intro] A  D/F#  E7(4)',
    '[Ponte] A',
    '',
    '[Refrão]',
    'A            D',
    'Todos reunidos na casa de Deus',
    '[Final] F#m  Bm  E  A  (2x)'
  ].join('\n');

  const expected = [
    'Tom: G',
    '',
    '[Intro] G  C/E  D7(4)',
    '[Ponte] G',
    '',
    '[Refrão]',
    'G            C',
    'Todos reunidos na casa de Deus',
    '[Final] Em  Am  D  G  (2x)'
  ].join('\n');

  assert.equal(evaluate(`transposeChordSheetText(${JSON.stringify(sample)}, -2)`), expected);
  assert.equal(evaluate(`transposeChordSheetText(${JSON.stringify(sample)}, 0)`), sample);
  assert.equal(evaluate(`transposeChordSheetText(${JSON.stringify(sample)}, 12)`), sample);
});

test('wrapChordSheetText quebra linhas longas mantendo acordes alinhados', () => {
  const sample = [
    'F               C               Dm',
    'Povo de Deus foi assim Deus cumpriu a palavra',
    '',
    'Bb              F               C',
    'Uma virgem irá conceber e a visita de Deus'
  ].join('\n');

  const wrapped = evaluate(`wrapChordSheetText(${JSON.stringify(sample)}, 32)`);
  const lines = wrapped.split('\n');
  assert.ok(lines.every(line => line.length <= 32), `Linha excedeu 32 colunas: ${wrapped}`);
  assert.equal(lines[0], 'F               C');
  assert.equal(lines[1], 'Povo de Deus foi assim Deus');
  assert.equal(lines[2], '    Dm');
  assert.equal(lines[3], 'cumpriu a palavra');
});

test('hasUnsavedKeyChange detecta alteração de tom temporária', () => {
  evaluate('semitoneDelta = 0; viewerMinorMode = false;');
  assert.equal(evaluate('hasUnsavedKeyChange({ originalKey: "A" })'), false);
  evaluate('semitoneDelta = -2; viewerMinorMode = false;');
  assert.equal(evaluate('hasUnsavedKeyChange({ originalKey: "A" })'), true);
  evaluate('semitoneDelta = 0; viewerMinorMode = true;');
  assert.equal(evaluate('hasUnsavedKeyChange({ originalKey: "C" })'), true);
  evaluate('semitoneDelta = 0; viewerMinorMode = false;');
});

test('missa só pode ser concluída depois de passar e fica marcada', () => {
  assert.equal(evaluate('isEscalaCompleted({ completed: true })'), true);
  assert.equal(evaluate('isEscalaCompleted({ completed: 1 })'), true);
  assert.equal(evaluate('isEscalaCompleted({ completed: "1" })'), true);
  assert.equal(evaluate('isEscalaCompleted({ completed: false })'), false);
  assert.equal(evaluate('isEscalaCompleted({})'), false);
  assert.equal(evaluate('isEscalaCompleted(null)'), false);

  assert.equal(evaluate('isEscalaPast({ date: "2026-12-20", time: "19:30" }, new Date(2026, 11, 21, 8, 0))'), true);
  assert.equal(evaluate('isEscalaPast({ date: "2026-12-20", time: "19:30" }, new Date(2026, 11, 20, 19, 29))'), false);
  assert.equal(evaluate('isEscalaPast({ date: "2026-12-20", time: "19:30" }, new Date(2026, 11, 20, 19, 30))'), true);
  assert.equal(evaluate('isEscalaPast({ date: "2026-12-20", time: "" }, new Date(2026, 11, 20, 23, 0))'), false);
  assert.equal(evaluate('isEscalaPast({ date: "2026-12-21", time: "19:30" }, new Date(2026, 11, 20, 23, 0))'), false);
  assert.equal(evaluate('isEscalaPast({ date: "data-invalida", time: "19:30" }, new Date(2026, 11, 20, 23, 0))'), false);

  assert.equal(evaluate('sanitizeEscalaRecord({ title: "Missa", date: "2026-12-20", completed: true }).completed'), true);
  assert.equal(evaluate('sanitizeEscalaRecord({ title: "Missa", date: "2026-12-20" }).completed'), false);
});

test('missa concluída fica somente para consulta e não pode ser executada', () => {
  assert.equal(evaluate('canPlayEscala({ completed: true })'), false);
  assert.equal(evaluate('canPlayEscala({ completed: "1" })'), false);
  assert.equal(evaluate('canPlayEscala({ completed: false })'), true);
  assert.equal(evaluate('canPlayEscala({})'), true);
  assert.equal(evaluate('canPlayEscala(null)'), false);
});

test('atalho de próxima missa ignora missas concluídas', () => {
  const result = evaluate(`(() => {
    const prev = escalas;
    escalas = [
      { id: 'concluida', title: 'Concluída', date: '2026-12-25', time: '19:30', completed: true },
      { id: 'futura', title: 'Futura', date: '2026-12-28', time: '19:30' }
    ];
    const info = getNextMissaShortcutInfo();
    escalas = prev;
    return info && info.escala && info.escala.id;
  })()`);
  assert.equal(result, 'futura');
});

test('formatChordSheet destaca seções e acordes sem quebrar o texto da seção', () => {
  const html = evaluate('formatChordSheet("[Final] F  C\\nF        C\\nLetra da música", 0)');
  assert.match(html, /<span class="section-token" style="color:var\(--text-muted\);font-weight:bold;">\[Final\]<\/span>/);
  assert.equal((html.match(/class="chord-token"/g) || []).length, 4);
  assert.match(html, /Letra da música/);
});

test('partituras simplificadas substituem listas antigas e preservam personalizadas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    const instrumentsOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.instrument);
    return {
      vamosFiles: filesOf('ejc-1'),
      vamosInstruments: instrumentsOf('ejc-1'),
      alegresFiles: filesOf('ejc-2'),
      exampleUsedByAny: DEFAULT_SONGS.some(s => (s.partituras || []).some(p => /partitura-exemplo-/.test(p.url || '')))
    };
  })()`);
  assert.deepEqual(Array.from(info.vamosFiles), ['vamos-celebrar-p1.svg', 'vamos-celebrar.pdf']);
  assert.deepEqual(Array.from(info.vamosInstruments), ['Prévia', 'Partitura completa (PDF)']);
  assert.deepEqual(Array.from(info.alegresFiles), ['alegres-vamos-a-casa-do-pai-p1.svg', 'alegres-vamos-a-casa-do-pai.pdf']);
  assert.equal(info.exampleUsedByAny, false);

  const migrated = evaluate(`(() => {
    const old = [
      { id: 'ejc-1', title: 'Vamos Celebrar', partituras: [
        { instrument: 'Violino (Dó)', url: './partitura-exemplo-violino.svg', fileName: 'partitura-exemplo-violino.svg' },
        { instrument: 'Sax Alto (Mib)', url: './partitura-exemplo-sax.svg', fileName: 'partitura-exemplo-sax.svg' }
      ] },
      { id: 'ejc-1', title: 'Vamos Celebrar 2 páginas', partituras: [
        { instrument: 'Prévia (p. 1)', url: './partituras/vamos-celebrar-p1.svg', fileName: 'vamos-celebrar-p1.svg' },
        { instrument: 'Prévia (p. 2)', url: './partituras/vamos-celebrar-p2.svg', fileName: 'vamos-celebrar-p2.svg' },
        { instrument: 'Partitura completa (PDF)', url: './partituras/vamos-celebrar.pdf', fileName: 'vamos-celebrar.pdf' }
      ] },
      { id: 'ejc-2', title: 'Alegres', partituras: [
        { instrument: 'Prévia (p. 1)', url: './partituras/alegres-vamos-a-casa-do-pai-p1.svg', fileName: 'alegres-vamos-a-casa-do-pai-p1.svg' },
        { instrument: 'Prévia (p. 2)', url: './partituras/alegres-vamos-a-casa-do-pai-p2.svg', fileName: 'alegres-vamos-a-casa-do-pai-p2.svg' },
        { instrument: 'Partitura completa (PDF)', url: './partituras/alegres-vamos-a-casa-do-pai.pdf', fileName: 'alegres-vamos-a-casa-do-pai.pdf' }
      ] }
    ];
    const merged = mergeSongsWithDefaults(old);
    return {
      vamos: merged.find(x => x.id === 'ejc-1').partituras.map(p => p.fileName),
      alegres: merged.find(x => x.id === 'ejc-2').partituras.map(p => p.fileName)
    };
  })()`);
  assert.deepEqual(Array.from(migrated.vamos), ['vamos-celebrar-p1.svg', 'vamos-celebrar.pdf']);
  assert.deepEqual(Array.from(migrated.alegres), ['alegres-vamos-a-casa-do-pai-p1.svg', 'alegres-vamos-a-casa-do-pai.pdf']);

  const custom = evaluate(`(() => {
    const old = [{ id: 'ejc-1', title: 'Vamos Celebrar', partituras: [
      { instrument: 'Personalizada', url: './partituras/custom.pdf', fileName: 'custom.pdf' }
    ] }];
    return mergeSongsWithDefaults(old).find(x => x.id === 'ejc-1').partituras[0].fileName;
  })()`);
  assert.equal(custom, 'custom.pdf');
});

test('lote 2 de partituras simplificadas anexado a três músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    const merged = mergeSongsWithDefaults([{ id: 'cc-35', title: 'Eu Te Levantarei', partituras: [] }]);
    return {
      ejc4: filesOf('ejc-4'),
      cc35: filesOf('cc-35'),
      cc45: filesOf('cc-45'),
      mergedCc35: merged.find(x => x.id === 'cc-35').partituras.map(p => p.fileName)
    };
  })()`);
  assert.deepEqual(Array.from(info.ejc4), ['senhor-que-vieste-salvar-p1.svg', 'senhor-que-vieste-salvar.pdf']);
  assert.deepEqual(Array.from(info.cc35), ['eu-te-levantarei-p1.svg', 'eu-te-levantarei.pdf']);
  assert.deepEqual(Array.from(info.cc45), ['um-coracao-para-amar-p1.svg', 'um-coracao-para-amar.pdf']);
  assert.deepEqual(Array.from(info.mergedCc35), ['eu-te-levantarei-p1.svg', 'eu-te-levantarei.pdf']);
});

test('lote 3 de partituras simplificadas anexado a mais três músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc06: filesOf('cc-06'), ejc5: filesOf('ejc-5'), cc14: filesOf('cc-14') };
  })()`);
  assert.deepEqual(Array.from(info.cc06), ['sobe-a-jerusalem-p1.svg', 'sobe-a-jerusalem.pdf']);
  assert.deepEqual(Array.from(info.ejc5), ['gloria-gloria-anjos-do-ceu-p1.svg', 'gloria-gloria-anjos-do-ceu.pdf']);
  assert.deepEqual(Array.from(info.cc14), ['vigia-esperando-a-aurora-p1.svg', 'vigia-esperando-a-aurora.pdf']);
});

test('lote 4 de partituras simplificadas anexado a mais quatro músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc46: filesOf('cc-46'), cc33: filesOf('cc-33'), ejc22: filesOf('ejc-22'), ejc26: filesOf('ejc-26') };
  })()`);
  assert.deepEqual(Array.from(info.cc46), ['quero-te-dar-a-paz-p1.svg', 'quero-te-dar-a-paz.pdf']);
  assert.deepEqual(Array.from(info.cc33), ['acalma-minha-tempestade-p1.svg', 'acalma-minha-tempestade.pdf']);
  assert.deepEqual(Array.from(info.ejc22), ['ninguem-te-ama-como-eu-p1.svg', 'ninguem-te-ama-como-eu.pdf']);
  assert.deepEqual(Array.from(info.ejc26), ['o-senhor-e-rei-p1.svg', 'o-senhor-e-rei.pdf']);
});

test('lote 5 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc32: filesOf('ejc-32'), cc11: filesOf('cc-11') };
  })()`);
  assert.deepEqual(Array.from(info.ejc32), ['yeshua-p1.svg', 'yeshua.pdf']);
  assert.deepEqual(Array.from(info.cc11), ['consagracao-a-nossa-senhora-p1.svg', 'consagracao-a-nossa-senhora.pdf']);
});

test('lote 6: Casa e Mística Sublime com partituras simplificadas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    const mistica = DEFAULT_SONGS.find(s => s.id === 'cc-54');
    return { cc39: filesOf('cc-39'), cc54: filesOf('cc-54'), misticaTitle: mistica.title, misticaKey: mistica.originalKey };
  })()`);
  assert.deepEqual(Array.from(info.cc39), ['casa-p1.svg', 'casa.pdf']);
  assert.deepEqual(Array.from(info.cc54), ['mistica-sublime-p1.svg', 'mistica-sublime.pdf']);
  assert.equal(info.misticaTitle, 'Mística Sublime');
  assert.equal(info.misticaKey, 'C');
});

test('lote 7 de partituras simplificadas anexado a mais seis músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return {
      ejc10: filesOf('ejc-10'),
      ejc7: filesOf('ejc-7'),
      cc24: filesOf('cc-24'),
      cc37: filesOf('cc-37'),
      cc07: filesOf('cc-07'),
      cc03: filesOf('cc-03')
    };
  })()`);
  assert.deepEqual(Array.from(info.ejc10), ['daqui-do-meu-lugar-p1.svg', 'daqui-do-meu-lugar.pdf']);
  assert.deepEqual(Array.from(info.ejc7), ['a-nos-descei-divina-luz-p1.svg', 'a-nos-descei-divina-luz.pdf']);
  assert.deepEqual(Array.from(info.cc24), ['senhor-quem-entrara-p1.svg', 'senhor-quem-entrara.pdf']);
  assert.deepEqual(Array.from(info.cc37), ['terra-seca-p1.svg', 'terra-seca.pdf']);
  assert.deepEqual(Array.from(info.cc07), ['santo-iii-p1.svg', 'santo-iii.pdf']);
  assert.deepEqual(Array.from(info.cc03), ['kyrie-capella-p1.svg', 'kyrie-capella.pdf']);
});

test('lote 8 de partituras simplificadas anexado a mais quatro músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    const maria = DEFAULT_SONGS.find(s => s.id === 'cc-13');
    return {
      ejc8: filesOf('ejc-8'),
      ejc33: filesOf('ejc-33'),
      cc13: filesOf('cc-13'),
      cc34: filesOf('cc-34'),
      mariaKey: maria.originalKey,
      mariaCapo: maria.capo
    };
  })()`);
  assert.deepEqual(Array.from(info.ejc8), ['aleluia-a-minha-alma-abrirei-p1.svg', 'aleluia-a-minha-alma-abrirei.pdf']);
  assert.deepEqual(Array.from(info.ejc33), ['podes-reinar-p1.svg', 'podes-reinar.pdf']);
  assert.deepEqual(Array.from(info.cc13), ['maria-de-nazare-p1.svg', 'maria-de-nazare.pdf']);
  assert.deepEqual(Array.from(info.cc34), ['em-teu-altar-p1.svg', 'em-teu-altar.pdf']);
  assert.equal(info.mariaKey, 'D');
  assert.match(info.mariaCapo, /2ª casa/);
});

test('lote 9 de partituras simplificadas anexado a mais três músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc32: filesOf('cc-32'), cc47: filesOf('cc-47'), cc05: filesOf('cc-05') };
  })()`);
  assert.deepEqual(Array.from(info.cc32), ['teus-planos-p1.svg', 'teus-planos.pdf']);
  assert.deepEqual(Array.from(info.cc47), ['cordeiro-de-deus-amor-e-adoracao-p1.svg', 'cordeiro-de-deus-amor-e-adoracao.pdf']);
  assert.deepEqual(Array.from(info.cc05), ['alguem-do-povo-exclama-p1.svg', 'alguem-do-povo-exclama.pdf']);
});

test('lote 10 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc20: filesOf('cc-20'), cc38: filesOf('cc-38') };
  })()`);
  assert.deepEqual(Array.from(info.cc20), ['romanos-12-p1.svg', 'romanos-12.pdf']);
  assert.deepEqual(Array.from(info.cc38), ['deixa-deus-sonhar-em-ti-p1.svg', 'deixa-deus-sonhar-em-ti.pdf']);
});

test('lote 11 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc31: filesOf('cc-31'), ejc20: filesOf('ejc-20') };
  })()`);
  assert.deepEqual(Array.from(info.cc31), ['fogo-abrasador-p1.svg', 'fogo-abrasador.pdf']);
  assert.deepEqual(Array.from(info.ejc20), ['tomado-pela-mao-p1.svg', 'tomado-pela-mao.pdf']);
});

test('lote 12 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc26: filesOf('cc-26'), cc02: filesOf('cc-02') };
  })()`);
  assert.deepEqual(Array.from(info.cc26), ['quem-nos-separara-p1.svg', 'quem-nos-separara.pdf']);
  assert.deepEqual(Array.from(info.cc02), ['em-nome-do-pai-p1.svg', 'em-nome-do-pai.pdf']);
});

test('lote 13 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc10: filesOf('cc-10'), ejc18: filesOf('ejc-18') };
  })()`);
  assert.deepEqual(Array.from(info.cc10), ['maria-de-deus-nossa-senhora-da-paz-p1.svg', 'maria-de-deus-nossa-senhora-da-paz.pdf']);
  assert.deepEqual(Array.from(info.ejc18), ['vejam-eu-andei-pelas-vilas-p1.svg', 'vejam-eu-andei-pelas-vilas.pdf']);
});

test('lote 14 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc6: filesOf('ejc-6'), cc44: filesOf('cc-44') };
  })()`);
  assert.deepEqual(Array.from(info.ejc6), ['tua-palavra-e-como-fogo-p1.svg', 'tua-palavra-e-como-fogo.pdf']);
  assert.deepEqual(Array.from(info.cc44), ['aleluia-quando-estamos-unidos-p1.svg', 'aleluia-quando-estamos-unidos.pdf']);
});

test('lote 15 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc23: filesOf('ejc-23'), ejc21: filesOf('ejc-21') };
  })()`);
  assert.deepEqual(Array.from(info.ejc23), ['espirito-enche-a-minha-vida-p1.svg', 'espirito-enche-a-minha-vida.pdf']);
  assert.deepEqual(Array.from(info.ejc21), ['abraco-de-pai-p1.svg', 'abraco-de-pai.pdf']);
});

test('lote 16 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc12: filesOf('cc-12'), cc41: filesOf('cc-41') };
  })()`);
  assert.deepEqual(Array.from(info.cc12), ['imaculada-maria-de-deus-p1.svg', 'imaculada-maria-de-deus.pdf']);
  assert.deepEqual(Array.from(info.cc41), ['coracao-novo-p1.svg', 'coracao-novo.pdf']);
});

test('lote 17 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc35: filesOf('ejc-35'), cc53: filesOf('cc-53') };
  })()`);
  assert.deepEqual(Array.from(info.ejc35), ['cheiro-de-rosas-p1.svg', 'cheiro-de-rosas.pdf']);
  assert.deepEqual(Array.from(info.cc53), ['povo-de-deus-foi-assim-p1.svg', 'povo-de-deus-foi-assim.pdf']);
});

test('lote 18 de partituras simplificadas anexado a mais uma música', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc25: filesOf('cc-25') };
  })()`);
  assert.deepEqual(Array.from(info.cc25), ['gloria-a-deus-nas-alturas-2-p1.svg', 'gloria-a-deus-nas-alturas-2.pdf']);
});

test('lote 19 de partituras simplificadas anexado a mais uma música', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc09: filesOf('cc-09') };
  })()`);
  assert.deepEqual(Array.from(info.cc09), ['quando-teu-pai-revelou-p1.svg', 'quando-teu-pai-revelou.pdf']);
});

test('lote 20 de partituras simplificadas anexado a mais uma música', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc48: filesOf('cc-48') };
  })()`);
  assert.deepEqual(Array.from(info.cc48), ['eu-sou-o-pao-que-vem-do-ceu-p1.svg', 'eu-sou-o-pao-que-vem-do-ceu.pdf']);
});

test('lote 21 de partituras simplificadas anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc24: filesOf('ejc-24'), ejc16: filesOf('ejc-16') };
  })()`);
  assert.deepEqual(Array.from(info.ejc24), ['quem-e-esta-que-avanca-como-aurora-p1.svg', 'quem-e-esta-que-avanca-como-aurora.pdf']);
  assert.deepEqual(Array.from(info.ejc16), ['cordeiro-shalom-p1.svg', 'cordeiro-shalom.pdf']);
});

test('lote 22 de partituras simplificadas anexado a mais uma música', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc04: filesOf('cc-04') };
  })()`);
  assert.deepEqual(Array.from(info.cc04), ['gloria-a-deus-nas-alturas-p1.svg', 'gloria-a-deus-nas-alturas.pdf']);
});

test('lote 23 de partituras simplificadas anexado a mais uma música', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc22: filesOf('cc-22') };
  })()`);
  assert.deepEqual(Array.from(info.cc22), ['estrangeiro-aqui-p1.svg', 'estrangeiro-aqui.pdf']);
});

test('lote 24 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc30: filesOf('ejc-30'), ejc9: filesOf('ejc-9') };
  })()`);
  assert.deepEqual(Array.from(info.ejc30), ['vamos-cantar-p1.svg', 'vamos-cantar.pdf']);
  assert.deepEqual(Array.from(info.ejc9), ['vai-falar-no-evangelho-p1.svg', 'vai-falar-no-evangelho.pdf']);
});

test('lote 25 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc19: filesOf('ejc-19'), cc17: filesOf('cc-17') };
  })()`);
  assert.deepEqual(Array.from(info.ejc19), ['olho-em-tudo-p1.svg', 'olho-em-tudo.pdf']);
  assert.deepEqual(Array.from(info.cc17), ['aleluia-tempo-da-quaresma-ou-advento-p1.svg', 'aleluia-tempo-da-quaresma-ou-advento.pdf']);
});

test('lote 26 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc27: filesOf('ejc-27'), ejc29: filesOf('ejc-29') };
  })()`);
  assert.deepEqual(Array.from(info.ejc27), ['vem-vem-espirito-santo-p1.svg', 'vem-vem-espirito-santo.pdf']);
  assert.deepEqual(Array.from(info.ejc29), ['chuva-de-graca-p1.svg', 'chuva-de-graca.pdf']);
});

test('lote 27 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc12: filesOf('ejc-12'), cc16: filesOf('cc-16') };
  })()`);
  assert.deepEqual(Array.from(info.ejc12), ['a-mesa-santa-que-preparamos-p1.svg', 'a-mesa-santa-que-preparamos.pdf']);
  assert.deepEqual(Array.from(info.cc16), ['uma-vela-acendemos-neste-momento-p1.svg', 'uma-vela-acendemos-neste-momento.pdf']);
});

test('lote 28 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc28: filesOf('cc-28'), cc50: filesOf('cc-50') };
  })()`);
  assert.deepEqual(Array.from(info.cc28), ['a-certeza-que-vive-em-mim-p1.svg', 'a-certeza-que-vive-em-mim.pdf']);
  assert.deepEqual(Array.from(info.cc50), ['senhor-que-vindes-visitar-p1.svg', 'senhor-que-vindes-visitar.pdf']);
});

test('lote 29 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc25: filesOf('ejc-25'), ejc28: filesOf('ejc-28') };
  })()`);
  assert.deepEqual(Array.from(info.ejc25), ['a-escolhida-p1.svg', 'a-escolhida.pdf']);
  assert.deepEqual(Array.from(info.ejc28), ['derrama-o-teu-amor-aqui-p1.svg', 'derrama-o-teu-amor-aqui.pdf']);
});

test('lote 30 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc13: filesOf('ejc-13'), ejc14: filesOf('ejc-14') };
  })()`);
  assert.deepEqual(Array.from(info.ejc13), ['doa-a-tua-vida-p1.svg', 'doa-a-tua-vida.pdf']);
  assert.deepEqual(Array.from(info.ejc14), ['santo-tradicional-p1.svg', 'santo-tradicional.pdf']);
});

test('lote 31 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc36: filesOf('ejc-36'), ejc37: filesOf('ejc-37') };
  })()`);
  assert.deepEqual(Array.from(info.ejc36), ['conheco-um-coracao-p1.svg', 'conheco-um-coracao.pdf']);
  assert.deepEqual(Array.from(info.ejc37), ['o-meu-lugar-e-o-ceu-p1.svg', 'o-meu-lugar-e-o-ceu.pdf']);
});

test('lote 32 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc51: filesOf('cc-51'), cc08: filesOf('cc-08') };
  })()`);
  assert.deepEqual(Array.from(info.cc51), ['aleluia-eis-a-serva-do-senhor-p1.svg', 'aleluia-eis-a-serva-do-senhor.pdf']);
  assert.deepEqual(Array.from(info.cc08), ['amem-p1.svg', 'amem.pdf']);
});

test('lote 33 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc11: filesOf('ejc-11'), ejc15: filesOf('ejc-15') };
  })()`);
  assert.deepEqual(Array.from(info.ejc11), ['estar-em-tuas-maos-p1.svg', 'estar-em-tuas-maos.pdf']);
  assert.deepEqual(Array.from(info.ejc15), ['santo-de-felipe-p1.svg', 'santo-de-felipe.pdf']);
});

test('lote 34 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc15: filesOf('cc-15'), cc49: filesOf('cc-49') };
  })()`);
  assert.deepEqual(Array.from(info.cc15), ['hino-da-infancia-missionaria-p1.svg', 'hino-da-infancia-missionaria.pdf']);
  assert.deepEqual(Array.from(info.cc49), ['ouve-se-na-terra-o-grito-p1.svg', 'ouve-se-na-terra-o-grito.pdf']);
});

test('lote 35 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc42: filesOf('cc-42'), cc30: filesOf('cc-30') };
  })()`);
  assert.deepEqual(Array.from(info.cc42), ['hino-de-nossa-senhora-p1.svg', 'hino-de-nossa-senhora.pdf']);
  assert.deepEqual(Array.from(info.cc30), ['augusta-rainha-p1.svg', 'augusta-rainha.pdf']);
});

test('lote 36 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { ejc17: filesOf('ejc-17'), ejc34: filesOf('ejc-34') };
  })()`);
  assert.deepEqual(Array.from(info.ejc17), ['aonde-iremos-nos-p1.svg', 'aonde-iremos-nos.pdf']);
  assert.deepEqual(Array.from(info.ejc34), ['regaco-acolhedor-p1.svg', 'regaco-acolhedor.pdf']);
});

test('lote 37 de partituras simplificadas (transcrição própria, tom real com capotraste) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc21: filesOf('cc-21'), cc43: filesOf('cc-43') };
  })()`);
  assert.deepEqual(Array.from(info.cc21), ['paisagem-p1.svg', 'paisagem.pdf']);
  assert.deepEqual(Array.from(info.cc43), ['salmo-17-p1.svg', 'salmo-17.pdf']);
});

test('lote 38 de partituras simplificadas (transcrição própria, tom real com capotraste) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc19: filesOf('cc-19'), cc36: filesOf('cc-36') };
  })()`);
  assert.deepEqual(Array.from(info.cc19), ['ouco-uma-voz-la-no-deserto-p1.svg', 'ouco-uma-voz-la-no-deserto.pdf']);
  assert.deepEqual(Array.from(info.cc36), ['99-ovelhas-p1.svg', '99-ovelhas.pdf']);
});

test('lote 39 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc29: filesOf('cc-29'), cc52: filesOf('cc-52') };
  })()`);
  assert.deepEqual(Array.from(info.cc29), ['pescador-de-homens-p1.svg', 'pescador-de-homens.pdf']);
  assert.deepEqual(Array.from(info.cc52), ['muito-suspira-por-ti-p1.svg', 'muito-suspira-por-ti.pdf']);
});

test('lote 40 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc01: filesOf('cc-01'), cc40: filesOf('cc-40') };
  })()`);
  assert.deepEqual(Array.from(info.cc01), ['salve-maria-p1.svg', 'salve-maria.pdf']);
  assert.deepEqual(Array.from(info.cc40), ['nao-ha-outro-alem-de-ti-p1.svg', 'nao-ha-outro-alem-de-ti.pdf']);
});

test('lote 41 de partituras simplificadas (transcrição própria) anexado a mais duas músicas', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc18: filesOf('cc-18'), cc27: filesOf('cc-27') };
  })()`);
  assert.deepEqual(Array.from(info.cc18), ['a-nossa-oferta-apresentamos-p1.svg', 'a-nossa-oferta-apresentamos.pdf']);
  assert.deepEqual(Array.from(info.cc27), ['bem-aventurados-coracao-de-pobre-p1.svg', 'bem-aventurados-coracao-de-pobre.pdf']);
});

test('lote 42 de partituras simplificadas (transcrição própria) anexado à última música pendente', () => {
  const info = evaluate(`(() => {
    const filesOf = id => (DEFAULT_SONGS.find(s => s.id === id).partituras || []).map(p => p.fileName);
    return { cc23: filesOf('cc-23') };
  })()`);
  assert.deepEqual(Array.from(info.cc23), ['te-buscar-p1.svg', 'te-buscar.pdf']);
});

test('todas as 91 músicas do repertório padrão possuem partitura simplificada', () => {
  const info = evaluate(`(() => {
    const all = DEFAULT_SONGS;
    const withParts = all.filter(s => Array.isArray(s.partituras) && s.partituras.length >= 2);
    const missing = all.filter(s => !Array.isArray(s.partituras) || s.partituras.length < 2).map(s => s.id);
    return { total: all.length, withParts: withParts.length, missing };
  })()`);
  assert.equal(info.total, 91);
  assert.equal(info.withParts, 91);
  assert.deepEqual(Array.from(info.missing), []);
});

test('todas as partituras estão no tom da cifra do app (tom real com capotraste)', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const partiturasDir = path.join(__dirname, '..', 'partituras');
  const list = JSON.parse(evaluate(`JSON.stringify(DEFAULT_SONGS
    .filter(s => Array.isArray(s.partituras) && s.partituras.length > 0)
    .map(s => ({
      id: s.id,
      title: s.title,
      originalKey: s.originalKey,
      capo: s.capo,
      files: s.partituras.map(p => p.fileName)
    })))`));
  assert.ok(list.length >= 24, 'esperava ao menos 24 músicas com partitura');

  const majorFifths = {
    C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7,
    F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7,
    // Enarmônicos com sustenido usados ao transpor a partir de tons com bemóis
    'A#': -2, 'D#': -3, 'G#': -4
  };
  const minorFifths = {
    A: 0, E: 1, B: 2, 'F#': 3, 'C#': 4, 'G#': 5, 'D#': 6, 'A#': 7,
    D: -1, G: -2, C: -3, F: -4, Bb: -5, Eb: -6, Ab: -7
  };
  const sharpNotes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const flatsToSharps = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#', Cb: 'B' };
  const transposeRoot = (root, semitones) => {
    const idx = sharpNotes.indexOf(flatsToSharps[root] || root);
    return sharpNotes[(((idx + semitones) % 12) + 12) % 12];
  };

  for (const song of list) {
    const pdf = song.files.find(f => f.endsWith('.pdf'));
    const svg = song.files.find(f => f.endsWith('-p1.svg'));
    assert.ok(pdf, `${song.id}: PDF ausente na lista`);
    assert.ok(svg, `${song.id}: prévia SVG ausente na lista`);
    const slug = pdf.replace(/\.pdf$/, '');
    for (const file of [pdf, svg, `${slug}.musicxml`]) {
      assert.ok(fs.existsSync(path.join(partiturasDir, file)), `${song.id}: arquivo ${file} não encontrado`);
    }
    const xml = fs.readFileSync(path.join(partiturasDir, `${slug}.musicxml`), 'utf8');
    const keyMatch = /<key><fifths>(-?\d+)<\/fifths><mode>([^<]+)<\/mode><\/key>/.exec(xml);
    assert.ok(keyMatch, `${song.id}: MusicXML sem tonalidade`);
    const keyMatchApp = /^([A-G][#b]?)(m?)$/.exec(String(song.originalKey || 'C'));
    assert.ok(keyMatchApp, `${song.id}: tom inválido ${song.originalKey}`);
    const capoMatch = /(\d+)/.exec(String(song.capo || ''));
    const capo = capoMatch ? Number(capoMatch[1]) : 0;
    // Com capotraste, a partitura segue o tom real (cifra + casa do capotraste).
    const root = capo > 0 ? transposeRoot(keyMatchApp[1], capo) : keyMatchApp[1];
    const minor = !!keyMatchApp[2];
    const table = minor ? minorFifths : majorFifths;
    const actualFifths = Number(keyMatch[1]);
    const expectedFifths = table[root];
    // Aceita enarmonia (ex.: Db maior = C# maior: -5 ou +7 sustenidos).
    const enharmonic = Math.abs(actualFifths - expectedFifths) === 12;
    assert.ok(
      actualFifths === expectedFifths || enharmonic,
      `${song.id} (${song.title}): armadura da partitura difere do tom ${song.originalKey}${capo ? ` + capotraste ${capo}` : ''}`
    );
    assert.equal(
      keyMatch[2],
      minor ? 'minor' : 'major',
      `${song.id} (${song.title}): modo da partitura difere do tom ${song.originalKey}`
    );
  }
});

test('impressão do roteiro inclui resumo e cifras completas', () => {
  const result = evaluate(`(() => {
    const prev = songs;
    songs = [
      { id: 's1', title: 'Música Um', artist: 'Artista', originalKey: 'G', capo: 'Sem capotraste', notes: '', content: '[Intro] G  D\\nG        D\\nLetra da música' },
      { id: 's2', title: 'Música Dois', artist: 'Artista 2', originalKey: 'Am', capo: 'Capotraste na 2ª casa', notes: 'Obs', content: 'Am  F\\nOutra letra' }
    ];
    const html = buildRoteiroPrintHtml({
      id: 'e1', title: 'Missa Teste', date: '2026-12-20', time: '19:30', tempoLiturgico: 'Advento', notes: 'Equipe',
      songs: { Entrada: 's1', 'Louvor / Adoração': ['s2', 's1'] }
    });
    songs = prev;
    return html;
  })()`);
  assert.match(result, /Repertório da Celebração/);
  assert.match(result, /3 músicas em 2 momentos/);
  assert.equal((result.match(/class="print-cifra"/g) || []).length, 3);
  assert.equal((result.match(/class="print-cifra-head"/g) || []).length, 3);
  assert.match(result, /class="print-chords"/);
  assert.match(result, /<span class="section-token"[^>]*>\[Intro\]<\/span>/);
  assert.match(result, /Tom: <b>G<\/b>/);
  assert.match(result, /Tom: <b>Am<\/b>/);
  assert.match(result, /Louvor \/ Adoração \(2\/2\)/);
  assert.match(result, /chord-token/);
  assert.match(result, /Letra da música/);
});

test('helpers de data e liturgia', () => {
  assert.equal(evaluate('formatEscalaDate("2026-12-08")'), '08/12/2026');
  assert.equal(evaluate('getDayOfWeekName("2026-12-08")'), 'Terça-feira');
  assert.equal(evaluate('getLiturgicalBadgeClass("Advento")'), 'liturgic-roxo');
  assert.equal(evaluate('getLiturgicalBadgeClass("Tempo Comum")'), 'liturgic-verde');
  assert.equal(evaluate('getMomentoColor("Entrada")'), '#4C6D96');
});
