'use strict';

const assert = require('node:assert/strict');
const vm = require('node:vm');
const { test } = require('node:test');

const { createAppContext } = require('./helpers/app-context');

const context = createAppContext();
const evaluate = (expression) => vm.runInContext(expression, context);

test('getEasterSunday calcula a Páscoa em vários anos', () => {
  assert.equal(evaluate('formatIsoDate(getEasterSunday(2024))'), '2024-03-31');
  assert.equal(evaluate('formatIsoDate(getEasterSunday(2025))'), '2025-04-20');
  assert.equal(evaluate('formatIsoDate(getEasterSunday(2026))'), '2026-04-05');
  assert.equal(evaluate('formatIsoDate(getEasterSunday(2027))'), '2027-03-28');
});

test('getLiturgicalSeason identifica os tempos litúrgicos de 2026', () => {
  const cases = {
    '2026-01-10': 'Natal',
    '2026-01-12': 'Tempo Comum',
    '2026-02-17': 'Tempo Comum',
    '2026-02-18': 'Quaresma',
    '2026-04-01': 'Quaresma',
    '2026-04-02': 'Páscoa / Pentecostes',
    '2026-04-05': 'Páscoa / Pentecostes',
    '2026-05-24': 'Páscoa / Pentecostes',
    '2026-05-25': 'Tempo Comum',
    '2026-11-28': 'Tempo Comum',
    '2026-11-29': 'Advento',
    '2026-12-14': 'Advento',
    '2026-12-24': 'Advento',
    '2026-12-25': 'Natal'
  };

  for (const [date, expected] of Object.entries(cases)) {
    assert.equal(evaluate(`getLiturgicalSeason("${date}").tempo`), expected, date);
  }
});

test('getLiturgicalSeason reconhece festas e solenidades', () => {
  const solemnities = [
    '2026-06-04', // Corpus Christi
    '2026-06-12', // Sagrado Coração de Jesus
    '2026-08-15', // Assunção de Nossa Senhora
    '2026-10-12', // Nossa Senhora Aparecida
    '2026-11-01', // Todos os Santos
    '2026-11-22', // Cristo Rei
    '2026-12-08'  // Imaculada Conceição
  ];

  for (const date of solemnities) {
    assert.equal(evaluate(`getLiturgicalSeason("${date}").tempo`), 'Festas e Solenidades', date);
  }
});

test('getLiturgicalSeason retorna a cor litúrgica e rejeita datas inválidas', () => {
  assert.equal(evaluate('getLiturgicalSeason("2026-02-18").colorClass'), 'liturgic-roxo');
  assert.equal(evaluate('getLiturgicalSeason("2026-12-25").colorClass'), 'liturgic-dourado');
  assert.equal(evaluate('getLiturgicalSeason("2026-01-12").colorClass'), 'liturgic-verde');
  assert.equal(evaluate('getLiturgicalSeason("2026-02-31")'), null);
  assert.equal(evaluate('getLiturgicalSeason("")'), null);
  assert.equal(evaluate('getLiturgicalSeason(null)'), null);
});

test('buildEscalaCopy duplica o repertório sem compartilhar referências', () => {
  const result = evaluate(`(() => {
    const source = {
      id: 'escala-1',
      title: 'Missa do Advento',
      date: '2026-12-20',
      time: '19:30',
      tempoLiturgico: 'Advento',
      notes: 'Equipe A',
      songs: {
        'Entrada': 'ejc-1',
        'Louvor / Adoração': ['ejc-2', 'ejc-3']
      }
    };

    const copy = buildEscalaCopy(source, {
      id: 'escala-2',
      title: 'Missa do Advento (cópia)',
      date: '2026-12-27',
      time: '19:30'
    });

    return {
      copy,
      sameSongsObject: copy.songs === source.songs,
      sameMultiArray: copy.songs['Louvor / Adoração'] === source.songs['Louvor / Adoração']
    };
  })()`);

  assert.equal(result.copy.id, 'escala-2');
  assert.equal(result.copy.title, 'Missa do Advento (cópia)');
  assert.equal(result.copy.date, '2026-12-27');
  assert.equal(result.copy.tempoLiturgico, 'Natal');
  assert.equal(result.copy.notes, 'Equipe A');
  assert.equal(JSON.stringify(result.copy.songs), JSON.stringify({
    Entrada: 'ejc-1',
    'Louvor / Adoração': ['ejc-2', 'ejc-3']
  }));
  assert.equal(result.sameSongsObject, false);
  assert.equal(result.sameMultiArray, false);
});

test('addDaysToIsoDate preserva o calendário local', () => {
  assert.equal(evaluate('addDaysToIsoDate("2026-12-20", 7)'), '2026-12-27');
  assert.equal(evaluate('addDaysToIsoDate("2026-02-28", 1)'), '2026-03-01');
  assert.equal(evaluate('addDaysToIsoDate("data-invalida", 7)'), '');
});
