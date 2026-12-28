// ==========================================
// CIFRAS LITURGIA & LOUVOR - APP.JS
// ==========================================

const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NOTES_FLAT  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const MAJOR_KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const MINOR_KEYS = ['Cm', 'C#m', 'Dm', 'Ebm', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'Bbm', 'Bm'];

const ENHARMONIC_MAP = {
  'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'A#',
  'B#': 'C',  'E#': 'F',  'Cb': 'B',  'Fb': 'E'
};

const MOMENTOS_MISSA = [
  "Entrada",
  "Santíssima Trindade",
  "Ato Penitencial",
  "Glória",
  "Salmo Responsorial",
  "Aclamação ao Evangelho",
  "Ofertório",
  "Santo",
  "Amém",
  "Paz",
  "Cordeiro de Deus",
  "Comunhão",
  "Pós-Comunhão / Ação de Graças",
  "Consagração a Nossa Senhora",
  "Final / Envio",
  "Louvor / Adoração",
  "Cântico Mariano",
  "Outro"
];

const TEMPOS_LITURGICOS = [
  "Tempo Comum",
  "Advento",
  "Natal",
  "Quaresma",
  "Páscoa / Pentecostes",
  "Festas e Solenidades",
  "Geral / Qualquer Tempo"
];

const MOMENTO_MISSA_SEPARATOR = ' | ';

// Uma música pode pertencer a mais de um momento da missa.
// O valor é guardado como texto separado por " | " (ex.: "Entrada | Final / Envio")
// para manter compatibilidade com o banco e com backups antigos.
function parseMomentosMissa(value) {
  let raw = value;
  if (Array.isArray(value)) raw = value.join(MOMENTO_MISSA_SEPARATOR);
  const parts = String(raw == null ? '' : raw)
    .split('|')
    .map(part => part.trim())
    .filter(Boolean);
  const valid = [];
  parts.forEach(part => {
    if (MOMENTOS_MISSA.includes(part) && !valid.includes(part)) valid.push(part);
  });
  return valid;
}

function getSongMomentos(song) {
  const list = parseMomentosMissa(song && (song.momentosMissa || song.momentoMissa));
  return list.length > 0 ? list : ['Outro'];
}

function formatMomentosMissa(list) {
  const valid = [];
  (Array.isArray(list) ? list : parseMomentosMissa(list)).forEach(m => {
    if (MOMENTOS_MISSA.includes(m) && !valid.includes(m)) valid.push(m);
  });
  return valid.length > 0 ? valid.join(MOMENTO_MISSA_SEPARATOR) : 'Outro';
}

// Mantém o campo capo coerente com a observação digitada no formulário.
// Ex.: "Capotraste na 2ª casa" -> capo ativo; observação sem capo -> "Sem capotraste".
function normalizeCapoFromNotes(notes) {
  const match = /capo(?:traste)?(?:\s+na)?\s*:?\s*(\d+[ªºa°]?\s*casa)/i.exec(String(notes || ''));
  if (!match) return 'Sem capotraste';
  return 'Capotraste na ' + match[1].replace(/\s+/g, ' ').trim();
}

// Sample songs to get started immediately
const DEFAULT_SONGS = [
  {
    "id": "ejc-1",
    "title": "Vamos Celebrar",
    "artist": "Amor e Adoração",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Entrada",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "118",
    "capo": "Sem capotraste",
    "notes": "Entrada animada do EJC",
    "content": "Tom: E\n\n[Intro] E  A  E  D\n        E  A  E  D  A\n\nE                     A                 E\nTodos reunidos na casa de Deus\nA                             B\nCom cantos de alegria e grande louvor\nA                             B\nVamos celebrar os feitos do Senhor\nA                         E\nE sua bondade que nunca tem fim\n\nE                     A                 E\nTodos reunidos na casa de Deus\nA                             B\nCom cantos de alegria e grande louvor\nA                             B\nVamos celebrar os feitos do Senhor\nA                         E\nE sua bondade que nunca tem fim\n\n[Refrão]\nE              A\nVamos celebrar, Deus está aqui\nE              A\nVamos celebrar, Deus está aqui\nB\nNo meio de nós\nE              A\nVamos celebrar, Deus está aqui\nE              A\nVamos celebrar, Deus está aqui\nB\nNo meio de nós\nA    B          E\nEle está presente aqui!\n\nE                         A           E\nQuando estamos juntos unidos a Ti\nA                         B\nPara elevar a nossa oração\nA                         B\nUm canto de alegria surge entre nós\nA                         E\nEm adoração ao Teu eterno amor",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/vamos-celebrar-p1.svg",
        "fileName": "vamos-celebrar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/vamos-celebrar.pdf",
        "fileName": "vamos-celebrar.pdf"
      }
    ]
  },
  {
    "id": "ejc-2",
    "title": "Alegres Vamos à Casa do Pai",
    "artist": "Ir. Míria T. Kolling",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Entrada",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "100",
    "capo": "Sem capotraste",
    "notes": "Canto litúrgico clássico de abertura",
    "content": "Tom: C\n\n[Intro] C  G  F  G  C\n\n[Refrão]\nC7    F        C7      F\nAlegres vamos à casa do Pai;\n    Bb       F\nE na alegria cantar seu louvor!\n    Gm     F    Dm\nEm sua casa, somos felizes:\n    Gm    C7       F\nParticipamos da ceia do amor.\n\n    Dm     Gm\n1. A alegria nos vem do Senhor,\n    C7                 F\nSeu amor nos conduz pela mão.\n    D7     Gm\nEle é luz que ilumina o seu povo,\n    G7              C7\nCom segurança lhe dá a salvação!\n\n    Dm     Gm\n2. O Senhor nos concede os seus bens,\n    C7                  F\nNos convida à sua mesa sentar.\n    D7     Gm\nE partilha conosco o seu Pão,\n    G7              C7\nSomos irmãos ao redor deste altar.\n\n    Dm     Gm\n3. Voltarei sempre à casa do Pai,\n    C7                 F\nDe meu Deus cantarei o louvor.\n    D7     Gm\nSó será bem feliz uma vida\n    G7                C7\nQue busque em Deus sua fonte de amor.",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/alegres-vamos-a-casa-do-pai-p1.svg",
        "fileName": "alegres-vamos-a-casa-do-pai-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/alegres-vamos-a-casa-do-pai.pdf",
        "fileName": "alegres-vamos-a-casa-do-pai.pdf"
      }
    ]
  },
  {
    "id": "ejc-3",
    "title": "Kyrie Eleison (JMJ Rio 2013)",
    "artist": "JMJ RIO 2013",
    "originalKey": "Bm",
    "currentKey": "Bm",
    "momentoMissa": "Ato Penitencial",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "70",
    "capo": "Sem capotraste",
    "notes": "Ato Penitencial solene",
    "content": "Tom: Bm\n\n[Intro] Bm  G  Bm  G\n\n[Primeira Parte]\n\n    Bm        A      G\nSenhor, que viestes salvar\n        Bm          A  F#\nOs corações arrependi_dos\n\n[Refrão]\n\n      D    A\nKyrie eleison\n  F#7  Bm7\nEle__ison\n  E  A\nEleison\n\n D         A\nKyrie eleison\n  F#  Bm7\nEle_ison\n  E  A\nEleison\n\n( Bm  F#m  G )\n\n[Segunda Parte]\n\n     Bm          A         G\nÓ, Cristo, que viestes chamar\n        Bm         A    F#\nOs pecadores humilhados\n\n[Refrão 2]\n\n      D       A\nChriste  eleison\n  F#7  Bm\nEle__ison\n  E4  A  G\nEle_ison\n\n D         D  A\nChriste  eleison\n  F#7  Bm\nEle__ison\n  E  A\nEleison\n\n( G#m  C#  F#m )\n( A  D  E )\n\n[Terceira Parte]\n\n    F#m             E    D\nSenhor, que intercedeis por nós\n              F#m            E\nJunto a Deus Pai que nos perdoa\n\n[Refrão]\n\n    B   E  B  C#m\nKyrie ele___ison\n  A#m  D#  G#m\nEle______ison\n  C#  F#  E\nEle_ison\n\n    B   E  B/D#  C#m\nKyrie ele______ison\n  A#m  D#  G#m\nEle______ison\n  C#4  F#\nEle__ison\n\n[Final] E  F#  A",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/kyrie-eleison-jmj-rio-2013-p1.svg",
        "fileName": "kyrie-eleison-jmj-rio-2013-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/kyrie-eleison-jmj-rio-2013.pdf",
        "fileName": "kyrie-eleison-jmj-rio-2013.pdf"
      }
    ]
  },
  {
    "id": "ejc-4",
    "title": "Senhor, Que Vieste Salvar",
    "artist": "Padre Zeca",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Ato Penitencial",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "72",
    "capo": "Sem capotraste",
    "notes": "Ato penitencial tradicional",
    "content": "Tom: D\n\nD         A7      Bm\nSenhor que vieste salvar\n        G          A7 D  D7\nOs corações arrependidos\n\n   G Gm     D Bm     Em   A7     D  D7\nPiedade, piedade, pieda...de de nós\n   G Gm     D Bm     Em   A7     D  A7\nPiedade, piedade, pieda...de de nós\n\n    D          A7      Bm\nÓ Cristo que vieste chamar\n       G          A7   D  D7\nOs pecadores humilha-ados\n\n   G Gm     D Bm     Em   A7     D  D7\nPiedade, piedade, pieda...de de nós\n   G Gm     D Bm     Em   A7     D  A7\nPiedade, piedade, pieda...de de nós\n\n   D               A7      Bm\nSenhor que intercedeis por nós\n              G             A7 D  D7\nJunto a Deus Pai que nos perdoa\n\n   G Gm     D Bm     Em   A7     D  D7\nPiedade, piedade, pieda...de de nós\n   G Gm     D Bm     Em   A7     D\nPiedade, piedade, pieda...de de nós",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/senhor-que-vieste-salvar-p1.svg",
        "fileName": "senhor-que-vieste-salvar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/senhor-que-vieste-salvar.pdf",
        "fileName": "senhor-que-vieste-salvar.pdf"
      }
    ]
  },
  {
    "id": "ejc-5",
    "title": "Glória, Glória Anjos do Céu",
    "artist": "CNBB",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Glória",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "95",
    "capo": "Sem capotraste",
    "notes": "Hino de Louvor festivo",
    "content": "Tom: E\n\n[Intro] E  D#  C#  A\n        B  D#  E\n\n  E      C#m     G#m\nGlória, glória, anjos no céu\n A       E         F#7   B7\nCantam, todos, seu amor\nE     C#m    G#m\nE, na terra, homens de paz\n A      B7         E\n\"Deus merece o louvor\"\n\n G#                   C#m\nDeus e pai nós vos louvamos\nF#             B7\nAdoramos, bendizemos\nA    Am             C#m\nDamos glória ao vosso nome\n        F#        B7\nVossos dons agradecemos\n\n G#                   C#m\nSenhor nosso, Jesus Cristo\nF#             B7\nUnigênito do pai\nA    Am              C#m\nVós, de Deus, cordeiro santo\n        F#        B7\nNossas culpas perdoai\n\n  E      C#m     G#m\nGlória, glória\n\n G#                   C#m\nVós, que estais junto do pai\nF#             B7\nComo nosso intercessor\nA    Am             C#m\nAcolhei nossos pedidos\n        F#        B7\nAtendei nosso clamor\n\n G#                   C#m\nVós, somente, sois o Santo\nF#             B7\nO Altíssimo, o Senhor\nA    Am           C#m\nCom o Espírito Divino\n        F#        B7\nDe Deus pai no esplendor\n\n  E      C#m\nGlória, glória",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/gloria-gloria-anjos-do-ceu-p1.svg",
        "fileName": "gloria-gloria-anjos-do-ceu-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/gloria-gloria-anjos-do-ceu.pdf",
        "fileName": "gloria-gloria-anjos-do-ceu.pdf"
      }
    ]
  },
  {
    "id": "ejc-6",
    "title": "Tua Palavra É Como Fogo",
    "artist": "Comunidade Shalom",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "80",
    "capo": "Sem capotraste",
    "notes": "Aclamação vibrante",
    "content": "Tom: C\n\n[Intro] C  F  Am  G\n\n[Refrão]\nC         F           C     G\nAleluia, aleluia, aleluia!\nAm        Dm   C/E    G     C\nAleluia, aleluia!\n\nF             C\nTua palavra é como fogo\nDm            C\nQue faz arder o coração\nA#        F         G4  G\nTraz a verdade e ilumina a nossa vida!\n\nF             C\nTua palavra é como fogo\nDm            C\nQue faz arder o coração\nA#        F         G4  G\nTraz a verdade e ilumina a nossa vida!\n\n[Refrão]\nC         F           C     G\nAleluia, aleluia, aleluia!\nAm        Dm   C/E    G     C\nAleluia, aleluia!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/tua-palavra-e-como-fogo-p1.svg",
        "fileName": "tua-palavra-e-como-fogo-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/tua-palavra-e-como-fogo.pdf",
        "fileName": "tua-palavra-e-como-fogo.pdf"
      }
    ]
  },
  {
    "id": "ejc-7",
    "title": "A Nós Descei, Divina Luz",
    "artist": "Litúrgico",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "85",
    "capo": "Sem capotraste",
    "notes": "Invocação ao Espírito Santo para a Palavra",
    "content": "Tom: D\n\n[Intro] D  A  G  A  D\n\nD           A             Bm\nA nós descei, divina luz!\nG           Em            A\nA nós descei, divina luz!\nD           A             Bm\nEm nossas almas acendei\nG        A               D   A\nO amor, o amor de Jesus!\n\nD             A             Bm\nVinde, Santo Espírito, e enviai\nG        Em             A\nDo céu um raio de vossa luz!\nD           A             Bm\nVinde, Pai dos pobres, dai aos corações\nG          A             D\nVossos dons da salvação!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/a-nos-descei-divina-luz-p1.svg",
        "fileName": "a-nos-descei-divina-luz-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/a-nos-descei-divina-luz.pdf",
        "fileName": "a-nos-descei-divina-luz.pdf"
      }
    ]
  },
  {
    "id": "ejc-8",
    "title": "Aleluia, a Minh'alma Abrirei",
    "artist": "Músicas Católicas",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "90",
    "capo": "Sem capotraste",
    "notes": "Aleluia tradicional",
    "content": "Tom: C\n\n[Intro] C\n\n[Primeira Parte]\n\nC   Em   F   C\nAleluia, aleluia\nF      Dm   G\nA minh'alma abrirei\nC   Em   F   C\nAleluia, aleluia\n  F    G      C  A\nCristo é meu Rei\n\n[Segunda Parte]\n\nD   F#m  G   D\nAleluia, aleluia\nG      Em   A\nA minh'alma abrirei\nD   F#m  G   D\nAleluia, aleluia\n  G    A      D  B\nCristo é meu Rei\n\n[Terceira Parte]\n\nE   G#m  A   E\nAleluia, aleluia\nA      F#m  B\nA minh'alma abrirei\nE   G#m  A   E\nAleluia, aleluia\n  A    B      E\nCristo é meu Rei",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/aleluia-a-minha-alma-abrirei-p1.svg",
        "fileName": "aleluia-a-minha-alma-abrirei-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/aleluia-a-minha-alma-abrirei.pdf",
        "fileName": "aleluia-a-minha-alma-abrirei.pdf"
      }
    ]
  },
  {
    "id": "ejc-9",
    "title": "Vai Falar no Evangelho",
    "artist": "Litúrgico",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "88",
    "capo": "Sem capotraste",
    "notes": "Canto de aclamação",
    "content": "Tom: D\n\n[Intro] D  A  G  A  D\n\nD       G       A      D\nAleluia, aleluia, aleluia!\nBm      Em      A      D\nAleluia, aleluia, aleluia!\n\nD               A            Bm\nVai falar no Evangelho Jesus Cristo, nosso irmão\nG               Em           A\nPrepara, meu irmão, tua mente e o coração\nD               A            Bm\nA palavra de Deus é a luz do meu caminhar\nG               A            D\nTua mensagem de vida eu quero escutar!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/vai-falar-no-evangelho-p1.svg",
        "fileName": "vai-falar-no-evangelho-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/vai-falar-no-evangelho.pdf",
        "fileName": "vai-falar-no-evangelho.pdf"
      }
    ]
  },
  {
    "id": "ejc-10",
    "title": "Daqui do Meu Lugar",
    "artist": "Pe. Zezinho",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "78",
    "capo": "Sem capotraste",
    "notes": "Ofertório clássico",
    "content": "Tom: A\n\n[Intro] A  E/G#  F#m  D  E\n\nA       E/G# F#m A     E/G# F#m\nDaqui do meu lugar, eu olho o teu altar\nD           E     A       E/G# F#m E A\nE fico a imaginar aquele pão, aquela refeição\nA        E/G# F#m A            E/G# F#m\nPartiste aquele pão e o deste aos teus irmãos\nD          E     A        E/G# F#m E\nCriaste a religião do pão do céu, do pão que vem do céu\n\n[Refrão 1]\nA                D           A\nSomos a igreja do pão\nD            A                 E/G# A\nDo pão repartido e do abraço e da paz!\nA                D           A\nSomos a igreja do pão\nD            A                 E/G# A\nDo pão repartido e do abraço e da paz!\n\nA       E/G# F#m A     E/G# F#m\nDaqui do meu lugar, eu olho o teu altar\nD           E     A       E/G# F#m E A\nE fico a imaginar aquela paz, aquela comunhão\nA          E/G# F#m A            E/G# F#m\nViveste aquela paz, e a deste aos teus irmãos\nD         E    A       E/G# F#m E\nCriaste a religião do pão da paz, da paz que vem do céu\n\n[Refrão 2]\nA               D           A\nSomos a igreja da paz\nD              A                 E/G# A\nDa paz partilhada e do abraço e do pão!\nA               D           A\nSomos a igreja da paz\nD              A                 E/G# A\nDa paz partilhada e do abraço e do pão!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/daqui-do-meu-lugar-p1.svg",
        "fileName": "daqui-do-meu-lugar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/daqui-do-meu-lugar.pdf",
        "fileName": "daqui-do-meu-lugar.pdf"
      }
    ]
  },
  {
    "id": "ejc-11",
    "title": "Estar em Tuas Mãos",
    "artist": "Comunidade Shalom",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "74",
    "capo": "Sem capotraste",
    "notes": "Ofertório solene do EJC",
    "content": "Tom: Em\n\n[Intro] Em  C  G  B7\n        Em  C  G  D\n\nEm           C\nMão na terra e o coração\nG              B7\nAlém deste céu\nEm           C\nE a semente que brota é\nG                D\nUm germe de eternidade\nEm         C/E    G/D\nVai brotando, crescendo, esperando\nEm         C/E    G/D     D\nÉ a vida que vem despontar\nC            G/B    Am   Am/G     D\nEste trigo maduro, a colheita o recolherá\n\n[Refrão]\nG         A7       C\nEstar em tuas mãos, ó Pai,\n          G     D/F#\nE a vida ofertar\nEm7       D        C\nNo pão e no vinho a Ti,\n          Am  D   D7\nE o céu se abrirá\nG         A7       C\nEstar em tuas mãos, Senhor,\n          G     D/F#\nE a vida entregar\nEm7                 C\nA minha oblação em Ti\n          Am    D7\nSe perderá... frutificará!\n\nEm           C\nDa videira a flor não restará,\nG            B7\nPassará\nEm           C\nE o fruto da terra surgirá,\nG         D\nBrotará\nEm         C/E    G/D\nPela força do vento, da chuva\nEm         C/E    G/D        D\nE do sol que traz vida e calor\nC            G/B    Am   Am/G     D\nCada dia, crescendo e aprendendo a recomeçar",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/estar-em-tuas-maos-p1.svg",
        "fileName": "estar-em-tuas-maos-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/estar-em-tuas-maos.pdf",
        "fileName": "estar-em-tuas-maos.pdf"
      }
    ]
  },
  {
    "id": "ejc-12",
    "title": "A Mesa Santa Que Preparamos",
    "artist": "Litúrgico",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "80",
    "capo": "Sem capotraste",
    "notes": "Apresentação dos dons",
    "content": "Tom: G\n\n[Intro] G  D  C  D  G\n\n[Refrão]\nG                 C           G\nA mesa santa que preparamos,\n                 C         D\nMãos estendidas para ofertar:\nG               C          G\nPão e vinho, vida e louvor,\n           D7          G\nTudo Te damos, ó Senhor!\n\nG            Em          C        D\n1. Bendito sejais, Senhor Deus do universo,\nG            Em          C           D\nPelo pão que nós recebemos de Tua bondade.\nC            D         Bm       Em\nFruto da terra e do trabalho humano,\nAm          D7           G\nQue agora se torna pão da vida!\n\nG            Em          C        D\n2. Bendito sejais, Senhor Deus do universo,\nG            Em          C           D\nPelo vinho que recebemos de Tua bondade.\nC            D         Bm       Em\nFruto da videira e do trabalho humano,\nAm          D7           G\nQue agora se torna vinho da salvação!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/a-mesa-santa-que-preparamos-p1.svg",
        "fileName": "a-mesa-santa-que-preparamos-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/a-mesa-santa-que-preparamos.pdf",
        "fileName": "a-mesa-santa-que-preparamos.pdf"
      }
    ]
  },
  {
    "id": "ejc-13",
    "title": "Doa a Tua Vida",
    "artist": "Litúrgico",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "82",
    "capo": "Sem capotraste",
    "notes": "Canto de doação e oferta",
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC           G/B            Am\nUma noite de suor sobre o barco em alto mar,\nF            Dm          G\nO céu tão escuro, a rede vazia está.\nC           G/B            Am\nMas a voz que te chama outro mar te ensinará,\nF            G            C   C7\nE sobre a Tua palavra a rede se lançará!\n\n[Refrão]\nF        G        Em        Am\nDoa a tua vida como Maria aos pés da cruz,\nDm       G        C        C7\nE serás servo de cada homem, servo por amor,\nF        G        Em        Am\nSacerdote da humanidade,\nDm       G        C\nServo por amor, sacerdote da humanidade!\n\nC           G/B            Am\nAvançavas no silêncio, esperando contra a dor,\nF            Dm          G\nQue a semente caída na terra frutifique em amor.\nC           G/B            Am\nE agora o teu trigo maduro nas espigas do altar\nF            G            C   C7\nÉ o dom que o Senhor preparou para nos alimentar!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/doa-a-tua-vida-p1.svg",
        "fileName": "doa-a-tua-vida-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/doa-a-tua-vida.pdf",
        "fileName": "doa-a-tua-vida.pdf"
      }
    ]
  },
  {
    "id": "ejc-14",
    "title": "Santo Tradicional",
    "artist": "Litúrgico",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Santo",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "85",
    "capo": "Sem capotraste",
    "notes": "Santo litúrgico",
    "content": "Tom: C\n\n[Intro] C  G  Am  F  G  C\n\nC          G         Am\nSanto, Santo, Santo é o Senhor,\nF          Dm         G\nSenhor Deus do universo!\nC          G         Am\nO céu e a terra proclamam\nF          G         C   C7\nProclamam a vossa glória!\n\n[Refrão]\nF         G       Em    Am\nHosana, hosana, hosana!\nDm        G       C    C7\nHosana nas alturas!\nF         G       Em    Am\nHosana, hosana, hosana!\nDm        G       C\nHosana nas alturas!\n\nC          G          Am\nBendito o que vem em nome,\nF          Dm         G\nEm nome do Senhor!\nF         G       Em    Am\nHosana, hosana, hosana!\nDm        G       C\nHosana nas alturas!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/santo-tradicional-p1.svg",
        "fileName": "santo-tradicional-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/santo-tradicional.pdf",
        "fileName": "santo-tradicional.pdf"
      }
    ]
  },
  {
    "id": "ejc-15",
    "title": "Santo de Felipe",
    "artist": "Litúrgico",
    "originalKey": "Dm",
    "currentKey": "Dm",
    "momentoMissa": "Santo",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "82",
    "capo": "Sem capotraste",
    "notes": "Versão popular do Santo",
    "content": "Tom: Dm\n\n[Intro] Dm  Bb  Gm  Dm\n\nDm          Bb          Gm\nSanto, Santo, Santo, Senhor,\n                 Dm\nDeus do Universo!\n             Bb\nCéus e terras proclamam,\n             Gm       C7\nA vossa glória!\n\n[Refrão]\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7          Dm\nHosana nas alturas!\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7          Dm\nHosana nas alturas!\n\nDm          Bb          Gm\nBendito aquele que vem,\n                     Dm\nEm nome do Senhor!\n             Bb\nCéus e terras proclamam,\n             Gm       C7\nVosso louvor!\n\n[Refrão Final]\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7          Dm\nHosana nas alturas!\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7           Dm\nHosana, Santo é o Senhor!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/santo-de-felipe-p1.svg",
        "fileName": "santo-de-felipe-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/santo-de-felipe.pdf",
        "fileName": "santo-de-felipe.pdf"
      }
    ]
  },
  {
    "id": "ejc-16",
    "title": "Cordeiro Shalom",
    "artist": "Comunidade Católica Shalom",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Cordeiro de Deus",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "65",
    "capo": "Sem capotraste",
    "notes": "Fração do pão",
    "content": "Tom: G\n\nG                 D/F#             C9        D9\nCordeiro de Deus que tirais o pecado do mundo, tende piedade\n\n    G                 D/F#             C9       D9      D#°\nCordeiro de Deus que tirais o pecado do mundo, tende piedade\n\n    Em                 D9              C9        D9\nCordeiro de Deus que tirais o pecado do mundo\n\n          G      D9           C9      D9\nDai-nos a paz,      dai-nos a paz\n\n         G       D9               C9      Cm\nDai-nos vossa paz, dai-nos a paz",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/cordeiro-shalom-p1.svg",
        "fileName": "cordeiro-shalom-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/cordeiro-shalom.pdf",
        "fileName": "cordeiro-shalom.pdf"
      }
    ]
  },
  {
    "id": "ejc-17",
    "title": "Aonde Iremos Nós?",
    "artist": "Vida Reluz / Agnus Dei",
    "originalKey": "Bb",
    "currentKey": "Bb",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "70",
    "capo": "Sem capotraste",
    "notes": "Comunhão profunda e emocionante",
    "content": "Tom: Bb\n\n[Intro] Bb  Dm  Gm  Eb  F  Bb\n\nBb   Dm   Gm   Dm\n1. Esta é a ceia do Pai, vinde todos,\nEb         Bb     F    F7\nTomai o alimento eterno.\nBb   Dm   Gm   Dm\nHoje desejo saciar vossa fome de\nEb         Bb    F     Bb\nPaz, acolhei-me no coração!\n\n[Refrão]\nEb           F     D           Gm\nAonde iremos nós? Aonde iremos nós?\nCm    F       Bb\nTu tens palavras de vida e amor!\nEb           F     D           Gm\nAonde iremos nós? Somos todos teus!\nCm    F              Bb\nTu és o verdadeiro Santo de Deus!\n\nBb   Dm   Gm\n2. Toda a verdade falei, feito\nDm   Eb         Bb       F   F7\nPão eu deixei o meu corpo na mesa.\nBb   Dm   Gm   Dm\nHoje desejo estar outra vez entre\nEb         Bb    F     Bb\nVós, acolhei-me no coração!\n\nBb   Dm   Gm   Dm\n3. Meu sangue deixei ficar feito\nEb         Bb          F    F7\nVinho no altar, quem beber tem a vida.\nBb   Dm   Gm   Dm\nHoje desejo unir todos vós, vinde a\nEb         Bb    F     Bb\nMim, acolhei-me no coração!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/aonde-iremos-nos-p1.svg",
        "fileName": "aonde-iremos-nos-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/aonde-iremos-nos.pdf",
        "fileName": "aonde-iremos-nos.pdf"
      }
    ]
  },
  {
    "id": "ejc-18",
    "title": "Vejam, Eu Andei Pelas Vilas",
    "artist": "Frei Fabreti",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "72",
    "capo": "Sem capotraste",
    "notes": "Comunhão clássica da Igreja",
    "content": "Tom: A\n\n[Intro] A  F#m  Bm  E7  A\n\nA                    F#m\nVejam, eu andei pelas vilas,\nBm                   E\nApontei as saídas como o Pai me pediu\nC#             F#m\nPortas, eu cheguei para abri-las,\nBm                  E7             A\nEu curei as feridas como nunca se viu!\n\n[Refrão]\nD                            E\nPor onde formos também nós\n                   C#m  F#m\nQue brilhe a tua luz!\nBm         E                   D   A\nFala, Senhor, na nossa voz, em nossa vida\nD                         E\nNosso caminho então conduz.\n                    C#m  F#m\nQueremos ser assim!\nBm         E                       A\nQue o pão da vida nos revigore no nosso \"SIM\"!\n\nA                                     F#m\nVejam, fiz de novo a leitura das raízes da vida\nBm                   E\nQue meu Pai vê melhor\nC#             F#m\nLuzes, acendi com brandura\nBm                  E7              A\nPara a ovelha perdida não medi meu suor!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/vejam-eu-andei-pelas-vilas-p1.svg",
        "fileName": "vejam-eu-andei-pelas-vilas-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/vejam-eu-andei-pelas-vilas.pdf",
        "fileName": "vejam-eu-andei-pelas-vilas.pdf"
      }
    ]
  },
  {
    "id": "ejc-19",
    "title": "Olho em Tudo",
    "artist": "Litúrgico",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Final / Envio",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "92",
    "capo": "Sem capotraste",
    "notes": "Canto de envio e contemplação",
    "content": "Tom: C\n\n[Intro] C  G  F  G  C\n\nC           G          Am\nOlho em tudo e sempre encontro a Ti,\nF           Dm         G\nEstás no céu, na terra e onde for.\nC           G          Am\nEm tudo vejo a Tua mão de amor,\nF           G          C\nTu és a vida, a luz e o esplendor!\n\n[Refrão]\nC         G       Am\nGlória a Deus nas alturas!\nF         Dm      G\nGlória ao Pai criador!\nC         G       Am\nGlória ao Filho Redentor!\nF         G       C\nE ao Espírito de Amor!\n\nC           G          Am\nNa flor que nasce e no cantar do pássaro,\nF           Dm         G\nNa brisa suave e no calor do sol,\nC           G          Am\nEm cada irmão que estende a sua mão,\nF           G          C\nSentimos Tua doce presença em nós!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/olho-em-tudo-p1.svg",
        "fileName": "olho-em-tudo-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/olho-em-tudo.pdf",
        "fileName": "olho-em-tudo.pdf"
      }
    ]
  },
  {
    "id": "ejc-20",
    "title": "Tomado Pela Mão",
    "artist": "Católica",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Final / Envio",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "100",
    "capo": "Sem capotraste",
    "notes": "Envio alegre de jovens EJC",
    "content": "Tom: A\n\n[Intro] A  A7  D  E\n\nA               A7          D          E\nTomado pela mão com Jesus eu vou,\n          C#m             F#m\nSigo-o como ovelha que encontrou o pastor\n          D            E                 A   A7\nTomado pela mão, com Jesus eu vou aonde ele for!\nA               A7          D          E\nTomado pela mão com Jesus eu vou,\n          C#m             F#m\nSigo-o como ovelha que encontrou o pastor\n          D            E                 A\nTomado pela mão, com Jesus eu vou aonde ele for!\n\nD            E             C#m            F#m\n1. Se Jesus me diz: “Amigo, deixa tudo e vem comigo,\n      Bm              E               Em   A7\nOnde tudo é mais formoso e mais feliz”\nD            E             C#m            F#m\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo”\n      Bm             E               A   A7\nEu, minha mão porei na Sua e irei com Ele!\n\nD            E             C#m            F#m\n2. Eu te levarei, amigo, a um lugar comigo,\n      Bm              E               Em   A7\nOnde o sol e as estrelas brilham mais.\nD            E             C#m            F#m\nEu te levarei, amigo, a um lugar comigo,\n      Bm             E               A\nOnde tudo é mais formoso e mais feliz!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/tomado-pela-mao-p1.svg",
        "fileName": "tomado-pela-mao-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/tomado-pela-mao.pdf",
        "fileName": "tomado-pela-mao.pdf"
      }
    ]
  },
  {
    "id": "ejc-21",
    "title": "Abraço de Pai",
    "artist": "Adriana Arydes",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "68",
    "capo": "Sem capotraste",
    "notes": "Adoração e oração profunda",
    "content": "Tom: E\n\nE              E7M\nQuanto eu esperei\nC#m         G#m\nAnsioso queria te ver\n   F#m            G#m   A\nE te falar o que há em mim\n F#m          B4       B\nJá não podia me conter\n\n  E            E7M\nMe decidi, Senhor\nC#m           G#m\nHoje quero rasgar meu viver\n  F#m            G#m  A\nE te mostrar meu coração\n  F#m       F#m/E   D   B\nTudo o que tenho e sou\n\n      E                      C#m\nE por mais que me falem, não vou desistir\n   F#m                     B4          B\nEu sei que nada sou ! Por isso estou aqui\n       E                    C#m\nMas eu sei que o amor que o Senhor tem por mim\n   F#m                      B4                  E    B\nÉ muito mais que o meu, sou gota derramada no mar\n       E               C#m\nQuanto tempo também o Senhor me esperou\n    F#m                  B4           B\nNas tardes encontrou saudade em meu lugar\n       E                     C#m\nMas ao me ver na estrada ao longe voltar\n    F#m                B4                     E   B4  B\nNum salto se alegrou e foi correndo me encontrar\n\n      E                    C#m\nE não me perguntou nem por onde eu andei\n    F#m                      B4          B\nDos bens que eu gastei, mais nada me restou\n     E                      C#m\nMas olhando em meus olhos somente me amou\nF#m         A   F#m\nE ao me beijar\n         B4  B                E\nMe acolheu     num abraço de pai",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/abraco-de-pai-p1.svg",
        "fileName": "abraco-de-pai-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/abraco-de-pai.pdf",
        "fileName": "abraco-de-pai.pdf"
      }
    ]
  },
  {
    "id": "ejc-22",
    "title": "Ninguém Te Ama Como Eu",
    "artist": "Martín Valverde",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "68",
    "capo": "Sem capotraste",
    "notes": "Adoração ao Santíssimo",
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC           G/B            Am\nTenho esperado este momento,\nF           Dm             G\nTenho esperado que viesses a mim.\nC           G/B            Am\nTenho esperado que me falasses,\nF           Dm             G\nTenho esperado que estivesses assim.\n\nC           G/B            Am\nEu sei bem o que tens vivido,\nF           Dm             G\nEu sei bem o que tens chorado.\nC           G/B            Am\nEu sei bem o que tens sofrido,\nF           Dm             G\nPois de teu lado nunca me ausentei!\n\n[Refrão]\nC         G/B        Am\nNinguém te ama como Eu!\nF         Dm         G\nNinguém te ama como Eu!\nC         G/B        Am\nOlha pra cruz, esta é a minha grande prova,\nF         Dm         G\nNinguém te ama como Eu!\nC         G/B        Am\nNinguém te ama como Eu!\nF         Dm         G\nNinguém te ama como Eu!\nC         G/B        Am\nFoi por você, só por você que me entreguei,\nF         G          C\nNinguém te ama como Eu!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/ninguem-te-ama-como-eu-p1.svg",
        "fileName": "ninguem-te-ama-como-eu-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/ninguem-te-ama-como-eu.pdf",
        "fileName": "ninguem-te-ama-como-eu.pdf"
      }
    ]
  },
  {
    "id": "ejc-23",
    "title": "Espírito, Enche a Minha Vida",
    "artist": "Católica",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "72",
    "capo": "Sem capotraste",
    "notes": "Invocação do Espírito Santo",
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC             G/B          Am\nEspírito, enche a minha vida!\nF             Dm           G\nEnche-me com o Teu poder,\nC             G/B          Am\nPois de Ti eu quero ser,\nF             G            C   C7\nEspírito, enche o meu ser!\n\n[Refrão]\nF             G            Em       Am\nAs minhas mãos eu quero levantar,\nDm            G            C        C7\nE em louvor Te adorar!\nF             G            Em       Am\nMeu coração eu quero Te entregar,\nDm            G            C\nPara que reines em meu viver!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/espirito-enche-a-minha-vida-p1.svg",
        "fileName": "espirito-enche-a-minha-vida-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/espirito-enche-a-minha-vida.pdf",
        "fileName": "espirito-enche-a-minha-vida.pdf"
      }
    ]
  },
  {
    "id": "ejc-24",
    "title": "Quem É Esta Que Avança Como Aurora",
    "artist": "Padre Marcelo Rossi",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "110",
    "capo": "Sem capotraste",
    "notes": "Louvor mariano marcante do EJC",
    "content": "Tom: A\n\nA        E            D\nQuem é Esta que avança como Aurora\n   A           E                   D\nTemível como exército em ordem de batalha\n     A            E          D\nBrilhante como o sol e como a lua\n     A          E                 D\nMostrando os caminhos aos filhos seus\n        A         E                 D\nAh, ah, ah, minha alma glorifica ao Senhor\nA        E      D\n  Meu Espírito exulta\nA     E            D\n  Em Deus, meu Salvador",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/quem-e-esta-que-avanca-como-aurora-p1.svg",
        "fileName": "quem-e-esta-que-avanca-como-aurora-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/quem-e-esta-que-avanca-como-aurora.pdf",
        "fileName": "quem-e-esta-que-avanca-como-aurora.pdf"
      }
    ]
  },
  {
    "id": "ejc-25",
    "title": "A Escolhida",
    "artist": "Católica",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "80",
    "capo": "Sem capotraste",
    "notes": "Canto Mariano",
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC           G/B            Am\nUma entre todas foi a escolhida:\nF           Dm             G\nFoste tu, Maria, serva do Senhor,\nC           G/B            Am\nMãe do meu Salvador,\nF           G              C   C7\nMãe do meu Salvador!\n\n[Refrão]\nF           G              Em        Am\nMaria, cheia de graça e consolo,\nDm          G              C         C7\nVenha caminhar com teu povo!\nF           G              Em        Am\nNossa Mãe sempre serás,\nDm          G              C\nRogai por nós, Rainha da Paz!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/a-escolhida-p1.svg",
        "fileName": "a-escolhida-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/a-escolhida.pdf",
        "fileName": "a-escolhida.pdf"
      }
    ]
  },
  {
    "id": "ejc-26",
    "title": "O Senhor É Rei",
    "artist": "Padre Marcelo Rossi",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "125",
    "capo": "Sem capotraste",
    "notes": "Louvor e animação forte",
    "content": "Tom: Em\n\n[Intro] Em  D  C  D  C\n        Em  D  C  D  C\n        Em  C  Am  B7\n\n[Primeira Parte]\n\nEm                G\n   O Senhor é Rei\n                         D  B7\nO Senhor é meu pastor e rei\nEm                G\n   O Senhor é Rei\n                         D  B7\nO Senhor é meu pastor e rei\nEm                      G\n   O Senhor está no céu\n\nO Senhor está no mar\nD          C     B7   Em\n  Na extensão do infinito\nEm                      G\n   O Senhor está no céu\n\nO Senhor está no mar\nD          C     B7   Em\n  Na extensão do infinito\n\n[Refrão]\n\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\n\n[Solo] Em  C  Am  B7\n\n[Primeira Parte]\n\nEm                G\n   O Senhor é Rei\n                         D  B7\nO Senhor é meu pastor e rei\nEm                G\n   O Senhor é Rei\n                         D  B7\nO Senhor é meu pastor e rei\nEm                      G\n   O Senhor está no céu\n\nO Senhor está no mar\nD          C     B7   Em\n  Na extensão do infinito\nEm                      G\n   O Senhor está no céu\n\nO Senhor está no mar\nD          C     B7   Em\n  Na extensão do infinito\n\n[Refrão]\n\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\n\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\nG          Em  D          Bm7\n  Está no céu,   está no mar\nEm          C          D\n   Na extensão do infinito\n\n[Final] Em",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/o-senhor-e-rei-p1.svg",
        "fileName": "o-senhor-e-rei-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/o-senhor-e-rei.pdf",
        "fileName": "o-senhor-e-rei.pdf"
      }
    ]
  },
  {
    "id": "ejc-27",
    "title": "Vem, Vem, Espírito Santo",
    "artist": "Católica",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "115",
    "capo": "Sem capotraste",
    "notes": "Animação e fogo do Espírito",
    "content": "Tom: E\n\n[Intro] E  B  A  B  E\n\nE                   B\nVem, vem, vem, Espírito Santo,\nA                   B\nTransforma a minha vida, quero renascer!\nE                   B\nVem, vem, vem, Espírito Santo,\nA                   B       E\nAcende em meu peito a chama do amor!\n\n[Refrão]\nA            B             G#m      C#m\nVem como brisa suave, vem como vento forte,\nA            B             E        E7\nEnche este lugar com Tua presença!\nA            B             G#m      C#m\nDerrama Tua unção, cura os corações,\nF#m          B             E\nEspírito de Deus, sopra sobre nós!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/vem-vem-espirito-santo-p1.svg",
        "fileName": "vem-vem-espirito-santo-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/vem-vem-espirito-santo.pdf",
        "fileName": "vem-vem-espirito-santo.pdf"
      }
    ]
  },
  {
    "id": "ejc-28",
    "title": "Derrama o Teu Amor Aqui",
    "artist": "Celina Borges",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "74",
    "capo": "Sem capotraste",
    "notes": "Clássico de cura e louvor",
    "content": "Tom: A\n\n[Intro] A  E/G#  F#m  D  A/C#  Bm  E\n\nA           E/G#           F#m\nSenhor, põe Teus olhos sobre mim,\nD           A/C#           Bm       E\nVem saciar a sede que há em meu viver!\nA           E/G#           F#m\nToca em minhas dores, renova o meu ser,\nD           A/C#           Bm       E\nFaz jorrar a fonte da Tua graça!\n\n[Refrão]\nA               E/G#\nDerrama o Teu amor aqui!\nF#m             C#m\nDerrama o Teu amor aqui!\nD               A/C#\nFaz chover a bênção do Teu coração,\nBm              E\nDerrama o Teu amor aqui!\nA               E/G#\nDerrama o Teu amor aqui!\nF#m             C#m\nDerrama o Teu amor aqui!\nD               E              A\nInunda a minha alma com a Tua unção!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/derrama-o-teu-amor-aqui-p1.svg",
        "fileName": "derrama-o-teu-amor-aqui-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/derrama-o-teu-amor-aqui.pdf",
        "fileName": "derrama-o-teu-amor-aqui.pdf"
      }
    ]
  },
  {
    "id": "ejc-29",
    "title": "Chuva de Graça",
    "artist": "Comunidade Recado",
    "originalKey": "B",
    "currentKey": "B",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "110",
    "capo": "Sem capotraste",
    "notes": "Louvor alegre",
    "content": "Tom: B\n\n[Intro] B  F#  E  F#  B\n\nB             F#\nHá uma chuva de graça caindo aqui,\nE             F#             B\nÉ o Espírito Santo que vem nos ungir!\nB             F#\nAbre o coração, deixa fluir,\nE             F#             B\nA alegria de Deus vai nos invadir!\n\n[Refrão]\nE             F#             D#m     G#m\nChuva de graça, bênção de Deus,\nC#m           F#             B       B7\nDerrama a Tua vida sobre os filhos Teus!\nE             F#             D#m     G#m\nChuva de graça, fogo de amor,\nC#m           F#             B\nPra sempre exaltamos o Teu nome, Senhor!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/chuva-de-graca-p1.svg",
        "fileName": "chuva-de-graca-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/chuva-de-graca.pdf",
        "fileName": "chuva-de-graca.pdf"
      }
    ]
  },
  {
    "id": "ejc-30",
    "title": "Vamos Cantar",
    "artist": "Católica",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "120",
    "capo": "Sem capotraste",
    "notes": "Animação jovem EJC",
    "content": "Tom: D\n\n[Intro] D  G  A  D\n\nD                   G\nVamos cantar, cantar a paz de meu Senhor Jesus,\nA                   D\nDeixar que o amor de Deus seja a nossa luz!\nBm                  Em\nVamos sorrir, estender a nossa mão,\nA                   D\nSomos a família de Deus no coração!\n\n[Refrão]\nG           A          F#m    Bm\nBatei palmas, louvai com emoção!\nEm          A          D      D7\nJesus é o caminho, a nossa salvação!\nG           A          F#m    Bm\nBatei palmas, louvai com emoção!\nEm          A          D\nJesus vive em nosso coração!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/vamos-cantar-p1.svg",
        "fileName": "vamos-cantar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/vamos-cantar.pdf",
        "fileName": "vamos-cantar.pdf"
      }
    ]
  },
  {
    "id": "ejc-31",
    "title": "Tão Sublime Sacramento",
    "artist": "Litúrgico",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "60",
    "capo": "Sem capotraste",
    "notes": "Bênção do Santíssimo Sacramento",
    "content": "Tom: D\n\n[Intro] D  A/C#  Bm  G  A  D\n\nD      A/C#    Bm  Bm/A\nTão sublime sacramento\nG     Em          A4  A\nAdoremos neste altar,\nD        A/C#      Bm   Bm/A\nPois o Antigo Testamento\nG       A           D\nDeu ao Novo o seu lugar!\nG        A          F#m    Bm\nVenha a fé por suplemento\nEm       A         D\nOs sentidos completar!\n\nD        A/C#      Bm   Bm/A\nAo eterno Pai cantemos\nG         Em          A4  A\nE a Jesus, o Salvador,\nD      A/C#       Bm   Bm/A\nAo Espírito exaltemos,\nG       A          D\nNa Trindade eterno amor!\nG        A        F#m    Bm\nAo Deus uno e trino demos\nEm       A            D\nA alegria do louvor. Amém!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/tao-sublime-sacramento-p1.svg",
        "fileName": "tao-sublime-sacramento-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/tao-sublime-sacramento.pdf",
        "fileName": "tao-sublime-sacramento.pdf"
      }
    ]
  },
  {
    "id": "ejc-32",
    "title": "Yeshua",
    "artist": "Colo de Deus",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "68",
    "capo": "Sem capotraste",
    "notes": "Adoração profunda e clamor",
    "content": "Tom: Em\n\n[Intro] C  D  Em  Bm\n\nC             D\nTe chamam de Deus e de Senhor,\nEm            Bm\nTe chamam de Rei e Salvador,\nC             D\nE eu me atrevo a Te chamar\nEm        Bm\nDe meu amor!\n\n[Refrão]\nC         D\nYeshua, Yeshua,\nEm        Bm\nTu és tão lindo!\nC         D\nYeshua, Yeshua,\nEm        Bm\nTu és tão lindo!\n\nC                       D\nMeu amado é o mais belo entre milhares e milhares!\nEm                      Bm\nMeu amado é o mais belo entre milhares e milhares!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/yeshua-p1.svg",
        "fileName": "yeshua-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/yeshua.pdf",
        "fileName": "yeshua.pdf"
      }
    ]
  },
  {
    "id": "ejc-33",
    "title": "Podes Reinar",
    "artist": "Católica",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "70",
    "capo": "Sem capotraste",
    "notes": "Oração ao Senhor",
    "content": "Tom: E\n\n[Intro] E  B  C#m  A  B  E\n\nE           B              C#m\nSenhor, eu sei que é Teu este lugar,\nA           F#m            B\nTodos querem Te adorar, toma Tua direção!\nE           B              C#m\nSim, ó vem, ó Santo Espírito, os espaços preencher,\nA           B              E    B\nReverência à Tua voz vamos fazer!\n\n[Refrão]\nE              B            C#m\nPodes reinar, Senhor Jesus, ó sim!\nA              F#m          B\nO Teu poder Teu povo sentirá!\nE              B            C#m\nQue bom, Senhor, saber que estás presente aqui,\nA              B            E\nReina, Senhor, neste lugar!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/podes-reinar-p1.svg",
        "fileName": "podes-reinar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/podes-reinar.pdf",
        "fileName": "podes-reinar.pdf"
      }
    ]
  },
  {
    "id": "ejc-34",
    "title": "Regaço Acolhedor",
    "artist": "Irmã Kelly Patrícia",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "66",
    "capo": "Sem capotraste",
    "notes": "Consagração a Nossa Senhora",
    "content": "Tom: D\n\n[Intro] Bm7\n        G  A  Bm7\n\n[Primeira Parte]\n\n        G\nÓ, minh'alma\n   A           Bm7\nRetorna à tua paz\n        G              A\nComo criança bem tranquila\n            D    A          Bm7\nNo regaço acolhedor de sua mãe\n\n        G\nÓ, minh'alma\n   A           Bm7\nRetorna à tua paz\n        G              A\nComo criança bem tranquila\n            D    A          Bm7\nNo regaço acolhedor de sua mãe\n\n[Segunda Parte]\n\n       G  A               D\nMinha mãe   é a Virgem Maria\n    A       Bm7  A\nÉ Ela que agora vai\n        G           A\nMe acolher, me abraçar\n        D       A       Bm7\nMe perdoar, me compreender\n\n        G           A          Bm7\nMe acalmar, me ensinar, me educar\n       G   A    Bm7\nMe formar,   me amar\n\n       G  A               D\nMinha mãe   é a Virgem Maria\n    A       Bm7  A\nÉ Ela que agora vai\n        G           A\nMe acolher, me abraçar\n        D       A       Bm7\nMe perdoar, me compreender\n\n        G           A          Bm7\nMe acalmar, me ensinar, me educar\n       G   A    Bm7\nMe formar,   me amar\n\n        G\nÓ, minh'alma\n   A           Bm7\nRetorna à tua paz",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/regaco-acolhedor-p1.svg",
        "fileName": "regaco-acolhedor-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/regaco-acolhedor.pdf",
        "fileName": "regaco-acolhedor.pdf"
      }
    ]
  },
  {
    "id": "ejc-35",
    "title": "Cheiro de Rosas",
    "artist": "Colo de Deus",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "70",
    "capo": "Capotraste na 2ª casa",
    "notes": "Presença da Mãe Maria • Capotraste na 2ª casa • Tom real: F#m",
    "content": "Tom: Em\n\n[Intro] Em  D  C\n        Em  D  C\n\n[Primeira Parte]\n\nEm          D        C\n   Estás aqui, agraciada\nEm           D          C\n   Posso sentir teu perfume\nEm          D          C\n   Estás aqui, mãe do meu Senhor\nEm            D        C\n   Vem ficar perto de mim\n\n[Refrão]\n\n           G        D\nCheiro de rosas nesse lugar\n   C      D\nMaria, aqui está\n       Am        C         D\nE o Espirito de Deus descerá\n           G        D\nCheiro de rosas nesse lugar\n    C        D\nA rainha presente está\n      Am         C  D  Em\nPentecostes aconte_ce_rá\n\n[Interlúdio] Em  D  C\n             Em  D  C\n\n[Primeira Parte]\n\nEm          D        C\n   Estás aqui, agraciada\nEm           D          C\n   Posso sentir teu perfume\nEm          D          C\n   Estás aqui, mãe do meu Senhor\nEm            D        C\n   Vem ficar perto de mim\n\n[Refrão Final]\n\n           G        D\nCheiro de rosas nesse lugar\n   C      D\nMaria, aqui está\n       Am        C         D\nE o Espirito de Deus descerá\n           G        D\nCheiro de rosas nesse lugar\n    C        D\nA rainha presente está\n      Am         C  D  Em\nPentecostes aconte_ce_rá\n\n( D  C )\n\n         Em  D  C\nAcontecerá\n\n           G        D\nCheiro de rosas nesse lugar\n   C      D\nMaria, aqui está\n       Am        C         D\nE o Espirito de Deus descerá\n           G        D\nCheiro de rosas nesse lugar\n    C       D\nA rainha aqui está\n      Am         C  D  Em\nPentecostes aconte_ce_rá\n\n( D  C  )\n( Em  D  C  )\n\n      Am         C  D  Em\nPentecostes aconte_ce_rá",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/cheiro-de-rosas-p1.svg",
        "fileName": "cheiro-de-rosas-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/cheiro-de-rosas.pdf",
        "fileName": "cheiro-de-rosas.pdf"
      }
    ]
  },
  {
    "id": "ejc-36",
    "title": "Conheço Um Coração",
    "artist": "Pe. Joãozinho",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "74",
    "capo": "Sem capotraste",
    "notes": "Coração de Jesus",
    "content": "Tom: Am\n\n[Intro] Am  Dm  G  C  F  Dm  E  Am\n\nAm          Dm\nConheço um coração tão manso e humilde,\nG           C\nQue nunca rejeita quem vem com amor.\nF           Dm\nConheço um coração ferido e chagado,\nE           Am\nCoração de Jesus, meu Senhor!\n\n[Refrão]\nAm          Dm\nSagrado Coração de Jesus,\nG           C\nFonte de vida e de luz!\nF           Dm\nToma a minha vida, cura a minha dor,\nE           Am\nMergulha a minh'alma em Teu amor!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/conheco-um-coracao-p1.svg",
        "fileName": "conheco-um-coracao-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/conheco-um-coracao.pdf",
        "fileName": "conheco-um-coracao.pdf"
      }
    ]
  },
  {
    "id": "ejc-37",
    "title": "O Meu Lugar É o Céu",
    "artist": "Dunga",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "120",
    "capo": "Sem capotraste",
    "notes": "Louvor PHN / EJC jovem",
    "content": "Tom: G\n\n[Intro] G  D  Em  C\n\nG           D\nO meu lugar é o céu,\nEm          C\nÉ lá que eu quero morar!\nG           D\nO meu lugar é o céu,\nEm          C\nCom Jesus eu vou festejar!\n\n[Refrão]\nG           D             Em        C\nPor hoje não vou mais pecar, vou lutar até o fim!\nG           D             Em        C\nA santidade eu quero buscar, Deus tem o melhor pra mim!\nG           D             Em        C\nBate palmas quem vai pro céu!\nG           D             G\nO meu lugar é o céu!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/o-meu-lugar-e-o-ceu-p1.svg",
        "fileName": "o-meu-lugar-e-o-ceu-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/o-meu-lugar-e-o-ceu.pdf",
        "fileName": "o-meu-lugar-e-o-ceu.pdf"
      }
    ]
  },
  {
    "id": "cc-01",
    "title": "Salve Maria",
    "artist": "Músicas Católicas",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Em\n\nEm B7    Em\nSalve, Maria!\n          E7                    Am\nTu és a estrela virginal de nazaré\n                          B7\nÉs a mais bela entre as mulheres\n                   C B7 Em\nCheia de graça, esposa de Jo-sé\n\nEm B7    Em\nSalve, Maria!\n          E7                    Am\nTu és a estrela virginal de nazaré\n                           B7\nÉs a mais bela entre as mulheres\nAm                  C   B7  Em\nCheia de graça, esposa de Jo-sé\n\n   Am                   Em\n1. O anjo Gabriel foi enviado\n    B7      C  B7     Em\nÀ vilazinha de nazaré\n     Am                  Em\nPara dar um recado lá do céu\n       B7        C  B7       Em\nÀquela moça que casara com José\n\n   Am                          Em\n2. Maria, ao ver o anjo, se espantou\n       B7               Em\nO anjo disse pra nada temer\n          Am               Em\nPois ela tem, mandada pelo céu\n          B7                       Em\nO próprio Deus, um dia dela irá nascer\n\n   Am                      Em\n3. Maria já me disse esta mensagem\n            B7               Em\nQue o anjo afirma que deus fará\n        Am                    Em\nQue sua prima, Isabel, embora velha\n           B7                     Em\nVai ter um filho que João se chamará\nEm B7    Em\nSalve, Maria!\n          E7                    Am\nTu és a estrela virginal de nazaré\n                          B7\nÉs a mais bela entre as mulheres\n                   C B7 Em\nCheia de graça, esposa de Jo-sé\n\nEm B7    Em\nSalve, Maria!\n          E7                    Am\nTu és a estrela virginal de nazaré\n                           B7\nÉs a mais bela entre as mulheres\nAm                  C   B7  Em\nCheia de graça, esposa de Jo-sé\n\n   Am                      Em\n4. Maria fez-se escrava do Senhor\n         B7              Em\nE apresentou-se para a missão\n          Am              Em\nDe ser a imaculada mãe de Deus\n        B7                     Em\nContribuindo para a nossa salvação\nEm B7    Em\nSalve, Maria!\n          E7                    Am\nTu és a estrela virginal de nazaré\n                          B7\nÉs a mais bela entre as mulheres\n                   C B7 Em\nCheia de graça, esposa de Jo-sé\n\nEm B7    Em\nSalve, Maria!\n          E7                    Am\nTu és a estrela virginal de nazaré\n                           B7\nÉs a mais bela entre as mulheres\nAm                  C   B7  Em\nCheia de graça, esposa de Jo-sé",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/salve-maria-p1.svg",
        "fileName": "salve-maria-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/salve-maria.pdf",
        "fileName": "salve-maria.pdf"
      }
    ]
  },
  {
    "id": "cc-02",
    "title": "Em Nome do Pai",
    "artist": "Padre Marcelo Rossi",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Santíssima Trindade",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: A\n\nE E7       A   A7\nEm nome do Pai\n           D     Bm\nEm nome do Filho\n             A           E\nEm nome do Espírito Santo\n           A\nEstamos aqui\n\nE            A   A7\nEm nome do pai\n           D     Bm\nEm nome do Filho\n             A           E\nEm nome do Espírito Santo\n           A  A7\nEstamos aqui\n\n         D          E       C#m      F#m            Bm\nPara Louvar e agradecer, bendizer e adorar, estamos aqui\nE\nSenhor, ao\n       A A7\nTeu dispor\n         D          E         C#m       F#m        Bm\nPara louvar e agradecer, bendizer e adorar, Te aclamar\nE\nDeus trino de\nD    Dm  A\nAmor",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/em-nome-do-pai-p1.svg",
        "fileName": "em-nome-do-pai-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/em-nome-do-pai.pdf",
        "fileName": "em-nome-do-pai.pdf"
      }
    ]
  },
  {
    "id": "cc-03",
    "title": "Kyrie",
    "artist": "Capella",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Ato Penitencial",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: A\n\n[Intro] F#m  C#m  D  A9\n        Bm  E  A9  E\n\n[Primeira Parte]\n\n    A         Bm        C#m\nSenhor, que viestes ao mundo\n D           A9          Bm      E\nPara nos salvar, tem piedade de nós\n\n[Refrão]\n\n F#m  C#m  D  A9  Bm     A9  E\nKyri__e,  Kyrie, Kyrie Elei_son\n F#m  C#m  D  A9  Bm     A9  E\nKyri__e,  Kyrie, Kyrie Elei_son\n\n[Segunda Parte]\n\n    A          Bm    C#m\nÓ Cristo, que continuais\n D         A9          Bm      E\nA nos visitar, tem piedade de nós\n\n[Refrão]\n\n   F#m  C#m   D  A9    Bm     A9  E\nChris__te, Christe, Christe Elei_son\n   F#m  C#m   D  A9    Bm     A9  E\nChris__te, Christe, Christe Elei_son\n\n[Terceira Parte]\n\n    A          Bm      C#m\nSenhor, que vireis um dia\n D           A9          Bm      E\nPara nos julgar, tem piedade de nós\n\n[Refrão]\n\n F#m  C#m  D  A9  Bm     A9  E\nKyri__e,  Kyrie, Kyrie Elei_son\n F#m  C#m  D  A9  Bm     E4  E  D  A9\nKyri__e,  Kyrie, Kyrie Elei____son",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/kyrie-capella-p1.svg",
        "fileName": "kyrie-capella-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/kyrie-capella.pdf",
        "fileName": "kyrie-capella.pdf"
      }
    ]
  },
  {
    "id": "cc-04",
    "title": "Glória a Deus Nas Alturas",
    "artist": "Comunidade Católica Shalom",
    "originalKey": "F",
    "currentKey": "F",
    "momentoMissa": "Glória",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: F\n\nF   G             F   G    Am\nGlória, glória a Deus nas alturas\n     F     G     F     G  Am\nÔ, ô glória e a nós a Sua paz\n F   G             F   G    Am\nGlória, glória a Deus nas alturas\n     F     G     F     G   Am\nÔ, ô glória e a nós a Sua paz\n\n       Dm             G         Am    Em\nSenhor Deus, Rei dos céus, Deus Pai onipotente\n       F           G         Dm7\nVos louvamos, bendizemos, adoramos\n     G                 Am   Em      F\nNós Vos glorificamos e nós Vos damos graças\n\n      Dm              G          Am     Em\nJesus Cristo, Senhor Deus, Filho único do Pai\n    F                  G                Am\nCordeiro de Deus que tirais o pecado do mundo, tende piedade\nF          G               Am\nVós que estais a direita do Pai, tende piedade\nF         G                Dm7    G\nVós que tirais o pecado do mundo, tende piedade\n   Am    Em    F\nAcolhei a nossa súplica\n\n  Dm           C          F        G        Am Dm\nSó Vós sois o Santo, o Senhor, o Altíssimo, só Vós\n      G               Am Em     F   Dm  C\nJesus Cristo, com o Espírito e o Pai, em sua",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/gloria-a-deus-nas-alturas-p1.svg",
        "fileName": "gloria-a-deus-nas-alturas-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/gloria-a-deus-nas-alturas.pdf",
        "fileName": "gloria-a-deus-nas-alturas.pdf"
      }
    ]
  },
  {
    "id": "cc-05",
    "title": "Aleluia! Alguém do Povo Exclama",
    "artist": "Músicas Católicas",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: E\n\nE                            A           E\nAlguém do povo exclama: Como é grande, ó Senhor!\n  C#m             F#7    B7\nQuem Te gerou e alimentou\n   E                          A       E\nJesus responde: Ó mulher pra mim é feliz\n      C#m             F#7           B7       E\nQuem soube ouvir a voz de Deus e tudo guardou!\n\nE7   A   B7   E   C#m   F#m   B7   E\nAleluia, Aleluia, Aleluia, Aleluia\nE7   A   B7   E   C#m   F#m   B7   E\nAleluia, Aleluia, Aleluia, Aleluia\n\n     E                           A             E\nNem todo que me diz: Senhor, Senhor, chega ao céu\nC#m             F#7       B7\nMas só quem obedece ao Pai!\n   E                        A            E\nJesus se a Igreja louva Tua mãe, louva a Ti\n    C#m             F#7           B7         E\nE espera que a conduzas pela estrada onde vais!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/alguem-do-povo-exclama-p1.svg",
        "fileName": "alguem-do-povo-exclama-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/alguem-do-povo-exclama.pdf",
        "fileName": "alguem-do-povo-exclama.pdf"
      }
    ]
  },
  {
    "id": "cc-06",
    "title": "Sobe a Jerusalém",
    "artist": "Movimento Cenáculo de Maria",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: C\n\nC    G        Am             F       G7   C\n1.Sobe a Jerusalém, Virgem oferente e sem igual\nEm              Am              Dm                  G7\nVai apresenta ao Pai, Teu Menino Luz que chegou no Natal\n\n  C     G.        Am                   F     G7    C\n2.E junto a sua cruz, quando Deus morrer fica de pé\nEm            Am              Dm        G7             C\nSim, Ele te salvou, Mas o ofereceste por nós com toda a fé\n\n  C      G       Am            F     G7   C\n3.Nós vamos renovar este sacrifício de Jesus\nEm              Am               Dm                   G7\nMorte e Ressurreição, Vida que brotou de sua oferta na cruz\n\n  C       G        Am             F        G7  C\n4.Mãe vem nos ensinar a fazer da vida uma oblação\nEm               Am              Dm       G7          C\nCulto agradável a Deus é fazer a oferta do próprio coração",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/sobe-a-jerusalem-p1.svg",
        "fileName": "sobe-a-jerusalem-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/sobe-a-jerusalem.pdf",
        "fileName": "sobe-a-jerusalem.pdf"
      }
    ]
  },
  {
    "id": "cc-07",
    "title": "Santo III",
    "artist": "CNBB",
    "originalKey": "Bm",
    "currentKey": "Bm",
    "momentoMissa": "Santo",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Bm\n\nBm      A      G\nSanto, Santo, Santo\n   Em               F#\nSenhor, Deus do universo!\n   Bm      Em       A            D\nO céu e a terra proclamam a vossa glória\nBm      A         D\nHo____sana nas alturas!\n\nBm              Em\nBen__dito o que vem\nA               D\nEm nome do Senhor!\nBm      A      D\nHo____sana nas alturas!\n F#m           B\nHosana nas alturas!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/santo-iii-p1.svg",
        "fileName": "santo-iii-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/santo-iii.pdf",
        "fileName": "santo-iii.pdf"
      }
    ]
  },
  {
    "id": "cc-08",
    "title": "Amém",
    "artist": "Músicas Católicas",
    "originalKey": "F",
    "currentKey": "F",
    "momentoMissa": "Amém",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: F\n\nF   C/E  Dm  Am\n  Amém A__mém\nBb  C   F  C7\nA      mém\n\nF   C/E  Dm  Am\n  Amém A__mém\nBb    C  F\nA      mém",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/amem-p1.svg",
        "fileName": "amem-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/amem.pdf",
        "fileName": "amem.pdf"
      }
    ]
  },
  {
    "id": "cc-09",
    "title": "Quando Teu Pai Revelou",
    "artist": "Músicas Católicas",
    "originalKey": "F",
    "currentKey": "F",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: F\n\n[Intro] F  Dm  Gm  C\n        F  A#  Gm  C  F\n\n[Primeira Parte]\n\n  F                                   A7\nQuando Teu Pai revelou o segredo a Maria\n  A#                                  F  Dm\nQue, pela força do Espírito, conceberia\nGm               C7                  F  C/E  Dm\nA ti Jesus, ela não hesitou logo em respo___nder\n G7                                           C7\nFaça-se em mim, pobre serva o que a Deus aprover\n\n F                                     A7\nHoje imitando Maria que é imagem da Igreja\n A#                                     F   Dm\nNossa família outra vez te recebe e deseja\n  Gm7                C7\nCheia de fé, de esperança e de amor\n       F  C/E  Dm\nDizer sim a    Deus\n       G7         C7         F\nEis aqui os teus servos, Senhor!\n\n[Refrão]\n\n        Dm      A7              A#          F\nQue a graça de Deus, cresça em nós sem cessar!\n      A#        A7             Dm     C7        F\nE de ti nosso Pai, venha o Espírito Santo de amor\n       Dm       C7            F\nPra gerar e formar Cristo em nós\n\n[Segunda Parte]\n\n F                                  A7\nPor um decreto do Pai ela foi escolhida\n A#                                        F   Dm\nPara gerar-te, ó Senhor que és origem da vida\n  Gm7              C7                  F  C/E  Dm\nCheia do Espírito Santo no corpo e no co_ra____ção\n G7                                    C7\nFoi quem melhor cooperou com a tua missão\n\n F                                A7\nNa comunhão recebemos o Espírito Santo\nA#                                    F    Dm\nE vem contigo Jesus o Teu Pai sacrossanto\n Gm7            C7                 F  C/E  Dm\nVamos agora ajudar-te no plano da salva____ção\n       G7         C7         F\nEis aqui os teus servos, Senhor!\n\n[Refrão]\n\n        Dm      A7              A#          F\nQue a graça de Deus, cresça em nós sem cessar!\n      A#        A7             Dm     C7        F\nE de ti nosso Pai, venha o Espírito Santo de amor\n       Dm       C7            F\nPra gerar e formar Cristo em nós\n\n[Terceira Parte]\n\n F                                    A7\nNo coração de Maria, no olhar doce e terno\n A#                                 F    Dm\nSempre tiveste na vida um apoio materno\n Gm7              C7                F  C/E  Dm\nDesde Belém, Nazaré, só viveu para te ser___vir\n  G7                                    C7\nQuando morrias na cruz tua mãe estava ali\n\n F                                      A7\nMãe amorosa da Igreja quer ser nosso auxílio\n A#                                       F    Dm\nReproduzir no cristão as feições de teu Filho\n Gm7               C7                    F  C/E  Dm\nComo ela fez em Caná, nos convida a te obe_de____cer\n       G7         C7         F\nEis aqui os teus servos, Senhor!\n\n[Refrão]\n\n        Dm      A7              A#          F\nQue a graça de Deus, cresça em nós sem cessar!\n      A#        A7             Dm     C7        F\nE de ti nosso Pai, venha o Espírito Santo de amor\n       Dm       C7            F\nPra gerar e formar Cristo em nós",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/quando-teu-pai-revelou-p1.svg",
        "fileName": "quando-teu-pai-revelou-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/quando-teu-pai-revelou.pdf",
        "fileName": "quando-teu-pai-revelou.pdf"
      }
    ]
  },
  {
    "id": "cc-10",
    "title": "Maria de Deus, Nossa Senhora da Paz",
    "artist": "Padre Marcelo Rossi",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\nG                Bm        Am          D\nÉ bom estarmos juntos nessa mesa do Senhor\nG                Bm          Am              G        D\nE sentirmos sua presença no calor do nosso irmão\nG               Bm              C     Am                D\nDeus nos reúne aqui, em um só espírito,      em um só coração\nG            Bm                 C     Am                 G  D\nToda família vem, não falta ninguém           nessa comunhão\n\nG                    Bm          A9\nE vem cantando entre nós Maria de Deus Senhora da paz\n   C    (C C7M G) D               G          D\nE vem orando por nós, a mãe de Jesus\nG                    Bm          A9\nE vem cantando entre nós Maria de Deus Senhora da paz\n   C    (C C7M G) D               G          D\nE vem orando por nós, a mãe de Jesus\n\nG                Bm        Am          D\nMaria, nossa mãezinha nos convida a união\nG             Bm           Am                 G        D\nSua presença une,       faz nós todos mais irmãos\nG               Bm              C     Am                D\nNossa Senhora escuta, o nosso silencio,      a nossa oração\nG               Bm                 C     Am                 G  D\nE apresenta ao filho, que se dá no vinho     e que se dá no pão",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/maria-de-deus-nossa-senhora-da-paz-p1.svg",
        "fileName": "maria-de-deus-nossa-senhora-da-paz-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/maria-de-deus-nossa-senhora-da-paz.pdf",
        "fileName": "maria-de-deus-nossa-senhora-da-paz.pdf"
      }
    ]
  },
  {
    "id": "cc-11",
    "title": "Consagração À Nossa Senhora",
    "artist": "Músicas Católicas",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Consagração a Nossa Senhora",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\n[Intro] G  G4  G  G4\n        F  Am  D\n\n[Primeira Parte]\n\nG\nOh, minha Senhora\n      Bm\nE também minha Mãe\nAm        D\nEu me ofereço\n        G            Em\nInteiramente todo a vós\nAm     D\nE em prova\n    G         Em\nDa minha devoção\n    C        D           G  D\nEu hoje vos dou meu coração\n\n[Refrão]\n\n    G\nConsagro a vós meus olhos\n        Bm\nMeus ouvidos, minha boca\n Am         D\nTudo o que sou\n         G           Em\nDesejo que a vós pertença\n   C          D\nIncomparável Mãe\n     G            Em\nGuardai-me, defendei-me\n      Am\nComo filho\n          D           Bm  E\nE propriedade vossa amém!\n      C\nComo filho\n          D           G\nE propriedade vossa amém!\n\n[Primeira Parte]\n\nG\nOh, minha Senhora\n      Bm\nE também minha Mãe\nAm        D\nEu me ofereço\n        G            Em\nInteiramente todo a vós\nAm     D\nE em prova\n    G         Em\nDa minha devoção\n    C        D           G  D\nEu hoje vos dou meu coração\n\n[Refrão]\n\n    G\nConsagro a vós meus olhos\n        Bm\nMeus ouvidos, minha boca\n Am         D\nTudo o que sou\n         G           Em\nDesejo que a vós pertença\n   C          D\nIncomparável Mãe\n     G            Em\nGuardai-me, defendei-me\n      Am\nComo filho\n          D           Bm  E\nE propriedade vossa amém!\n      C\nComo filho\n          D           G\nE propriedade vossa amém!\n\n[Interlúdio] G  G4  G  G4\n             F  Am  D  Db  D#\n\n[Refrão]\n\n    Ab\nConsagro a vós meus olhos\n        Cm\nMeus ouvidos, minha boca\n A#m        D#\nTudo o que sou\n         Ab          Fm\nDesejo que a vós pertença\n   Db         D#\nIncomparável Mãe\n     Ab      Fm\nGuardai-me, defendei-me\n      A#m\nComo filho\n          D#          Cm  F\nE propriedade vossa amém!\n      Db\nComo filho\n          D#          Fm\nE propriedade vossa amém!\n\n( C  D#  Ab )",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/consagracao-a-nossa-senhora-p1.svg",
        "fileName": "consagracao-a-nossa-senhora-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/consagracao-a-nossa-senhora.pdf",
        "fileName": "consagracao-a-nossa-senhora.pdf"
      }
    ]
  },
  {
    "id": "cc-12",
    "title": "Imaculada, Maria de Deus",
    "artist": "Músicas Católicas",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\n[Intro] G  C  D\n        G  C  G\n\n[Refrão]\n\n                    C\nImaculada Maria de Deus\n         D          C       G\nCoração pobre, acolhendo Jesus\n                    C\nImaculada Maria do povo\n           D                        G\nMãe dos aflitos que estão junto à cruz\n\n[Primeira Parte]\n\n                               C\nUm coração que era sim para a vida\n        D                        G\nUm coração que era sim para o irmão\n        C                    G\nUm coração que era sim para Deus\n E        Am       D           G\nReino de Deus renovando este chão\n\n[Refrão]\n\n                    C\nImaculada Maria de Deus\n         D          C       G\nCoração pobre, acolhendo Jesus\n                    C\nImaculada Maria do povo\n           D                        G\nMãe dos aflitos que estão junto à cruz\n\n[Segunda Parte]\n\n                           C\nOlhos abertos pra sede do povo\n           D                   G\nPasso bem firme que o medo desterra\n           C                     G\nMãos estendidas que os tronos renegam\n E        Am         D         G\nReino de Deus que renova esta terra\n\n( G  C  D )\n( G  C  G )\n\n[Refrão]\n\n                    C\nImaculada Maria de Deus\n         D          C       G\nCoração pobre, acolhendo Jesus\n                    C\nImaculada Maria do povo\n           D                        G\nMãe dos aflitos que estão junto à cruz\n\n[Terceira Parte]\n\n                                C\nFaça-se, ó Pai, vossa plena vontade\n               D                  G\nQue os nossos passos se tornem memória\n          C               G\nDo amor fiel que Maria gerou\n E        Am     D           G\nReino de Deus atuando na História\n\n[Refrão]\n\n                    C\nImaculada Maria de Deus\n         D          C       G\nCoração pobre, acolhendo Jesus\n                    C\nImaculada Maria do povo\n           D                        G\nMãe dos aflitos que estão junto à cruz",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/imaculada-maria-de-deus-p1.svg",
        "fileName": "imaculada-maria-de-deus-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/imaculada-maria-de-deus.pdf",
        "fileName": "imaculada-maria-de-deus.pdf"
      }
    ]
  },
  {
    "id": "cc-13",
    "title": "Maria de Nazaré",
    "artist": "Padre Zezinho",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Capotraste na 2ª casa",
    "notes": "Capotraste na 2ª casa • Tom real: E",
    "content": "Tom: D\n\n[Intro] D\n\n[Primeira Parte]\n\n              Em    A          D\nMaria de Nazaré, Maria me cativou\n                        Em\nFez mais forte a minha fé\n   A               D\nE por filho me adotou\n\n[Refrão]\n\n    Am       D      G\nÀs vezes eu paro e fico a pensar\n   Gm              D\nE sem perceber me vejo a rezar\n   Bm             Em\nE meu coração se põe a cantar\n     A             D\nPra virgem de Nazaré\n\n   Am       D     G\nMenina que Deus amou e escolheu\n     Gm              D\nPra mãe de Jesus, o filho de Deus\n   Bm               Em\nMaria que o povo inteiro elegeu\n    A             D  A\nSenhora e mãe do céu\n\n( D  Em  A  D )\n( Em  A  D  A )\n\n[Segunda Parte]\n\n   D                Em\nMaria que eu quero bem\n   A            D\nMaria do puro amor\n                   Em\nIgual a você, ninguém\n     A              D\nMãe pura do meu Senhor\n\n[Refrão 2]\n\n    Am      D         G\nEm cada mulher que a terra criou\n     Gm             D\nUm traço de Deus Maria deixou\n    Bm             Em\nUm sonho de mãe Maria plantou\n     A                 D\nPro mundo encontrar a paz\n\n    Am     D      G\nMaria que fez o Cristo falar\n   Gm            D\nMaria que fez Jesus caminhar\n   Bm           Em\nMaria que só viveu pra seu Deus\n   A           D  A\nMaria do povo meu\n\n[Final] D  Em  A  D\n        Em  A  D  A\n        D  Em  A  D\n        Em  A  D  A\n        D  Em  A  D\n        Em  A  D",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/maria-de-nazare-p1.svg",
        "fileName": "maria-de-nazare-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/maria-de-nazare.pdf",
        "fileName": "maria-de-nazare.pdf"
      }
    ]
  },
  {
    "id": "cc-14",
    "title": "Vigia Esperando A Aurora",
    "artist": "Monsenhor Jonas Abib",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Entrada | Final / Envio",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: E\n\n[Intro] E  A  G#m  F#m\n        E  A  G#m  F#m\n        E  B4  B\n\n[Refrão]\n\n   E     A           E\nVigia esperando a aurora\n              A          E\nQual noiva esperando o amor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m    B         E  F#m  E\nA vinda do seu Senhor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m    B         E\nA vinda do seu Senhor\n\n[Primeira Parte]\n\n              B                   E\nAo longe, um galo vai cantar seu canto\n          C#                    F#m\nO sol no céu vai estender seu manto\n         A         B        E\nNa madrugada eu estarei desperto\n            F#                 B  A  G#m  F#m\nQue já vem perto o dia do Senhor!\n\n[Refrão]\n\n   E     A           E\nVigia esperando a aurora\n              A          E\nQual noiva esperando o amor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m    B         E  F#m  E\nA vinda do seu Senhor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m    B         E\nA vinda do seu Senhor\n\n[Segunda Parte]\n\n         B                   E\nA minha voz vai acordar meu povo\n            C#                     F#m\nLouvando a Deus que faz um mundo novo\n           A           B         E\nNão vou ligar se a madrugada é fria\n             F#               B  A  G#m  F#m\nQue um novo dia logo vai chegar\n\n[Refrão]\n\n   E       A         E\nVigia esperando a aurora\n                A        E\nQual noiva esperando o amor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m       B      E  F#m  E\nA vinda do seu Senhor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m       B      E\nA vinda do seu Senhor\n\n( B  A  E )\n( B  A  E )\n( F#  B )\n( A  G#m  F#m  E )\n\n[Terceira Parte]\n\n              B                    E\nSe é noite escura, acendo a minha tocha\n           C#                   F#m\nDentro do peito o sol já desabrocha\n          A               B      E\nFilho da luz, não vou dormir, vigio\n           F#                B  A  G#m  F#m\nAo mundo frio vou levar o amor!\n\n[Refrão]\n\n   E       A         E\nVigia esperando a aurora\n                A        E\nQual noiva esperando o amor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m       B      E  F#m  E\nA vinda do seu Senhor\n     A         G#m      C#m\nÉ assim que o servo espera\n   F#m       B      E\nA vinda do seu Senhor\n\n[Final] A  G#m  F#m  E\n        A  G#m  F#m  E\n        A  G#m  F#m  E\n        A  G#m  B  E",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/vigia-esperando-a-aurora-p1.svg",
        "fileName": "vigia-esperando-a-aurora-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/vigia-esperando-a-aurora.pdf",
        "fileName": "vigia-esperando-a-aurora.pdf"
      }
    ]
  },
  {
    "id": "cc-15",
    "title": "Hino da Infância Missionária",
    "artist": "Paulo Roberto (Gospel)",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Outro",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: E\n\nE                          B7\nVida abundante ao mundo ofereço\n                          E\nQuero acender a chama do amor\n                                A\nSou missionário(a) e mesmo pequeno (a)\n        E        B7         E\nSirvo alegre ao Reino de Deus\n\n          A        B7\nMãe de Jesus e das crianças que mais precisam\n         E                            A\ndo nosso amor acolhe a todos sob teu manto,\n                         E\nguia-nos sempre para o senhor.\n\nRefrão\n\n                       B7\nSeguindo os passos do padroeiro vamos a vida\n         E                       A\ninteira doar como Francisco e Teresinha,\n                        E\nnossa missão é cristo anunciar.\n\nRefrão\n              B7\nCom alegria construiremos Senhor Jesus teu\n          E\nReino de Amor !\n           A\nA Boa Nova anunciaremos com nossa\n                   E\nvida, em teu nome, Senhor!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/hino-da-infancia-missionaria-p1.svg",
        "fileName": "hino-da-infancia-missionaria-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/hino-da-infancia-missionaria.pdf",
        "fileName": "hino-da-infancia-missionaria.pdf"
      }
    ]
  },
  {
    "id": "cc-16",
    "title": "Uma Vela Acendemos Neste Momento",
    "artist": "Ministério São Miguel Arcanjo",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Outro",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: A\n\n[Intro] A\n\nA               D               A\nUma vela acendemos neste momento\n                E7                    A E7\nÉ a primeira vela da coroa do advento\n    A           D                A\nUma vela acendemos neste momento\n                E7            D       E A\nÉ a primeira vela da coroa do advento\n\nA      E                           A\n uma voz que clamava no deserto falou\n        E                     A\nPreparai os caminhos do Senhor\n\nA     E                            A\n uma voz que clamava no deserto falou\n        E             D   E   A\nPreparai os caminhos do Senhor\n\nA         Bm      E7         A\nVem, vem Jesus, vem, vem Jesus\n             E7            A\nQue nos ilumine  a tua luz\nA         Bm      E7           A\nVem, vem Jesus, vem, vem Jesus\n             E7         D E A\nQue nos ilumine a  tua luz\n\nDuas velas acendemos neste momento\n\nÉ a segunda vela da coroa do advento",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/uma-vela-acendemos-neste-momento-p1.svg",
        "fileName": "uma-vela-acendemos-neste-momento-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/uma-vela-acendemos-neste-momento.pdf",
        "fileName": "uma-vela-acendemos-neste-momento.pdf"
      }
    ]
  },
  {
    "id": "cc-17",
    "title": "Aleluia (Tempo da Quaresma Ou Advento)",
    "artist": "Vinicius Araujo",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Em\n\nEm   Bm  Em   Bm  Em G  B\nAleluia  aleluia  aleluia\nEm   Bm  Em   Bm  Em G  B\nAleluia  aleluia  aleluia\n G                               D\nMostrai-nos, ó Senhor, vossa bondade\nC                           D\nE a vossa salvação nos concedei\nEm   Bm  Em   Bm  Em G  B\nAleluia  aleluia  aleluia",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/aleluia-tempo-da-quaresma-ou-advento-p1.svg",
        "fileName": "aleluia-tempo-da-quaresma-ou-advento-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/aleluia-tempo-da-quaresma-ou-advento.pdf",
        "fileName": "aleluia-tempo-da-quaresma-ou-advento.pdf"
      }
    ]
  },
  {
    "id": "cc-18",
    "title": "A Nossa Oferta Apresentamos No Altar",
    "artist": "Músicas Católicas",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: C\n\n[Intro] D#°  Em  F  D\n        G  C  F  C\n\n[Refrão]\n\n          Em      F    G          Am\nA nossa oferta apresentamos no altar\n   Dm          Am               Dm  G  C  G  C\nE te pedimos: Vem, Senhor, nos li__bertar\n\n[Primeira Parte]\n\n    Dm   G        C\nA chuva molhou a terra\n   F         C       G\nO homem plantou um grão\n    D#°        Em     F  C\nA planta deu flor e fru_tos\n     Dm      G     C  F  C\nDo trigo se fez o pão\n\n[Refrão]\n\n          Em      F    G          Am\nA nossa oferta apresentamos no altar\n   Dm          Am               Dm  G  C  G  C\nE te pedimos: Vem, Senhor, nos li__bertar\n\n[Segunda Parte]\n\n     Dm      G     C\nO homem plantou videiras\n    F          C     G\nCercou-as com seu carinho\n    D#°      Em   F  C\nDa vinha brotou a u_va\n   Dm      G     C\nDa uva se fez o vinho\n\n( D#°  Em  F  D )\n( G  C  F  C )\n\n[Refrão]\n\n          Em      F    G          Am\nA nossa oferta apresentamos no altar\n   Dm          Am               Dm  G  C  G  C\nE te pedimos: Vem, Senhor, nos li__bertar\n\n[Terceira Parte]\n\n     Dm       G     C\nOs frutos de nossa terra\n      F         C      G\nE as lutas dos filhos teus\n   D#°      Em   F  C\nSerão pela tua gra_ça\n     Dm       G      C\nPão vivo que vem do céu\n\n[Refrão]\n\n          Em      F    G          Am\nA nossa oferta apresentamos no altar\n   Dm          Am               Dm  G  C  G  C\nE te pedimos: Vem, Senhor, nos li__bertar\n\n[Quarta Parte]\n\n   Dm        G      C\nRecebe, Pai nossas vidas\n  F        C     G\nUnidas ao pão e vinho\n   D#°      Em      F  C\nE vem conduzir teu po_vo\n   Dm         G     C\nGuiando-o em teu caminho\n\n[Refrão]\n\n          Em      F    G          Am\nA nossa oferta apresentamos no altar\n   Dm          Am               Dm  G  C  G  C\nE te pedimos: Vem, Senhor, nos li__bertar",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/a-nossa-oferta-apresentamos-p1.svg",
        "fileName": "a-nossa-oferta-apresentamos-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/a-nossa-oferta-apresentamos.pdf",
        "fileName": "a-nossa-oferta-apresentamos.pdf"
      }
    ]
  },
  {
    "id": "cc-19",
    "title": "Ouço Uma Voz Lá No Deserto",
    "artist": "Músicas Católicas",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Capotraste na 3ª casa",
    "notes": "Capotraste na 3ª casa • Tom real: Cm",
    "content": "Tom: Am\n\n[Intro] Am  D  G  Am\n        D  F  G  Am\n\n[Refrão]\n\n          Am   Dm      Am  Dm      Am\nOuço uma voz, lá no deser_to a gritar\nDm      Am  F       E             Am\nUma estra__da preparai para o Senhor\n           Dm         Am      Dm       Am\nEndireitai os seus caminhos, pois ele vem\n            G      C   Em      Am  F  G\nE logo mais avistareis o Salvador!\n\n[Primeira Parte]\n\n Am      Em  Am              Em      Am\nLouva Jerusalém, louva o Senhor teu Deus\n             Em   Am  C           D   E4\nTuas portas reforçou, e os teus abençoou\n Am     D      Am    Dm        Em      Am  G  Am\nTe cumulou de paz, e o pão do céu te traz\n\n[Refrão]\n\n          Am   Dm      Am  Dm      Am\nOuço uma voz, lá no deser_to a gritar\nDm      Am  F       E             Am\nUma estra__da preparai para o Senhor\n           Dm         Am      Dm       Am\nEndireitai os seus caminhos, pois ele vem\n             G      C   Em      Am  F  G\nE logo mais avistareis o Salvador!\n\n[Segunda Parte]\n\n Am    Em      Am           Em      Am\nSua Palavra envia, corre veloz sua voz\n          Em      Am  C         D         E4\nDa névoa desce o véu, unindo a terra e o céu\nAm         D     Am      Dm       Em       Am   G   Am\nAs nuvens se desmancham, o vento sopra e avança\n\n( Am  D  G  Am )\n( D  F  G  Am )\n\n[Refrão]\n\n          Am   Dm      Am  Dm      Am\nOuço uma voz, lá no deser_to a gritar\nDm      Am  F       E             Am\nUma estra__da preparai para o Senhor\n           Dm         Am      Dm       Am\nEndireitai os seus caminhos, pois ele vem\n            G      C   Em      Am  F  G\nE logo mais avistareis o Salvador!\n\n[Terceira Parte]\n\nAm       Em  Am           Em  Am\nAo povo revelou palavras de amor\n       Em      Am  C         D     E4\nA sua Lei nos deu  e o mandamento seu\n Am          D     Am    Dm   Em   Am  G  Am\nCom ninguém fez assim, amou até o fim\n\n[Refrão]\n\n          Am   Dm      Am  Dm      Am\nOuço uma voz, lá no deser_to a gritar\nDm      Am  F       E             Am\nUma estra__da preparai para o Senhor\n           Dm         Am      Dm       Am\nEndireitai os seus caminhos, pois ele vem\n            G      C   Em      Am  F  G\nE logo mais avistareis o Salvador!\n\n[Quarta Parte]\n\nAm         Em    Am             Em    Am\nA Virgem, Mãe será, um Filho à luz dará\n            Em  Am   C       D       E4\nSeu nome, Emanu_el, conosco Deus do céu\nAm         D   Am  Dm       Em   Am  G  Am\nO mal desprezará,  o bem escolherá\n\n[Refrão]\n\n          Am   Dm      Am  Dm      Am\nOuço uma voz, lá no deser_to a gritar\nDm      Am  F       E             Am\nUma estra__da preparai para o Senhor\n           Dm         Am      Dm       Am\nEndireitai os seus caminhos, pois ele vem\n            G      C   Em      Am  F  G\nE logo mais avistareis o Salvador!\n\n[Quinta Parte]\n\nAm         Em     Am\nAo Pai do céu louvemos\n          Em      Am\nE ao que vem, cantemos\n        Em      Am  C        D    E4\nE ao divino, então, a nossa louvação\nAm            D      Am\nOs três, que são um Deus\nDm        Em   Am  G  Am\nExalte o povo seu!\n\n[Refrão]\n\n          Am   Dm      Am  Dm      Am\nOuço uma voz, lá no deser_to a gritar\nDm      Am  F       E             Am\nUma estra__da preparai para o Senhor\n           Dm         Am      Dm       Am\nEndireitai os seus caminhos, pois ele vem\n            G      C   Em      Am\nE logo mais avistareis o Salvador!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/ouco-uma-voz-la-no-deserto-p1.svg",
        "fileName": "ouco-uma-voz-la-no-deserto-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/ouco-uma-voz-la-no-deserto.pdf",
        "fileName": "ouco-uma-voz-la-no-deserto.pdf"
      }
    ]
  },
  {
    "id": "cc-20",
    "title": "Romanos 12",
    "artist": "Fraternidade São João Paulo II",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: A\n\n[Intro] D7M  Bm  F#m  E\n        D7M  Bm  F#m  E\n\nD7M                          Bm\n    Não posso mais conter em mim\n               F#m\nEsse desejo de ti\n               E\nEstá crescendo mais\nD7M                             Bm\n    Não posso mais fingir que não vi\n                  F#m\nHá um incômodo em mim\n                    E\nQue não me deixa em paz\n\nD7M                           Bm\n     Não posso mais conter em mim\n               F#m\nEsse desejo de ti\n               E\nEstá crescendo mais\nD7M                             Bm\n    Não posso mais fingir que não vi\n                  F#m\nHá um incômodo em mim\n                    E\nQue não me deixa em paz\n\nD7M\nVem e traz pra fora\nBm\nTudo que há um tempo\nF#m\nArde em mim\n                 E\nO Amor que eu conheci\nD7M\nVem e me transforma\nBm\nE me impulsiona\n          F#m\nA transformar\n                     E\nO mundo a partir de mim\n\n[Refrão]\n\nA9\n    O teu Espírito me tira do conforto\nD7M\n    E me revela a tua vontade\nBm      F#m             E\nBoa, perfeita, agradável\nA9\n    A tua obra em mim será conhecida\nD7M\n    A tua mão que faz nova criatura\n        Bm         F#m\nJá não sou quem eu era\n    E         D7M      Bm  F#m  E\nEu sou novo em ti\n\n  D7M\nO primeiro dom O meu coração\n  Bm\nEntrega de amor\nF#m\nTudo o que sou Pela renovação\n   E\nDo meu interior\n\n[Refrão]\n\nA9\n   O teu Espírito me tira do conforto\nD7M\n   E me revela a tua vontade\nBm     F#m          E\nBoa, perfeita, agradável\nA9\n   A tua obra em mim será conhecida\nD7M\n   A tua mão que faz nova criatura\n       Bm          F#m\nJá não sou quem eu era\n    E          D7M  Bm\nEu sou novo em ti\n        F#m  E\nNovo em ti\n        D7M  Bm\nNovo em ti\n        F#m  E\nNovo em ti\n\n[Refrão]\n\nA9\n   O teu Espírito me tira do conforto\nD7M\n   E me revela a tua vontade\nBm     F#m          E\nBoa, perfeita, agradável\nA9\n   A tua obra em mim será conhecida\nD7M\n   A tua mão que faz nova criatura\n       Bm         F#m\nJá não sou quem eu era\n    E          D7M  Bm F#m E  D7M\nEu sou novo em ti",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/romanos-12-p1.svg",
        "fileName": "romanos-12-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/romanos-12.pdf",
        "fileName": "romanos-12.pdf"
      }
    ]
  },
  {
    "id": "cc-21",
    "title": "Paisagem",
    "artist": "Déia e Tiba",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Capotraste na 4ª casa",
    "notes": "Capotraste na 4ª casa • Tom real: Db",
    "content": "Tom: A\n\nA                  F#m   A              F#m\n  Lá no alto da montanha, observo a paisagem\n    D            E          A\nA miragem de um mundo que é bom\n\nA                F#m    A                F#m\n  Onde tudo é alegria, onde a noite vira dia\n       D          E          A\nOnde o sol é a presença do Senhor\n\nD   A9        E    F#m\n É lá que eu vou morar\nD   A9     E    F#m\nO céu é o meu lugar\n        D         E          A\nOnde o sol é a presença do Senhor\n\nA                F#m    A               F#m\n  Amparado na promessa, embora não tenha pressa\n       D          E             A\nVou cantando e seguindo rumo ao céu\n\nA               F#m     A                 F#m\n  Abro a Bíblia e começo, vou orando verso a verso\n       D          E             A\nVou cantando e seguindo rumo ao céu\n\nD   A9        E    F#m\n É lá que eu vou morar\nD   A9     E    F#m\nO céu é o meu lugar\n        D          E         A\nOnde o sol é a presença do Senhor\n\n        D          E         A\nOnde o sol é a presença do Senhor\n        D          E         A\nOnde o sol é a presença do Senhor",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/paisagem-p1.svg",
        "fileName": "paisagem-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/paisagem.pdf",
        "fileName": "paisagem.pdf"
      }
    ]
  },
  {
    "id": "cc-22",
    "title": "Estrangeiro Aqui",
    "artist": "Comunidade Católica Shalom",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Em\n\n[Intro] G  Am7  C  D\n        G  Am7  C  D\n        G  Am7  C  G\n\n[Primeira Parte]\n\nG                              Em7\nEu tenho os meus pés no chão\n                 D          Am7      G/B\nMas sei que o meu coração está muito além do céu\n        C            D\nE do que se possa ver\nG                        Em7\nBusco o que no alto está\n               D          Am7\nBusco o que não passará jamais\n      G/B      C       D\nMinha vida está  escondida\n         G\nEm Jesus\n\n[Refrão]\n\nG          D/F#     Em7            C\nSou estrangeiro aqui,   o Céu é o meu lugar\nAm7          G/B           C\nÉ de onde vim,  é pra onde vou\n      D             G\nÉ lá onde eu vou morar\nG          D/F#     Em7            C\nSou estrangeiro aqui,   o Céu é o meu lugar\nAm7          G/B           C\nÉ de onde vim,  é pra onde vou\n      D             G Am7 C\nÉ lá onde eu vou morar\n\n[Segunda Parte]\n\nE                            C#m\nEu tenho os meus pés no chão\n                 B         F#m7      E/G#\nMas sei que o meu coração está muito além do céu\n        A          B7\nE do que se possa ver\n E                       C#m                B           F#m7\nBusco o que no alto está,    busco o que não passará jamais\n      E/G#    A        B7\nMinha vida está  escondida\n       E\nEm Jesus\n\n[Refrão]\n\nE          B/D#     C#m7           A\nSou estrangeiro aqui,   o Céu é o meu lugar\nF#m7         E/G#              A      B              E\nÉ de onde vim,  é pra onde vou,  é lá onde eu vou morar\n E         B/D#     C#m7           A\nSou estrangeiro aqui,   o céu é o meu lugar\nF#m7         E/G#              A      B              E B A\nÉ de onde vim,  é pra onde vou,  é lá onde eu vou morar\n\nE                F#m7           A               B\nO Senhor é minha Luz e Salvação, de quem terei medo?\nF#m              E/G#           A\nO Senhor é a segurança da minha vida\nE                F#m7           A               B\nO Senhor é minha Luz e Salvação, de quem terei medo?\nF#m              E/G#           A\nO Senhor é a segurança da minha vida\n   C#m          B\nA quem eu temerei?\n\n[Terceira Parte]\n\nG          D/F#     Em7            C\nSou estrangeiro aqui,   o Céu é o meu lugar\nAm7          G/B           C\nÉ de onde vim,  é pra onde vou\n      D             G\nÉ lá onde eu vou morar\nG          D/F#     Em7            C\nSou estrangeiro aqui,   o Céu é o meu lugar\nAm7          G/B           C\nÉ de onde vim,  é pra onde vou\n      D             G Am7 C G\nÉ lá onde eu vou morar\n\n[Final]\n\nG          D/F#     Em7            C\nSou estrangeiro aqui,   o Céu é o meu lugar\nAm7          G/B           C\nÉ de onde vim,  é pra onde vou\n      D             G\nÉ lá onde eu vou morar\nG          D/F#     Em7            C\nSou estrangeiro aqui,   o Céu é o meu lugar\nAm7          G/B           C\nÉ de onde vim,  é pra onde vou\n      D             G  D/F#  Em7\nÉ lá onde eu vou morar\n\nC              G  D/F#  Em7\nOnde eu vou morar\nC              G\nOnde eu vou morar",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/estrangeiro-aqui-p1.svg",
        "fileName": "estrangeiro-aqui-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/estrangeiro-aqui.pdf",
        "fileName": "estrangeiro-aqui.pdf"
      }
    ]
  },
  {
    "id": "cc-23",
    "title": "Te Buscar",
    "artist": "Juninho Cassimiro",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: D\n\nD7M             F#m7\nÉs a luz que eu busco toda noite\nG7M           A#7M        A7(4/9)\nÉs a voz que preciso nas manhãs\nD7M             F#m7\nO abrigo que eu busco no cansaço\nG7M           A#7M        A  D/F#\nÉs a força que me faz levantar\n\nG7M                             F#m7\nA companhia que eu preciso no deserto\n                                 Em11\nÉ o calor que eu procuro no inverno\n       A#7M      A  D/F#\nSempre ouço que Tu és\n\nG7M                              F#m7\nA companhia que eu preciso no deserto\n                                 Em11\nÉ o calor que eu procuro no inverno\n       A#7M      A  D/F#\nSim eu sei que Tu és\n\nG7M\nO cordeiro de Deus\n       Em7\nÉs a estrela da manhã\n     F#m7\nÉs o Leão de Judá\n     G7M\nOnde moras?\nA  D/F#              G7M\nOnde estás que eu irei\n      Bm            A        G7M\nNão espero mais um segundo eu irei\n A     D/F#           G7M\nOnde estás, que eu irei\n\n(Bm  A)\n\nA#7M                Am7\nDurante as noites busquei\n                        A#7M\nNo meu leito eu sempre busquei\n                     Am7  Dm7  (Am7)\nAquele que meu coração ama\nA#7M            Am7\nVou levantar e correr por todo canto\n           Gm7     A#7M      A   D/F#\nEm todo lugar... até O encontrar\n\nG7M\nO cordeiro de Deus\n       Em7\nÉs a estrela da manhã\n     F#m7\nÉs o Leão de Judá\n     G7M\nOnde moras?\nA  D/F#              G7M\nOnde estás que eu irei\n      Bm            A        G7M\nNão espero mais um segundo eu irei\n A     D/F#           G7M\nOnde estás, que eu irei\n\n( Bm  A )\n\nG7M\nHoje eu quero te encontrar\n\nF#m7\nCom toda força venho te buscar\n\nEm7     Bm    A    D/F#\nIê, Iê, Iê, Iê\n\nG7M\nHoje eu quero te encontrar\n\nF#m7\nCom toda força venho te buscar\n\nEm7     Bm    A    D/F#\nIê, Iê, Iê, Iê",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/te-buscar-p1.svg",
        "fileName": "te-buscar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/te-buscar.pdf",
        "fileName": "te-buscar.pdf"
      }
    ]
  },
  {
    "id": "cc-24",
    "title": "Senhor, Quem Entrará?",
    "artist": "Monsenhor Jonas Abib",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Entrada",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: C\n\nC                Am          F      G     C\nSenhor, quem entrará no santuário pra te louvar?\n   C7             F        G          Em  Am\nQuem tem as mãos limpas, e o coração puro\n            Dm           G    (Gm  C7)\nQuem não é vaidoso, e sabe amar\n   C7             F        G          Em  Am\nQuem tem as mãos limpas, e o coração puro\n             Dm        G7    C\nQuem não é vaidoso, e sabe amar\n\nC                Am          Dm        G7     C\nSenhor, eu quero entrar no santuário pra te louvar\n C7            F        G         Em  Am\nÓ dá-me mãos limpas, e um coração puro\n            Dm           G        (Gm  C7)\nArranca a vaidade, ensina-me a amar\n C7            F        G         Em  Am\nÓ dá-me mãos limpas, e um coração puro\n           Dm           G7      C\nArranca a vaidade, ensina-me a amar\n\nC                Am          Dm        G7     C\nSenhor, já posso entrar no santuário pra te louvar\n C7            F        G         Em  Am\nTeu sangue me lava, teu fogo me queima\n            Dm           G    (Gm  C7)\nO espírito santo inunda meu ser\n C7            F        G         Em  Am\nTeu sangue me lava, teu fogo me queima\n      Dm        G7        C\nO espírito santo inunda meu ser",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/senhor-quem-entrara-p1.svg",
        "fileName": "senhor-quem-entrara-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/senhor-quem-entrara.pdf",
        "fileName": "senhor-quem-entrara.pdf"
      }
    ]
  },
  {
    "id": "cc-25",
    "title": "Glória a Deus Nas Alturas",
    "artist": "Eliana Ribeiro",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Glória",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\n[Intro] D9  C9  D9\n        C9  D9  C9\n\n[Primeira Parte]\n\n  D9                 C9\nGlória a Deus nas alturas\n   G\nE paz na Terra\n                     D9   ( D4  D )\nAos homens por Ele amados\n    D9        C9\nSenhor Deus, rei dos céus\n G                D9\nDeus Pai Todo Poderoso\n\n[Ponte 1]\n\n            Am  D9\nNós vos louva__mos\n              Am  D9\nNós vos bendize__mos\n            Am  D9\nNós vos adora__mos\n                Am  D9\nNós vos glorifica__mos\n                C9\nNós vos damos graças\n     G             D9\nPor vossa imensa glória\n\n[Segunda Parte]\n\n               C9\nSenhor Jesus Cristo\n G        D9    ( D4  D )\nFilho Unigênito\n    D9           C9\nSenhor Deus, Cordeiro de Deus\n G             D9\nFilho de Deus Pai\n\n[Ponte 2]\n\n Am                  G\nVós, que tirais o pecado do mundo\n C9               D9\nTende piedade de nós\n Am                  G\nVós, que tirais o pecado do mundo\nC9               D9\nAcolhei a nossa súplica\n Am                  G\nVós, que estais à direita do Pai\n C9               D9\nTende piedade de nós\n\n[Refrão]\n\n               Am  D9\nSó vós sois o Sa_nto\n              Am  D9\nSó vós, o Senhor\n             C9              D9\nSó vós, o Altíssimo, Jesus Cristo\n E              A\nCom o Espírito Santo\n\n[Final]\n\n                  G       D9\nNa glória de Deus   Pai amém!\n                  G       D9\nNa glória de Deus   Pai amém!\n                  G       D9\nNa glória de Deus   Pai amém!\n                  G       D9\nNa glória de Deus   Pai amém!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/gloria-a-deus-nas-alturas-2-p1.svg",
        "fileName": "gloria-a-deus-nas-alturas-2-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/gloria-a-deus-nas-alturas-2.pdf",
        "fileName": "gloria-a-deus-nas-alturas-2.pdf"
      }
    ]
  },
  {
    "id": "cc-26",
    "title": "Quem Nos Separará?",
    "artist": "Músicas Católicas",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\n[Refrão]\n\nG\n  Quem nos separará?\n              E   Am\nQuem vai nos separar\n             D\nDo amor de Cristo?\n                G\nQuem nos separará?\n\nSe ele é por nós\n        G                    C\nQuem será, quem será contra nós?\n  Am              Em\nQuem vai nos separar\n             D             G\nDo amor de Cristo, quem será?\n\n[Primeira Parte]\n\n                   Em\nNem a espada ou perigo\n       G               C\nNem os erros do meu irmão\n    Am           Em\nNenhuma das criaturas\n D            G  D\nNem a condenação\n\n[Refrão]\n\nG\n  Quem nos separará?\n              E   Am\nQuem vai nos separar\n             D\nDo amor de Cristo?\n                G\nQuem nos separará?\n\nSe ele é por nós\n        G                    C\nQuem será, quem será contra nós?\n  Am              Em\nQuem vai nos separar\n             D             G\nDo amor de Cristo, quem será?\n\n[Segunda Parte]\n\n                   Em\nNem a vida, nem a morte\n       G             C\nA tristeza ou a aflição\n       Am                Em\nNem o passado, nem o presente\n     D              G  D\nO futuro, nem opressão\n\n[Refrão]\n\nG\n  Quem nos separará?\n              E   Am\nQuem vai nos separar\n             D\nDo amor de Cristo?\n                G\nQuem nos separará?\n\nSe ele é por nós\n        G                    C\nQuem será, quem será contra nós?\n  Am              Em\nQuem vai nos separar\n             D             G\nDo amor de Cristo, quem será?\n\n[Terceira Parte]\n\n                         Em\nNem as alturas, nem os abismos\n        G               C\nNem tampouco a perseguição\n         Am               Em\nNem a angústia, a dor, a fome\n D            G  D\nNem a tribulação\n\n[Refrão]\n\nG\n  Quem nos separará?\n              E   Am\nQuem vai nos separar\n             D\nDo amor de Cristo?\n                G\nQuem nos separará?\n\nSe ele é por nós\n        G                    C\nQuem será, quem será contra nós?\n  Am              Em\nQuem vai nos separar\n             D             G\nDo amor de Cristo, quem será?",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/quem-nos-separara-p1.svg",
        "fileName": "quem-nos-separara-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/quem-nos-separara.pdf",
        "fileName": "quem-nos-separara.pdf"
      }
    ]
  },
  {
    "id": "cc-27",
    "title": "Bem-aventurados Os Que Têm Um Coração de Pobre",
    "artist": "Músicas Católicas",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                   B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n          G                         D\n1. Senhor Deus, a vós elevo a minha alma\n          Em              Bm          Em\nEm Vós confio: que eu não seja envergonhado!\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                   B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n      G                           D\n2. Mostrai-me, ó Senhor, Vossos caminhos\n    Em          Bm            Em\nE fazei-me conhecer a Vossa estrada\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                  B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n            G                       D\n3. Vossa verdade me oriente e me conduza\n       Em             Bm         Em\nPorque sois o Deus da minha salvação\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                  B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n        G                              D\n4. Recordai, Senhor meu Deus, Vossa ternura\n    Em          Bm           Em\nE a Vossa compaixão que são eternas\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                  B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n       G                    D\n5. O Senhor é piedade e retidão\n       Em           Bm           Em\nE reconduz ao bom caminho os pecadores\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                  B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n         G                      D\n6. Ele dirige os humildes na justiça\n      Em           Bm           Em\nE aos pobres Ele ensina o seu caminho\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                  B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus\n\n       G                              D\n7. O Senhor se torna íntimo aos que O temem\n       Em        Bm         Em\nE lhes dá a conhecer Sua aliança\n\nG         D            Em         B7     Em\nBem-aventurados os que têm um coração de pobre\n       Am                  B\nPorque deles é o reino dos céus\n       B7                  Em\nPorque deles é o reino dos céus",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/bem-aventurados-coracao-de-pobre-p1.svg",
        "fileName": "bem-aventurados-coracao-de-pobre-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/bem-aventurados-coracao-de-pobre.pdf",
        "fileName": "bem-aventurados-coracao-de-pobre.pdf"
      }
    ]
  },
  {
    "id": "cc-28",
    "title": "A Certeza Que Vive Em Mim",
    "artist": "Músicas Católicas",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: C\n\nC         F       C\nA certeza que vive em mim\n               A7     Dm  A7\nÉ que um dia verei a Deus\n       Dm           G     C\nContemplá-lo com os olhos meus\n  A7  Dm  G7        C\nÉ a felicidade sem fim\n\nE    Am      E7     Am\nO sentido de todo viver\n     D7                 G7\nEu encontro na fé e no amor\n     F            Em\nCada passo que eu der\n  A7    Dm      G7     C\nSerá buscando o meu Senhor\n\nE    Am        E7     Am\nPeregrinos nós somos aqui\n       D7              G7\nConstruindo morada no céu\n        F            Em\nQuando Deus chamar a si\n A7         Dm     G7    C\nQuem foi na terra amigo seu",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/a-certeza-que-vive-em-mim-p1.svg",
        "fileName": "a-certeza-que-vive-em-mim-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/a-certeza-que-vive-em-mim.pdf",
        "fileName": "a-certeza-que-vive-em-mim.pdf"
      }
    ]
  },
  {
    "id": "cc-29",
    "title": "Pescador de Homens",
    "artist": "Frei Gilson",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Am\n\n[Intro] Am  F  Am  F\n\n[Primeira Parte]\n\nAm                       F\n   Pescador de homens farei de ti\nG                   Am\n  Te conduzirei ao reino do meu pai\n                         F\nA face do pai é esta que olha pra ti\nG                   Am\n  Pois quem me vê, vê o pai\n\n                 F\nSimão, filho de Jonas, tu me amas?\nG                 Am\n  Sim Senhor, tu sabes que sou teu amigo\n                 F\nSimão, filho de Jonas, tu me amas?\nG                 Am\n  Sim Senhor, tu sabes que sou teu amigo\n                  F                G\nSimão, filho de Jonas, tu me amas?\n\n( Am  F  G  Am )\n( F  G  Am )\n\n[Primeira Parte]\n\nAm                       F\n   Pescador de homens farei de ti\nG                   Am\n  Te conduzirei ao reino do meu pai\n                         F\nA face do pai é esta que olha pra ti\nG                   Am\n  Pois quem me vê, vê o pai\n\n                 F\nSimão, filho de Jonas, tu me amas?\nG                 Am\n  Sim Senhor, tu sabes que sou teu amigo\n                 F\nSimão, filho de Jonas, tu me amas?\nG                 Am\n  Sim Senhor, tu sabes que sou teu amigo\n                  F                G\nSimão, filho de Jonas, tu me amas?\n\n[Segunda Parte]\n\n    Am            F\nSenhor, Tu sabes tudo\n    G       Am\nSenhor, Tu sabes que eu te amo\n                  F\nSenhor, Tu sabes tudo\n    G       Am\nSenhor, Tu sabes que eu te amo\n\n                   F\nApascenta minhas ovelhas\n                   G\nApascenta o meu rebanho\n                      Am\nApascenta os meus cordeiros\n\nApascenta minhas ovelhas\n                   F\nApascenta minhas ovelhas\n                   G\nApascenta o meu rebanho\n                      Am\nApascenta os meus cordeiros\n\n[Ponte]\n\n              F\nEu te amo, Jesus\n              G\nEu te amo, Jesus\n              Am\nEu te amo, Jesus\n              F\nEu te amo, Jesus\n              G\nEu te amo, Jesus\n              Am\nEu te amo, Jesus\n\n[Segunda Parte]\n\n    Am            F\nSenhor, Tu sabes tudo\n    G       Am\nSenhor, Tu sabes que eu te amo\n                  F\nSenhor, Tu sabes tudo\n    G       Am\nSenhor, Tu sabes que eu te amo\n\n                   F\nApascenta minhas ovelhas\n                   G\nApascenta o meu rebanho\n                      Am\nApascenta os meus cordeiros\n\nApascenta minhas ovelhas\n                   F\nApascenta minhas ovelhas\n                   G\nApascenta o meu rebanho\n                      Am\nApascenta os meus cordeiros\n\n[Ponte]\n\n              F\nEu te amo, Jesus\n              G\nEu te amo, Jesus\n              Am\nEu te amo, Jesus\n              F\nEu te amo, Jesus\n              G\nEu te amo, Jesus\n              Am\nEu te amo, Jesus\n\n[Final] F  G  Am\n        F  G  Am",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/pescador-de-homens-p1.svg",
        "fileName": "pescador-de-homens-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/pescador-de-homens.pdf",
        "fileName": "pescador-de-homens.pdf"
      }
    ]
  },
  {
    "id": "cc-30",
    "title": "Augusta Rainha",
    "artist": "Irmã Kelly Patrícia",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: D\n\n[Intro] Bm  A  G\n        Bm  A  G\n\n      D9             A9\nÓ Augusta Rainha do Céu\n             G9\nSoberana dos Anjos\n     D9                  A9      G9\nRecebestes de Deus o poder e a missão\n    Bm                 A\nDe pisar à cabeça do mal\n     G              Bm\nE por isso rogamos a vós\n        G               A               G9  A  A4\nQue envieis o exército celeste para nos ajudar\n\nD9       A   Bm              G9\nSalve, Maria, Augusta Rainha do Céu!\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\nD9       A   Bm              G9\nSalve, Maria, Augusta Rainha do Céu!\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\n\n     D9            A\nÓ Augusta Rainha do Céu\n             G9\nSoberana dos Anjos\n    D9        A               G9\nRecebestes de Deus o poder e a missão\n   D9                  A9\nDe pisar à cabeça do mal\n    Bm              G9\nE por isso rogamos a vós\n       Em9                A               G9  A A4\nQue envieis o exército celeste para nos ajudar\n\nD9       A   Bm              G9\nSalve, Maria, Augusta Rainha do Céu!\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\nD9       A   Bm              G9\nSalve, Maria, Augusta Rainha do Céu!\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\n\n( Bm  D9  Em  G9  A )\n\n     A\nPerseguindo os demônios\n      Bm\nCombatendo todos eles\n       G\nReprimindo sua audácia\n         A\nPrecipitando no abismo\n\nD9       A   Bm              G9\nSalve, Maria, Augusta Rainha do Céu!\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\nD9       A   Bm              G9\nSalve, Maria, Augusta Rainha do Céu!\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão\n       Bm                    A     A4      G9\nAo teu comando, os anjos batalharão e vencerão",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/augusta-rainha-p1.svg",
        "fileName": "augusta-rainha-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/augusta-rainha.pdf",
        "fileName": "augusta-rainha.pdf"
      }
    ]
  },
  {
    "id": "cc-31",
    "title": "Fogo Abrasador",
    "artist": "Toca de Assis",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\n[Intro] G  D  Em  Dm7  Bm\n        C  Bm  Am  D  G\n\n          D              Em\nSe tu inflamas o meu coração\n         Dm         G       C\nSe tu somente és a minha razão\n    Bm7     Am   D G\nDe viver e amar\n          D               Em7\nEm tuas mãos minha vida está\n     Dm7                G      C\nTeu coração é onde eu quero morar\n    Bm7        Am7\nE unir-me em amor\n         D         C\nComo um fogo abrasador\n\n   Bm7          Am7         D        G C\nInflama, faz subir tuas centelhas de amor\n      Bm7         Am7      D             C\nEm chamas do teu coração aberto, meu Senhor\n\n( Bm7  Am7  D  G )\n\n         D                  Em7\nSeja adorado pra sempre, Senhor\n         Dm7   D     G       C\nQuero te amar como amado eu sou\n        Bm7     Am7        D  G\nE em louvor me darei  uuuuuOOOuuuu\n       D              Em\nTua vontade, a minha, uma só\n        Dm      Bm7         C\nTeu coração e o meu seja um só\n     Bm7      Am7        D    Bm   C\nMovimento de amor como fogo abrasador\n    Bm   G/B   Am7          D         C\nInflama, faz subir tuas centelhas de amor\n      Bm            Am7    G            C\nEm chamas do teu coração aberto, meu Senhor\n\n  Bm7          Am7         D        G C\nInflama, faz subir tuas centelhas de amor\n      Bm7         Am7      D             C\nEm chamas do teu coração aberto, meu Senhor\n\n[Final] Bm7  Am7  D  G",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/fogo-abrasador-p1.svg",
        "fileName": "fogo-abrasador-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/fogo-abrasador.pdf",
        "fileName": "fogo-abrasador.pdf"
      }
    ]
  },
  {
    "id": "cc-32",
    "title": "Teus Planos",
    "artist": "Juninho Cassimiro",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Capotraste na 1ª casa",
    "notes": "Capotraste na 1ª casa • Tom real: Ab",
    "content": "Tom: G\n\n[Intro] G  Am  Bm\n        Am  D\n\n[Primeira Parte]\n\nG\n  Eu me abro ao Teu querer\n                   Am\nEu me rendo a Tua voz\n               Bm7\nQuero me submeter\n                      Am   D\nQuero conhecer Teus planos\nG\n  Os passos que dei sem você\n                     Am\nSó me fizeram fracassar\n                      Bm\nO tanto que eu já chorei\n                        Am   D\nMe arrependo dos meus planos\n\n[Pré-Refrão]\n\n     Am  C          D\nSem Ti  nada posso fazer\n         G    C\nOnde eu posso ir\n      Am\nSe o céu que eu procuro\n      Em         F   C  D\nSó virá por Tua voz?\n\n[Refrão]\n\nG                     F\n  Os meus passos são Teus\n                        C\nO meu próximo minuto é Teu\n D                             G\nSe não for assim, não me deixe ir\n                    F\nDou minha mão para Ti\n                           C\nFecho os olhos e confio em Ti\n D           G\nLeva-me, Senhor\n\n[Pré-Refrão]\n\n     Am  C          D\nSem Ti  nada posso fazer\n         G    C\nOnde eu posso ir\n      Am\nSe o céu que eu procuro\n      Em         F   C  D\nSó virá por Tua voz?\n\n[Refrão]\n\nG                     F\n  Os meus passos são Teus\n                 G      C\nO meu próximo minuto é Teu\n D                             G\nSe não for assim, não me deixe ir\n                    F\nDou minha mão para Ti\n                            C\nFecho os olhos e confio em Ti\n D\nLeva-me Senhor\n\nG                     F\n  Os meus passos são Teus\n                 G      C\nO meu próximo minuto é Teu\n D                             G\nSe não for assim, não me deixe ir\n                    F\nDou minha mão para Ti\n                            C\nFecho os olhos e confio em Ti\n D              G  Am\nLeva-me, Senhor\n               Bm\nQuero me submeter\n                      Am  Em\nQuero conhecer teus pla__nos",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/teus-planos-p1.svg",
        "fileName": "teus-planos-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/teus-planos.pdf",
        "fileName": "teus-planos.pdf"
      }
    ]
  },
  {
    "id": "cc-33",
    "title": "Acalma Minha Tempestade",
    "artist": "Frei Gilson",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: D\n\n[Intro] D  A  Bm7  G9\n\n[Primeira Parte]\n\nD\n  Quando estou em alto mar\n                      G9\nE as ondas vêm me agitar\n\nMinha fé começa a fraquejar\n                       D\nO medo se instala no lugar\n\nEsqueço da Sua promessa\n                      G9\nDe que sempre estás comigo\n\nPosso ouvir a Tua voz\n          Bm7\nMe dizendo\n\n[Pré-Refrão]\n\n                G9\nPor que tendes medo?\n                D\nPor que tendes medo?\n                A\nPor que tendes medo?\n\nBm7                 G9\n    Por que tendes medo?\n                D\nPor que tendes medo?\n                A\nPor que tendes medo?\n\n( D  A  Bm7  G9 )\n\n[Primeira Parte]\n\nD\n  Quando estou em alto mar\n                      G9\nE as ondas vêm me agitar\n\nMinha fé começa a fraquejar\n                        D\nO medo se instala no lugar\n\nEsqueço da Sua promessa\n                       G9\nDe que sempre estás comigo\n\nPosso ouvir a Tua voz\n           Bm7\nMe dizendo\n\n[Pré-Refrão]\n\n                G9\nPor que tendes medo?\n                D\nPor que tendes medo?\n                A\nPor que tendes medo?\n\nBm7                 G9\n    Por que tendes medo?\n                D\nPor que tendes medo?\n                A\nPor que tendes medo?\n\n[Refrão]\n\n  D\nAcalma minha tempestade\n  Bm7\nAcalma o meu coração\n   G9                            A\nDevolve a paz que vem de Ti, Senhor\n               D     A\nAumenta minha fé em Ti\n                    Bm7   A\nNão me deixa fraquejar jamais\n               D\nAo som da Tua voz\n          A\nTudo vai calar\n           Bm7  G9\nSó preciso esperar\n                 A   D   A\nA tempestade vai acalmar\n\n  D\nAcalma minha tempestade\n  Bm7\nAcalma o meu coração\n   G9                            A\nDevolve a paz que vem de Ti, Senhor\n               D     A\nAumenta minha fé em Ti\n                    Bm7   A\nNão me deixa fraquejar jamais\n               D\nAo som da Tua voz\n          A\nTudo vai calar\n           Bm7  G9\nSó preciso esperar\n         A            D   A  Bm7  G9\nA tempestade vai acalmar\n\n[Solo] D  A  Bm7  G9\n       D  A  Bm7  G9\n\n[Pré-Refrão]\n\nBm7                 G9\n    Por que tendes medo?\n                D\nPor que tendes medo filho?\n                A\nPor que tendes medo?\n\nBm7                 G9\n    Por que tendes medo?\n                D\nPor que tendes medo?\n                A\nPor que tendes medo?\n\n[Refrão]\n\n  D\nAcalma minha tempestade\n  Bm7\nAcalma o meu coração\n   G9                            A\nDevolve a paz que vem de Ti, Senhor\n               D     A\nAumenta minha fé em Ti\n                    Bm7   A\nNão me deixa fraquejar jamais\n               D\nAo som da Tua voz\n          A\nTudo vai calar\n           Bm7  G9\nSó preciso esperar\n         A            D   A\nA tempestade vai acalmar\n\n  D\nAcalma minha tempestade\n  Bm7\nAcalma o meu coração\n   G9                            A\nDevolve a paz que vem de Ti, Senhor\n               D     A\nAumenta minha fé em Ti\n                    Bm7   A\nNão me deixa fraquejar jamais\n               D\nAo som da Tua voz\n          A\nTudo vai calar\n           Bm7  G9\nSó preciso esperar\n         A            D\nA tempestade vai acalmar\n\n         A\nVai acalmar\n         Bm7  G9\nVai acalmar\n         A            D\nA tempestade vai acalmar",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/acalma-minha-tempestade-p1.svg",
        "fileName": "acalma-minha-tempestade-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/acalma-minha-tempestade.pdf",
        "fileName": "acalma-minha-tempestade.pdf"
      }
    ]
  },
  {
    "id": "cc-34",
    "title": "Em Teu Altar",
    "artist": "Walmir Alencar",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: E\n\n[Intro] G#m  A  B/D#  E\n        B  C#m  A  B/D#  A/C#\n        E  C#m  B  A9\n\n E9               G#m       E/G#        A             C#m B\nDiante de Tua presença me encontro, Senhor, Deus infinito\nE                   G#m    E/G#        A\nO Teu olhar me acompanha e sabes quem sou\nE                   G#m       E/G#     A            C#m B\nAo enxergar Tua grandeza e minha pequenez, eu reconheço\nE                     G#m             A9\nQue minha história é nada sem o Teu amor\n          G#m        C#m\nPor isso venho Te buscar\n             F#m                       B4      B\nPorque eu preciso, meu Deus, em Teus braços estar\nG#m              C#m        F#m7                 C#m B\nMorar em Teu coração e entregar-me a Ti, inteiramente\n    G#m      A    B/D#    E\nMe abandonarei em Ti, Senhor\nG#m            A\nEm Ti repousarei\n   B/D#  A/C#      E\nA Tua ternura me acolhe\n     G#m               A\nUm refúgio seguro encontrei\n  G#m      A          B/D#   E\nO meu coração venho a Ti render\n G#m                  A\nToma meu ser, meu querer\n   B/D#     A/C#       E\nRecebe, Senhor, minha vida\n      G#m            A\nComo prova viva de amor\n          C#m  B  E/G# A B/D# E B C#m A D A/C# A9\nEm Teu altar, Senhor\n\n          G#m         C#m\nPor isso venho Te buscar\n              F#m                      B4      B\nPorque eu preciso, meu Deus, em Teus braços estar\n   G#m           C#m         F#m7                C#m B\nMorar em Teu coração e entregar-me a Ti, inteiramente\n\n    G#m     A     B/D#    E\nMe abandonarei em Ti, Senhor\nG#m           A\nEm Ti repousarei\n   B/D#   A/C#     E\nA Tua ternura me acolhe\n     G#m                A\nUm refúgio seguro encontrei\nG#m        A          B/D#   E\nO meu coração venho a Ti render\nG#m                   A\nToma meu ser, meu querer\n   B/D#    A/C#        E\nRecebe, Senhor, minha vida\n      G#m            A\nComo prova viva de amor\n          C#m  B  F#m7\nEm Teu altar, Senhor\n\n            E/G#        A\nMe abandonarei no Teu amor\n          C#m  B  F#m7\nEm Teu altar, Senhor\n            E/G#        A\nMe abandonarei no Teu amor\n          C#m B  E A B/D# E B C#m A9\nEm Teu altar Senhor",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/em-teu-altar-p1.svg",
        "fileName": "em-teu-altar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/em-teu-altar.pdf",
        "fileName": "em-teu-altar.pdf"
      }
    ]
  },
  {
    "id": "cc-35",
    "title": "Eu Te Levantarei",
    "artist": "Frei Gilson",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: D\n\n[Intro] D  Bm  G  Em7  A\n\nD\nEu te levantarei\nBm\nEu te levantarei\n         G  Em7          A\nFilho amado,     filho querido\nD\nEu te levantarei\nBm\nEu te levantarei\n         G   Em7          A  ( A7 )\nFilho amado,     filho querido\n        G        A\nRestituirei tuas forças\n         G      A\nE te atrairei a mim\n       G          A             G  A\nE te darei novas vestes, filho amado\n         G       A\nRestituirei tuas forças\n           G    A\nE te atrairei a mim\n       G          A             G  A7\nE te darei novas vestes, filho amado",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/eu-te-levantarei-p1.svg",
        "fileName": "eu-te-levantarei-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/eu-te-levantarei.pdf",
        "fileName": "eu-te-levantarei.pdf"
      }
    ]
  },
  {
    "id": "cc-36",
    "title": "99 Ovelhas",
    "artist": "Fraternidade São João Paulo II",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Capotraste na 5ª casa",
    "notes": "Capotraste na 5ª casa • Tom real: Dm",
    "content": "Tom: Am\n\n[Intro] Am  C  G  F\n\n[Primeira Parte]\n\nAm\n   Não compreendo como me acolhes\nC\n  E não entendo como me escolhes\n      G                   F\nSe o meu amor ainda é tão   pequeno\n\nAm\n   Noventa e nove estão no aprisco\nC\n  E só tem uma correndo risco\n     G                      F\nNão valeria a pena se arris___car\n\nAm\n   Não compreendo como me acolhes\nC\n  E não entendo como me escolhes\n      G                   F\nSe o meu amor ainda é tão   pequeno\n\nAm\n   Noventa e nove estão no aprisco\nC\n  E só tem uma correndo risco\n     G                      F\nNão valeria a pena se arris___car\n\n[Ponte]\n\n G\nMas Você não calcula a um valor supremo\nF\n  E paga o preço\n\nPelo valor que eu tenho\n       Dm       F\nQue é bem maior\n                      Am  G\nDo que eu posso enxergar\n\n G\nMas Você não calcula a um valor supremo\nF\n  E paga o preço\n\nPelo valor que eu tenho\n       Dm       F\nQue é bem maior\n                      Am  G\nDo que eu posso enxergar\n\n[Refrão]\n\n   C\nNoventa e nove ovelhas\n\nVocê veio atrás de mim\n   F\nE logo eu que sempre achei\n\nQue não tinha valor\n              Dm  F      G\nMas Você me amou,   me amou\n\n   C\nE nada do que eu faça\n\nVai mudar o Teu amor\n   F\nEnxerga em mim um santo\n\nQuando eu vejo um pecador\n               Dm  F      G\nSó porque me amou,   me amou\n\n[Interlúdio] Am  C  G  F\n\n[Ponte]\n\n G\nMas Você não calcula a um valor supremo\nF\n  E paga o preço\n\nPelo valor que eu tenho\n       Dm       F\nQue é bem maior\n                      Am  G\nDo que eu posso enxergar\n\n G\nMas Você não calcula a um valor supremo\nF\n  E paga o preço\n\nPelo valor que eu tenho\n       Dm       F\nQue é bem maior\n                      Am  G\nDo que eu posso enxergar\n\n[Refrão]\n\n   C\nNoventa e nove ovelhas\n\nVocê veio atrás de mim\n   F\nE logo eu que sempre achei\n\nQue não tinha valor\n              Dm  F      G\nMas Você me amou,   me amou\n\n   C\nE nada do que eu faça\n\nVai mudar o Teu amor\n   F\nEnxerga em mim um santo\n\nQuando eu vejo um pecador\n               Dm  F      G\nSó porque me amou,   me amou\n\n[Refrão Final]\n\n   C\nNoventa e nove ovelhas\n\nVocê veio atrás de mim\n   F\nE logo eu que sempre achei\n\nQue não tinha valor\n              Dm  F      G\nMas Você me amou,   me amou\n\n   C\nE nada do que eu faça\n\nVai mudar o Teu amor\n   F\nEnxerga em mim um santo\n\nQuando eu vejo um pecador\n               Dm  F      G\nSó porque me amou,   me amou",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/99-ovelhas-p1.svg",
        "fileName": "99-ovelhas-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/99-ovelhas.pdf",
        "fileName": "99-ovelhas.pdf"
      }
    ]
  },
  {
    "id": "cc-37",
    "title": "Terra Seca",
    "artist": "Fraternidade São João Paulo II",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: A\n\n[Intro] D  E  C#m  A\n        Bm  E  A\n        D  A  D\n\n[Primeira Parte]\n\n            A                      D\nSomente em ti construirei a minha casa\n            A                      D\nSomente em ti colocarei minha esperança\n            A                      D\nSomente em ti construirei a minha casa\n            A                      D\nSomente em ti colocarei minha esperança\n\n[Ponte]\n\n            F#m\nPois só em ti\n                    E\nMinh'alma achou descanso\n       D\nSó em ti\n    E         A\nEu pude respirar\n\n       F#m\nSó em ti\n                    E\nMinh'alma achou descanso\n       D\nSó em ti\n    E         A\nEu pude respirar\n\n[Refrão]\n\n           D                   E\nO meu coração deseja te encontrar\n              C#m                 F#m\nComo a terra seca anseia pela chuva\n           Bm\nVem me saciar\n               E\nPois eu descobri\n                    A\nQue aqui é o meu lugar\n\n           D                   E\nO meu coração deseja te encontrar\n              C#m                 F#m\nComo a terra seca anseia pela chuva\n           Bm\nVem me saciar\n               E\nPois eu descobri\n                    A\nQue aqui é o meu lugar\n\n( D  A  D )\n\n[Primeira Parte]\n\n            A                      D\nSomente em ti construirei a minha casa\n            A                      D\nSomente em ti colocarei minha esperança\n            A                      D\nSomente em ti construirei a minha casa\n            A                      D\nSomente em ti colocarei minha esperança\n\n[Ponte]\n\n            F#m\nPois só em ti\n                    E\nMinh'alma achou descanso\n       D\nSó em ti\n    E    A\nEu pude respirar\n\n       F#m\nSó em ti\n                    E\nMinh'alma achou descanso\n       D\nSó em ti\n         E    A\nEu pude respirar\n\n[Refrão]\n\n           D                   E\nO meu coração deseja te encontrar\n              C#m                 F#m\nComo a terra seca anseia pela chuva\n           Bm\nVem me saciar\n               E\nPois eu descobri\n                    A\nQue aqui é o meu lugar\n\n           D                   E\nO meu coração deseja te encontrar\n              C#m                 F#m\nComo a terra seca anseia pela chuva\n           Bm\nVem me saciar\n               E\nPois eu descobri\n                    A\nQue aqui é o meu lugar\n\n           D                   E\nO meu coração deseja te encontrar\n              C#m                 F#m\nComo a terra seca anseia pela chuva\n           Bm\nVem me saciar\n               E\nPois eu descobri\n                    A  D\nQue aqui é o meu lugar\n\n[Final] A  D  A  D  A  D",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/terra-seca-p1.svg",
        "fileName": "terra-seca-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/terra-seca.pdf",
        "fileName": "terra-seca.pdf"
      }
    ]
  },
  {
    "id": "cc-38",
    "title": "Deixa Deus Sonhar Em Ti",
    "artist": "Frei Gilson",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Am\n\n[Intro] Am\n\n                     F7M     G\nDeixa Deus sonhar em ti, deixa!\n                     Am\nDeixa Deus sonhar em ti\n           F7M  G                   Am\nNão tenhas medo   é Deus quem te segura\n\n           F7M              G\nVerás um caminho difícil demais\n            C            Em     Am\nVerás tempestades que te assustarão\n                        F7M                  G\nMas quando o sonho é de Deus ninguém destruirá\n            C      Em        Am\nSe Ele prometeu também cumprirá\n         F7M                G\nTenha paciência e saiba esperar\n                   C\nO melhor de Deus virá\n\n        F7M  G        Am\nSegue além,    segue além\n        F7M  G        Am\nSegue além,    segue além",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/deixa-deus-sonhar-em-ti-p1.svg",
        "fileName": "deixa-deus-sonhar-em-ti-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/deixa-deus-sonhar-em-ti.pdf",
        "fileName": "deixa-deus-sonhar-em-ti.pdf"
      }
    ]
  },
  {
    "id": "cc-39",
    "title": "Casa",
    "artist": "Colo de Deus",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Am\n\n[Intro] Am  F  C\n        Am  F  C\n\n[Primeira Parte]\n\n         Am           F\nAndei falando de Você\n         C\nAndei falando do que Você fez em mim\n              Am\nE eles perguntaram\n      F                C\nComo pode Deus amar assim?\n\n         Am           F\nAndei falando de Você\n           C\nAndei mostrando o que o amor fez em mim\n              Am\nE eles perguntaram\n           F                C\nQue Deus é esse e onde Ele mora?\n\n[Pré-Refrão]\n\n        Am           F      C\nE eu falei que Você mora aqui\n                   Am\nQue você mora em  mim\n         F\nTá destruída\n                  C\nMas eu sou a Tua casa, casa\n\n      Am           F       C\nEu falei que Você me escolheu\n             Am\nE decidiu morar\n         F\nEu só falei que é amor\n      C\nSó falei que é amor\n\n[Refrão]\n\n            Am\nEu não mereci\n          F              C\nFoi Tua graça que me salvou\n             G\nQue me escolheu\n\n             Am\nE eu Te recebi\n           F                 C\nFoi pela graça que agora eu sei\n             G\nTua casa sou eu\n\n[Terceira Parte]\n\n    F                        C\nEu não consigo entender, tá tudo bem\n        Am             G\nPode morar, serei Tua casa\n\n    F                        C\nEu não consigo entender, tá tudo bem\n        Am             G\nPode morar, serei Tua casa\n\n    F                        C\nEu não consigo entender, tá tudo bem\n        Am             G\nPode morar, serei Tua casa\n\n    F                        C\nEu não consigo entender, tá tudo bem\n        Am             G\nPode morar, serei Tua casa\n\n[Refrão]\n\n            Am\nEu não mereci\n          F              C\nFoi Tua graça que me salvou\n             G\nQue me escolheu\n\n             Am\nE eu Te recebi\n           F                 C\nFoi pela graça que agora eu sei\n             G\nTua casa sou eu\n\n[Ponte]\n\n    F                        C\nEu não consigo entender, tá tudo bem\n        Am             G\nPode morar, serei Tua casa\n\n[Quarta Parte]\n\n     F    C\nPra sem_pre\n     Am   G\nPra sem_pre\n\n     F    C\nPra sem_pre\n           Am   G\nSerei Tua ca___sa\n\n     F    C\nPra sem_pre\n     Am   G\nPra sem_pre\n\n     F    C\nPra sem_pre\n           Am   G\nSerei Tua ca___sa\n\n[Refrão]\n\n            Am\nEu não mereci\n          F              C\nFoi Tua graça que me salvou\n             G\nQue me escolheu\n\n             Am\nE eu Te recebi\n           F                 C\nFoi pela graça que agora eu sei\n             G\nTua casa sou eu\n\n[Final]\n\n    F                        C\nEu não consigo entender, tá tudo bem\n        Am             G\nPode morar, serei Tua casa",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/casa-p1.svg",
        "fileName": "casa-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/casa.pdf",
        "fileName": "casa.pdf"
      }
    ]
  },
  {
    "id": "cc-40",
    "title": "Não Há Outro Além de Ti",
    "artist": "Fraternidade São João Paulo II",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: C\n\n[Intro] Am7  G/B  C  G\n        F7M  Em  Am7  G4  G  C\n\n[Primeira Parte]\n\n            F                        Dm\nSe o Teu Espírito habitar... no mais íntimo de mim\n            Am                       C\nUm caminho novo me mostrar.... Tuas mãos a me conduzir\n           F                    Dm\nMinha juventude... se transformará\n            Am                 C\nEm um dom divino... que apontará\n                  Dm    F\nPara aquele que é Santo\n              Am   C\nAquele que é Santo\n\n[Segunda Parte]\n\n         F                    Dm\nSe minha boca anunciar... a Palavra que eu conheci\n          Am                        C\nCom fidelidade caminhar... e com coragem prosseguir\n         F                 Dm\nA Tua vontade... se realizará\n               Am                   C\nPois minha esperança... sempre estará\n               Dm   F\nNaquele que é Santo\n               Am   C\nNaquele que é Santo\n\n[Refrão]\n\n            F                     Dm\nPor isso eu vou gritar... que Teu nome é o mais sublime!\n     C                C\nVou declarar: \"não há outro além de Ti\n  F           Dm                   C    C\nJesus! Não há outro além de Ti, Jesus!\"\n            F                     Dm\nPor isso eu vou gritar... que Teu nome é o mais sublime!\n     C                C\nVou declarar: \"não há outro além de Ti\n  F           Dm                   C    C\nJesus! Não há outro além de Ti, Jesus!\"\n\n[Interlúdio]\n\n       Dm        F          C         G\nÔôôôôôôô... Ô -- ô! ÔôôÔôôôÔ... Ô -- ô!\n       Dm        F          C         G\nÔôôôôôôô... Ô -- ô! ÔôôÔôôôÔ... Ô -- ô!\n\n( F  Dm  Am  C )\n\n[Pós-Refrão]\n\n        F                          Dm\nQue ninguém... te julgue ou te despreze\n                        Am                 C\nPorque tens tua vida entregue... tão intensamente!\n\n[Refrão]\n\n            F                     Dm\nPor isso eu vou gritar... que Teu nome é o mais sublime!\n     C                C\nVou declarar: \"não há outro além de Ti\n  F           Dm                   C    C\nJesus! Não há outro além de Ti, Jesus!\"\n            F                     Dm\nPor isso eu vou gritar... que Teu nome é o mais sublime!\n     C                C\nVou declarar: \"não há outro além de Ti\n  F           Dm                   C    C\nJesus! Não há outro além de Ti, Jesus!\"\n\n[Final] F",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/nao-ha-outro-alem-de-ti-p1.svg",
        "fileName": "nao-ha-outro-alem-de-ti-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/nao-ha-outro-alem-de-ti.pdf",
        "fileName": "nao-ha-outro-alem-de-ti.pdf"
      }
    ]
  },
  {
    "id": "cc-41",
    "title": "Coração Novo",
    "artist": "Banda Arkanjos",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: E\n\n[Intro] E  B/E  A  E/G#  F#m  C#m  B\n\n  E                B/E  A9  E/G#\nJesus, manso e humilde de coração\nF#m           C#m          B\nDá-me um coração igual ao Teu\n  E                B/E    A9  E/G#\nJesus, manso e humilde de coração\nF#m           C#m          B\nDá-me um coração igual ao Teu\n             A9\nUm coração novo\n               G#m7\nUm coração de carne\n               A9      B\nUm coração que ama\n             C#m\nUm coração novo\n                G#m7\nUm coração de carne\n                  A   B\nUm coração que ama\n\n         A                        B\nCriai em mim um coração que seja puro\n      A                          B\nE renovai em mim o Vosso Santo Espírito\n              E          G#m        C#m\nDe Vossa face não me rejeiteis, ó Senhor\n                        G#m        A  B\nDe Vossa face não me rejeiteis, ó Senhor\n\n E                B/E   A9  E/G#\nJesus, manso e humilde de coração\nF#m           C#m          B\nDá-me um coração igual ao Teu\nE                B/E   A9  E/G#\nJesus, manso e humilde de coração\nF#m           C#m          B\nDá-me um coração igual ao Teu\n             A9\nUm coração novo\n               G#m\nUm coração de carne\n               A      B\nUm coração que ama\n             C#m\nUm coração novo\n                B/D#\nUm coração de carne\n                  A   B\nUm coração que ama\n\n         A9                        B\nCriai em mim um coração que seja puro\n      A              F#m            B\nE renovai em mim o Vosso Santo Espírito\n               E          G#m        C#m\nDe Vossa face não me rejeiteis, ó Senhor\n                     G#m         B\nDe Vossa face não me rejeiteis, ó Senhor\n\n E                B/E     A E/G#\nJesus, manso e humilde de coração\nF#m           C#m          B\nDá-me um coração igual ao Teu",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/coracao-novo-p1.svg",
        "fileName": "coracao-novo-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/coracao-novo.pdf",
        "fileName": "coracao-novo.pdf"
      }
    ]
  },
  {
    "id": "cc-42",
    "title": "Hino de Nossa Senhora",
    "artist": "Coral Nossa Senhora de Fatima Monte Alegre do Piauí",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: C\n\nC                       Dm\nNossa senhora, celeste aurora\n  Em    Dm        G\nA toda hora, o teu olhar\n C           Dm\nTão indulgente e tão clemente\nEm          F       C  C7\nA toda gente vem confortar\n\nF   G           Em      Am\nÀ fátima vieste, ó mãe querida\n    Dm      G       C\nCompadecida do povo teu\nF   G           Em      Am\nE já o mundo inteiro te venera\n    Dm      G       C\nE considera o amparo teu\n\nC                       Dm\nNeste recanto, tranquilo e santo\n  Em    Dm        G\nAbre teu manto sobre o Brasil\n C           Dm\nNele pairando vai derramando\nEm          F       C  C7\nVai espalhando favores mil\n\nC                       Dm\nTu és Maria conforto e guia\n  Em    Dm        G\nNa travessia que ao céu conduz\n C           Dm\nNo mar da vida, ó mãe querida\nEm          F       C  C7\nDoce guarida ser nossa luz\n\nC                       Dm\nÓ virgem pura, com que ternura\n  Em    Dm        G\nCom que ventura celestial\n C           Dm\nPra venerar-te, e mais amar-te\nEm          F       C  C7\nFomos buscar-te em Portugal",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/hino-de-nossa-senhora-p1.svg",
        "fileName": "hino-de-nossa-senhora-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/hino-de-nossa-senhora.pdf",
        "fileName": "hino-de-nossa-senhora.pdf"
      }
    ]
  },
  {
    "id": "cc-43",
    "title": "Salmo 17 - Eu vos amo, ó Senhor, sois minha força e salvação",
    "artist": "Maria Ritta",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Salmo Responsorial",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Capotraste na 3ª casa",
    "notes": "Capotraste na 3ª casa • Tom real: Bb",
    "content": "Tom: G\n\n[Intro] G  D/F#  Em7  Am7  C  D\n\n         G    D/F#  Em7\n— Eu vos amo, ó Senhor\n            Am7     C    D\nSois minha força e salvação\n\n         G          D/F#            Em7\n— Eu vos amo, ó Senhor! Sois minha força\n       C            Am7          D\nMinha rocha, meu refúgio e Salvador!\n       C               D             G D/F# Em\nÓ meu Deus, sois o rochedo que me abrigaaaa\n       C           D         G   D\nMinha força e poderosa salvação\n\n         G               D/F#          Em7\n— Ó meu Deus, sois o rochedo que me abriga\n            C           Am7           D\nSois meu escudo e proteção: em vós espero!\n       C            D             G  D/F# Em\nInvocarei o meu Senhor: a ele a glóriiiaaaaa\n       C            D           G     D\nE dos meus perseguidores serei salvo!\n\n             G            D/F#          Em7\n— Viva o Senhor! Bendito seja o meu Rochedo!\n      C         Am7            D\nE louvado seja Deus, meu Salvador\n      C             D             G D/F# Em\nConcedeis ao vosso rei grandes vitóriaaaas\n       C          D                 G   D\nE mostrais misericórdia ao vosso Ungido",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/salmo-17-p1.svg",
        "fileName": "salmo-17-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/salmo-17.pdf",
        "fileName": "salmo-17.pdf"
      }
    ]
  },
  {
    "id": "cc-44",
    "title": "Aleluia, quando estamos unidos",
    "artist": "Padre Zeca",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: D\n\nD   A7  Bm  F#m  G    D  A7\nAleluia,  aleluia,  aleluia\nD   A7   Bm  F#m  G   D  A7\nAleluia,  aleluia,  aleluia\n\nEm            F#m    G           F#m\nQuando estamos unidos, estás entre nós\nG       Em           A7(4) A7\nE nos falarás da Tua vida\n\nD   A   Bm  F#m  G    D  A  A7\nAleluia,  aleluia,  aleluia\nD   A   Bm  F#m  G    D  A  A7\nAleluia,  aleluia,  aleluia\n\nEm         F#m G        Bm\nEste nosso mundo sentido terá\nG       Em         A7(4)  A7\nSe Tua palavra renovar",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/aleluia-quando-estamos-unidos-p1.svg",
        "fileName": "aleluia-quando-estamos-unidos-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/aleluia-quando-estamos-unidos.pdf",
        "fileName": "aleluia-quando-estamos-unidos.pdf"
      }
    ]
  },
  {
    "id": "cc-45",
    "title": "Um Coração Para Amar",
    "artist": "Padre Zezinho",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\n[Intro] G  F  C\n        Am  D  Bm\n        G  Am  G\n        Cm  F  G\n\n[Primeira parte]\n\nG\n  Um coração para amar\n                  Am  D\nPra perdoar e sentir\n Am      D        Am\nPara chorar e sorrir\nD                  G\nAo me criar tu me deste\n\nUm coração pra sonhar\n                       Am  D\nInquieto e sempre a bater\nAm       D     Am\nAnsioso por entender\nD                    G\nAs coisas que tu disseste\n\n[Refrão]\n\nG                      C\nEis o que eu venho te dar\nD                        G  D\nEis o que eu ponho no altar\n Em                    Am\nToma senhor que ele é teu\n D                 F  G\nMeu coração não é meu\n\n                       C\nEis o que eu venho te dar\nD                        G  D\nEis o que eu ponho no altar\n Em                    Am  D\nToma senhor que ele é teu\n Am      D         G\nMeu coração não é meu\n\n[Interlúdio] C  G  Am  G\n             C  G  D   G\n\n[Segunda parte]\n\n  G\nQuero que o meu coração\n                   Am  D\nSeja tão cheio de paz\n Am         D       Am\nQue não se sinta capaz\n D                 G\nDe sentir ódio ou rancor\n\nQuero que a minha oração\n                 Am  D\nPossa me amadurecer\n Am        D       Am\nLeve-me a compreender\n          D           G\nAs consequências do amor\n\n[Refrão Final]\n\nG                      C\nEis o que eu venho te dar\nD                        G  D\nEis o que eu ponho no altar\n Em                    Am\nToma senhor que ele é teu\n D                 F  G\nMeu coração não é meu\n\n                       C\nEis o que eu venho te dar\nD                        G  D\nEis o que eu ponho no altar\n Em                    Am  D\nToma senhor que ele é teu\n Am      D         G\nMeu coração não é meu\n\n                       C\nEis o que eu venho te dar\nD                        G  D\nEis o que eu ponho no altar\n Em                    Am  D\nToma senhor que ele é teu\n Am      D         G\nMeu coração não é meu\n\n[Final] C  G",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/um-coracao-para-amar-p1.svg",
        "fileName": "um-coracao-para-amar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/um-coracao-para-amar.pdf",
        "fileName": "um-coracao-para-amar.pdf"
      }
    ]
  },
  {
    "id": "cc-46",
    "title": "Quero Te Dar a Paz",
    "artist": "Padre Zeca",
    "originalKey": "E",
    "currentKey": "E",
    "momentoMissa": "Paz",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: E\n\n[Intro] E\n\nE               C#m\nQuero te dar a paz\n           A  F#m\nDo meu Senhor\n            B\nCom muito amor\n\nE               C#m\nQuero te dar a paz\n           A  F#m\nDo meu Senhor\n            B\nCom muito amor\n\n   E\nNa flor vejo manifestar\nE B  C#m\nO po_der da criação\n          A               F#m\nNos teus lábios eu vejo estar\n      B\nO sorriso de um irmão\n\n E\nToda vez que eu te abraço\nE B C#m\nE a_perto a tua mão\n       A                 F#m\nSinto forte o poder do amor\n        B\nDentro do meu coração\n\nE               C#m\nQuero te dar a paz\n           A  F#m\nDo meu Senhor\n            B\nCom muito amor\n\nE               C#m\nQuero te dar a paz\n           A  F#m\nDo meu Senhor\n            B\nCom muito amor\n\n E\nDeus é Pai e nos protege\n E     B   C#m\nCristo é o Filho e salvação\n         A           F#m\nSanto Espírito consolador\n        B\nNa Trindade somos irmãos\n\nE\nToda vez que eu te abraço\nE B C#m\nE a_perto a tua mão\n       A                F#m\nSinto forte o poder do amor\n        B\nDentro do meu coração\n\n  E             C#m\nQuero te dar a paz\n           A   F#m\nDo meu Senhor\n            B  E\nCom muito amor",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/quero-te-dar-a-paz-p1.svg",
        "fileName": "quero-te-dar-a-paz-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/quero-te-dar-a-paz.pdf",
        "fileName": "quero-te-dar-a-paz.pdf"
      }
    ]
  },
  {
    "id": "cc-47",
    "title": "Cordeiro de Deus",
    "artist": "Ministério Amor e Adoração",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Cordeiro de Deus",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: G\n\nG         Bm7               C9\nCordeiro de Deus que tirais o pecado do mundo\n         Am7       D       G  D/F#\nTende piedade, piedade de nós\n             G         Bm7               C9\nCordeiro de Deus que tirais o pecado do mundo\n         Am7       D       G  D/F#\nTende piedade, piedade de nós\n             G         Bm7               C9\nCordeiro de Deus que tirais o pecado do mundo\n          Am7    D  D7  G\nDai-nos a paz, a vossa a paz",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/cordeiro-de-deus-amor-e-adoracao-p1.svg",
        "fileName": "cordeiro-de-deus-amor-e-adoracao-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/cordeiro-de-deus-amor-e-adoracao.pdf",
        "fileName": "cordeiro-de-deus-amor-e-adoracao.pdf"
      }
    ]
  },
  {
    "id": "cc-48",
    "title": "Eu Sou o Pão Que Vem do Céu",
    "artist": "Músicas Católicas",
    "originalKey": "Am",
    "currentKey": "Am",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Am\n\nAm    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver\n\n  E7          Am        G                C\n1- Nós reconhecemos o Senhor, partindo o pão\n         B7 Em          C  Am    E7\nMistério de amor a nossa refeição\n\n   Am    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver\n\n   E7        Am  F       G            C\n2- O Senhor Jesus no sacramento nos deixou\n    B7     Em            C  Am    E7\nMemorial da cruz morte e ressurreição\n\n   Am    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver\n\n   E7         Am     F      G           C\n3- Tão grande mistério adoramos, neste altar\n        B7       Em          C Am E7\nQue nossa fé sustente o nosso caminhar\n\n   Am    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver\n\n      E7     Am   F        G                    C\n4- Ao povo de Deus lá no deserto, sem pão, sem lar\n         B7     Em        C  Am  E7\nDeus fez cair do céu comida salutar\n\n   Am    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver\n\n   E7           Am    F      G             C\n5- Todos se assentaram todos comeram, até fartar\n            B7    Em              C Am  E7\nGlória e louvor a Deus que vem nos saciar\n\n   Am    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver\n\n   E7          Am      F         G       C\n6- Corpo do Senhor é o pão que temos no altar\n         B7    Em              C  Am   E7\nE o vinho consagrado é o Sangue Redentor\n\n   Am    C        Am  G  C         Am       C   Am    E7 Am\nEu sou o pão que vem do céu. Quem crer em mim Irá viver",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/eu-sou-o-pao-que-vem-do-ceu-p1.svg",
        "fileName": "eu-sou-o-pao-que-vem-do-ceu-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/eu-sou-o-pao-que-vem-do-ceu.pdf",
        "fileName": "eu-sou-o-pao-que-vem-do-ceu.pdf"
      }
    ]
  },
  {
    "id": "cc-49",
    "title": "Ouve-se Na Terra o Grito",
    "artist": "Músicas Católicas",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Entrada",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: D\n\n[Intro] Bm  G  D/F#\n        C#m7(5-)  F#7  Bm  F#7\n\nBm\nOuve-se na terra um grito\n    G      A        Bm\nDo povo um grande clamor\n    G            D\n\"Senhor, abre os céus\n              A        G     F#7\nQue as nuvens chovam o salvador!”\n\nBm                G         D\nÉ um só canto de amor e esperança\nG                F#7       Bm\nQue a terra mãe germinando contém!\nEm         F#          Bm\nA ti, senhor, nós clamamos: \"\nG       Em    F#7  Bm     F#7\nVem, senhor Jesus, vem!”\n\nBm                     G       D\nMesmo se as guerras destroem a terra\nG                 F#7     Bm\nPondo em perigo a paz e o bem\nEm          F#           Bm\nQue a nossa voz não se canse\nG.    Em       F#7  Bm     F#7\n\"Vem, senhor Jesus, vem!”\n\nBm                 G     D\nVem reunir hoje as tuas igrejas\nG              F#7     Bm\nA tua prece rezamos também\nEm        F#           Bm\nO nosso amor sempre espere\n G      Em     F#7  Bm      F#7\n\"Vem, senhor jesus, vem!”",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/ouve-se-na-terra-o-grito-p1.svg",
        "fileName": "ouve-se-na-terra-o-grito-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/ouve-se-na-terra-o-grito.pdf",
        "fileName": "ouve-se-na-terra-o-grito.pdf"
      }
    ]
  },
  {
    "id": "cc-50",
    "title": "Senhor, Que Vindes Visitar",
    "artist": "Comunidade Recado",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Ato Penitencial",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "Tom no Cifra Club: D",
    "content": "Tom: Em\n\n     Em\n1. Senhor, que vindes visitar\n                D\nvosso povo na paz\n                  Em\nTende piedade de nós\n     C     Am     Bm      Em\nSenhor, tende piedade de nós\n\n      Em\n2. Cristo, que vindes salvar\n                   D\no que estava perdido\n                  Em\nTende piedade de nós\n    C      Am     Bm      Em\nCristo, tende piedade de nós\n\n      Em\n3. Senhor, que vindes criar\n            D\num mundo novo\n                  Em\nTende piedade de nós\n    C     Am     Bm      Em\nSenhor, tende piedade de nós",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/senhor-que-vindes-visitar-p1.svg",
        "fileName": "senhor-que-vindes-visitar-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/senhor-que-vindes-visitar.pdf",
        "fileName": "senhor-que-vindes-visitar.pdf"
      }
    ]
  },
  {
    "id": "cc-51",
    "title": "Aleluia - Eis a Serva do Senhor (4º Domingo do Advento - Ano C)",
    "artist": "Músicas Católicas",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: A\n\nA  F#m    Bm E7\nAlelu-ia, alelu-ia!\n   A  F#m    D A\nAlelu-ia, aleluia!\n\nA            F#m  C#m\n Eis a serva do senhor\nD                         E7\n Cumpra-se em mim a tua palavra!\n\n   A  F#m    Bm E7\nAlelu-ia, alelu-ia!\n   A  F#m    D A\nAlelu-ia, aleluia!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/aleluia-eis-a-serva-do-senhor-p1.svg",
        "fileName": "aleluia-eis-a-serva-do-senhor-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/aleluia-eis-a-serva-do-senhor.pdf",
        "fileName": "aleluia-eis-a-serva-do-senhor.pdf"
      }
    ]
  },
  {
    "id": "cc-52",
    "title": "Muito suspira por ti",
    "artist": "Músicas Católicas",
    "originalKey": "Em",
    "currentKey": "Em",
    "momentoMissa": "Ofertório",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: Em\n\n[Intro] Em  Bm  Em  Bm  C  D  Em\n\n Em       Bm       Em\nMuito suspira por ti\n    Bm     Em  Bm      Em\nTeu povo fiel, tua Israel!\n\n  Am B7     Em\nÓ santo Messias!\n\nEm       Bm        Em\nTua lembrança embalsama\nBm         Em   Bm         Em\nDos que te amam os tristes dias\n\n  Am B7     Em\nÓ santo Messias!\n\nEm      Bm        Em\nA nação que te adorava\n   Bm         Em       Bm           Em\nTornaram-na escrava, encheram-na de dor\n\n  Am B7     Em\nÓ santo Messias!\n\n F#m7(5-)     Em       B          C    Am\nApressa-te em vir libertá-la, em vir salvá-la\n   Bm    Em     Bm    E\nBendito Senhor! Bendito Senhor!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/muito-suspira-por-ti-p1.svg",
        "fileName": "muito-suspira-por-ti-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/muito-suspira-por-ti.pdf",
        "fileName": "muito-suspira-por-ti.pdf"
      }
    ]
  },
  {
    "id": "cc-53",
    "title": "Povo de Deus Foi Assim",
    "artist": "Músicas Católicas",
    "originalKey": "F",
    "currentKey": "F",
    "momentoMissa": "Comunhão",
    "tempoLiturgico": "Advento",
    "bpm": "",
    "capo": "Sem capotraste",
    "notes": "",
    "content": "Tom: F\n\nF                 C             Dm               Am\nPovo de Deus foi assim Deus cumpriu a palavra que diz\n     Bb              F          C       G           C\nUma virgem irá conceber e a visita de Deus me fez mãe\n F                   C         Dm                 Am\nMãe do Senhor nossa mãe nós queremos contigo aprender\n        Bb                  F        C                    F\nA humildade, a confiança total e escutar o teu filho que diz\n\n[Refrão]\n\nF  Bb    C/E Dm  Bb    Am   Dm Gm     F\nSenta comigo à minha mesa nutre a esperança\n   G7        C\n Reúne os irmãos\nF   Bb      C/E   Dm   Bb      Am    Dm    Gm\nPlanta meu reino, transforma a terra mais que\n     F          G  C  F\n Coragem, tens minha mão!\n\n F                 C          Dm                      Am\nPovo de Deus foi assim nem montanha ou distância qualquer\n        Bb                 F       C           G7          C\nMe impediu de servir e sorrir visitei com meu Deus, fui irmã\n F                    C          Dm                 Am\nMãe do Senhor, nossa mãe nós queremos contigo aprender\n     Bb                 F         C                  F\nDesapego, bondade, teu sim e acolher o teu filho que diz\n\n[Refrão]\n\nF  Bb F  C/E Dm  Bb    Am Dm   Gm     F\nSenta comigo à minha mesa nutre a esperança\n   G7        C\n Reúne os irmãos\nF   Bb    F  C/E   Dm   Bb     Am    Dm    Gm\nPlanta meu reino, transforma a terra mais que\n    F           G  C   F\n Coragem, tens minha mão!\n\n F                 C          Dm                 Am\nPovo de Deus foi assim meu menino cresceu e entendeu\n         Bb                 F           C      G7\nQue a vontade do pai conta mais e a visita foi Deus quem nos\nC\nFez\n F                    C         Dm                 Am\nMãe do Senhor, nossa mãe nós queremos contigo aprender\n      Bb                 F          C                   F\nA justiça, a vontade do pai e entender o teu filho que diz\n\n[Refrão]\n\nF  Bb  F C/E Dm  Bb    Am Dm   Gm     F\nSenta comigo à minha mesa nutre a esperança\n   G7        C\n Reúne os irmãos\n F  Bb   F  C/E   Dm   Bb     Am    Dm    Gm\nPlanta meu reino, transforma a terra mais que\n    F           G  C   F\n Coragem, tens minha mão!\n\n F                 C          Dm                Am\nPovo de Deus foi assim da verdade jamais se afastou\n        Bb                 F       C            G7      C\nVeio a morte e ficou nosso pão visitou-nos e espera por nós\n F                    C         Dm                 Am\nMãe do Senhor, nossa mãe nós queremos contigo aprender\n      Bb                    F        C                   F\nA verdade, a firmeza, o perdão e seguir o teu filho que diz\n\n[Refrão]\n\nF  Bb  F C/E Dm  Bb    Am Dm   Gm     F\nSenta comigo à minha mesa nutre a esperança\n   G7        C\n Reúne os irmãos\nF   Bb   F  C/E   Dm   Bb     Am    Dm    Gm\nPlanta meu reino, transforma a terra mais que\n    F           G  C   F\nCoragem, tens minha mão!\n\nF  Bb  F C/E Dm  Bb    Am Dm   Gm     F\nSenta comigo à minha mesa nutre a esperança\n   G7        C\n Reúne os irmãos\nF   Bb   F  C/E   Dm   Bb     Am    Dm    Gm\nPlanta meu reino, transforma a terra mais que\n    F           G  C   F\n Coragem, tens minha mão!",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/povo-de-deus-foi-assim-p1.svg",
        "fileName": "povo-de-deus-foi-assim-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/povo-de-deus-foi-assim.pdf",
        "fileName": "povo-de-deus-foi-assim.pdf"
      }
    ]
  },
  {
    "id": "cc-54",
    "title": "Mística Sublime",
    "artist": "Colo de Deus",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "70",
    "capo": "Sem capotraste",
    "notes": "Adoração e comunhão",
    "content": "Tom: C\n\n[Intro] F7M\n\n[Primeira Parte]\n\nF7M\nMística sublime te receber\nAm7     C\nTer comunhão\nF7M\nTer correndo em mim teu sangue Deus\nAm7     C\nEstou em comunhão\n\n[Segunda Parte]\n\nF7M\nAlguém dirá que um Deus\nAm7\nTão grande assim, não se dará\nC\nPor mim?\nF7M\nO que os meus olhos vêem\nAm7     C\nNão é o que, minh'alma diz\n\n[Refrão]\n\nF7M\nJá não é mais vinho não\nAm7     C\nÉ o sangue do meu Deus\nF7M\nJá não é mais pão aqui\nAm7\nÉ o corpo do meu amor\nC\nDo meu amor\n\nF7M\nE neste lugar, eu posso dizer\nAm7\nEstás dentro de mim\nC\nE eu dentro de você\n\nF7M\nE neste lugar, eu posso dizer\nAm7\nEstás dentro de mim\nC\nE eu dentro de você\n\n[Pós-Refrão]\n\nF7M\nE eu dentro de você\nAm7\nE eu dentro de você\nC\nE eu dentro de você\n\nF7M\nE eu dentro de você\nAm7\nE eu dentro de você\nC\nE eu dentro de você\n\nF7M\nAgora nós dois somos um\nAm7     C\nAgora nós dois somos um\nF7M\nAgora nós dois somos um\nAm7     C\nAgora nós dois somos um\n\n[Final] F7M  Am7  C  F7M  Am7  C",
    "partituras": [
      {
        "instrument": "Prévia",
        "url": "./partituras/mistica-sublime-p1.svg",
        "fileName": "mistica-sublime-p1.svg"
      },
      {
        "instrument": "Partitura completa (PDF)",
        "url": "./partituras/mistica-sublime.pdf",
        "fileName": "mistica-sublime.pdf"
      }
    ]
  }
];

// App State
let songs = [];
let activeSongId = null;
let viewerPartituraMode = false;
let viewerLyricsOnly = false;
let activePartituraIndex = 0;
let semitoneDelta = 0;
let viewerMinorMode = false;
let fontSize = 15;
let autoScrollInterval = null;
let autoScrollSpeed = 2; // px per tick
let isAutoScrolling = false;
let escalas = [];
let activeEscalaId = null;
let activeRoteiroOrder = [];
let currentRoteiroIndex = -1;
let escalaCalendarMonth = null; // 'YYYY-MM' exibido no mini calendário
let calendarLastActiveId = null;

const LAST_TAB_KEY = 'cifras_last_tab';
const PREF_FONT_SIZE_KEY = 'cifras_viewer_font_size';
const PREF_SCROLL_SPEED_KEY = 'cifras_viewer_scroll_speed';
const PREF_LYRICS_ONLY_KEY = 'cifras_viewer_lyrics_only';
const MODO_MISSA_SESSION_KEY = 'cifras_modo_missa_session';

function saveModoMissaSession() {
  if (!Array.isArray(activeRoteiroOrder) || activeRoteiroOrder.length === 0) return;
  try {
    sessionStorage.setItem(MODO_MISSA_SESSION_KEY, JSON.stringify({
      order: activeRoteiroOrder,
      index: currentRoteiroIndex,
      escalaId: activeEscalaId || null
    }));
  } catch (e) {
    // sessionStorage indisponível: segue sem persistir a sessão do Modo Missa
  }
}

function loadModoMissaSession() {
  try {
    const raw = sessionStorage.getItem(MODO_MISSA_SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.order)) return null;
    const order = data.order.filter(item => item && item.songId);
    if (order.length === 0) return null;
    return {
      order,
      index: Number.isInteger(data.index) ? data.index : 0,
      escalaId: data.escalaId || null
    };
  } catch (e) {
    return null;
  }
}

function clearModoMissaSession() {
  try {
    sessionStorage.removeItem(MODO_MISSA_SESSION_KEY);
  } catch (e) {}
}

function loadViewerPreferences() {
  const savedFont = Number(localStorage.getItem(PREF_FONT_SIZE_KEY));
  if (Number.isFinite(savedFont) && savedFont >= 11 && savedFont <= 26) {
    fontSize = Math.round(savedFont);
  }
  const savedSpeed = Number(localStorage.getItem(PREF_SCROLL_SPEED_KEY));
  if (Number.isFinite(savedSpeed) && savedSpeed >= 1 && savedSpeed <= 8) {
    autoScrollSpeed = Math.round(savedSpeed);
  }
  const savedLyrics = localStorage.getItem(PREF_LYRICS_ONLY_KEY);
  if (savedLyrics === '1' || savedLyrics === 'true') viewerLyricsOnly = true;
  else if (savedLyrics === '0' || savedLyrics === 'false') viewerLyricsOnly = false;

  const speedLabel = document.getElementById('scroll-speed-label');
  if (speedLabel) speedLabel.innerText = `${autoScrollSpeed}x`;
}

function normalizeSearchText(value) {
  return String(value == null ? '' : value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function songMatchesSearch(song, query) {
  const q = normalizeSearchText(query);
  if (!q) return true;
  return normalizeSearchText(song && song.title).includes(q) ||
    normalizeSearchText(song && song.artist).includes(q) ||
    normalizeSearchText(song && song.content).includes(q);
}
let folderMode = 'momento'; // 'momento', 'tempo', 'all'
let activeFolder = null;    // null or string folder name

// Histórico de navegação (botão Voltar do celular/navegador)
let currentMainTab = 'songs';
let viewerFromRoteiro = false;
let appHistoryReady = false;
let isApplyingHistory = false;
const APP_HISTORY_TAG = 'cifras-app-history';
const APP_TAB_NAMES = ['songs', 'roteiro', 'add', 'backup', 'users'];

// Default Escalas (includes pre-scheduled celebration on first run)
const DEFAULT_ESCALAS = [
  {
    id: 'escala-08-dez',
    title: 'Missa da Imaculada Conceição',
    date: '2026-12-08',
    time: '19:30',
    tempoLiturgico: 'Advento',
    notes: 'Pastoral da Música - EJC Glória do Goitá',
    songs: {
      "Entrada": "ejc-1",
      "Ato Penitencial": "ejc-3",
      "Glória": "ejc-5",
      "Aclamação ao Evangelho": "ejc-6",
      "Ofertório": "ejc-8",
      "Santo": "ejc-10",
      "Cordeiro de Deus": "ejc-12",
      "Comunhão": "ejc-13",
      "Pós-Comunhão / Ação de Graças": "ejc-23",
      "Final / Envio": "ejc-37"
    }
  }
];

// Init Database
const DB_VERSION = 'ejc-v55';

// Listas antigas de partituras padrão (exemplos e versões com 2 páginas) que
// podem ser substituídas pelas versões simplificadas atuais (1 página, clave de sol).
// Partituras personalizadas não entram aqui e são preservadas.
const LEGACY_DEFAULT_PARTITURAS = {
  'ejc-1': [
    ['./partitura-exemplo-violino.svg', './partitura-exemplo-sax.svg'],
    ['./partituras/vamos-celebrar-p1.svg', './partituras/vamos-celebrar-p2.svg', './partituras/vamos-celebrar.pdf']
  ],
  'ejc-2': [
    [
      './partituras/alegres-vamos-a-casa-do-pai-p1.svg',
      './partituras/alegres-vamos-a-casa-do-pai-p2.svg',
      './partituras/alegres-vamos-a-casa-do-pai.pdf'
    ]
  ]
};

function partiturasUrlList(list) {
  return (Array.isArray(list) ? list : []).map(p => String((p && (p.url || p.fileName)) || ''));
}

function matchesPartiturasSet(list, urls) {
  const current = partiturasUrlList(list);
  return current.length === urls.length && current.every((url, idx) => url === urls[idx]);
}

function usesLegacyDefaultPartituras(songId, list) {
  const legacySets = LEGACY_DEFAULT_PARTITURAS[songId] || [];
  return legacySets.some(urls => matchesPartiturasSet(list, urls));
}

// Mescla os dados padrão com o que já está no aparelho, sem apagar cifras
// criadas pelo usuário. Só completa o que estiver faltando.
function mergeSongsWithDefaults(storedSongs) {
  const byId = new Map();
  (Array.isArray(storedSongs) ? storedSongs : []).forEach(song => {
    if (song && song.id) byId.set(song.id, song);
  });

  DEFAULT_SONGS.forEach(def => {
    const existing = byId.get(def.id);
    if (!existing) {
      byId.set(def.id, { ...def });
      return;
    }
    // Mantém o que o usuário editou, mas recupera partituras novas dos padrões
    const hasNoPartituras = !Array.isArray(existing.partituras) || existing.partituras.length === 0;
    const isLegacy = usesLegacyDefaultPartituras(def.id, existing.partituras);
    if ((hasNoPartituras || isLegacy)
        && Array.isArray(def.partituras) && def.partituras.length > 0) {
      existing.partituras = def.partituras.map(p => ({ ...p }));
    }
  });

  return Array.from(byId.values());
}

function initStorage() {
  const version = localStorage.getItem('cifras_version');
  const stored = localStorage.getItem('cifras_liturgia_songs');
  let storedSongs = null;

  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) storedSongs = parsed;
    } catch(e) {
      storedSongs = null;
    }
  }

  if (version !== DB_VERSION) {
    // Atualização de versão: nunca descarta o repertório local.
    songs = mergeSongsWithDefaults(storedSongs || []);
    saveSongs();
    localStorage.setItem('cifras_version', DB_VERSION);
  } else if (storedSongs) {
    songs = storedSongs;
  } else {
    songs = [...DEFAULT_SONGS];
    saveSongs();
  }

  // Load Escalas (respects empty array if user deleted all)
  const storedEscalas = localStorage.getItem('cifras_liturgia_escalas');
  if (storedEscalas !== null) {
    try {
      escalas = JSON.parse(storedEscalas) || [];
    } catch(e) {
      escalas = [];
    }
  } else {
    // Only on very first launch, populate with initial default
    let legacySongs = {};
    const storedRoteiro = localStorage.getItem('cifras_liturgia_roteiro');
    if (storedRoteiro) {
      try {
        legacySongs = JSON.parse(storedRoteiro) || {};
      } catch(e) {}
    }

    const initialSongs = Object.keys(legacySongs).length > 0 ? legacySongs : DEFAULT_ESCALAS[0].songs;
    escalas = [
      {
        ...DEFAULT_ESCALAS[0],
        songs: initialSongs
      }
    ];
    saveEscalas();
  }

  activeEscalaId = localStorage.getItem('cifras_liturgia_active_escala_id');
  if (escalas.length > 0) {
    if (!activeEscalaId || !escalas.some(e => e.id === activeEscalaId)) {
      activeEscalaId = escalas[0].id;
      localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
    }
  } else {
    activeEscalaId = null;
    localStorage.removeItem('cifras_liturgia_active_escala_id');
  }
}

let storageWarningShown = false;
function safeLocalStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (err) {
    const isQuota = err && (err.name === 'QuotaExceededError' || err.code === 22 || err.code === 1014);
    console.error('Falha ao salvar no armazenamento local:', err);
    if (!storageWarningShown && typeof window.showToast === 'function' && document.getElementById('toast')) {
      storageWarningShown = true;
      window.showToast(isQuota
        ? 'Armazenamento do aparelho cheio. Remova partituras antigas para continuar salvando.'
        : 'Não foi possível salvar os dados neste aparelho.');
      setTimeout(() => { storageWarningShown = false; }, 6000);
    }
    return false;
  }
}

function saveSongs() {
  return safeLocalStorageSet('cifras_liturgia_songs', JSON.stringify(songs));
}

function saveSongsLocally() {
  return saveSongs();
}

function saveEscalas() {
  const ok = safeLocalStorageSet('cifras_liturgia_escalas', JSON.stringify(escalas));
  if (activeEscalaId) {
    localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
  } else {
    localStorage.removeItem('cifras_liturgia_active_escala_id');
  }
  const active = getActiveEscala();
  if (active) {
    safeLocalStorageSet('cifras_liturgia_roteiro', JSON.stringify(active.songs || {}));
  } else {
    localStorage.removeItem('cifras_liturgia_roteiro');
  }
  return ok;
}

function saveEscalasLocally() {
  return saveEscalas();
}

window.saveSongsLocally = saveSongsLocally;
window.saveEscalasLocally = saveEscalasLocally;

// Expose variables globally so tursoSync can read and update them across modules
Object.defineProperty(window, 'songs', {
  get() { return songs; },
  set(v) { songs = v; }
});
Object.defineProperty(window, 'escalas', {
  get() { return escalas; },
  set(v) { escalas = v; }
});
Object.defineProperty(window, 'activeEscalaId', {
  get() { return activeEscalaId; },
  set(v) { activeEscalaId = v; }
});
window.renderSongList = renderSongList;
window.renderRoteiro = renderRoteiro;

function getActiveEscala() {
  if (!escalas || escalas.length === 0) return null;
  let escala = escalas.find(e => e.id === activeEscalaId);
  if (!escala) {
    escala = escalas[0];
    activeEscalaId = escala.id;
  }
  if (!escala.songs) escala.songs = {};
  return escala;
}

function switchEscala(id) {
  activeEscalaId = id;
  if (id) {
    localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
  } else {
    localStorage.removeItem('cifras_liturgia_active_escala_id');
  }
  renderRoteiro();
}

// ------------------------------------------
// TRANSPOSITION ENGINE
// ------------------------------------------
function normalizeMusicalKey(keyStr) {
  if (!keyStr) return 'C';
  const trimmed = keyStr.trim();
  const match = trimmed.match(/^([A-Ga-g])([#b]?)([mM]?)$/);
  if (!match) return trimmed;
  const letter = match[1].toUpperCase();
  const accidental = match[2] || '';
  const minor = match[3] ? 'm' : '';
  return letter + accidental + minor;
}

function isMinorKey(keyStr) {
  const norm = normalizeMusicalKey(keyStr);
  return norm.endsWith('m');
}

function getNoteIndex(noteStr) {
  const norm = normalizeMusicalKey(noteStr);
  let base = norm.endsWith('m') ? norm.slice(0, -1) : norm;
  if (ENHARMONIC_MAP[base]) {
    base = ENHARMONIC_MAP[base];
  }
  let idx = NOTES_SHARP.indexOf(base);
  if (idx === -1) {
    idx = NOTES_FLAT.indexOf(base);
  }
  return idx;
}

function transposeNote(note, semitones) {
  if (!note) return '';
  const norm = normalizeMusicalKey(note);
  const minorSuffix = norm.endsWith('m') ? 'm' : '';
  const base = minorSuffix ? norm.slice(0, -1) : norm;

  if (semitones === 0) return base + minorSuffix;

  let clean = base;
  if (ENHARMONIC_MAP[clean]) {
    clean = ENHARMONIC_MAP[clean];
  }
  let idx = NOTES_SHARP.indexOf(clean);
  if (idx === -1) {
    idx = NOTES_FLAT.indexOf(clean);
  }
  if (idx === -1) return note;

  let newIdx = (idx + semitones) % 12;
  if (newIdx < 0) newIdx += 12;

  return NOTES_SHARP[newIdx] + minorSuffix;
}

// Check if a line is a chord line
function isChordLine(line) {
  if (!line || line.trim().length === 0) return false;
  // Exclude tablines or section headers like [Intro] or 1.
  const trimmed = line.trim();
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) return true; // section intro chords
  if (/^tom\s*:/i.test(trimmed)) return true; // "Tom: Em" (transpõe junto com a cifra)
  if (/^[0-9]\./.test(trimmed)) return false; // verse numbers

  // Tokens by whitespace
  const tokens = trimmed.split(/\s+/);
  if (tokens.length === 0) return false;

  let chordCount = 0;
  let validTokens = 0;
  // Suporta notação do Cifra Club: 7M, acordes com parênteses como Bm7(5+) e D7(4/9), ° e º
  const chordRegex = /^[|(]*[A-G][#b]?(?:m|M|maj|min|dim|aug|sus|add|º|°|ø)?[0-9]*(?:[Mm])?(?:(?:\+|-)?[0-9]*)?(?:\([^)]*\))?(?:\/[A-G][#b]?)?[|)]*$/;

  for (let t of tokens) {
    // clean punctuation like |, (, )
    const cleanT = t.replace(/^\|+|\|+$/g, '');
    if (!cleanT || /^[()]+$/.test(cleanT)) continue;
    validTokens++;
    if (chordRegex.test(cleanT)) {
      chordCount++;
    }
  }

  // Maioria estrita evita confundir versos como "Em Jesus" ou "A transformar" com acordes.
  return validTokens > 0 && (chordCount / validTokens) > 0.5;
}

// Transpose a single chord token string (e.g. "C#m7/G#")
function transposeChordToken(chordStr, semitones) {
  if (semitones === 0) return chordStr;
  return chordStr.replace(/([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?/g, (match, root, quality, bass) => {
    let newRoot = transposeNote(root, semitones);
    let newBass = bass ? '/' + transposeNote(bass, semitones) : '';
    return newRoot + (quality || '') + newBass;
  });
}

// Transpõe o texto puro de uma cifra (usado ao salvar novo tom permanentemente).
// Preserva trechos entre colchetes ([Intro], [Refrão], [Final]) e linhas de letra.
function transposeChordSheetText(text, semitones) {
  const shift = ((semitones % 12) + 12) % 12;
  if (shift === 0) return String(text == null ? '' : text);

  const chordTokenRegex = /(?<![A-Za-zÀ-ÿ0-9])([A-G][#b]?(?:m|M|maj|min|dim|aug|sus|add|º|°|ø)?[0-9]*(?:[Mm])?(?:(?:\+|-)?[0-9]*)?(?:\([^)]*\))?(?:\/[A-G][#b]?)?)(?![A-Za-zÀ-ÿ0-9])/g;

  return String(text == null ? '' : text).split('\n').map(line => {
    const hasBrackets = line.includes('[') && line.includes(']');
    const checkLine = hasBrackets ? line.replace(/\[[^\]]*\]/g, ' ').trim() : line;
    if (!checkLine || !isChordLine(checkLine)) return line;
    const parts = line.split(/(\[[^\]]*\])/g);
    return parts.map((part, idx) => {
      // Índices ímpares são seções entre colchetes: mantém intactas.
      if (idx % 2 === 1) return part;
      return part.replace(chordTokenRegex, match => transposeChordToken(match, shift));
    }).join('');
  }).join('\n');
}

// Quebra linhas longas da cifra mantendo acordes e letra alinhados coluna a coluna.
function isInsideChordToken(line, col) {
  if (!line || col <= 0 || col >= line.length) return false;
  return line[col] !== ' ' && line[col - 1] !== ' ';
}

function findPairedWrapBreak(chordLine, lyricLine, maxCols) {
  const minCol = Math.max(1, Math.floor(maxCols * 0.35));

  // 1) Melhor caso: espaço na letra sem cortar um acorde no meio.
  for (let col = maxCols; col >= minCol; col--) {
    const lyricCanBreak = col >= lyricLine.length || lyricLine[col] === ' ' || lyricLine[col - 1] === ' ';
    if (lyricCanBreak && !isInsideChordToken(chordLine, col)) {
      return col;
    }
  }

  // 2) Espaço na letra (mesmo que precise quebrar antes/perto do acorde).
  for (let col = maxCols; col >= minCol; col--) {
    if (col >= lyricLine.length || lyricLine[col] === ' ') {
      return col;
    }
  }

  // 3) Espaço na linha de acordes (ex.: linha de acordes mais longa que a letra).
  for (let col = maxCols; col >= minCol; col--) {
    if (col >= chordLine.length || chordLine[col] === ' ') {
      return col;
    }
  }

  return maxCols;
}

function findSingleWrapBreak(line, maxCols) {
  const minCol = Math.max(1, Math.floor(maxCols * 0.35));
  for (let col = maxCols; col >= minCol; col--) {
    if (line[col] === ' ') return col;
  }
  return maxCols;
}

function wrapPairedLines(chordLine, lyricLine, maxCols) {
  const out = [];
  let c = chordLine;
  let l = lyricLine;

  while (Math.max(c.length, l.length) > maxCols) {
    const br = findPairedWrapBreak(c, l, maxCols);
    const cHead = c.slice(0, br).trimEnd();
    const lHead = l.slice(0, br).trimEnd();
    if (cHead || c.length > 0) out.push(cHead);
    if (lHead || l.length > 0) out.push(lHead);

    let nextStart = br;
    if ((l[nextStart] === ' ' || nextStart >= l.length) && (c[nextStart] === ' ' || nextStart >= c.length)) {
      nextStart += 1;
    }
    c = c.slice(nextStart);
    l = l.slice(nextStart);

    // Remove apenas espaços à esquerda em comum para manter o alinhamento exato.
    let commonSpaces = 0;
    while (
      commonSpaces < c.length &&
      commonSpaces < l.length &&
      c[commonSpaces] === ' ' &&
      l[commonSpaces] === ' '
    ) {
      commonSpaces += 1;
    }
    if (commonSpaces > 0) {
      c = c.slice(commonSpaces);
      l = l.slice(commonSpaces);
    }

    c = c.trimEnd();
    l = l.trimEnd();
  }

  if (c.length > 0) out.push(c);
  if (l.length > 0) out.push(l);
  return out;
}

function wrapSingleLine(line, maxCols) {
  const out = [];
  let rest = line.trimEnd();
  while (rest.length > maxCols) {
    const br = findSingleWrapBreak(rest, maxCols);
    out.push(rest.slice(0, br).trimEnd());
    rest = rest.slice(br).trimStart();
  }
  if (rest.length > 0 || out.length === 0) out.push(rest);
  return out;
}

function wrapChordSheetText(text, maxCols) {
  const source = String(text == null ? '' : text).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (!maxCols || maxCols < 12) return source;

  const lines = source.split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const next = i + 1 < lines.length ? lines[i + 1] : null;
    const isSectionOnly = next !== null && /^\[[^\]]+\]$/.test(next.trim());
    const isPaired = next !== null &&
      line.trim() !== '' &&
      next.trim() !== '' &&
      isChordLine(line) &&
      !isChordLine(next) &&
      !isSectionOnly;

    if (isPaired) {
      if (Math.max(line.length, next.length) > maxCols) {
        out.push(...wrapPairedLines(line, next, maxCols));
      } else {
        out.push(line, next);
      }
      i += 2;
      continue;
    }

    if (line.length > maxCols) {
      out.push(...wrapSingleLine(line, maxCols));
    } else {
      out.push(line);
    }
    i += 1;
  }

  return out.join('\n');
}

// Render formatted chord sheet with highlights
function formatChordSheet(text, semitones) {
  const lines = String(text == null ? '' : text).split('\n');
  const chordRegex = /([A-G][#b]?(?:m|M|maj|min|dim|aug|sus|add|º|°|ø)?[0-9]*(?:[Mm])?(?:(?:\+|-)?[0-9]*)?(?:\([^)]*\))?(?:\/[A-G][#b]?)?)/g;

  return lines.map(line => {
    // Escapa TODO o conteúdo antes de inserir HTML. Sem isso, uma cifra
    // importada com <script> executaria código no navegador.
    const safeLine = escapeHtml(line);

    // Section headers like [Intro] C G Am F
    if (line.includes('[') && line.includes(']')) {
      return safeLine.split(/(\[[^\]]+\])/g).map(part => {
        if (/^\[[^\]]+\]$/.test(part)) {
          return `<span class="section-token" style="color:var(--text-muted);font-weight:bold;">${part}</span>`;
        }
        return part.replace(chordRegex, match => {
          let transposed = transposeChordToken(match, semitones);
          return `<span class="chord-token">${escapeHtml(transposed)}</span>`;
        });
      }).join('');
    }

    if (isChordLine(line)) {
      // It's a chord line: replace chords with highlighted & transposed spans
      return safeLine.replace(chordRegex, match => {
        let transposed = transposeChordToken(match, semitones);
        return `<span class="chord-token">${escapeHtml(transposed)}</span>`;
      });
    }

    // Lyrics line
    return safeLine;
  }).join('\n');
}

// Extrai apenas a letra (sem acordes) para o modo "Só Letra" usado pelos cantores.
function extractLyricsOnly(text) {
  const rawLines = String(text == null ? '' : text).replace(/\r\n/g, '\n').split('\n');
  const output = [];
  let previousBlank = true;

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (!previousBlank && output.length > 0) {
        output.push('');
        previousBlank = true;
      }
      continue;
    }
    if (/^(tom|key|tom\s*original)\s*:/i.test(trimmed)) continue;

    const headerOnly = trimmed.match(/^\[([^\]]+)\]$/);
    if (headerOnly) {
      const label = headerOnly[1].trim();
      if (/^(intro|solo|interlúdio|interludio|tab|riff|instrumental|final|base)\b/i.test(label)) continue;
      output.push(`[${label}]`);
      previousBlank = false;
      continue;
    }

    if (/^\([^)]*(capotraste|afina[cç][aã]o|drop\s*[a-g]|sem\s+capo)[^)]*\)$/i.test(trimmed)) continue;
    if (isChordLine(rawLine)) continue;

    const lyric = trimmed.replace(/_+/g, '').replace(/\s{2,}/g, ' ');
    if (!lyric) continue;
    output.push(lyric);
    previousBlank = false;
  }

  while (output.length > 0 && output[output.length - 1] === '') output.pop();
  return output.length > 0 ? output.join('\n') : '[Música instrumental]';
}

function formatLyricsSheet(text) {
  return escapeHtml(text).split('\n').map(line => {
    if (/^\[[^\]]+\]$/.test(line.trim())) {
      return `<span class="lyrics-section">${line}</span>`;
    }
    return line;
  }).join('\n');
}

// ------------------------------------------
// UI LOGIC & NAVIGATION
// ------------------------------------------
function getCurrentAppHistoryState(overrides = {}) {
  const viewerOpen = document.body.classList.contains('in-viewer') && Boolean(activeSongId);
  const modalEl = getOpenModal();
  const tab = currentMainTab || 'songs';
  const base = {
    appNav: APP_HISTORY_TAG,
    tab,
    folder: tab === 'songs' ? (activeFolder || null) : null,
    folderMode,
    viewer: viewerOpen ? activeSongId : null,
    fromRoteiro: viewerOpen ? Boolean(viewerFromRoteiro) : false,
    modal: modalEl ? modalEl.id : null
  };
  return { ...base, ...overrides };
}

function buildAppHistoryUrl(state) {
  const base = window.location.origin + window.location.pathname;
  if (state && state.viewer) {
    return `${base}?song=${encodeURIComponent(state.viewer)}`;
  }
  return base;
}

function pushAppHistoryState(overrides = {}) {
  if (!appHistoryReady || isApplyingHistory) return;
  const next = getCurrentAppHistoryState(overrides);
  window.history.pushState(next, document.title, buildAppHistoryUrl(next));
}

function replaceAppHistoryState(overrides = {}) {
  if (!appHistoryReady || isApplyingHistory) return;
  const next = getCurrentAppHistoryState(overrides);
  window.history.replaceState(next, document.title, buildAppHistoryUrl(next));
}

function recordModalOpen(modalId) {
  if (!appHistoryReady || isApplyingHistory) return;
  const current = window.history.state;
  if (current && current.appNav === APP_HISTORY_TAG && current.modal === modalId) return;
  pushAppHistoryState({ modal: modalId });
}

function initHistoryNavigation() {
  const baseState = getCurrentAppHistoryState({
    tab: currentMainTab || 'songs',
    folder: (currentMainTab || 'songs') === 'songs' ? (activeFolder || null) : null,
    viewer: null,
    fromRoteiro: false,
    modal: null
  });
  window.history.replaceState(baseState, document.title, buildAppHistoryUrl(baseState));
  appHistoryReady = true;
}

function applyTabView(tabName, options = {}) {
  currentMainTab = tabName;
  if (options.folder !== undefined) activeFolder = options.folder;
  if (options.folderMode) folderMode = options.folderMode;
  if (APP_TAB_NAMES.includes(tabName)) localStorage.setItem(LAST_TAB_KEY, tabName);

  document.body.classList.remove('in-viewer');
  viewerFromRoteiro = false;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  const setView = (id, show) => {
    const el = document.getElementById(id);
    if (el) el.style.display = show ? 'block' : 'none';
  };
  setView('view-songs', tabName === 'songs');
  setView('view-roteiro', tabName === 'roteiro');
  setView('view-add', tabName === 'add');
  setView('view-backup', tabName === 'backup');
  setView('view-users', tabName === 'users');
  const viewer = document.getElementById('view-viewer');
  if (viewer) viewer.style.display = 'none';

  stopAutoScroll();
  if (typeof closeKeyPopover === 'function') closeKeyPopover();

  if (tabName === 'songs') {
    renderSongList();
    renderNextMissaShortcut();
  } else if (tabName === 'roteiro') {
    renderRoteiro();
  } else if (tabName === 'users') {
    populateOwnAccountForm();
    loadLoginLogs(false);
    initAdmPushUI();
    loadUsersList();
  }
}

function switchTab(tabName, options = {}) {
  if ((tabName === 'add' || tabName === 'backup') && !canEditContent()) {
    showToast('Faça login como Coordenação ou ADM para acessar.');
    openAuthModal();
    return;
  }
  if (tabName === 'users' && !isAdmin()) {
    showToast('Apenas o Administrador pode gerenciar usuários.');
    return;
  }

  const wasViewer = document.body.classList.contains('in-viewer');
  const sameTab = !wasViewer && currentMainTab === tabName;
  if (wasViewer) clearModoMissaSession();

  applyTabView(tabName, {
    folder: tabName === 'songs' ? activeFolder : null,
    folderMode: options.folderMode
  });

  if (appHistoryReady && !isApplyingHistory && !options.fromHistory && !options.skipHistory) {
    const nextState = {
      tab: tabName,
      folder: tabName === 'songs' ? activeFolder : null,
      folderMode,
      viewer: null,
      fromRoteiro: false,
      modal: null
    };
    if (options.replaceHistory || wasViewer) {
      replaceAppHistoryState(nextState);
    } else if (!sameTab) {
      pushAppHistoryState(nextState);
    }
  }
}

function applyAppHistoryState(state) {
  if (!state || state.appNav !== APP_HISTORY_TAG) return;
  isApplyingHistory = true;
  try {
    let targetTab = APP_TAB_NAMES.includes(state.tab) ? state.tab : 'songs';
    if ((targetTab === 'add' || targetTab === 'backup') && !canEditContent()) targetTab = 'songs';
    if (targetTab === 'users' && !isAdmin()) targetTab = 'songs';

    if (!state.viewer || !state.fromRoteiro) {
      clearModoMissaSession();
    }

    applyTabView(targetTab, {
      folder: state.folder || null,
      folderMode: state.folderMode || null
    });

    if (state.viewer && songs.some(s => s.id === state.viewer)) {
      openSongViewer(state.viewer, Boolean(state.fromRoteiro), { skipHistory: true });
    }

    document.querySelectorAll('.modal-overlay').forEach(el => {
      if (el.style.display !== 'none' && el.id !== state.modal) {
        el.style.display = 'none';
      }
    });
    if (state.modal) {
      const modalEl = document.getElementById(state.modal);
      if (modalEl) modalEl.style.display = 'flex';
    }
  } finally {
    isApplyingHistory = false;
  }
}

function goBackFromViewer() {
  const st = window.history.state;
  if (appHistoryReady && st && st.appNav === APP_HISTORY_TAG && st.viewer) {
    window.history.back();
    return;
  }
  switchTab(viewerFromRoteiro ? 'roteiro' : 'songs', { skipHistory: true });
}

function getLiturgicalBadgeClass(tempo) {
  if (tempo.includes('Comum')) return 'liturgic-verde';
  if (tempo.includes('Quaresma') || tempo.includes('Advento')) return 'liturgic-roxo';
  if (tempo.includes('Natal') || tempo.includes('Páscoa') || tempo.includes('Festas')) return 'liturgic-dourado';
  if (tempo.includes('Pentecostes')) return 'liturgic-vermelho';
  return 'liturgic-azul';
}

// ------------------------------------------
// CALENDÁRIO LITÚRGICO (RITO ROMANO - BRASIL)
// ------------------------------------------
const FIXED_LITURGICAL_SOLEMNITIES = {
  '06-24': 'Festas e Solenidades', // Natividade de São João Batista
  '06-29': 'Festas e Solenidades', // São Pedro e São Paulo
  '08-15': 'Festas e Solenidades', // Assunção de Nossa Senhora
  '10-12': 'Festas e Solenidades', // Nossa Senhora Aparecida
  '11-01': 'Festas e Solenidades', // Todos os Santos
  '12-08': 'Festas e Solenidades'  // Imaculada Conceição
};

function pad2(value) {
  return String(value).padStart(2, '0');
}

function parseIsoDate(dateStr) {
  if (typeof dateStr !== 'string') return null;
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day, 12, 0, 0, 0);

  // Rejeita datas impossíveis (ex.: 2026-02-31), que o JS "rolaria" para março
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
    return null;
  }
  return date;
}

function formatIsoDate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function getEasterSunday(year) {
  // Computus (Meeus/Jones/Butcher)
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function getAdventStart(year) {
  // Quarto domingo antes do Natal: domingo entre 27/11 e 03/12
  const nov27 = new Date(year, 10, 27, 12, 0, 0, 0);
  return addDays(nov27, (7 - nov27.getDay()) % 7);
}

function getEpiphanySunday(year) {
  // No Brasil a Epifania é celebrada no domingo entre 02/01 e 08/01
  const jan2 = new Date(year, 0, 2, 12, 0, 0, 0);
  return addDays(jan2, (7 - jan2.getDay()) % 7);
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function getLiturgicalSeason(dateStr) {
  const date = parseIsoDate(dateStr);
  if (!date) return null;

  const year = date.getFullYear();
  const fixedFeast = FIXED_LITURGICAL_SOLEMNITIES[`${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`];

  const easter = getEasterSunday(year);
  const ashWednesday = addDays(easter, -46);
  const holyThursday = addDays(easter, -3);
  const pentecost = addDays(easter, 49);
  const trinity = addDays(easter, 56);
  const corpusChristi = addDays(easter, 60);
  const sacredHeart = addDays(easter, 68);
  const adventStart = getAdventStart(year);
  const christTheKing = addDays(adventStart, -7);

  if (fixedFeast) {
    return { tempo: fixedFeast, colorClass: getLiturgicalBadgeClass(fixedFeast) };
  }

  if (sameDay(date, trinity) || sameDay(date, corpusChristi) || sameDay(date, sacredHeart) || sameDay(date, christTheKing)) {
    return { tempo: 'Festas e Solenidades', colorClass: 'liturgic-dourado' };
  }

  if (date >= ashWednesday && date < holyThursday) {
    return { tempo: 'Quaresma', colorClass: 'liturgic-roxo' };
  }

  if (date >= holyThursday && date <= pentecost) {
    return { tempo: 'Páscoa / Pentecostes', colorClass: 'liturgic-dourado' };
  }

  const christmas = new Date(year, 11, 25, 12, 0, 0, 0);
  const baptismOfTheLord = addDays(getEpiphanySunday(year), 7);

  if (date >= christmas) {
    return { tempo: 'Natal', colorClass: 'liturgic-dourado' };
  }
  if (date <= baptismOfTheLord) {
    return { tempo: 'Natal', colorClass: 'liturgic-dourado' };
  }

  if (date >= adventStart) {
    return { tempo: 'Advento', colorClass: 'liturgic-roxo' };
  }

  return { tempo: 'Tempo Comum', colorClass: 'liturgic-verde' };
}

function renderLiturgicalHint(hintEl, result) {
  if (!hintEl) return;
  if (!result) {
    hintEl.innerHTML = '';
    hintEl.style.display = 'none';
    return;
  }
  hintEl.style.display = 'flex';
  hintEl.innerHTML = `
    <span class="liturgic-dot ${result.colorClass}"></span>
    <span><b>${result.tempo}</b> — calculado pela data</span>
  `;
}

function updateEscalaLiturgicalSuggestion() {
  const dateEl = document.getElementById('escala-date');
  const selectEl = document.getElementById('escala-tempo');
  const hintEl = document.getElementById('escala-tempo-hint');
  if (!dateEl) return null;

  const result = getLiturgicalSeason(dateEl.value);
  if (result && selectEl) selectEl.value = result.tempo;
  renderLiturgicalHint(hintEl, result);
  return result;
}

function updateDuplicateLiturgicalSuggestion() {
  const dateEl = document.getElementById('duplicate-escala-date');
  const hintEl = document.getElementById('duplicate-escala-hint');
  if (!dateEl) return null;

  const result = getLiturgicalSeason(dateEl.value);
  renderLiturgicalHint(hintEl, result);
  return result;
}

function setFolderMode(mode) {
  folderMode = mode;
  activeFolder = null;
  document.querySelectorAll('.folder-tab-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`tab-folder-${mode}`);
  if (activeBtn) activeBtn.classList.add('active');
  renderSongList();
  if (appHistoryReady && !isApplyingHistory) {
    replaceAppHistoryState({
      tab: 'songs',
      folder: null,
      folderMode: mode,
      viewer: null,
      fromRoteiro: false,
      modal: null
    });
  }
}

function openFolder(folderName) {
  activeFolder = folderName;
  renderSongList();
  window.scrollTo({ top: 120, behavior: 'smooth' });
  if (appHistoryReady && !isApplyingHistory) {
    pushAppHistoryState({
      tab: 'songs',
      folder: folderName,
      folderMode,
      viewer: null,
      fromRoteiro: false,
      modal: null
    });
  }
}

function closeFolder() {
  const st = window.history.state;
  if (appHistoryReady && !isApplyingHistory && st && st.appNav === APP_HISTORY_TAG && st.tab === 'songs' && st.folder) {
    window.history.back();
    return;
  }
  activeFolder = null;
  renderSongList();
}

function clearSearch() {
  const input = document.getElementById('search-input');
  if (input) {
    input.value = '';
    input.focus();
  }
  renderSongList();
}

function clearPickerSearch() {
  const input = document.getElementById('picker-search-input');
  if (input) {
    input.value = '';
    input.focus();
  }
  renderSongPickerList();
}

function getMomentoColor(m) {
  switch (m) {
    case 'Entrada': return '#4C6D96';
    case 'Santíssima Trindade': return '#6F5A88';
    case 'Ato Penitencial': return '#A56A45';
    case 'Glória': return '#B08A42';
    case 'Salmo Responsorial': return '#5F7E62';
    case 'Aclamação ao Evangelho': return '#9C7A3C';
    case 'Ofertório': return '#6E7F55';
    case 'Santo': return '#A34A42';
    case 'Amém': return '#B08A42';
    case 'Paz': return '#5B8B8A';
    case 'Cordeiro de Deus': return '#8A8070';
    case 'Comunhão': return '#A8763E';
    case 'Pós-Comunhão / Ação de Graças': return '#5F7E62';
    case 'Consagração a Nossa Senhora': return '#51699B';
    case 'Final / Envio': return '#8A5E4A';
    case 'Louvor / Adoração': return '#9B5B40';
    case 'Cântico Mariano': return '#6F5A88';
    default: return '#8A8378';
  }
}

function getTempoColor(t) {
  switch (t) {
    case 'Tempo Comum': return '#5F7E62';
    case 'Advento': return '#6F5A88';
    case 'Natal': return '#B08A42';
    case 'Quaresma': return '#6F5A88';
    case 'Páscoa / Pentecostes': return '#A34A42';
    case 'Festas e Solenidades': return '#B08A42';
    default: return '#4C6D96';
  }
}

function renderSongCardHTML(s) {
  const borderClass = getLiturgicalBadgeClass(s.tempoLiturgico || '');
  return `
    <div class="song-card ${borderClass}" role="button" tabindex="0" onclick="openSongViewer(${jsArg(s.id)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
      <div class="song-info">
        <div class="song-title">${escapeHtml(s.title)}</div>
        <div class="song-meta">
          ${s.artist ? `<span>${escapeHtml(s.artist)}</span> • ` : ''}
          <span class="badge badge-key">Tom: ${escapeHtml(s.originalKey || 'C')}</span>
          <span class="badge badge-momento">${escapeHtml(getSongMomentos(s).join(' · '))}</span>
          <span class="badge badge-liturgico">${escapeHtml(s.tempoLiturgico || 'Geral')}</span>
          ${s.bpm ? `<span>${escapeHtml(s.bpm)} BPM</span>` : ''}
          ${s.capo && s.capo !== 'Sem capotraste' ? `<span class="badge badge-momento">${escapeHtml(s.capo)}</span>` : ''}
          ${Array.isArray(s.partituras) && s.partituras.length > 0 ? `<span class="badge badge-partitura">Partitura${s.partituras.length > 1 ? ` (${s.partituras.length})` : ''}</span>` : ''}
        </div>
      </div>
      <div style="color:var(--text-muted); font-size:1.2rem; margin-left:0.5rem;">›</div>
    </div>
  `;
}

function renderSongList() {
  const container = document.getElementById('song-list-container');
  if (!container) return;
  const searchInput = document.getElementById('search-input');
  const rawQuery = searchInput ? searchInput.value.trim() : '';
  const clearBtn = document.getElementById('search-clear-btn');
  if (clearBtn) clearBtn.style.display = rawQuery ? 'inline-flex' : 'none';

  // 1. DIRECT SEARCH (when query has text)
  if (rawQuery.length > 0) {
    const results = songs.filter(s => songMatchesSearch(s, rawQuery));

    if (results.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding: 2.5rem 1rem; color: var(--text-muted);">
          <p style="font-weight:700; margin-bottom:0.25rem; color:var(--text-main);">Nenhuma cifra encontrada para "${escapeHtml(rawQuery)}"</p>
          <p style="font-size:0.85rem; margin-bottom:1rem;">Tente buscar por título, trecho da letra ou artista.</p>
          <button class="btn-secondary" onclick="clearSearch()" style="font-size:0.85rem; margin:0 auto;">Limpar Busca</button>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
        <span style="font-size:0.85rem; color:var(--text-muted); font-weight:700;">
          Encontradas <b>${results.length}</b> ${results.length === 1 ? 'música' : 'músicas'}:
        </span>
        <button class="control-btn" onclick="clearSearch()" style="font-size:0.75rem;">Limpar</button>
      </div>
      <div class="song-list">
        ${results.map(s => renderSongCardHTML(s)).join('')}
      </div>
    `;
    return;
  }

  // 2. INSIDE AN OPEN FOLDER
  if (activeFolder) {
    let folderSongs = [];
    if (folderMode === 'momento') {
      folderSongs = songs.filter(s => getSongMomentos(s).includes(activeFolder));
    } else if (folderMode === 'tempo') {
      folderSongs = songs.filter(s => (s.tempoLiturgico || 'Geral / Qualquer Tempo') === activeFolder);
    }

    folderSongs.sort((a, b) => a.title.localeCompare(b.title));

    container.innerHTML = `
      <div class="folder-open-header">
        <button class="btn-secondary" onclick="closeFolder()" style="font-size:0.82rem; padding:0.42rem 0.8rem;">
          <span>‹ Voltar às Pastas</span>
        </button>
        <div style="text-align:right;">
          <div class="folder-open-title">${escapeHtml(activeFolder)}</div>
          <div class="folder-open-count">${folderSongs.length} ${folderSongs.length === 1 ? 'cifra' : 'cifras'}</div>
        </div>
      </div>
      <div class="song-list">
        ${folderSongs.length > 0 ? folderSongs.map(s => renderSongCardHTML(s)).join('') : `
          <div style="text-align:center; padding: 2.5rem 1rem; color: var(--text-muted);">
            <p>Nenhuma música cadastrada nesta pasta ainda.</p>
          </div>
        `}
      </div>
    `;
    return;
  }

  // 3. FLAT LIST OF ALL SONGS
  if (folderMode === 'all') {
    const sorted = [...songs].sort((a, b) => a.title.localeCompare(b.title));
    container.innerHTML = `
      <div class="list-section-label">
        Repertório Geral · ${sorted.length} músicas
      </div>
      <div class="song-list">
        ${sorted.map(s => renderSongCardHTML(s)).join('')}
      </div>
    `;
    return;
  }

  // 4. MAIN FOLDER GRID (Default by Momento da Missa)
  if (folderMode === 'momento') {
    const folderKeys = [...MOMENTOS_MISSA];
    songs.forEach(s => {
      getSongMomentos(s).forEach(m => {
        if (!folderKeys.includes(m)) folderKeys.push(m);
      });
    });

    const folderItems = folderKeys.map(key => {
      const count = songs.filter(s => getSongMomentos(s).includes(key)).length;
      const color = getMomentoColor(key);
      return { key, count, color };
    }).filter(f => f.count > 0 || MOMENTOS_MISSA.includes(f.key));

    container.innerHTML = `
      <div class="folder-view-header">
        <span class="folder-view-title">Momentos da Missa <small>${folderItems.length}</small></span>
      </div>
      <div class="folder-grid">
        ${folderItems.map(f => `
          <div class="folder-card" style="--folder-color:${f.color};" role="button" tabindex="0" onclick="openFolder(${jsArg(f.key)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
            <div class="folder-card-name">${escapeHtml(f.key)}</div>
            <div class="folder-card-count">${f.count} ${f.count === 1 ? 'cifra' : 'cifras'}</div>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  // 5. FOLDER GRID BY TEMPO LITÚRGICO
  if (folderMode === 'tempo') {
    const folderKeys = [...TEMPOS_LITURGICOS];
    songs.forEach(s => {
      const t = s.tempoLiturgico || 'Geral / Qualquer Tempo';
      if (!folderKeys.includes(t)) folderKeys.push(t);
    });

    const folderItems = folderKeys.map(key => {
      const count = songs.filter(s => (s.tempoLiturgico || 'Geral / Qualquer Tempo') === key).length;
      const color = getTempoColor(key);
      return { key, count, color };
    });

    container.innerHTML = `
      <div class="folder-view-header">
        <span class="folder-view-title">Tempos Litúrgicos <small>${folderItems.length}</small></span>
      </div>
      <div class="folder-grid">
        ${folderItems.map(f => `
          <div class="folder-card" style="--folder-color:${f.color};" role="button" tabindex="0" onclick="openFolder(${jsArg(f.key)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
            <div class="folder-card-name">${escapeHtml(f.key)}</div>
            <div class="folder-card-count">${f.count} ${f.count === 1 ? 'cifra' : 'cifras'}</div>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }
}

// Open Song Viewer Mode
function openSongViewer(songId, fromRoteiro = false, options = {}) {
  const song = songs.find(s => s.id === songId);
  if (!song) return;

  // Missa concluída fica somente para consulta (músicas e tons), sem abrir cifras pelo Roteiro.
  const activeForGuard = getActiveEscala();
  if ((fromRoteiro || currentMainTab === 'roteiro') && activeForGuard && !canPlayEscala(activeForGuard)) {
    showToast('Missa concluída: somente consulta das músicas e tons.');
    return;
  }

  const viewerAlreadyOpen = document.body.classList.contains('in-viewer');
  if (appHistoryReady && !isApplyingHistory && !options.skipHistory) {
    const overrides = { viewer: songId, fromRoteiro: Boolean(fromRoteiro), modal: null };
    if (options.replaceHistory || viewerAlreadyOpen) {
      replaceAppHistoryState(overrides);
    } else {
      pushAppHistoryState(overrides);
    }
  }
  viewerFromRoteiro = Boolean(fromRoteiro);

  document.body.classList.add('in-viewer');
  activeSongId = songId;
  semitoneDelta = 0;
  viewerMinorMode = isMinorKey(song.originalKey || 'C');

  // Hide other views
  document.querySelectorAll('main > section').forEach(sec => sec.style.display = 'none');
  const viewer = document.getElementById('view-viewer');
  viewer.style.display = 'flex';

  document.getElementById('viewer-title').innerText = song.title;
  document.getElementById('viewer-artist').innerText = song.artist || 'Música Litúrgica';
  document.getElementById('viewer-momento').innerText = getSongMomentos(song).join(' · ');
  document.getElementById('viewer-liturgico').innerText = song.tempoLiturgico;
  document.getElementById('viewer-bpm').innerText = song.bpm ? `${song.bpm} BPM` : '';
  document.getElementById('viewer-notes').innerText = song.notes || '';

  // Roteiro sequence nav buttons
  const navArea = document.getElementById('viewer-roteiro-nav');
  if (fromRoteiro && activeRoteiroOrder.length > 1) {
    navArea.style.display = 'flex';
    document.getElementById('btn-prev-song').disabled = currentRoteiroIndex <= 0;
    document.getElementById('btn-next-song').disabled = currentRoteiroIndex >= activeRoteiroOrder.length - 1;
    document.getElementById('roteiro-progress-text').innerText = 
      `${currentRoteiroIndex + 1} de ${activeRoteiroOrder.length}: ${activeRoteiroOrder[currentRoteiroIndex].moment}`;
  } else {
    navArea.style.display = 'none';
  }

  updatePartituraButtonVisibility(song);
  showPartituraMode(false);
  updateViewerChords();
  updateLyricsOnlyButton();
  closeKeyPopover();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ------------------------------------------
// COMPARTILHAR CIFRA (COORDENAÇÃO / ADM)
// ------------------------------------------
function getSongShareUrl(songId) {
  return `${window.location.origin}${window.location.pathname}?song=${encodeURIComponent(songId)}`;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // Continua para o fallback abaixo
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand ? document.execCommand('copy') : false;
    document.body.removeChild(textarea);
    return Boolean(copied);
  } catch (e) {
    return false;
  }
}

async function shareSong() {
  if (!canEditContent()) {
    showToast('Apenas Coordenação ou ADM pode compartilhar cifras.');
    return;
  }

  const song = songs.find(s => s.id === activeSongId);
  if (!song) {
    showToast('Abra uma cifra para compartilhar.');
    return;
  }

  const url = getSongShareUrl(song.id);
  const title = `${song.title} — Cifras EJC`;
  const text = `${song.title}${song.artist ? ' (' + song.artist + ')' : ''} — Tom ${getCurrentDisplayedKey(song.originalKey || 'C')}`;

  if (navigator.share && navigator.maxTouchPoints > 0) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  const copied = await copyTextToClipboard(url);
  if (copied) {
    showToast('Link da cifra copiado.');
  } else {
    window.prompt('Copie o link da cifra:', url);
  }
}

// ------------------------------------------
// IMPRESSÃO / PDF (CIFRA E ROTEIRO)
// ------------------------------------------
function runPrintDocument(html, printTitle) {
  const area = document.getElementById('print-area');
  if (!area) {
    window.print();
    return;
  }

  area.innerHTML = html;
  document.body.classList.add('printing');

  const previousTitle = document.title;
  if (printTitle) document.title = printTitle;

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.body.classList.remove('printing');
    area.innerHTML = '';
    document.title = previousTitle;
    window.removeEventListener('afterprint', cleanup);
  };

  window.addEventListener('afterprint', cleanup);
  setTimeout(() => {
    try {
      window.print();
    } finally {
      setTimeout(cleanup, 500);
    }
  }, 60);
}

function printCurrentSong() {
  const song = songs.find(s => s.id === activeSongId);
  if (!song) {
    showToast('Abra uma cifra para imprimir.');
    return;
  }

  const currentKey = getCurrentDisplayedKey(song.originalKey || 'C');
  const sheet = document.getElementById('chord-sheet-display');
  const sheetHtml = viewerLyricsOnly && sheet
    ? sheet.innerHTML
    : formatChordSheet(song.content || '', semitoneDelta);
  const capo = song.capo && song.capo !== 'Sem capotraste' ? ` · ${escapeHtml(song.capo)}` : '';
  const notes = song.notes ? `<div class="print-notes"><b>Obs:</b> ${escapeHtml(song.notes)}</div>` : '';

  const html = `
    <div class="print-doc">
      <h1>${escapeHtml(song.title)}</h1>
      <div class="print-sub">${escapeHtml(song.artist || 'Música Litúrgica')} · Tom: <b>${escapeHtml(currentKey)}</b>${capo}</div>
      ${notes}
      <pre class="print-chords">${sheetHtml}</pre>
    </div>
  `;

  runPrintDocument(html, `${song.title} - Cifras EJC`);
}

const PRINT_CHORD_SHEET_COLS = 88;

// Monta o HTML do roteiro impresso: resumo com músicas/tons + cifras completas em páginas separadas.
function buildRoteiroPrintHtml(active) {
  const moments = MOMENTOS_MISSA.filter(m => m !== 'Outro' && m !== 'Cântico Mariano');
  const summarySections = [];
  const cifraSections = [];
  let totalSongs = 0;
  let filledMoments = 0;

  moments.forEach(moment => {
    const ids = getEscalaMomentSongIds(active.songs, moment);
    const resolved = ids.map(id => songs.find(s => s.id === id)).filter(Boolean);
    if (resolved.length === 0) return;
    filledMoments += 1;
    totalSongs += resolved.length;

    const songRows = resolved.map(song => {
      const capo = song.capo && song.capo !== 'Sem capotraste' ? `<span class="print-capo">[${escapeHtml(song.capo)}]</span>` : '';
      return `
        <div class="print-song">
          <strong>${escapeHtml(song.title)}</strong>
          <span>Tom: ${escapeHtml(song.originalKey || 'C')}</span>
          ${capo}
        </div>
      `;
    }).join('');

    summarySections.push(`
      <div class="print-moment">
        <h3>${escapeHtml(moment)}</h3>
        ${songRows}
      </div>
    `);

    resolved.forEach((song, idx) => {
      const momentLabel = resolved.length > 1 ? `${moment} (${idx + 1}/${resolved.length})` : moment;
      const capo = song.capo && song.capo !== 'Sem capotraste' ? ` · ${escapeHtml(song.capo)}` : '';
      const notes = song.notes ? `<div class="print-notes"><b>Obs:</b> ${escapeHtml(song.notes)}</div>` : '';
      const content = String(song.content || '');
      const wrapped = wrapChordSheetText(content, PRINT_CHORD_SHEET_COLS);
      const sheetHtml = formatChordSheet(wrapped, 0);
      cifraSections.push(`
        <section class="print-cifra">
          <div class="print-cifra-head">
            <div class="print-cifra-moment">${escapeHtml(momentLabel)}</div>
            <h2>${escapeHtml(song.title)}</h2>
            <div class="print-sub">${escapeHtml(song.artist || 'Música Litúrgica')} · Tom: <b>${escapeHtml(song.originalKey || 'C')}</b>${capo}</div>
            ${notes}
          </div>
          <pre class="print-chords">${sheetHtml}</pre>
        </section>
      `);
    });
  });

  const dayName = getDayOfWeekName(active.date);
  const formattedDate = formatEscalaDate(active.date);
  const countLabel = totalSongs > 0
    ? ` <span class="print-count">· ${totalSongs} ${totalSongs === 1 ? 'música' : 'músicas'} em ${filledMoments} ${filledMoments === 1 ? 'momento' : 'momentos'}</span>`
    : '';
  return `
    <div class="print-doc">
      <h1>${escapeHtml(active.title)}</h1>
      <div class="print-sub">${escapeHtml(dayName ? dayName + ', ' : '')}${formattedDate}${active.time ? ' às ' + escapeHtml(active.time) : ''} · ${escapeHtml(active.tempoLiturgico || 'Tempo Comum')}</div>
      ${active.notes ? `<div class="print-notes"><b>Equipe / Obs:</b> ${escapeHtml(active.notes)}</div>` : ''}
      <h2>Repertório da Celebração${countLabel}</h2>
      ${summarySections.join('') || '<p>Nenhuma música definida para esta celebração.</p>'}
      ${cifraSections.join('')}
    </div>
  `;
}

function printRoteiro() {
  const active = getActiveEscala();
  if (!active) {
    showToast('Nenhuma missa agendada para imprimir.');
    return;
  }

  runPrintDocument(buildRoteiroPrintHtml(active), `${active.title} - Roteiro`);
}

// ==========================================
// PARTITURAS (VIEWER + EDITOR COMPARTILHADO)
// ==========================================
const PARTITURA_INSTRUMENTS = [
  'Partitura completa',
  'Geral / Melodia',
  'Violino (Dó)',
  'Flauta',
  'Sax Soprano (Sib)',
  'Sax Alto (Mib)',
  'Sax Tenor (Sib)',
  'Clarinete (Sib)',
  'Trompete (Sib)',
  'Teclado / Piano',
  'Outro'
];

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Monta um argumento seguro para handlers inline (onclick="fn('...')").
function jsArg(value) {
  const str = String(value == null ? '' : value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '')
    .replace(/\n/g, '\\n')
    .replace(/</g, '\\x3C')
    .replace(/>/g, '\\x3E');
  return escapeHtmlAttr("'" + str + "'");
}

// Só permite fontes de partitura/embed conhecidas e seguras.
function sanitizeUrlForEmbed(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) return '';
  if (/^data:image\/(?:png|jpe?g|gif|webp|svg\+xml);base64,[a-z0-9+/=\s]+$/i.test(url)) return url;
  if (/^data:application\/pdf;base64,[a-z0-9+/=\s]+$/i.test(url)) return url;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith('//')) return '';
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return '';
  return url;
}

function safeFileName(str, fallback = 'partitura') {
  const clean = String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9._-]+/gi, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 80);
  return clean || fallback;
}

function updatePartituraButtonVisibility(song) {
  const btn = document.getElementById('btn-toggle-partitura');
  if (!btn) return;
  const list = Array.isArray(song && song.partituras) ? song.partituras : [];
  if (list.length > 0) {
    btn.style.display = 'inline-flex';
    btn.innerHTML = `<span>Partitura${list.length > 1 ? ` (${list.length})` : ''}</span>`;
  } else {
    btn.style.display = 'none';
  }
}

function togglePartituraView() {
  showPartituraMode(!viewerPartituraMode);
}

function showPartituraMode(show) {
  const song = songs.find(s => s.id === activeSongId);
  const list = Array.isArray(song && song.partituras) ? song.partituras : [];
  viewerPartituraMode = Boolean(show) && list.length > 0;

  const chordBox = document.getElementById('chord-container-box');
  const controlBar = document.querySelector('#view-viewer .control-bar');
  const panel = document.getElementById('partitura-viewer-panel');
  const btn = document.getElementById('btn-toggle-partitura');

  if (viewerPartituraMode) {
    if (isAutoScrolling) toggleAutoScroll();
    if (chordBox) chordBox.style.display = 'none';
    if (controlBar) controlBar.style.display = 'none';
    if (panel) panel.style.display = 'block';
    if (btn) {
      btn.classList.add('active');
      btn.innerHTML = '<span>Ver Cifra</span>';
    }
    if (activePartituraIndex >= list.length) activePartituraIndex = 0;
    renderActivePartitura();
  } else {
    const wasHidden = chordBox && chordBox.style.display === 'none';
    if (chordBox) chordBox.style.display = 'block';
    if (controlBar) controlBar.style.display = 'flex';
    if (panel) panel.style.display = 'none';
    if (btn) {
      btn.classList.remove('active');
      btn.innerHTML = `<span>Partitura${list.length > 1 ? ` (${list.length})` : ''}</span>`;
    }
    if (wasHidden && activeSongId && typeof updateViewerChords === 'function') {
      updateViewerChords();
    }
  }
}

function selectPartituraIndex(idx) {
  activePartituraIndex = idx;
  renderActivePartitura();
}

function normalizePartituraSource(rawUrl) {
  const url = sanitizeUrlForEmbed(rawUrl);
  if (!url) return { type: 'empty', previewUrl: '', externalUrl: '' };

  if (/^data:image\//i.test(url) || /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(url)) {
    return { type: 'image', previewUrl: url, externalUrl: url };
  }

  // Google Drive link -> embed /preview
  const driveFileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i) ||
                         url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([^&#]+)/i);
  if (driveFileMatch && driveFileMatch[1]) {
    const fileId = driveFileMatch[1];
    return {
      type: 'iframe',
      previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
      externalUrl: url
    };
  }

  return { type: 'iframe', previewUrl: url, externalUrl: url };
}

function renderActivePartitura() {
  const song = songs.find(s => s.id === activeSongId);
  const list = Array.isArray(song && song.partituras) ? song.partituras : [];
  const tabsEl = document.getElementById('partitura-instrument-tabs');
  const displayEl = document.getElementById('partitura-display-area');
  const extLink = document.getElementById('partitura-open-external');
  if (!tabsEl || !displayEl) return;

  if (list.length === 0) {
    tabsEl.innerHTML = '';
    displayEl.innerHTML = '<p style="color:var(--text-muted); padding:2rem; text-align:center;">Nenhuma partitura cadastrada para esta música.</p>';
    return;
  }

  tabsEl.innerHTML = list.map((item, idx) => `
    <button type="button" class="partitura-tab-btn ${idx === activePartituraIndex ? 'active' : ''}" onclick="selectPartituraIndex(${idx})">
      ${escapeHtmlAttr(item.instrument || `Partitura ${idx + 1}`)}
    </button>
  `).join('');

  const current = list[activePartituraIndex] || list[0];
  const src = normalizePartituraSource(current.url);

  if (extLink) {
    if (src.externalUrl && !src.externalUrl.startsWith('data:')) {
      extLink.href = src.externalUrl;
      extLink.setAttribute('rel', 'noopener noreferrer');
      extLink.removeAttribute('download');
      extLink.style.display = 'inline-flex';
    } else if (src.externalUrl && src.externalUrl.startsWith('data:')) {
      const downloadName = `${safeFileName(song.title, 'partitura')}_${safeFileName(current.instrument, 'geral')}`;
      extLink.href = src.externalUrl;
      extLink.setAttribute('download', downloadName);
      extLink.setAttribute('rel', 'noopener noreferrer');
      extLink.style.display = 'inline-flex';
    } else {
      extLink.style.display = 'none';
    }
  }

  if (src.type === 'image') {
    displayEl.innerHTML = `<img src="${escapeHtmlAttr(src.previewUrl)}" alt="Partitura ${escapeHtmlAttr(current.instrument || '')}" class="partitura-img" loading="lazy" referrerpolicy="no-referrer">`;
  } else if (src.type === 'iframe') {
    displayEl.innerHTML = `<iframe src="${escapeHtmlAttr(src.previewUrl)}" class="partitura-frame" allow="autoplay" loading="lazy" referrerpolicy="no-referrer"></iframe>`;
  } else {
    displayEl.innerHTML = '<p style="color:var(--text-muted); padding:2rem; text-align:center;">Link de partitura inválido.</p>';
  }
}

function renderPartituraEditor(mode, partituras) {
  const container = document.getElementById(`${mode}-partituras-list`);
  if (!container) return;
  const items = Array.isArray(partituras) ? partituras : [];

  if (items.length === 0) {
    container.innerHTML = '<div class="partitura-empty-hint">Nenhuma partitura anexada. Clique em "+ Adicionar Partitura" se quiser incluir.</div>';
    return;
  }

  container.innerHTML = items.map((item, idx) => {
    const inst = item.instrument || 'Geral / Melodia';
    const isCustom = !PARTITURA_INSTRUMENTS.includes(inst);
    const options = PARTITURA_INSTRUMENTS.map(opt =>
      `<option value="${escapeHtmlAttr(opt)}" ${(!isCustom && opt === inst) || (isCustom && opt === 'Outro') ? 'selected' : ''}>${escapeHtmlAttr(opt)}</option>`
    ).join('');
    const isDataUrl = String(item.url || '').startsWith('data:');
    const displayUrl = isDataUrl ? '' : (item.url || '');
    const fileLabel = isDataUrl ? (item.fileName || 'Arquivo anexado offline') : '';

    return `
      <div class="partitura-editor-row" data-index="${idx}">
        <div class="partitura-row-top">
          <select class="partitura-instrument-select" onchange="onPartituraInstrumentChange(this)">
            ${options}
          </select>
          <input type="text" class="partitura-instrument-custom" placeholder="Nome do instrumento" value="${isCustom ? escapeHtmlAttr(inst) : ''}" style="display:${isCustom ? 'block' : 'none'};">
          <button type="button" class="control-btn" style="color:var(--danger);" onclick="removePartituraRow('${mode}', ${idx})" title="Remover partitura">✕</button>
        </div>
        <div class="partitura-row-bottom">
          <input type="text" class="partitura-url-input" placeholder="Cole o link (Google Drive, PDF ou imagem)" value="${escapeHtmlAttr(displayUrl)}" data-dataurl="${isDataUrl ? escapeHtmlAttr(item.url) : ''}" data-filename="${escapeHtmlAttr(fileLabel)}" oninput="this.dataset.dataurl=''; this.dataset.filename='';">
          <label class="btn-secondary partitura-upload-btn">
            <span>Anexar arquivo</span>
            <input type="file" accept="image/*,application/pdf" style="display:none;" onchange="handlePartituraFileUpload(this, '${mode}', ${idx})">
          </label>
        </div>
        ${fileLabel ? `<div class="partitura-file-badge">Anexado: ${escapeHtmlAttr(fileLabel)}</div>` : ''}
      </div>
    `;
  }).join('');
}

function onPartituraInstrumentChange(selectEl) {
  const row = selectEl.closest('.partitura-editor-row');
  const customInput = row ? row.querySelector('.partitura-instrument-custom') : null;
  if (customInput) {
    customInput.style.display = selectEl.value === 'Outro' ? 'block' : 'none';
  }
}

function collectPartiturasFromEditor(mode) {
  const container = document.getElementById(`${mode}-partituras-list`);
  if (!container) return [];
  const rows = container.querySelectorAll('.partitura-editor-row');
  const result = [];
  rows.forEach(row => {
    const selectEl = row.querySelector('.partitura-instrument-select');
    const customEl = row.querySelector('.partitura-instrument-custom');
    const urlEl = row.querySelector('.partitura-url-input');
    const inst = (selectEl && selectEl.value === 'Outro' && customEl && customEl.value.trim())
      ? customEl.value.trim()
      : (selectEl ? selectEl.value : 'Geral / Melodia');
    const dataUrl = urlEl ? (urlEl.dataset.dataurl || '') : '';
    const textUrl = urlEl ? urlEl.value.trim() : '';
    const finalUrl = dataUrl || textUrl;
    if (finalUrl) {
      result.push({
        instrument: inst,
        url: finalUrl,
        fileName: urlEl && urlEl.dataset.filename ? urlEl.dataset.filename : ''
      });
    }
  });
  return result;
}

function addPartituraRow(mode) {
  const current = collectPartiturasFromEditorKeepEmpty(mode);
  current.push({ instrument: 'Geral / Melodia', url: '', fileName: '' });
  renderPartituraEditor(mode, current);
}

function removePartituraRow(mode, idx) {
  const current = collectPartiturasFromEditorKeepEmpty(mode);
  current.splice(idx, 1);
  renderPartituraEditor(mode, current);
}

function collectPartiturasFromEditorKeepEmpty(mode) {
  const container = document.getElementById(`${mode}-partituras-list`);
  if (!container) return [];
  const rows = container.querySelectorAll('.partitura-editor-row');
  return Array.from(rows).map(row => {
    const selectEl = row.querySelector('.partitura-instrument-select');
    const customEl = row.querySelector('.partitura-instrument-custom');
    const urlEl = row.querySelector('.partitura-url-input');
    const inst = (selectEl && selectEl.value === 'Outro' && customEl && customEl.value.trim())
      ? customEl.value.trim()
      : (selectEl ? selectEl.value : 'Geral / Melodia');
    const dataUrl = urlEl ? (urlEl.dataset.dataurl || '') : '';
    const textUrl = urlEl ? urlEl.value.trim() : '';
    return {
      instrument: inst,
      url: dataUrl || textUrl,
      fileName: urlEl && urlEl.dataset.filename ? urlEl.dataset.filename : ''
    };
  });
}

function handlePartituraFileUpload(inputEl, mode, idx) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;

  const applyDataUrl = (dataUrl, fileName) => {
    const items = collectPartiturasFromEditorKeepEmpty(mode);
    if (!items[idx]) return;
    items[idx].url = dataUrl;
    items[idx].fileName = fileName;
    renderPartituraEditor(mode, items);
    showToast('Partitura anexada!');
  };

  if (file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        applyDataUrl(compressed, file.name);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    return;
  }

  if (file.type === 'application/pdf') {
    if (file.size > 1.5 * 1024 * 1024) {
      alert('PDF maior que 1,5 MB. Para PDFs grandes, suba no Google Drive e cole o link aqui para manter o app rápido!');
      inputEl.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => applyDataUrl(ev.target.result, file.name);
    reader.readAsDataURL(file);
    return;
  }

  alert('Formato não suportado. Envie uma imagem (JPG/PNG) ou PDF.');
}

function toggleKeyPopover(event) {
  if (event) event.stopPropagation();
  const popover = document.getElementById('key-popover');
  const btn = document.getElementById('btn-key-picker');
  if (!popover) return;
  const isOpen = popover.style.display === 'block';
  if (isOpen) {
    closeKeyPopover();
  } else {
    const song = songs.find(s => s.id === activeSongId);
    if (song) {
      const currentKey = getCurrentDisplayedKey(song.originalKey || 'C');
      renderKeyPopover(song.originalKey || 'C', currentKey);
    }
    popover.style.display = 'block';
    if (btn) btn.classList.add('open');
  }
}

function closeKeyPopover() {
  const popover = document.getElementById('key-popover');
  const btn = document.getElementById('btn-key-picker');
  if (popover) popover.style.display = 'none';
  if (btn) btn.classList.remove('open');
}

function renderKeyPopover(origKey, currentKey) {
  const majorGrid = document.getElementById('key-grid-major');
  const minorGrid = document.getElementById('key-grid-minor');
  const origHint = document.getElementById('key-popover-orig');
  if (!majorGrid || !minorGrid) return;

  const normOrig = normalizeMusicalKey(origKey || 'C');
  const canonicalOrig = getCanonicalKey(normOrig);

  if (origHint) {
    origHint.innerText = `(Original: ${normOrig})`;
  }

  const renderGroup = (list) => list.map(k => {
    const isActive = k === currentKey;
    const isOrig = k === canonicalOrig;
    const classes = ['key-pill'];
    if (isActive) classes.push('active');
    if (isOrig) classes.push('is-original');
    return `<button type="button" class="${classes.join(' ')}" onclick="selectTargetKey('${k}')" title="${isOrig ? 'Tom original' : 'Mudar para ' + k}">${k}</button>`;
  }).join('');

  majorGrid.innerHTML = renderGroup(MAJOR_KEYS);
  minorGrid.innerHTML = renderGroup(MINOR_KEYS);
}

function getCurrentDisplayedKey(origKey) {
  const normOrig = normalizeMusicalKey(origKey || 'C');
  const origPitch = getNoteIndex(normOrig);
  if (origPitch === -1) return normOrig;

  const origIsMinor = isMinorKey(normOrig);
  let targetPitch;
  if (origIsMinor === viewerMinorMode) {
    targetPitch = ((origPitch + semitoneDelta) % 12 + 12) % 12;
  } else if (!origIsMinor && viewerMinorMode) {
    targetPitch = ((origPitch - 3 + semitoneDelta) % 12 + 12) % 12;
  } else {
    targetPitch = ((origPitch + 3 + semitoneDelta) % 12 + 12) % 12;
  }

  return viewerMinorMode ? MINOR_KEYS[targetPitch] : MAJOR_KEYS[targetPitch];
}

function updateLyricsOnlyButton() {
  const btn = document.getElementById('btn-toggle-lyrics');
  if (!btn) return;
  btn.classList.toggle('active', viewerLyricsOnly);
  btn.innerHTML = `<span>${viewerLyricsOnly ? 'Ver Cifra' : 'Só Letra'}</span>`;
  btn.title = viewerLyricsOnly ? 'Voltar a mostrar os acordes' : 'Mostrar somente a letra para os cantores';
}

function toggleLyricsOnlyMode() {
  viewerLyricsOnly = !viewerLyricsOnly;
  localStorage.setItem(PREF_LYRICS_ONLY_KEY, viewerLyricsOnly ? '1' : '0');
  if (viewerLyricsOnly && viewerPartituraMode) {
    showPartituraMode(false);
  }
  updateLyricsOnlyButton();
  updateViewerChords();
}

function getViewerFontSizePx() {
  return viewerLyricsOnly ? fontSize + 2 : fontSize;
}

function getCanonicalKey(keyStr) {
  const normOrig = normalizeMusicalKey(keyStr || 'C');
  const origPitch = getNoteIndex(normOrig);
  const origIsMinor = isMinorKey(normOrig);
  return origPitch !== -1
    ? (origIsMinor ? MINOR_KEYS[origPitch] : MAJOR_KEYS[origPitch])
    : normOrig;
}

function hasUnsavedKeyChange(song) {
  if (!song) return false;
  const normOrig = normalizeMusicalKey(song.originalKey || 'C');
  const canonicalOrig = getCanonicalKey(normOrig);
  const displayedKey = getCurrentDisplayedKey(normOrig);
  return displayedKey !== canonicalOrig || (semitoneDelta % 12) !== 0;
}

function updateSaveKeyButton(song) {
  const btn = document.getElementById('btn-save-key');
  if (!btn) return;
  if (!song || !hasUnsavedKeyChange(song)) {
    btn.style.display = 'none';
    return;
  }
  const displayedKey = getCurrentDisplayedKey(song.originalKey || 'C');
  btn.textContent = `Salvar ${displayedKey}`;
  btn.title = `Salvar ${displayedKey} como tom permanente para todos os músicos`;
  btn.style.display = 'inline-flex';
}

let lastChordSheetMaxCols = 0;
let chordResizeTimer = null;

function getChordSheetMaxCols() {
  const container = document.getElementById('chord-container-box');
  const sheetEl = document.getElementById('chord-sheet-display');
  if (!container || !sheetEl) return 0;

  const containerStyle = window.getComputedStyle(container);
  const padLeft = parseFloat(containerStyle.paddingLeft) || 0;
  const padRight = parseFloat(containerStyle.paddingRight) || 0;
  const innerWidth = container.clientWidth - padLeft - padRight;
  if (innerWidth <= 0) return 0;

  const currentFontPx = getViewerFontSizePx();
  const sample = document.createElement('span');
  sample.style.fontFamily = window.getComputedStyle(sheetEl).fontFamily || 'monospace';
  sample.style.fontSize = `${currentFontPx}px`;
  sample.style.position = 'absolute';
  sample.style.visibility = 'hidden';
  sample.style.whiteSpace = 'pre';
  sample.textContent = '0000000000';
  document.body.appendChild(sample);
  const charWidth = sample.getBoundingClientRect().width / 10;
  document.body.removeChild(sample);

  if (!charWidth || charWidth <= 0) return 0;
  return Math.max(20, Math.floor(innerWidth / charWidth) - 1);
}

function updateViewerChords() {
  const song = songs.find(s => s.id === activeSongId);
  if (!song) return;

  const currentKey = getCurrentDisplayedKey(song.originalKey || 'C');
  const keyEl = document.getElementById('display-current-key');
  if (keyEl) {
    keyEl.innerText = currentKey;
  }
  renderKeyPopover(song.originalKey || 'C', currentKey);
  updateSaveKeyButton(song);

  const sheetEl = document.getElementById('chord-sheet-display');
  const container = document.getElementById('chord-container-box');
  const viewerEl = document.getElementById('view-viewer');
  if (container) container.classList.toggle('lyrics-mode', viewerLyricsOnly);
  if (viewerEl) viewerEl.classList.toggle('lyrics-mode', viewerLyricsOnly);
  sheetEl.style.fontSize = `${getViewerFontSizePx()}px`;

  if (viewerLyricsOnly) {
    lastChordSheetMaxCols = 0;
    sheetEl.innerHTML = formatLyricsSheet(extractLyricsOnly(song.content));
  } else {
    const maxCols = getChordSheetMaxCols();
    lastChordSheetMaxCols = maxCols;
    const transposed = semitoneDelta !== 0
      ? transposeChordSheetText(song.content, semitoneDelta)
      : String(song.content == null ? '' : song.content);
    const displayText = maxCols > 0 ? wrapChordSheetText(transposed, maxCols) : transposed;
    sheetEl.innerHTML = formatChordSheet(displayText, 0);
  }
}

window.addEventListener('resize', () => {
  if (!document.body.classList.contains('in-viewer') || viewerPartituraMode || viewerLyricsOnly) return;
  clearTimeout(chordResizeTimer);
  chordResizeTimer = setTimeout(() => {
    const nextMaxCols = getChordSheetMaxCols();
    if (nextMaxCols > 0 && nextMaxCols !== lastChordSheetMaxCols) {
      updateViewerChords();
    }
  }, 120);
});

// Transpose buttons & direct selector
function changeKey(semitones) {
  semitoneDelta += semitones;
  updateViewerChords();
  const song = songs.find(s => s.id === activeSongId);
  const keyLabel = song ? getCurrentDisplayedKey(song.originalKey || 'C') : '';
  showToast(`Tom alterado: ${keyLabel}`);
}

function selectTargetKey(targetKey) {
  const song = songs.find(s => s.id === activeSongId);
  if (!song || !targetKey) return;

  const normOrig = normalizeMusicalKey(song.originalKey || 'C');
  const origPitch = getNoteIndex(normOrig);
  const targetPitch = getNoteIndex(targetKey);
  if (origPitch === -1 || targetPitch === -1) return;

  const origIsMinor = isMinorKey(normOrig);
  const targetIsMinor = isMinorKey(targetKey);
  viewerMinorMode = targetIsMinor;

  let neededPitch = targetPitch;
  if (!origIsMinor && targetIsMinor) {
    neededPitch = (targetPitch + 3) % 12;
  } else if (origIsMinor && !targetIsMinor) {
    neededPitch = (targetPitch - 3 + 12) % 12;
  }

  let diff = (neededPitch - origPitch + 12) % 12;
  if (diff > 6) diff -= 12;
  semitoneDelta = diff;

  updateViewerChords();
  closeKeyPopover();
  showToast(`Tom alterado: ${targetKey}`);
}

function resetKey() {
  const song = songs.find(s => s.id === activeSongId);
  semitoneDelta = 0;
  viewerMinorMode = song ? isMinorKey(song.originalKey || 'C') : false;
  updateViewerChords();
  closeKeyPopover();
  showToast('Tom original restaurado');
}

async function saveCurrentKeyPermanently() {
  if (!requireEditorAccess()) return;
  const song = songs.find(s => s.id === activeSongId);
  if (!song || !hasUnsavedKeyChange(song)) return;

  const oldKey = normalizeMusicalKey(song.originalKey || 'C');
  const newKey = getCurrentDisplayedKey(oldKey);
  if (!confirm(`Salvar o tom de "${song.title}" permanentemente em ${newKey} (era ${oldKey})?\n\nIsso atualiza a cifra para todos os músicos.`)) {
    return;
  }

  const normalizedDelta = ((semitoneDelta % 12) + 12) % 12;
  if (normalizedDelta !== 0) {
    song.content = transposeChordSheetText(song.content || '', normalizedDelta);
  }
  song.originalKey = newKey;
  song.currentKey = newKey;
  semitoneDelta = 0;
  viewerMinorMode = isMinorKey(newKey);

  saveSongs();
  updateViewerChords();
  if (typeof renderSongList === 'function') renderSongList();
  if (typeof renderRoteiro === 'function') renderRoteiro();

  if (window.tursoSync) {
    const synced = await window.tursoSync.pushSong(song);
    if (synced) {
      showToast(`Tom salvo permanentemente em ${newKey}!`);
    }
  } else {
    showToast(`Tom salvo permanentemente em ${newKey}!`);
  }
}

// Font Size
function changeFontSize(delta) {
  fontSize = Math.max(11, Math.min(26, fontSize + delta));
  localStorage.setItem(PREF_FONT_SIZE_KEY, String(fontSize));
  if (activeSongId) {
    updateViewerChords();
  } else {
    document.getElementById('chord-sheet-display').style.fontSize = `${getViewerFontSizePx()}px`;
  }
}

// Auto Scroll
function toggleAutoScroll() {
  if (isAutoScrolling) {
    stopAutoScroll();
  } else {
    startAutoScroll();
  }
}

function startAutoScroll() {
  if (isAutoScrolling) return;
  isAutoScrolling = true;
  document.getElementById('btn-autoscroll').classList.add('btn-primary');
  document.getElementById('autoscroll-icon').textContent = '⏸ Parar';

  autoScrollInterval = setInterval(() => {
    window.scrollBy({ top: autoScrollSpeed, behavior: 'auto' });
    // stop at bottom
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
      stopAutoScroll();
    }
  }, 50);
}

function stopAutoScroll() {
  isAutoScrolling = false;
  if (autoScrollInterval) {
    clearInterval(autoScrollInterval);
    autoScrollInterval = null;
  }
  const btn = document.getElementById('btn-autoscroll');
  if (btn) {
    btn.classList.remove('btn-primary');
    document.getElementById('autoscroll-icon').textContent = '▶ Rolar';
  }
}

function changeScrollSpeed(delta) {
  autoScrollSpeed = Math.max(1, Math.min(8, autoScrollSpeed + delta));
  localStorage.setItem(PREF_SCROLL_SPEED_KEY, String(autoScrollSpeed));
  document.getElementById('scroll-speed-label').innerText = `${autoScrollSpeed}x`;
  if (isAutoScrolling) {
    stopAutoScroll();
    startAutoScroll();
  }
}

// ------------------------------------------
// ESCALAS & ROTEIRO DA MISSA (SETLIST)
// ------------------------------------------
function formatEscalaDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
}

function getDayOfWeekName(dateStr) {
  if (!dateStr) return '';
  try {
    const parts = dateStr.split('-');
    const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    return days[d.getDay()] || '';
  } catch(e) {
    return '';
  }
}

const MULTI_SONG_MOMENT = 'Louvor / Adoração';

function getEscalaMomentSongIds(escalaSongs, moment) {
  if (!escalaSongs || !escalaSongs[moment]) return [];
  const val = escalaSongs[moment];
  if (Array.isArray(val)) return val.filter(Boolean);
  if (typeof val === 'string' && val.trim()) return [val.trim()];
  return [];
}

function isEscalaCompleted(escala) {
  if (!escala) return false;
  return escala.completed === true || escala.completed === 1 ||
    escala.completed === '1' || escala.completed === 'true';
}

// Missa concluída fica somente para consulta (músicas e tons): não inicia Modo Missa nem abre cifras.
function canPlayEscala(escala) {
  return Boolean(escala) && !isEscalaCompleted(escala);
}

// A missa pode ser marcada como concluída depois que o dia/horário dela passou.
function isEscalaPast(escala, now = new Date()) {
  if (!escala || !parseIsoDate(escala.date)) return false;
  const today = formatIsoDate(now);
  if (escala.date < today) return true;
  if (escala.date > today) return false;
  const timeMatch = String(escala.time || '').trim().match(/^(\d{1,2}):(\d{2})/);
  if (!timeMatch) return false;
  const nowHM = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
  const timeHM = `${pad2(Number(timeMatch[1]))}:${timeMatch[2]}`;
  return nowHM >= timeHM;
}

function updateEscalaCompletedButton(activeEscala) {
  const btn = document.getElementById('btn-escala-completed');
  const label = document.getElementById('btn-escala-completed-label');
  if (!btn) return;
  if (!activeEscala) {
    btn.style.display = 'none';
    return;
  }
  const completed = isEscalaCompleted(activeEscala);
  if (!completed && !isEscalaPast(activeEscala)) {
    btn.style.display = 'none';
    return;
  }
  btn.style.display = 'inline-flex';
  btn.classList.toggle('is-completed', completed);
  if (label) label.textContent = completed ? 'Reabrir missa' : 'Missa concluída';
  btn.title = completed ? 'Desmarcar como concluída' : 'Marcar esta missa como concluída';
}

function toggleEscalaCompleted() {
  if (!requireEditorAccess()) return;
  const active = getActiveEscala();
  if (!active) return;

  const completed = isEscalaCompleted(active);
  if (!completed && !isEscalaPast(active)) {
    showToast('Só é possível marcar como concluída depois do dia/horário da missa.');
    return;
  }

  active.completed = !completed;
  saveEscalas();
  if (window.tursoSync) {
    window.tursoSync.pushEscala(active);
  }
  renderRoteiro();
  showToast(active.completed ? 'Missa marcada como concluída.' : 'Missa reaberta.');
}

// Atualiza o botão "Missa concluída" quando o horário da missa passa com o app aberto.
function refreshEscalaCompletedButtonIfNeeded() {
  if (currentMainTab !== 'roteiro' || document.body.classList.contains('in-viewer')) return;
  updateEscalaCompletedButton(getActiveEscala());
}

const CALENDAR_MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];
const CALENDAR_WEEKDAY_NAMES = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function getEscalasByDate() {
  const byDate = new Map();
  (escalas || []).forEach(e => {
    if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) return;
    if (!byDate.has(e.date)) byDate.set(e.date, []);
    byDate.get(e.date).push(e);
  });
  byDate.forEach(list => {
    list.sort((a, b) => (a.time || '').localeCompare(b.time || '') || (a.title || '').localeCompare(b.title || ''));
  });
  return byDate;
}

function renderEscalaCalendar() {
  const el = document.getElementById('escala-calendar');
  if (!el) return;

  const active = getActiveEscala();
  const fallbackMonth = formatIsoDate(new Date()).slice(0, 7);
  const month = escalaCalendarMonth || ((active && active.date) ? active.date.slice(0, 7) : fallbackMonth);
  escalaCalendarMonth = month;

  const [year, monthNum] = month.split('-').map(Number);
  if (!year || !monthNum || monthNum < 1 || monthNum > 12) return;

  const firstDay = new Date(year, monthNum - 1, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(year, monthNum, 0, 12, 0, 0, 0).getDate();
  const byDate = getEscalasByDate();
  const monthLabel = `${CALENDAR_MONTH_NAMES[monthNum - 1]} ${year}`;

  let cells = '';
  for (let i = 0; i < firstDay.getDay(); i++) {
    cells += '<span class="calendar-day-empty" aria-hidden="true"></span>';
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const isoDate = `${year}-${pad2(monthNum)}-${pad2(day)}`;
    const masses = byDate.get(isoDate) || [];
    const isSelected = Boolean(active && active.date === isoDate);

    if (masses.length > 0) {
      const firstMass = isSelected ? (masses.find(e => e.id === active.id) || masses[0]) : masses[0];
      const liturgicClass = getLiturgicalBadgeClass(firstMass.tempoLiturgico || '');
      const allCompleted = masses.every(isEscalaCompleted);
      const label = `${day} de ${CALENDAR_MONTH_NAMES[monthNum - 1]} — ${masses.length} ${masses.length === 1 ? 'missa' : 'missas'}${allCompleted ? ' — concluída' : ''}`;
      cells += `
        <button type="button" class="calendar-day has-masses${isSelected ? ' is-selected' : ''}${allCompleted ? ' is-completed' : ''}" onclick="selectCalendarDate(${jsArg(isoDate)})" aria-label="${escapeHtmlAttr(label)}" title="${escapeHtmlAttr(label)}">
          <span class="calendar-day-num">${day}</span>
          <span class="calendar-dot ${liturgicClass}" aria-hidden="true"></span>
        </button>
      `;
    } else {
      cells += `
        <button type="button" class="calendar-day" disabled aria-label="${day} de ${CALENDAR_MONTH_NAMES[monthNum - 1]} — sem missa">
          <span class="calendar-day-num">${day}</span>
        </button>
      `;
    }
  }

  let choicesHtml = '';
  if (active) {
    const dayMasses = byDate.get(active.date) || [];
    if (dayMasses.length > 1) {
      choicesHtml = `
        <div class="mini-calendar-choices" aria-label="Missas neste dia">
          ${dayMasses.map(e => {
            const done = isEscalaCompleted(e);
            return `
            <button type="button" class="calendar-choice-btn${e.id === active.id ? ' active' : ''}${done ? ' completed' : ''}" onclick="switchEscala(${jsArg(e.id)})">
              ${escapeHtml(e.title)}${e.time ? ` · ${escapeHtml(e.time)}` : ''}${done ? ' · Concluída' : ''}
            </button>
          `;
          }).join('')}
        </div>
      `;
    }
  }

  el.innerHTML = `
    <div class="mini-calendar-header">
      <button type="button" class="calendar-nav-btn" onclick="changeEscalaCalendarMonth(-1)" aria-label="Mês anterior">‹</button>
      <span class="mini-calendar-title">${monthLabel}</span>
      <button type="button" class="calendar-nav-btn" onclick="changeEscalaCalendarMonth(1)" aria-label="Próximo mês">›</button>
    </div>
    <div class="mini-calendar-weekdays" aria-hidden="true">
      ${CALENDAR_WEEKDAY_NAMES.map(d => `<span>${d}</span>`).join('')}
    </div>
    <div class="mini-calendar-grid">
      ${cells}
    </div>
    ${choicesHtml}
  `;
}

function changeEscalaCalendarMonth(delta) {
  const active = getActiveEscala();
  const current = escalaCalendarMonth || ((active && active.date) ? active.date.slice(0, 7) : formatIsoDate(new Date()).slice(0, 7));
  const [year, monthNum] = current.split('-').map(Number);
  if (!year || !monthNum) return;
  const next = new Date(year, monthNum - 1 + delta, 1, 12, 0, 0, 0);
  escalaCalendarMonth = `${next.getFullYear()}-${pad2(next.getMonth() + 1)}`;
  renderEscalaCalendar();
}

function selectCalendarDate(dateStr) {
  const masses = (escalas || []).filter(e => e && e.date === dateStr)
    .sort((a, b) => (a.time || '').localeCompare(b.time || '') || (a.title || '').localeCompare(b.title || ''));
  if (masses.length === 0) return;
  const active = getActiveEscala();
  const target = active && active.date === dateStr
    ? (masses.find(e => e.id === active.id) || masses[0])
    : masses[0];
  if (target) switchEscala(target.id);
}

function getNextMissaShortcutInfo() {
  const valid = (escalas || []).filter(e => e && !isEscalaCompleted(e) && /^\d{4}-\d{2}-\d{2}$/.test(e.date || ''));
  if (valid.length === 0) return null;

  const today = formatIsoDate(new Date());
  const todayMasses = valid.filter(e => e.date === today)
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  if (todayMasses.length > 0) {
    const now = new Date();
    const nowHM = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const upcoming = todayMasses.find(e => /^\d{2}:\d{2}$/.test(e.time || '') && e.time >= nowHM);
    return { escala: upcoming || todayMasses[0], isToday: true };
  }

  const future = valid.filter(e => e.date > today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));
  if (future.length > 0) return { escala: future[0], isToday: false };
  return null;
}

function renderNextMissaShortcut() {
  const el = document.getElementById('next-missa-shortcut');
  if (!el) return;
  const info = getNextMissaShortcutInfo();
  if (!info) {
    el.style.display = 'none';
    el.innerHTML = '';
    return;
  }

  const e = info.escala;
  const kicker = info.isToday ? 'Missa de hoje' : 'Próxima missa';
  const dateText = info.isToday
    ? (e.time ? `hoje · ${e.time}` : 'hoje')
    : `${formatEscalaDate(e.date)}${e.time ? ` · ${e.time}` : ''}`;

  el.style.display = 'flex';
  el.innerHTML = `
    <div class="next-missa-info">
      <span class="next-missa-kicker">${kicker}</span>
      <span class="next-missa-title">${escapeHtml(e.title)}</span>
      <span class="next-missa-meta">${escapeHtml(dateText)}${e.tempoLiturgico ? ` · ${escapeHtml(e.tempoLiturgico)}` : ''}</span>
    </div>
    <button type="button" class="btn-primary next-missa-btn" onclick="openNextMissaLive()">Iniciar Modo Missa</button>
  `;
}

function openNextMissaLive() {
  const info = getNextMissaShortcutInfo();
  if (!info) {
    showToast('Nenhuma missa futura agendada.');
    return;
  }
  activeEscalaId = info.escala.id;
  localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
  renderRoteiro();
  startRoteiroLive();
}

function restoreLastTab(ignoreUrlParams = false) {
  const params = new URLSearchParams(window.location.search || '');
  if (!ignoreUrlParams && (params.get('song') || params.get('missa') || params.get('escala'))) return;

  const savedTab = localStorage.getItem(LAST_TAB_KEY);
  if (!savedTab || savedTab === 'songs') return;
  const allowed = savedTab === 'roteiro' ||
    ((savedTab === 'add' || savedTab === 'backup') && canEditContent()) ||
    (savedTab === 'users' && isAdmin());
  if (allowed) switchTab(savedTab);
}

function renderRoteiro() {
  const activeEscala = getActiveEscala();
  const detailsEl = document.getElementById('active-escala-details');
  const container = document.getElementById('roteiro-list-container');
  const actionsEl = document.getElementById('roteiro-action-buttons');

  if (!escalas || escalas.length === 0 || !activeEscala) {
    calendarLastActiveId = null;
    if (!escalaCalendarMonth) escalaCalendarMonth = formatIsoDate(new Date()).slice(0, 7);
    renderEscalaCalendar();
    renderNextMissaShortcut();
    if (detailsEl) {
      detailsEl.innerHTML = `
        <div style="text-align:center; padding:1.4rem 0.5rem;">
          <h3 style="font-size:1.1rem; font-weight:600; margin-bottom:0.3rem;">Nenhuma celebração agendada</h3>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:${canEditContent() ? '1rem' : '0'};">
            Não há escalas ativas no momento.${canEditContent() ? ' Quando houver uma missa para planejar, agende abaixo:' : ''}
          </p>
          ${canEditContent() ? `
            <button class="btn-primary" onclick="openNewEscalaModal()" style="margin:0 auto; font-size:0.85rem;">
              <span>Agendar Nova Missa</span>
            </button>
          ` : ''}
        </div>
      `;
    }
    if (actionsEl) actionsEl.style.display = 'none';
    updateEscalaCompletedButton(null);
    if (container) container.innerHTML = '';
    return;
  }

  // Active escala exists
  const completedActive = isEscalaCompleted(activeEscala);
  const canOpenSongs = canPlayEscala(activeEscala);
  const startBtn = document.getElementById('btn-start-roteiro-live');
  if (startBtn) startBtn.style.display = canOpenSongs ? 'inline-flex' : 'none';

  if (actionsEl) actionsEl.style.display = 'flex';
  updateEscalaCompletedButton(activeEscala);

  // 1. Mini calendário: abre no mês da celebração ativa quando ela muda
  if (activeEscala.id !== calendarLastActiveId || !escalaCalendarMonth) {
    escalaCalendarMonth = (activeEscala.date || formatIsoDate(new Date())).slice(0, 7);
  }
  calendarLastActiveId = activeEscala.id;
  renderEscalaCalendar();
  renderNextMissaShortcut();

  const momentsToInclude = MOMENTOS_MISSA.filter(m => m !== 'Outro' && m !== 'Cântico Mariano');
  const escalaSongs = activeEscala.songs || {};

  // 2. Render Active Escala Details Header Card
  if (detailsEl) {
    const fDate = formatEscalaDate(activeEscala.date);
    const dayName = getDayOfWeekName(activeEscala.date);
    const countFilled = momentsToInclude.filter(m => getEscalaMomentSongIds(escalaSongs, m).length > 0).length;
    const totalMoments = momentsToInclude.length;
    detailsEl.classList.toggle('is-completed', completedActive);

    detailsEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.4rem;">
        <div>
          <h3 style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin-bottom:0.25rem;">
            ${escapeHtml(activeEscala.title)}
          </h3>
          <div style="font-size:0.85rem; color:var(--text-muted); display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;">
            <span><b>${escapeHtml(dayName ? dayName + ', ' : '')}${escapeHtml(fDate)}</b> ${activeEscala.time ? 'às ' + escapeHtml(activeEscala.time) : ''}</span>
            <span class="badge badge-liturgico">${escapeHtml(activeEscala.tempoLiturgico || 'Tempo Comum')}</span>
            ${completedActive ? '<span class="badge badge-concluida">Concluída</span>' : ''}
          </div>
        </div>
        <div class="escala-counter-pill">
          ${countFilled} de ${totalMoments} momentos
        </div>
      </div>
      ${completedActive ? `<div class="escala-completed-note">Missa concluída — somente consulta das músicas e tons.</div>` : ''}
      ${activeEscala.notes ? `
        <div style="font-size:0.82rem; color:var(--text-muted); border-top:1px dashed var(--border-color); padding-top:0.4rem; margin-top:0.4rem;">
          <b>Equipe / Obs:</b> ${escapeHtml(activeEscala.notes)}
        </div>
      ` : ''}
    `;
  }

  // 3. Render Song Moment Cards for the Active Escala
  // Em missa concluída fica somente leitura: mostra músicas e tons, sem abrir cifras nem editar.
  const editable = canEditContent() && canOpenSongs;

  container.innerHTML = momentsToInclude.map(moment => {
    const isMulti = moment === MULTI_SONG_MOMENT;
    const songIds = getEscalaMomentSongIds(escalaSongs, moment);
    const selectedSongs = songIds.map(id => songs.find(s => s.id === id)).filter(Boolean);

    if (isMulti) {
      return `
        <div class="roteiro-card">
          <div class="roteiro-moment-name">
            ${moment}
            ${editable ? `<div style="font-size:0.7rem; font-weight:600; color:var(--text-main); margin-top:0.15rem;">Múltiplas músicas</div>` : ''}
          </div>
          <div class="roteiro-song-selected">
            ${selectedSongs.length > 0 ? `
              <div class="roteiro-multi-list">
                ${selectedSongs.map((s, idx) => `
                  <div class="roteiro-multi-item">
                    <div class="roteiro-multi-item-info" ${canOpenSongs ? `role="button" tabindex="0" onclick="openSongViewer(${jsArg(s.id)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" style="cursor:pointer;"` : ''}>
                      <span style="color:var(--text-muted); font-size:0.78rem;">${idx + 1}.</span>
                      <span style="color:var(--text-main); font-weight:700;">${escapeHtml(s.title)}</span>
                      <span class="badge badge-key">${escapeHtml(s.originalKey)}</span>
                      ${s.capo && s.capo !== 'Sem capotraste' ? `<span class="badge badge-momento">${escapeHtml(s.capo)}</span>` : ''}
                    </div>
                    ${editable ? `<button class="control-btn" style="color:var(--danger); padding:0.2rem 0.45rem;" onclick="removeRoteiroSong(${jsArg(moment)}, ${jsArg(s.id)})" title="Remover música">✕</button>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : `<span style="color:var(--text-muted);font-style:italic;">Nenhuma música selecionada</span>`}
          </div>
          ${editable ? `
            <div style="display:flex; gap:0.4rem;">
              <button class="control-btn" onclick="openSelectSongModal('${moment}')">
                + Adicionar
              </button>
              ${selectedSongs.length > 0 ? `
                <button class="control-btn" style="color:var(--danger);" onclick="clearRoteiroMoment('${moment}')" title="Limpar todas">✕</button>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }

    const selectedSong = selectedSongs[0] || null;
    return `
      <div class="roteiro-card">
        <div class="roteiro-moment-name">${moment}</div>
        <div class="roteiro-song-selected" ${selectedSong && canOpenSongs ? `role="button" tabindex="0" onclick="openSongViewer(${jsArg(selectedSong.id)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" style="cursor:pointer;"` : ''}>
          ${selectedSong ? `
            <span style="color:var(--text-main); font-weight:700;">${escapeHtml(selectedSong.title)}</span>
            <span class="badge badge-key" style="margin-left:0.5rem;">${escapeHtml(selectedSong.originalKey)}</span>
            ${selectedSong.capo && selectedSong.capo !== 'Sem capotraste' ? `<span class="badge badge-momento" style="margin-left:0.3rem;">${escapeHtml(selectedSong.capo)}</span>` : ''}
          ` : `<span style="color:var(--text-muted);font-style:italic;">Nenhuma música selecionada</span>`}
        </div>
        ${editable ? `
          <div style="display:flex; gap:0.4rem;">
            <button class="control-btn" onclick="openSelectSongModal('${moment}')">
              ${selectedSong ? 'Trocar' : '+ Escolher'}
            </button>
            ${selectedSong ? `
              <button class="control-btn" style="color:var(--danger);" onclick="clearRoteiroMoment('${moment}')">✕</button>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

function openNewEscalaModal() {
  if (!requireEditorAccess()) return;
  document.getElementById('escala-title').value = '';
  const today = formatIsoDate(new Date());
  document.getElementById('escala-date').value = today;
  document.getElementById('escala-time').value = '19:30';
  document.getElementById('escala-notes').value = '';
  updateEscalaLiturgicalSuggestion();
  document.getElementById('modal-new-escala').style.display = 'flex';
  recordModalOpen('modal-new-escala');
}

function saveNewEscala(e) {
  e.preventDefault();
  if (!requireEditorAccess()) return;
  const title = document.getElementById('escala-title').value.trim();
  const date = document.getElementById('escala-date').value;
  const time = document.getElementById('escala-time').value;
  const tempoLiturgico = document.getElementById('escala-tempo').value;
  const notes = document.getElementById('escala-notes').value.trim();

  if (!title || !date) {
    showToast('Informe o nome e a data da celebração!');
    return;
  }

  const newEscala = {
    id: 'escala-' + Date.now(),
    title,
    date,
    time,
    tempoLiturgico,
    notes,
    songs: {},
    completed: false
  };

  escalas.push(newEscala);
  escalas.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  activeEscalaId = newEscala.id;
  saveEscalas();
  if (window.tursoSync) {
    window.tursoSync.pushEscala(newEscala);
  }
  closeModal('modal-new-escala');
  renderRoteiro();
  showToast(`Missa "${title}" agendada com sucesso!`);
}

// ------------------------------------------
// DUPLICAR ESCALA (COORDENAÇÃO / ADM)
// ------------------------------------------
let duplicateSourceEscalaId = null;

function cloneEscalaSongs(escalaSongs) {
  const copy = {};
  Object.keys(escalaSongs || {}).forEach(moment => {
    const value = escalaSongs[moment];
    if (Array.isArray(value)) {
      const list = value.filter(Boolean).slice();
      if (list.length > 0) copy[moment] = list;
    } else if (typeof value === 'string' && value.trim()) {
      copy[moment] = value.trim();
    }
  });
  return copy;
}

function buildEscalaCopy(source, options = {}) {
  const date = options.date || source.date;
  const season = getLiturgicalSeason(date);

  return {
    id: options.id || `escala-${Date.now()}-copia`,
    title: options.title || `${source.title} (cópia)`,
    date,
    time: options.time || source.time || '19:30',
    tempoLiturgico: options.tempoLiturgico || (season && season.tempo) || source.tempoLiturgico || 'Tempo Comum',
    notes: source.notes || '',
    songs: cloneEscalaSongs(source.songs),
    completed: false
  };
}

function addDaysToIsoDate(dateStr, days) {
  const date = parseIsoDate(dateStr);
  if (!date) return '';
  return formatIsoDate(addDays(date, days));
}

function openDuplicateEscalaModal() {
  if (!requireEditorAccess()) return;

  const active = getActiveEscala();
  if (!active) {
    showToast('Nenhuma celebração selecionada!');
    return;
  }

  duplicateSourceEscalaId = active.id;

  const sourceEl = document.getElementById('duplicate-escala-source');
  if (sourceEl) sourceEl.innerText = `Copiando: ${active.title} — ${formatEscalaDate(active.date)}`;

  document.getElementById('duplicate-escala-title').value = `${active.title} (cópia)`;
  document.getElementById('duplicate-escala-date').value = addDaysToIsoDate(active.date, 7) || formatIsoDate(new Date());
  document.getElementById('duplicate-escala-time').value = active.time || '19:30';

  updateDuplicateLiturgicalSuggestion();
  document.getElementById('modal-duplicate-escala').style.display = 'flex';
  recordModalOpen('modal-duplicate-escala');
}

function confirmDuplicateEscala(e) {
  if (e) e.preventDefault();
  if (!requireEditorAccess()) return;

  const source = escalas.find(item => item.id === duplicateSourceEscalaId);
  if (!source) {
    showToast('Celebração de origem não encontrada.');
    closeModal('modal-duplicate-escala');
    return;
  }

  const title = document.getElementById('duplicate-escala-title').value.trim();
  const date = document.getElementById('duplicate-escala-date').value;
  const time = document.getElementById('duplicate-escala-time').value;

  if (!title || !date) {
    showToast('Informe o nome e a data da nova celebração.');
    return;
  }

  const newEscala = buildEscalaCopy(source, {
    id: `escala-${Date.now()}`,
    title,
    date,
    time
  });

  escalas.push(newEscala);
  escalas.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  activeEscalaId = newEscala.id;
  saveEscalas();

  if (window.tursoSync) {
    window.tursoSync.pushEscala(newEscala);
  }

  closeModal('modal-duplicate-escala');
  renderRoteiro();
  showToast(`Missa "${title}" duplicada com sucesso!`);
}

function deleteCurrentEscala() {
  if (!requireEditorAccess()) return;
  const active = getActiveEscala();
  if (!active) return;

  if (confirm(`Tem certeza que deseja excluir a celebração "${active.title}" (${formatEscalaDate(active.date)})?`)) {
    const deletedId = active.id;
    escalas = escalas.filter(e => e.id !== active.id);
    activeEscalaId = escalas.length > 0 ? escalas[0].id : null;
    saveEscalas();
    if (window.tursoSync && deletedId) {
      window.tursoSync.deleteEscala(deletedId);
    }
    renderRoteiro();
    showToast('Escala excluída com sucesso.');
  }
}

let pickerCurrentMoment = null;

function ensurePickerTempoOptions() {
  const selectEl = document.getElementById('picker-tempo-filter');
  if (!selectEl || selectEl.options.length > 1) return;
  TEMPOS_LITURGICOS.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.innerText = t;
    selectEl.appendChild(opt);
  });
}

function renderMomentoChecklist(containerId, selected) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const chosen = new Set(parseMomentosMissa(selected));
  container.innerHTML = MOMENTOS_MISSA.map(m => `
    <label class="momento-check-item">
      <input type="checkbox" value="${escapeHtmlAttr(m)}" ${chosen.has(m) ? 'checked' : ''}>
      <span>${escapeHtml(m)}</span>
    </label>
  `).join('');
}

function getCheckedMomentos(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return [];
  return Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(input => input.value);
}

function quickAddSongForMoment(moment) {
  closeModal('modal-song-picker', { skipHistory: true });
  switchTab('add', { replaceHistory: true });
  if (moment) renderMomentoChecklist('input-momento-list', [moment]);
}

function resetPickerTempoFilter() {
  const tempoSelect = document.getElementById('picker-tempo-filter');
  if (tempoSelect) tempoSelect.value = '';
  renderSongPickerList();
}

function openSelectSongModal(moment) {
  if (!requireEditorAccess()) return;
  pickerCurrentMoment = moment;
  const isMulti = moment === MULTI_SONG_MOMENT;
  document.getElementById('modal-select-moment-title').innerText = isMulti
    ? `Adicionar música em: ${moment}`
    : `Escolher música para: ${moment}`;

  ensurePickerTempoOptions();
  const tempoSelect = document.getElementById('picker-tempo-filter');
  if (tempoSelect) tempoSelect.value = '';
  const pickerSearch = document.getElementById('picker-search-input');
  if (pickerSearch) pickerSearch.value = '';

  renderSongPickerList();
  document.getElementById('modal-song-picker').style.display = 'flex';
  recordModalOpen('modal-song-picker');
}

function renderSongPickerList() {
  const moment = pickerCurrentMoment;
  if (!moment) return;

  const isMulti = moment === MULTI_SONG_MOMENT;
  const listEl = document.getElementById('modal-song-picker-list');
  const tempoSelect = document.getElementById('picker-tempo-filter');
  const selectedTempo = tempoSelect ? tempoSelect.value : '';
  const pickerSearchInput = document.getElementById('picker-search-input');
  const pickerQuery = pickerSearchInput ? pickerSearchInput.value.trim() : '';
  const pickerClearBtn = document.getElementById('picker-search-clear-btn');
  if (pickerClearBtn) pickerClearBtn.style.display = pickerQuery ? 'inline-flex' : 'none';

  const active = getActiveEscala();
  const alreadySelected = new Set(active ? getEscalaMomentSongIds(active.songs, moment) : []);

  // Filter strictly by the current moment, optional Tempo Litúrgico and search text
  const filtered = songs
    .filter(s => {
      if (!getSongMomentos(s).includes(moment)) return false;
      if (selectedTempo && s.tempoLiturgico !== selectedTempo) return false;
      if (!songMatchesSearch(s, pickerQuery)) return false;
      return true;
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  if (filtered.length === 0) {
    const safeMoment = moment.replace(/'/g, "\\'");
    const hasFilters = Boolean(pickerQuery || selectedTempo);
    listEl.innerHTML = `
      <div style="text-align:center; padding: 1.8rem 1rem; color: var(--text-muted);">
        <p style="font-weight:600; margin-bottom:0.35rem; color:var(--text-main); font-family:var(--font-display); font-size:1.05rem;">
          ${hasFilters
            ? `Nenhuma música encontrada${pickerQuery ? ` para "${escapeHtml(pickerQuery)}"` : ''} em "${escapeHtml(moment)}".`
            : `Nenhuma música de "${escapeHtml(moment)}".`}
        </p>
        <p style="font-size:0.82rem; margin-bottom:1rem;">
          ${hasFilters
            ? 'Tente outro termo de busca, outro Tempo Litúrgico ou ver todas as músicas deste momento.'
            : 'Cadastre uma cifra com este momento para ela aparecer aqui.'}
        </p>
        <div style="display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap;">
          ${pickerQuery ? `
            <button type="button" class="btn-secondary" onclick="clearPickerSearch()" style="font-size:0.82rem;">Limpar busca</button>
          ` : ''}
          ${selectedTempo ? `
            <button type="button" class="btn-secondary" onclick="resetPickerTempoFilter()" style="font-size:0.82rem;">Ver todos os tempos</button>
          ` : ''}
          <button type="button" class="btn-primary" onclick="quickAddSongForMoment('${safeMoment}')" style="font-size:0.82rem;">
            Cadastrar em ${escapeHtml(moment)}
          </button>
        </div>
      </div>
    `;
    return;
  }

  const safeMoment = moment.replace(/'/g, "\\'");
  listEl.innerHTML = filtered.map(s => {
    const isAdded = alreadySelected.has(s.id);
    return `
      <div class="song-card" style="margin-bottom:0.5rem;" role="button" tabindex="0" onclick="assignSongToRoteiro('${safeMoment}', ${jsArg(s.id)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
        <div class="song-info">
          <div class="song-title">${escapeHtml(s.title)}</div>
          <div class="song-meta">
            <span class="badge badge-key">${escapeHtml(s.originalKey)}</span>
            <span class="badge badge-liturgico">${escapeHtml(s.tempoLiturgico)}</span>
          </div>
        </div>
        <button class="control-btn">${isMulti && isAdded ? '✓ Na lista' : (isMulti ? '+ Adicionar' : 'Selecionar')}</button>
      </div>
    `;
  }).join('');
}

function assignSongToRoteiro(moment, songId) {
  if (!requireEditorAccess()) return;
  const active = getActiveEscala();
  if (!active) return;
  if (!active.songs) active.songs = {};

  if (moment === MULTI_SONG_MOMENT) {
    const list = getEscalaMomentSongIds(active.songs, moment);
    if (list.includes(songId)) {
      showToast('Essa música já foi adicionada em Louvor / Adoração!');
      return;
    }
    list.push(songId);
    active.songs[moment] = list;
  } else {
    active.songs[moment] = songId;
  }

  saveEscalas();
  if (window.tursoSync) {
    window.tursoSync.pushEscala(active);
  }
  closeModal('modal-song-picker');
  renderRoteiro();
  showToast(moment === MULTI_SONG_MOMENT ? `Música adicionada em ${moment}!` : `Música definida para ${moment}!`);
}

function removeRoteiroSong(moment, songId) {
  if (!requireEditorAccess()) return;
  const active = getActiveEscala();
  if (!active || !active.songs) return;
  const list = getEscalaMomentSongIds(active.songs, moment).filter(id => id !== songId);
  if (list.length > 0) {
    active.songs[moment] = list;
  } else {
    delete active.songs[moment];
  }
  saveEscalas();
  if (window.tursoSync) {
    window.tursoSync.pushEscala(active);
  }
  renderRoteiro();
}

function clearRoteiroMoment(moment) {
  if (!requireEditorAccess()) return;
  const active = getActiveEscala();
  if (!active || !active.songs) return;
  delete active.songs[moment];
  saveEscalas();
  if (window.tursoSync) {
    window.tursoSync.pushEscala(active);
  }
  renderRoteiro();
}

function startRoteiroLive() {
  const active = getActiveEscala();
  if (!active) {
    showToast('Nenhuma missa agendada! Agende uma celebração primeiro.');
    return;
  }
  if (!canPlayEscala(active)) {
    showToast('Esta missa já foi concluída. Reabra a missa para iniciar o Modo Missa.');
    return;
  }

  activeRoteiroOrder = [];
  const moments = MOMENTOS_MISSA.filter(m => m !== 'Outro' && m !== 'Cântico Mariano');
  
  for (let m of moments) {
    const ids = getEscalaMomentSongIds(active.songs, m);
    ids.forEach((sId, idx) => {
      const label = ids.length > 1 ? `${m} (${idx + 1}/${ids.length})` : m;
      activeRoteiroOrder.push({ moment: label, songId: sId });
    });
  }

  if (activeRoteiroOrder.length === 0) {
    showToast('Adicione pelo menos uma música nesta celebração antes de iniciar!');
    return;
  }

  currentRoteiroIndex = 0;
  saveModoMissaSession();
  openSongViewer(activeRoteiroOrder[0].songId, true);
}

function nextRoteiroSong() {
  if (currentRoteiroIndex < activeRoteiroOrder.length - 1) {
    currentRoteiroIndex++;
    saveModoMissaSession();
    openSongViewer(activeRoteiroOrder[currentRoteiroIndex].songId, true, { replaceHistory: true });
  }
}

function prevRoteiroSong() {
  if (currentRoteiroIndex > 0) {
    currentRoteiroIndex--;
    saveModoMissaSession();
    openSongViewer(activeRoteiroOrder[currentRoteiroIndex].songId, true, { replaceHistory: true });
  }
}

// ------------------------------------------
// ADD / EDIT SONG & SMART CLIPBOARD PARSER
// ------------------------------------------
let importedCapoCache = '';

function parsePastedCifraText(rawText) {
  const normalized = (rawText || '')
    .replace(/\u200b/g, '')
    .replace(/\r\n/g, '\n');

  const lines = normalized.split('\n');

  // 1. Detect Key / Tom (supports "Tom: G", "Tom: Em", "Tom: Ab (com forma de G)", or "Tom\nG")
  let key = '';
  let realKey = '';

  const formaInlineMatch = normalized.match(/(?:tom|key|tom\s*original)\s*:?\s*([A-G][#b]?m?)\s*\((?:com\s+)?forma\s+de\s+([A-G][#b]?m?)\)/i);
  if (formaInlineMatch) {
    realKey = normalizeMusicalKey(formaInlineMatch[1]);
    key = normalizeMusicalKey(formaInlineMatch[2]);
  } else {
    const inlineKeyMatch = normalized.match(/(?:tom|key|tom\s*original)\s*:\s*([A-G][#b]?m?)/i);
    if (inlineKeyMatch) {
      key = normalizeMusicalKey(inlineKeyMatch[1]);
    } else {
      // Check Cifra Club bento format ("Tom\nG" or "Tom\nAb (com forma de G)")
      for (let i = 0; i < Math.min(lines.length - 1, 45); i++) {
        if (/^tom$/i.test(lines[i].trim())) {
          const next = lines[i + 1].trim();
          const mForma = next.match(/^([A-G][#b]?m?)\s*\((?:com\s+)?forma\s+de\s+([A-G][#b]?m?)\)$/i);
          if (mForma) {
            realKey = normalizeMusicalKey(mForma[1]);
            key = normalizeMusicalKey(mForma[2]);
            break;
          }
          const mSimple = next.match(/^([A-G][#b]?m?)$/i);
          if (mSimple) {
            key = normalizeMusicalKey(mSimple[1]);
            break;
          }
        }
      }
    }
  }

  // 2. Detect Capotraste
  let capo = '';
  const capoInline = normalized.match(/capo(?:traste)?(?:\s+na)?\s*:?\s*([^\n\r]+)/i);
  if (capoInline && !/sem\s+capotraste/i.test(capoInline[1])) {
    const val = capoInline[1].trim();
    if (/\d|casa/i.test(val)) {
      capo = val.toLowerCase().includes('capo') ? val : `Capotraste na ${val}`;
    }
  }
  if (!capo) {
    for (let i = 0; i < Math.min(lines.length - 1, 45); i++) {
      if (/^capotraste$/i.test(lines[i].trim())) {
        const next = lines[i + 1].trim();
        if (next && !/sem\s+capotraste/i.test(next) && /\d|casa/i.test(next)) {
          capo = `Capotraste na ${next}`;
        }
        break;
      }
    }
  }

  // 3. Detect Afinação (if non-standard)
  let tuning = '';
  for (let i = 0; i < Math.min(lines.length - 1, 45); i++) {
    if (/^afina[cç][aã]o$/i.test(lines[i].trim())) {
      const next = lines[i + 1].trim();
      if (next && !/^padr[aã]o$/i.test(next) && next.length < 40) {
        tuning = `Afinação: ${next}`;
      }
      break;
    }
  }

  // 4. Find where chord sheet content starts & detect Title/Artist
  const UI_JUNK_RE = /^(cifra club|buscar|enviar cifra|entrar|criar conta|principal|simplificada|viol[aã]o(?:\s+e\s+guitarra)?|guitarra|baixo|teclado|ukulele|viola|bateria|exibi[cç][oõ]es|cifra|letra|tom|capotraste|afina[cç][aã]o|auto\s*rolagem|acordes|exibir|rolagem|editar|imprimir|compartilhar|favoritar|padr[aã]o|sem capotraste|tabs|ouvir|v[ií]deo|adicionar)$/i;
  const FOOTER_STOP_RE = /^(composi[cç][aã]o\s+de\b|dicion[aá]rio de acordes|corrigir letra|baixar pdf|envie sua vers[aã]o|colabora[cç][aã]o e revis[aã]o|mais acessadas|veja tamb[eé]m)/i;

  let startIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;
    if (/^(tom|key|tom\s*original)\s*:/i.test(trimmed) || trimmed.startsWith('[') || /^intro[:\s]/i.test(trimmed) || isChordLine(lines[i])) {
      startIndex = i;
      break;
    }
  }

  // Gather candidate title/artist lines before chord content
  const headerCandidates = [];
  const limitHeader = startIndex > -1 ? startIndex : Math.min(lines.length, 6);
  for (let i = 0; i < limitHeader; i++) {
    const t = lines[i].trim();
    if (!t) continue;
    if (UI_JUNK_RE.test(t)) continue;
    if (/^[\d.,]+\s*(exibi[cç][oõ]es|visualiza[cç][oõ]es)?$/i.test(t)) continue;
    if (/^\d+[ªºa]?\s*casa$/i.test(t)) continue;
    if (/^[A-G][#b]?m?(?:\s*\((?:com\s+)?forma\s+de\s+[A-G][#b]?m?\))?$/i.test(t)) continue;
    if (/^(capo|capotraste|afina[cç][aã]o)/i.test(t)) continue;
    headerCandidates.push(t);
  }

  let title = '';
  let artist = '';
  if (headerCandidates.length === 1) {
    title = headerCandidates[0];
  } else if (headerCandidates.length >= 2) {
    title = headerCandidates[0];
    artist = headerCandidates[1];
  }

  // 5. Build clean chord sheet body
  let bodyLines = startIndex > -1 ? lines.slice(startIndex) : lines.slice();
  // Remove leading "Tom: ..." / "Capotraste..." metadata lines from body if we already parsed them
  while (bodyLines.length > 0) {
    const first = bodyLines[0].trim();
    if (!first || /^(tom|key|tom\s*original)\s*:/i.test(first) || /^(capo|capotraste|afina[cç][aã]o)\b/i.test(first)) {
      bodyLines.shift();
    } else {
      break;
    }
  }

  const endIdx = bodyLines.findIndex(l => FOOTER_STOP_RE.test(l.trim()));
  if (endIdx > 0) {
    bodyLines = bodyLines.slice(0, endIdx);
  }

  const cleanContent = bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();

  const noteParts = [];
  if (capo) noteParts.push(capo);
  if (realKey) noteParts.push(`Tom real: ${realKey}`);
  if (tuning) noteParts.push(tuning);

  return {
    title,
    artist,
    key,
    capo,
    notes: noteParts.join(' • '),
    content: cleanContent || normalized.trim()
  };
}

async function pasteAndFillFromClipboard() {
  const btn = document.getElementById('btn-paste-cifra');
  if (!navigator.clipboard || !navigator.clipboard.readText) {
    const contentEl = document.getElementById('input-content');
    if (contentEl) {
      contentEl.focus();
    }
    showToast('Toque na caixa "Cifra e Letra" abaixo e escolha Colar.');
    return;
  }

  try {
    const clipText = await navigator.clipboard.readText();
    if (!clipText || !clipText.trim()) {
      showToast('Sua área de transferência está vazia. Copie uma cifra primeiro!');
      return;
    }

    if (/^https?:\/\/\S+$/i.test(clipText.trim())) {
      showToast('Você copiou um link! Copie o texto da cifra no Cifra Club e toque aqui novamente.');
      return;
    }

    const parsed = parsePastedCifraText(clipText);
    const titleEl = document.getElementById('input-title');
    const artistEl = document.getElementById('input-artist');
    const keyEl = document.getElementById('input-key');
    const notesEl = document.getElementById('input-notes');
    const contentEl = document.getElementById('input-content');

    if (parsed.title && titleEl) titleEl.value = parsed.title;
    if (parsed.artist && artistEl) artistEl.value = parsed.artist;
    if (parsed.key && keyEl) keyEl.value = parsed.key;
    if (parsed.notes && notesEl) notesEl.value = parsed.notes;
    importedCapoCache = parsed.capo || '';
    if (contentEl) contentEl.value = parsed.content;

    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = 'Cifra colada!';
      setTimeout(() => { btn.innerHTML = orig; }, 1800);
    }
    showToast('Cifra colada e preenchida. Confira os campos e salve.');
  } catch (err) {
    console.warn('Clipboard read permission denied or unavailable:', err);
    const contentEl = document.getElementById('input-content');
    if (contentEl) contentEl.focus();
    showToast('Permita colar ou toque e segure na caixa "Cifra e Letra" -> Colar.');
  }
}

function autoFillFromPastedContent(text) {
  if (!text || text.trim().length === 0) return;

  const parsed = parsePastedCifraText(text);
  let detectedSomething = false;

  const keyInput = document.getElementById('input-key');
  if (parsed.key && keyInput && (!keyInput.value || keyInput.value === 'C')) {
    keyInput.value = parsed.key;
    detectedSomething = true;
  }

  const notesInput = document.getElementById('input-notes');
  if (parsed.notes && notesInput && !notesInput.value) {
    notesInput.value = parsed.notes;
    importedCapoCache = parsed.capo || '';
    detectedSomething = true;
  }

  const titleInput = document.getElementById('input-title');
  if (parsed.title && titleInput && !titleInput.value) {
    titleInput.value = parsed.title;
    detectedSomething = true;
  }

  const artistInput = document.getElementById('input-artist');
  if (parsed.artist && artistInput && !artistInput.value) {
    artistInput.value = parsed.artist;
    detectedSomething = true;
  }

  if (detectedSomething) {
    showToast('Informações detectadas automaticamente da cifra.');
  }
}

function saveNewSong(e) {
  e.preventDefault();
  if (!requireEditorAccess()) return;
  const title = document.getElementById('input-title').value.trim();
  const artist = document.getElementById('input-artist').value.trim();
  const rawKey = document.getElementById('input-key').value.trim();
  const key = rawKey ? normalizeMusicalKey(rawKey) : 'C';
  const momentos = getCheckedMomentos('input-momento-list');
  const tempo = document.getElementById('input-tempo').value;
  const bpm = document.getElementById('input-bpm').value.trim();
  const notes = document.getElementById('input-notes').value.trim();
  const content = document.getElementById('input-content').value;

  if (!title || !content) {
    alert('Por favor, informe o título e cole a cifra da música.');
    return;
  }
  if (momentos.length === 0) {
    alert('Escolha pelo menos um momento da missa.');
    return;
  }

  const capoDetected = importedCapoCache || (/capo(?:traste)?\s*(?:na\s*)?(\d+[ªºa]?\s*casa)/i.exec(notes)?.[0] || '');

  const newSong = {
    id: 'song-' + Date.now(),
    title,
    artist: artist || 'Litúrgico',
    originalKey: key || 'C',
    currentKey: key || 'C',
    momentoMissa: formatMomentosMissa(momentos),
    tempoLiturgico: tempo,
    bpm,
    capo: capoDetected || 'Sem capotraste',
    notes,
    content,
    partituras: collectPartiturasFromEditor('add')
  };

  songs.unshift(newSong);
  saveSongs();
  if (window.tursoSync) {
    window.tursoSync.pushSong(newSong);
  }
  document.getElementById('form-add-song').reset();
  renderMomentoChecklist('input-momento-list', ['Louvor / Adoração']);
  renderPartituraEditor('add', []);
  importedCapoCache = '';
  showToast('Música adicionada e salva offline com sucesso!');
  switchTab('songs');
}

// Delete Song
function deleteCurrentSong() {
  if (!requireEditorAccess()) return;
  if (!confirm('Deseja realmente excluir esta música do repertório?')) return;
  const deletedId = activeSongId;
  songs = songs.filter(s => s.id !== activeSongId);
  saveSongs();
  if (window.tursoSync && deletedId) {
    window.tursoSync.deleteSong(deletedId);
  }
  showToast('Música excluída.');
  switchTab('songs');
}

// Edit Song
function openEditSongModal(songId) {
  if (!requireEditorAccess()) return;
  const id = songId || activeSongId;
  const song = songs.find(s => s.id === id);
  if (!song) return;

  activeSongId = song.id;
  document.getElementById('edit-title').value = song.title || '';
  document.getElementById('edit-artist').value = song.artist || '';
  document.getElementById('edit-key').value = normalizeMusicalKey(song.originalKey || '');
  renderMomentoChecklist('edit-momento-list', getSongMomentos(song));
  document.getElementById('edit-tempo').value = song.tempoLiturgico || 'Tempo Comum';
  document.getElementById('edit-bpm').value = song.bpm || '';
  document.getElementById('edit-notes').value = song.notes || '';
  document.getElementById('edit-content').value = song.content || '';
  renderPartituraEditor('edit', song.partituras || []);

  document.getElementById('modal-edit-song').style.display = 'flex';
  recordModalOpen('modal-edit-song');
}

function saveEditedSong(e) {
  e.preventDefault();
  if (!requireEditorAccess()) return;
  const song = songs.find(s => s.id === activeSongId);
  if (!song) return;

  const editMomentos = getCheckedMomentos('edit-momento-list');
  if (editMomentos.length === 0) {
    alert('Escolha pelo menos um momento da missa.');
    return;
  }

  const editNotes = document.getElementById('edit-notes').value.trim();
  song.title = document.getElementById('edit-title').value.trim();
  song.artist = document.getElementById('edit-artist').value.trim();
  const rawEditKey = document.getElementById('edit-key').value.trim();
  song.originalKey = rawEditKey ? normalizeMusicalKey(rawEditKey) : 'C';
  song.currentKey = song.originalKey;
  song.momentoMissa = formatMomentosMissa(editMomentos);
  song.tempoLiturgico = document.getElementById('edit-tempo').value;
  song.bpm = document.getElementById('edit-bpm').value.trim();
  song.notes = editNotes;
  song.capo = normalizeCapoFromNotes(editNotes);
  song.content = document.getElementById('edit-content').value;
  song.partituras = collectPartiturasFromEditor('edit');

  saveSongs();
  if (window.tursoSync) {
    window.tursoSync.pushSong(song);
  }
  const keepRoteiroMode = viewerFromRoteiro;
  closeModal('modal-edit-song');
  openSongViewer(song.id, keepRoteiroMode, { skipHistory: true });
  renderSongList();
  showToast('Cifra atualizada com sucesso!');
}

// ------------------------------------------
// BACKUP & RESTORE (WHATSAPP COMPATIBLE)
// ------------------------------------------
function sanitizeMusicalKey(value, fallback = 'C') {
  const key = normalizeMusicalKey(String(value || ''));
  return /^[A-G][#b]?m?$/.test(key) ? key : fallback;
}

function sanitizeEntityId(value, fallbackPrefix) {
  const id = String(value || '').trim().slice(0, 120);
  if (/^[a-zA-Z0-9._:-]+$/.test(id)) return id;
  return `${fallbackPrefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function sanitizeSongRecord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || '').trim().slice(0, 300);
  const content = String(raw.content || '');
  if (!title || !content.trim()) return null;

  const partituras = (Array.isArray(raw.partituras) ? raw.partituras : [])
    .slice(0, 20)
    .map(p => ({
      instrument: String((p && p.instrument) || 'Geral / Melodia').slice(0, 80),
      url: sanitizeUrlForEmbed(p && p.url),
      fileName: String((p && p.fileName) || '').slice(0, 160)
    }))
    .filter(p => p.url);

  return {
    id: sanitizeEntityId(raw.id, 'song'),
    title,
    artist: String(raw.artist || '').slice(0, 200),
    originalKey: sanitizeMusicalKey(raw.originalKey, 'C'),
    currentKey: sanitizeMusicalKey(raw.currentKey || raw.originalKey, 'C'),
    momentoMissa: formatMomentosMissa(raw.momentosMissa || raw.momentoMissa),
    tempoLiturgico: TEMPOS_LITURGICOS.includes(raw.tempoLiturgico) ? raw.tempoLiturgico : 'Geral / Qualquer Tempo',
    bpm: String(raw.bpm || '').slice(0, 10),
    capo: String(raw.capo || 'Sem capotraste').slice(0, 120),
    notes: String(raw.notes || '').slice(0, 1000),
    content: content.slice(0, 200000),
    partituras
  };
}

function sanitizeEscalaRecord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || '').trim().slice(0, 300);
  const date = String(raw.date || '').trim();
  if (!title || !parseIsoDate(date)) return null;

  const songsMap = {};
  if (raw.songs && typeof raw.songs === 'object' && !Array.isArray(raw.songs)) {
    MOMENTOS_MISSA.forEach(moment => {
      const value = raw.songs[moment];
      if (Array.isArray(value)) {
        const ids = value
          .map(id => String(id || '').trim().slice(0, 120))
          .filter(Boolean)
          .slice(0, 30);
        if (ids.length > 0) songsMap[moment] = ids;
      } else if (typeof value === 'string' && value.trim()) {
        songsMap[moment] = value.trim().slice(0, 120);
      }
    });
  }

  const season = getLiturgicalSeason(date);
  const time = String(raw.time || '').trim();

  return {
    id: sanitizeEntityId(raw.id, 'escala'),
    title,
    date,
    time: /^\d{2}:\d{2}$/.test(time) ? time : '19:30',
    tempoLiturgico: TEMPOS_LITURGICOS.includes(raw.tempoLiturgico)
      ? raw.tempoLiturgico
      : ((season && season.tempo) || 'Tempo Comum'),
    notes: String(raw.notes || '').slice(0, 1000),
    songs: songsMap,
    completed: isEscalaCompleted(raw)
  };
}

function exportRepertoire() {
  const active = getActiveEscala();
  const data = {
    appName: "Cifras Liturgia EJC",
    version: 2,
    exportDate: new Date().toISOString(),
    songs: songs,
    escalas: escalas,
    activeEscalaId: activeEscalaId,
    roteiro: active ? active.songs : {}
  };

  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `repertorio_cifras_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Arquivo de repertório exportado com sucesso!');
}

function importRepertoire(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.songs && Array.isArray(data.songs)) {
        // Merge songs
        const existingSongIds = new Set(songs.map(s => s.id));
        let addedCount = 0;

        for (let rawSong of data.songs) {
          const s = sanitizeSongRecord(rawSong);
          if (!s) continue;
          if (!existingSongIds.has(s.id)) {
            songs.push(s);
            existingSongIds.add(s.id);
            addedCount++;
          }
        }
        saveSongs();

        // Merge escalas if present
        if (data.escalas && Array.isArray(data.escalas)) {
          const existingEscalaIds = new Set(escalas.map(esc => esc.id));
          for (let rawEscala of data.escalas) {
            const esc = sanitizeEscalaRecord(rawEscala);
            if (!esc) continue;
            if (!existingEscalaIds.has(esc.id)) {
              escalas.push(esc);
              existingEscalaIds.add(esc.id);
            }
          }
          if (data.activeEscalaId) {
            activeEscalaId = data.activeEscalaId;
          }
          saveEscalas();
        } else if (data.roteiro) {
          const active = getActiveEscala();
          if (active) {
            active.songs = { ...active.songs, ...data.roteiro };
            saveEscalas();
          }
        }

        showToast(`${addedCount} músicas e escalas importadas!`);
        renderSongList();
        renderRoteiro();
      } else {
        alert('Formato de arquivo inválido.');
      }
    } catch(err) {
      alert('Erro ao ler o arquivo JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// ------------------------------------------
// HELPERS & MODALS
// ------------------------------------------
function closeModal(id, options = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const st = window.history.state;
  const isOpen = el.style.display !== 'none';
  if (!options.skipHistory && isOpen && appHistoryReady && !isApplyingHistory &&
      st && st.appNav === APP_HISTORY_TAG && st.modal === id) {
    window.history.back();
    return;
  }
  el.style.display = 'none';
}

function getOpenModal() {
  return Array.from(document.querySelectorAll('.modal-overlay'))
    .find(el => el.style.display !== 'none' && getComputedStyle(el).display !== 'none') || null;
}

function setupModalAccessibility() {
  document.querySelectorAll('.modal-content').forEach(content => {
    content.setAttribute('role', 'dialog');
    content.setAttribute('aria-modal', 'true');
    if (!content.hasAttribute('tabindex')) content.setAttribute('tabindex', '-1');
  });

  document.addEventListener('keydown', (e) => {
    const open = getOpenModal();
    if (!open) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(open.id);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = Array.from(open.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )).filter(el => !el.disabled && el.offsetParent !== null);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.innerText = msg;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2500);
}

function applyThemeColor(theme) {
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#121417' : '#F3F5F6');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const target = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', target);
  localStorage.setItem('cifras_theme', target);
  applyThemeColor(target);
}

// Fullscreen
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

let pendingMissaId = null;
let pendingSongId = null;

function checkUrlSongImport() {
  if (pendingSongId) {
    tryOpenPendingSong();
    return;
  }
  const params = new URLSearchParams(window.location.search || '');
  if (params.get('missa') || params.get('escala')) return;

  const songId = params.get('song');
  if (!songId) return;

  pendingSongId = songId;
  tryOpenPendingSong();
}

function tryOpenPendingSong() {
  if (!pendingSongId) return;

  const song = songs.find(s => s.id === pendingSongId);
  if (!song) return;

  const songId = pendingSongId;
  pendingSongId = null;

  const savedSession = loadModoMissaSession();
  if (savedSession) {
    let idx = -1;
    if (Number.isInteger(savedSession.index) &&
        savedSession.order[savedSession.index] &&
        savedSession.order[savedSession.index].songId === songId) {
      idx = savedSession.index;
    } else {
      idx = savedSession.order.findIndex(item => item.songId === songId);
    }
    if (idx !== -1) {
      activeRoteiroOrder = savedSession.order;
      currentRoteiroIndex = idx;
      if (savedSession.escalaId && escalas.some(e => e.id === savedSession.escalaId)) {
        activeEscalaId = savedSession.escalaId;
        localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
      }
      openSongViewer(songId, true);
      return;
    }
    clearModoMissaSession();
  }

  openSongViewer(songId);
}

function checkUrlEscalaImport() {
  const urlParams = new URLSearchParams(window.location.search);
  const missaParam = urlParams.get('missa');
  if (missaParam) {
    pendingMissaId = missaParam;
    const cleanUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);
    if (escalas.some(e => e.id === missaParam)) {
      activeEscalaId = missaParam;
      localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
      pendingMissaId = null;
    }
    switchTab('roteiro');
    return;
  }

  const escalaParam = urlParams.get('escala');
  if (!escalaParam) return;

  try {
    const jsonStr = decodeURIComponent(escape(atob(escalaParam)));
    const data = JSON.parse(jsonStr);

    let importedEscala = null;
    let customSongs = [];

    if (data.escala) {
      importedEscala = data.escala;
      customSongs = data.customSongs || [];
    } else if (data.title && data.date) {
      importedEscala = data;
    }

    if (importedEscala && importedEscala.title && importedEscala.date) {
      // 1. Import custom songs if any
      if (customSongs.length > 0) {
        const existingIds = new Set(songs.map(s => s.id));
        let addedCount = 0;
        customSongs.forEach(cs => {
          if (!existingIds.has(cs.id)) {
            songs.push(cs);
            addedCount++;
          }
        });
        if (addedCount > 0) saveSongs();
      }

      // 2. Add or update the celebration in escalas
      const existingIdx = escalas.findIndex(e => e.id === importedEscala.id || (e.title === importedEscala.title && e.date === importedEscala.date));
      if (existingIdx >= 0) {
        escalas[existingIdx] = importedEscala;
      } else {
        escalas.push(importedEscala);
      }

      escalas.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
      activeEscalaId = importedEscala.id;
      saveEscalas();

      // Clean the query parameter from URL without page reload
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);

      // Switch to roteiro tab
      switchTab('roteiro');
      setTimeout(() => {
        showToast(`Escala "${importedEscala.title}" (${formatEscalaDate(importedEscala.date)}) sincronizada no seu celular.`);
      }, 400);
    }
  } catch(err) {
    console.error('Erro ao importar escala do link:', err);
  }
}

// Remove external popups/watermarks (Tiiny Host) without polling the whole DOM
function isWatermarkNode(el) {
  if (!el || el.nodeType !== 1) return false;
  const id = (el.id || '').toLowerCase();
  const cls = (typeof el.className === 'string' ? el.className : '').toLowerCase();
  const href = ((el.getAttribute && el.getAttribute('href')) || '').toLowerCase();
  return id.includes('tiiny') || cls.includes('tiiny') || href.includes('tiiny.host');
}

function purgeWatermarks(root) {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  if (isWatermarkNode(root)) {
    root.remove();
    return;
  }
  root.querySelectorAll('div, a, iframe').forEach(el => {
    if (isWatermarkNode(el)) el.remove();
  });
}

function watchExternalWatermarks() {
  purgeWatermarks(document.body);
  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === 1) purgeWatermarks(node);
      });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

window.addEventListener('popstate', (event) => {
  if (!appHistoryReady) return;
  if (event.state && event.state.appNav === APP_HISTORY_TAG) {
    applyAppHistoryState(event.state);
  }
});

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('cifras_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  applyThemeColor(savedTheme);
  loadViewerPreferences();
  setupModalAccessibility();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshEscalaCompletedButtonIfNeeded();
  });
  window.addEventListener('focus', refreshEscalaCompletedButtonIfNeeded);

  const initialParams = new URLSearchParams(window.location.search || '');
  if (initialParams.get('song') && !initialParams.get('missa') && !initialParams.get('escala')) {
    pendingSongId = initialParams.get('song');
  }

  initAuthSession();
  initStorage();
  checkUrlEscalaImport();
  renderSongList();
  renderRoteiro();
  const savedModoMissa = pendingSongId ? loadModoMissaSession() : null;
  const pendingIsModoMissa = Boolean(savedModoMissa &&
    savedModoMissa.order.some(item => item && item.songId === pendingSongId));
  restoreLastTab(pendingIsModoMissa);
  initHistoryNavigation();
  checkUrlSongImport();
  renderPartituraEditor('add', []);

  // Populate Select filters (if present)
  const filterMomento = document.getElementById('filter-momento');
  if (filterMomento) {
    MOMENTOS_MISSA.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.innerText = m;
      filterMomento.appendChild(opt);
    });
  }

  const filterTempo = document.getElementById('filter-tempo');
  if (filterTempo) {
    TEMPOS_LITURGICOS.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t;
      opt.innerText = t;
      filterTempo.appendChild(opt);
    });
  }

  // Populate Add Song Form Selects
  renderMomentoChecklist('input-momento-list', ['Louvor / Adoração']);

  const inputTempo = document.getElementById('input-tempo');
  TEMPOS_LITURGICOS.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.innerText = t;
    inputTempo.appendChild(opt);
  });

  // Populate Picker Tempo Filter
  ensurePickerTempoOptions();

  // Populate Escala Modal Tempo Select
  const escalaTempo = document.getElementById('escala-tempo');
  if (escalaTempo) {
    TEMPOS_LITURGICOS.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t;
      opt.innerText = t;
      escalaTempo.appendChild(opt);
    });
  }

  // Calendário litúrgico automático nos modais de escala
  const escalaDateInput = document.getElementById('escala-date');
  if (escalaDateInput) {
    escalaDateInput.addEventListener('change', updateEscalaLiturgicalSuggestion);
  }

  const duplicateEscalaDateInput = document.getElementById('duplicate-escala-date');
  if (duplicateEscalaDateInput) {
    duplicateEscalaDateInput.addEventListener('change', updateDuplicateLiturgicalSuggestion);
  }

  // Populate Edit Song Form Selects
  renderMomentoChecklist('edit-momento-list', ['Entrada']);

  const editTempo = document.getElementById('edit-tempo');
  if (editTempo) {
    TEMPOS_LITURGICOS.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t;
      opt.innerText = t;
      editTempo.appendChild(opt);
    });
  }

  // Set default form selections
  if (inputTempo) inputTempo.value = "Geral / Qualquer Tempo";

  // Auto-detect when pasting in input-content
  const inputContent = document.getElementById('input-content');
  if (inputContent) {
    inputContent.addEventListener('paste', () => {
      setTimeout(() => {
        autoFillFromPastedContent(inputContent.value);
      }, 50);
    });
    inputContent.addEventListener('blur', () => {
      autoFillFromPastedContent(inputContent.value);
    });
  }

  // Register Service Worker for Offline PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(err => {
      console.log('SW registration note:', err);
    });
  }

  // Setup Turso Status Listener & Trigger Initial Sync
  setupTursoSyncUI();

  // Close Cifra Club key popover when clicking outside or pressing Escape
  document.addEventListener('click', (e) => {
    const popover = document.getElementById('key-popover');
    const btn = document.getElementById('btn-key-picker');
    if (!popover || popover.style.display !== 'block') return;
    if (!popover.contains(e.target) && (!btn || !btn.contains(e.target))) {
      closeKeyPopover();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeKeyPopover();
  });

  // Auto-remove external popups/watermarks (Tiiny) without heavy polling
  watchExternalWatermarks();
});

// ------------------------------------------
// TURSO SYNC UI HELPERS
// ------------------------------------------
function setupTursoSyncUI() {
  if (!window.tursoSync) return;

  const syncBtn = document.getElementById('btn-sync-status');
  const cloudBadge = document.getElementById('cloud-badge');

  function updateStatusDisplay({ status, isOnline, details }) {
    if (!syncBtn) return;
    const textEl = syncBtn.querySelector('.sync-text');

    syncBtn.className = 'sync-status-btn';

    if (!isOnline || status === 'offline') {
      syncBtn.classList.add('offline');
      if (textEl) textEl.innerText = 'Offline';
      if (cloudBadge) {
        cloudBadge.className = 'cloud-badge offline';
        cloudBadge.innerText = 'Offline (modo local)';
      }
    } else if (status === 'syncing') {
      syncBtn.classList.add('syncing');
      if (textEl) textEl.innerText = 'Sincronizando...';
      if (cloudBadge) {
        cloudBadge.className = 'cloud-badge syncing';
        cloudBadge.innerText = 'Sincronizando...';
      }
    } else if (status === 'error') {
      syncBtn.classList.add('error');
      if (textEl) textEl.innerText = 'Offline';
      if (cloudBadge) {
        cloudBadge.className = 'cloud-badge error';
        cloudBadge.innerText = 'Erro ao conectar';
      }
    } else if (status === 'pending') {
      syncBtn.classList.add('syncing');
      if (textEl) textEl.innerText = 'Pendente';
      if (cloudBadge) {
        cloudBadge.className = 'cloud-badge syncing';
        cloudBadge.innerText = 'Alterações aguardando envio';
      }
    } else {
      // Synced / online
      if (textEl) textEl.innerText = 'Sincronizado';
      if (cloudBadge) {
        cloudBadge.className = 'cloud-badge';
        cloudBadge.innerText = 'Conectado (Turso)';
      }
    }
  }

  window.tursoSync.onStatusChange(updateStatusDisplay);

  // Initial check
  if (!navigator.onLine) {
    updateStatusDisplay({ status: 'offline', isOnline: false });
  } else {
    // Initial sync with remote Turso database
    window.tursoSync.sync().then(success => {
      if (success) {
        if (pendingMissaId && escalas.some(e => e.id === pendingMissaId)) {
          activeEscalaId = pendingMissaId;
          localStorage.setItem('cifras_liturgia_active_escala_id', activeEscalaId);
          pendingMissaId = null;
          renderRoteiro();
        }
        if (typeof tryOpenPendingSong === 'function') tryOpenPendingSong();
        console.log('Sincronização com Turso concluída na inicialização.');
      }
    });
  }
}

function triggerManualSync(userTriggered = false) {
  if (!navigator.onLine) {
    showToast('Dispositivo sem internet. Os dados locais estão disponíveis offline!');
    return;
  }
  if (userTriggered) showToast('Conectando ao Turso...');
  window.tursoSync.sync(true).then(success => {
    if (success) {
      showToast('Sincronizado com o Turso com sucesso.');
    } else if (window.tursoSync.hasPending()) {
      showToast('Alterações salvas neste aparelho. Serão enviadas quando a conexão voltar.');
    } else {
      showToast('Não foi possível conectar ao Turso. Usando cópia offline.');
    }
  });
}

async function uploadAllToTurso() {
  if (!canEditContent()) {
    showToast('Faça login como Coordenação ou ADM primeiro.');
    openAuthModal();
    return;
  }
  if (!navigator.onLine) {
    showToast('Você precisa de internet para enviar dados ao Turso.');
    return;
  }
  if (!confirm(`Deseja enviar todas as ${songs.length} músicas e ${escalas.length} celebrações locais para a nuvem do Turso?`)) {
    return;
  }
  showToast('Enviando repertório para o Turso...');
  try {
    await window.tursoSync.bulkUpload(songs, escalas);
    showToast(`${songs.length} músicas e ${escalas.length} celebrações salvas no Turso!`);
  } catch(e) {
    console.error('Erro no upload completo:', e);
    showToast(e.message || 'Erro ao enviar dados para o Turso.');
  }
}

// ------------------------------------------
// AUTHENTICATION & USER ROLES (VIEWER / COORD / ADM)
// ------------------------------------------
let currentAuthUser = null;

function canEditContent() {
  return Boolean(currentAuthUser && (currentAuthUser.role === 'coord' || currentAuthUser.role === 'adm'));
}

function requireEditorAccess() {
  if (checkCoordSessionExpiration()) return false;
  if (canEditContent()) return true;
  showToast('Apenas Coordenação ou ADM pode fazer alterações.');
  return false;
}

function isAdmin() {
  return Boolean(currentAuthUser && currentAuthUser.role === 'adm');
}

function getAuthToken() {
  return localStorage.getItem('cifras_auth_token') || '';
}

function applyAuthState() {
  const role = currentAuthUser ? currentAuthUser.role : 'viewer';
  document.body.setAttribute('data-role', role);

  const authBtn = document.getElementById('btn-auth-status');
  const authLabel = document.getElementById('auth-btn-label');
  if (authBtn && authLabel) {
    if (currentAuthUser) {
      authBtn.classList.add('logged-in');
      const rolePrefix = currentAuthUser.role === 'adm' ? 'ADM' : 'Coord';
      authLabel.innerText = `${rolePrefix}: ${currentAuthUser.name || currentAuthUser.username}`;
      authBtn.title = 'Gerenciar conta ou sair';
    } else {
      authBtn.classList.remove('logged-in');
      authLabel.innerText = 'Entrar';
      authBtn.title = 'Entrar como Coordenação / ADM';
    }
  }

  // Re-render current views to toggle edit buttons cleanly
  if (typeof renderRoteiro === 'function') renderRoteiro();

  if (typeof syncAdmLoginNotificationsState === 'function') {
    syncAdmLoginNotificationsState();
  }
}

function saveAuthSession(user, token, expiresAt) {
  currentAuthUser = user;
  localStorage.setItem('cifras_auth_token', token);
  localStorage.setItem('cifras_auth_user', JSON.stringify(user));
  let expMs = Number(expiresAt || 0);
  if (!expMs && token && token.includes('.')) {
    try {
      let b64 = token.split('.')[0].replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const payload = JSON.parse(atob(b64));
      if (payload && payload.exp) expMs = Number(payload.exp);
    } catch (e) {}
  }
  if (!expMs && user && user.role === 'coord') {
    expMs = Date.now() + 30 * 60 * 1000;
  }
  if (expMs) {
    localStorage.setItem('cifras_auth_exp', String(expMs));
  } else {
    localStorage.removeItem('cifras_auth_exp');
  }
}

function checkCoordSessionExpiration() {
  if (!currentAuthUser || currentAuthUser.role !== 'coord') return false;
  const expMs = Number(localStorage.getItem('cifras_auth_exp') || 0);
  if (expMs && Date.now() > expMs) {
    handleAuthExpired('Sessão de Coordenação expirada (limite de 30 min). Faça login novamente.');
    return true;
  }
  return false;
}

let coordSessionCheckTimer = null;

function initAuthSession() {
  const savedUser = localStorage.getItem('cifras_auth_user');
  const token = getAuthToken();
  if (savedUser && token) {
    try {
      currentAuthUser = JSON.parse(savedUser);
    } catch (e) {
      currentAuthUser = null;
    }
  } else {
    currentAuthUser = null;
  }

  if (checkCoordSessionExpiration()) {
    return;
  }

  applyAuthState();

  if (!coordSessionCheckTimer) {
    coordSessionCheckTimer = setInterval(() => {
      checkCoordSessionExpiration();
    }, 15000);
  }

  // Validate token silently with server when online
  if (token && navigator.onLine) {
    fetch('./api/auth', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(async res => {
        const ct = res.headers.get('content-type') || '';
        if (!ct.includes('application/json')) return;
        const data = await res.json();
        if (res.ok && data.authenticated && data.user) {
          saveAuthSession(data.user, token, data.expiresAt);
          applyAuthState();
        } else if (res.status === 401 || res.status === 403) {
          handleAuthExpired();
        }
      })
      .catch(() => {});
  }
}

window.handleAuthExpired = function(customMsg) {
  currentAuthUser = null;
  localStorage.removeItem('cifras_auth_token');
  localStorage.removeItem('cifras_auth_user');
  localStorage.removeItem('cifras_auth_exp');
  applyAuthState();
  switchTab('songs');
  showToast(customMsg || 'Sessão encerrada. Faça login novamente se precisar editar.');
};

function openAuthModal() {
  const titleEl = document.getElementById('modal-auth-title');
  const loginForm = document.getElementById('form-login');
  const accountPanel = document.getElementById('auth-account-panel');
  const errEl = document.getElementById('login-error-msg');
  if (errEl) errEl.style.display = 'none';

  if (currentAuthUser) {
    if (titleEl) titleEl.innerText = 'Minha Conta';
    if (loginForm) loginForm.style.display = 'none';
    if (accountPanel) accountPanel.style.display = 'block';
    const nameEl = document.getElementById('account-user-name');
    const metaEl = document.getElementById('account-user-meta');
    if (nameEl) nameEl.innerText = currentAuthUser.name || currentAuthUser.username;
    if (metaEl) {
      const roleDesc = currentAuthUser.role === 'adm' ? 'Administrador (Acesso Total)' : 'Coordenação (Missas e Cifras)';
      metaEl.innerText = `Login: ${currentAuthUser.username} • ${roleDesc}`;
    }
    const coordForm = document.getElementById('form-coord-change-pw');
    if (coordForm) coordForm.reset();
  } else {
    if (titleEl) titleEl.innerText = 'Acesso Coordenação / ADM';
    if (loginForm) {
      loginForm.style.display = 'block';
      loginForm.reset();
    }
    if (accountPanel) accountPanel.style.display = 'none';
  }

  document.getElementById('modal-auth').style.display = 'flex';
  recordModalOpen('modal-auth');
}

async function submitLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error-msg');
  const btn = document.getElementById('btn-submit-login');

  if (!navigator.onLine) {
    if (errEl) {
      errEl.innerText = 'Conecte-se à internet para fazer login.';
      errEl.style.display = 'block';
    }
    return;
  }

  if (errEl) errEl.style.display = 'none';
  if (btn) {
    btn.disabled = true;
    btn.innerText = 'Entrando...';
  }

  try {
    const res = await fetch('./api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', username, password })
    });
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) {
      throw new Error('Servidor de login disponível ao acessar pelo link da Vercel.');
    }
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Usuário ou senha inválidos.');
    }

    saveAuthSession(data.user, data.token, data.expiresAt);
    applyAuthState();
    closeModal('modal-auth');
    const welcomeExtra = data.user.role === 'coord' ? ' (sessão de 30 min)' : '';
    showToast(`Bem-vindo(a), ${data.user.name || data.user.username}!${welcomeExtra}`);
  } catch (err) {
    if (errEl) {
      errEl.innerText = err.message || 'Falha ao entrar.';
      errEl.style.display = 'block';
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = 'Entrar';
    }
  }
}

function logoutUser() {
  currentAuthUser = null;
  localStorage.removeItem('cifras_auth_token');
  localStorage.removeItem('cifras_auth_user');
  localStorage.removeItem('cifras_auth_exp');
  applyAuthState();
  closeModal('modal-auth');
  switchTab('songs');
  showToast('Você voltou para o Modo Músico (visualização).');
}

async function submitCoordPasswordChange(e) {
  e.preventDefault();
  const currentPassword = document.getElementById('coord-curr-pw').value;
  const newPassword = document.getElementById('coord-new-pw').value;

  try {
    const res = await fetch('./api/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ action: 'changeOwnCredentials', currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao atualizar senha.');
    }
    saveAuthSession(data.user, data.token, data.expiresAt);
    document.getElementById('form-coord-change-pw').reset();
    closeModal('modal-auth');
    showToast('Senha alterada com sucesso!');
  } catch (err) {
    showToast(err.message || 'Erro ao trocar senha.');
  }
}

function populateOwnAccountForm() {
  if (!currentAuthUser) return;
  const nameEl = document.getElementById('own-name');
  const userEl = document.getElementById('own-username');
  if (nameEl) nameEl.value = currentAuthUser.name || '';
  if (userEl) userEl.value = currentAuthUser.username || '';
}

async function submitOwnCredentials(e) {
  e.preventDefault();
  if (!isAdmin()) return;

  const newName = document.getElementById('own-name').value.trim();
  const newUsername = document.getElementById('own-username').value.trim();
  const currentPassword = document.getElementById('own-current-password').value;
  const newPassword = document.getElementById('own-new-password').value;

  try {
    const res = await fetch('./api/auth', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({
        action: 'changeOwnCredentials',
        currentPassword,
        newPassword: newPassword || undefined,
        newUsername,
        newName
      })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao salvar dados.');
    }

    currentAuthUser = data.user;
    localStorage.setItem('cifras_auth_token', data.token);
    localStorage.setItem('cifras_auth_user', JSON.stringify(data.user));
    applyAuthState();
    document.getElementById('own-current-password').value = '';
    document.getElementById('own-new-password').value = '';
    loadUsersList();
    showToast('Dados do ADM atualizados com sucesso!');
  } catch (err) {
    showToast(err.message || 'Erro ao atualizar dados.');
  }
}

async function loadUsersList() {
  const container = document.getElementById('users-list-container');
  if (!container || !isAdmin()) return;

  if (!navigator.onLine) {
    container.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">Conecte-se à internet para gerenciar usuários.</p>';
    return;
  }

  container.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">Carregando usuários...</p>';
  try {
    const res = await fetch('./api/users', {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao buscar usuários.');
    }

    const users = data.users || [];
    if (users.length === 0) {
      container.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">Nenhum usuário encontrado.</p>';
      return;
    }

    container.innerHTML = users.map(u => {
      const isSelf = currentAuthUser && u.id === currentAuthUser.id;
      const roleLabel = u.role === 'adm' ? 'ADM' : 'Coordenação';
      return `
        <div class="user-row-card">
          <div>
            <div style="font-weight:700; font-size:0.95rem;">
              ${escapeHtml(u.name || u.username)}
              ${isSelf ? '<span style="font-size:0.72rem; color:var(--text-main); font-weight:600; margin-left:0.35rem;">(Você)</span>' : ''}
            </div>
            <div style="font-size:0.78rem; color:var(--text-muted); display:flex; gap:0.45rem; flex-wrap:wrap; margin-top:0.2rem; align-items:center;">
              <span>Login: <b>${escapeHtml(u.username)}</b></span>
              <span class="badge badge-momento">${roleLabel}</span>
              <span class="badge" style="${u.active ? 'background:rgba(34,197,94,0.12);color:#22c55e;border:1px solid rgba(34,197,94,0.3);' : 'background:rgba(239,68,68,0.12);color:#ef4444;border:1px solid rgba(239,68,68,0.3);'}">
                ${u.active ? 'Ativo' : 'Desativado'}
              </span>
            </div>
          </div>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <button type="button" class="control-btn" onclick="viewUserCredentials(${jsArg(u.id)})">Ver Dados</button>
            <button type="button" class="control-btn" onclick="openResetUserPasswordModal(${jsArg(u.id)}, ${jsArg(u.username)})">Nova Senha</button>
            ${!isSelf ? `
              <button type="button" class="control-btn" onclick="toggleUserActive(${jsArg(u.id)}, ${u.active})">${u.active ? 'Desativar' : 'Ativar'}</button>
              <button type="button" class="control-btn" style="color:var(--danger);" onclick="deleteUserAccount(${jsArg(u.id)}, ${jsArg(u.username)})">Excluir</button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  } catch (err) {
    container.innerHTML = `<p style="color:var(--danger); font-size:0.85rem;">${escapeHtml(err.message)}</p>`;
  }
}

async function submitCreateUser(e) {
  e.preventDefault();
  if (!isAdmin()) return;

  const name = document.getElementById('new-user-name').value.trim();
  const username = document.getElementById('new-user-username').value.trim();
  const password = document.getElementById('new-user-password').value;
  const role = document.getElementById('new-user-role').value;

  try {
    const res = await fetch('./api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ name, username, password, role })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao criar usuário.');
    }

    document.getElementById('form-create-user').reset();
    loadUsersList();
    showToast(`Usuário "${data.user.username}" criado com sucesso!`);
  } catch (err) {
    showToast(err.message || 'Erro ao criar usuário.');
  }
}

async function toggleUserActive(id, currentActive) {
  if (!isAdmin()) return;
  try {
    const res = await fetch('./api/users', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ id, active: !currentActive })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao atualizar usuário.');
    }
    loadUsersList();
    showToast(!currentActive ? 'Usuário ativado!' : 'Usuário desativado.');
  } catch (err) {
    showToast(err.message || 'Erro ao alterar status.');
  }
}

let lastRevealedCredentials = null;

async function viewUserCredentials(id) {
  if (!isAdmin()) return;
  const bodyEl = document.getElementById('view-user-data-body');
  if (!bodyEl) return;

  bodyEl.innerHTML = '<p style="color:var(--text-muted); font-size:0.86rem;">Carregando dados...</p>';
  document.getElementById('modal-view-user-data').style.display = 'flex';
  recordModalOpen('modal-view-user-data');

  try {
    const res = await fetch(`./api/users?id=${encodeURIComponent(id)}&reveal=1`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.user) {
      throw new Error(data.error || 'Erro ao carregar dados do usuário.');
    }

    const u = data.user;
    lastRevealedCredentials = u;
    const roleLabel = u.role === 'adm' ? 'Administrador (ADM)' : 'Coordenação';

    bodyEl.innerHTML = `
      <div style="background:var(--bg-input); border:1px solid var(--border-color); border-radius:10px; padding:0.9rem; display:flex; flex-direction:column; gap:0.55rem;">
        <div>
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">NOME / PERFIL</div>
          <div style="font-weight:700; font-size:0.95rem;">${escapeHtml(u.name || u.username)} <span class="badge badge-momento" style="margin-left:0.3rem;">${roleLabel}</span></div>
        </div>
        <div>
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">LOGIN (USUÁRIO)</div>
          <div style="font-family:monospace; font-size:1rem; font-weight:700; color:var(--text-main);">${escapeHtml(u.username)}</div>
        </div>
        <div>
          <div style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">SENHA</div>
          ${u.password
            ? `<div style="font-family:monospace; font-size:1rem; font-weight:700; color:var(--text-main);">${escapeHtml(u.password)}</div>`
            : `<div style="font-size:0.82rem; color:var(--text-muted); font-style:italic;">Senha anterior a esta atualização (protegida). Use "Nova Senha" para definir uma nova visível aqui.</div>`
          }
        </div>
      </div>
      <div style="display:flex; justify-content:flex-end; gap:0.5rem; flex-wrap:wrap;">
        ${u.password ? `<button type="button" class="btn-primary" onclick="copyRevealedUserCredentials()">Copiar Login e Senha</button>` : ''}
        <button type="button" class="btn-secondary" onclick="closeModal('modal-view-user-data')">Fechar</button>
      </div>
    `;
  } catch (err) {
    bodyEl.innerHTML = `<p style="color:var(--danger); font-size:0.85rem;">${escapeHtml(err.message)}</p>`;
  }
}

function copyRevealedUserCredentials() {
  if (!lastRevealedCredentials) return;
  const u = lastRevealedCredentials;
  const text = `Acesso Pastoral da Música (${u.role === 'adm' ? 'ADM' : 'Coordenação'})\nSite: ${window.location.origin}\nUsuário: ${u.username}\nSenha: ${u.password || ''}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
    showToast('Login e senha copiados!');
  } else {
    alert(text);
  }
}

function openResetUserPasswordModal(id, username) {
  document.getElementById('reset-pw-user-id').value = id;
  document.getElementById('reset-pw-user-label').innerText = `Definir nova senha para: ${username}`;
  document.getElementById('reset-pw-new-value').value = '';
  document.getElementById('modal-reset-user-pw').style.display = 'flex';
  recordModalOpen('modal-reset-user-pw');
}

async function submitResetUserPassword(e) {
  e.preventDefault();
  if (!isAdmin()) return;
  const id = document.getElementById('reset-pw-user-id').value;
  const newPassword = document.getElementById('reset-pw-new-value').value;

  try {
    const res = await fetch('./api/users', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ id, newPassword })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao redefinir senha.');
    }
    closeModal('modal-reset-user-pw');
    showToast('Senha redefinida com sucesso!');
  } catch (err) {
    showToast(err.message || 'Erro ao redefinir senha.');
  }
}

async function deleteUserAccount(id, username) {
  if (!isAdmin()) return;
  if (!confirm(`Tem certeza que deseja excluir o usuário "${username}"?`)) return;

  try {
    const res = await fetch(`./api/users?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao excluir usuário.');
    }
    loadUsersList();
    showToast(`Usuário "${username}" excluído.`);
  } catch (err) {
    showToast(err.message || 'Erro ao excluir usuário.');
  }
}

// ------------------------------------------
// ADM LOGIN NOTIFICATIONS
// ------------------------------------------
const ADM_LAST_SEEN_LOGIN_KEY = 'cifras_adm_last_seen_login_at';
let cachedLoginLogs = [];
let lastToastedLoginId = null;
let admLoginPollTimer = null;

function formatLoginDateTime(ts) {
  const d = new Date(Number(ts) || Date.now());
  const dateStr = d.toLocaleDateString('pt-BR');
  const timeStr = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  return { dateStr, timeStr };
}

function getAdmLastSeenLoginAt() {
  return Number(localStorage.getItem(ADM_LAST_SEEN_LOGIN_KEY) || 0);
}

function updateAdmLoginBadge(logs) {
  const badge = document.getElementById('adm-login-badge');
  if (!badge) return;
  if (!isAdmin() || !Array.isArray(logs)) {
    badge.style.display = 'none';
    return;
  }
  const lastSeen = getAdmLastSeenLoginAt();
  const unreadCount = logs.filter(l => Number(l.logged_at) > lastSeen).length;
  if (unreadCount > 0) {
    badge.innerText = unreadCount > 99 ? '99+' : String(unreadCount);
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

function renderLoginLogs(logs) {
  const container = document.getElementById('login-logs-container');
  if (!container) return;

  if (!Array.isArray(logs) || logs.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">Nenhum registro de acesso encontrado ainda.</p>';
    return;
  }

  const lastSeen = getAdmLastSeenLoginAt();
  container.innerHTML = logs.map(log => {
    const { dateStr, timeStr } = formatLoginDateTime(log.logged_at);
    const isNew = Number(log.logged_at) > lastSeen;
    const roleLabel = log.role === 'adm' ? 'ADM' : 'Coordenação';
    return `
      <div class="login-log-item ${isNew ? 'is-new' : ''}">
        <div>
          <div style="font-weight:700; font-size:0.92rem; display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
            <span>${escapeHtml(log.name || log.username)}</span>
            <span style="font-size:0.78rem; color:var(--text-muted); font-weight:500;">(@${escapeHtml(log.username)})</span>
            <span class="badge badge-momento">${roleLabel}</span>
            ${isNew ? '<span class="badge" style="background:rgba(34,197,94,0.18); color:#22c55e; border:1px solid rgba(34,197,94,0.4);">Novo</span>' : ''}
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.2rem;">
            Data: <b>${dateStr}</b> • Horário: <b>${timeStr}</b>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

async function loadLoginLogs(showToastNotice = false) {
  if (!isAdmin()) return;
  const container = document.getElementById('login-logs-container');

  if (!navigator.onLine) {
    if (container && cachedLoginLogs.length === 0) {
      container.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">Conecte-se à internet para ver as notificações de acesso.</p>';
    }
    return;
  }

  try {
    const res = await fetch('./api/users?logs=1', {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) return;
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao carregar notificações de acesso.');
    }

    cachedLoginLogs = data.logs || [];
    updateAdmLoginBadge(cachedLoginLogs);
    renderLoginLogs(cachedLoginLogs);

    if (showToastNotice) {
      const lastSeen = getAdmLastSeenLoginAt();
      const unread = cachedLoginLogs.filter(l => Number(l.logged_at) > lastSeen);
      if (unread.length > 0 && unread[0].id !== lastToastedLoginId) {
        const latest = unread[0];
        lastToastedLoginId = latest.id;
        const { dateStr, timeStr } = formatLoginDateTime(latest.logged_at);
        const extra = unread.length > 1 ? ` (+${unread.length - 1})` : '';
        showToast(`Novo login: ${latest.name || latest.username} (${latest.username}) em ${dateStr} às ${timeStr}${extra}`);
      }
    }
  } catch (err) {
    if (container) {
      container.innerHTML = `<p style="color:var(--danger); font-size:0.85rem;">${escapeHtml(err.message)}</p>`;
    }
  }
}

function markLoginLogsAsRead() {
  if (!isAdmin()) return;
  const latestTs = cachedLoginLogs.length > 0
    ? Math.max(Date.now(), Number(cachedLoginLogs[0].logged_at || 0))
    : Date.now();
  localStorage.setItem(ADM_LAST_SEEN_LOGIN_KEY, String(latestTs));
  updateAdmLoginBadge(cachedLoginLogs);
  renderLoginLogs(cachedLoginLogs);
  showToast('Notificações de acesso marcadas como lidas.');
}

async function clearLoginLogs() {
  if (!isAdmin()) return;
  if (!confirm('Deseja limpar todo o histórico de notificações de acesso?')) return;

  try {
    const res = await fetch('./api/users?logs=1', {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Erro ao limpar notificações.');
    }
    cachedLoginLogs = [];
    localStorage.setItem(ADM_LAST_SEEN_LOGIN_KEY, String(Date.now()));
    updateAdmLoginBadge([]);
    renderLoginLogs([]);
    showToast('Histórico de notificações limpo.');
  } catch (err) {
    showToast(err.message || 'Erro ao limpar notificações.');
  }
}

function syncAdmLoginNotificationsState() {
  if (isAdmin()) {
    loadLoginLogs(true);
    initAdmPushUI();
    if (!admLoginPollTimer) {
      admLoginPollTimer = setInterval(() => {
        if (isAdmin() && document.visibilityState === 'visible') {
          loadLoginLogs(true);
        }
      }, 60000);
    }
  } else {
    cachedLoginLogs = [];
    lastToastedLoginId = null;
    updateAdmLoginBadge([]);
    if (admLoginPollTimer) {
      clearInterval(admLoginPollTimer);
      admLoginPollTimer = null;
    }
  }
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

async function initAdmPushUI() {
  if (!isAdmin()) return;
  const btn = document.getElementById('btn-adm-push-toggle');
  const statusEl = document.getElementById('adm-push-status');
  if (!btn || !statusEl) return;

  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
    btn.style.display = 'none';
    statusEl.innerText = 'Push nativo não suportado neste navegador. No iPhone, adicione o app à Tela de Início primeiro.';
    return;
  }

  btn.style.display = 'inline-flex';
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub && Notification.permission === 'granted') {
      btn.innerText = 'Desativar Push no Celular';
      btn.classList.remove('btn-primary');
      btn.classList.add('control-btn');
      statusEl.innerText = 'Push ativo neste aparelho: você receberá notificação com o ícone do app mesmo fechado.';
    } else if (Notification.permission === 'denied') {
      btn.innerText = 'Notificações Bloqueadas';
      btn.disabled = true;
      statusEl.innerText = 'As notificações estão bloqueadas nas configurações do navegador para este site.';
    } else {
      btn.innerText = 'Ativar Push no Celular';
      btn.disabled = false;
      btn.classList.add('btn-primary');
      btn.classList.remove('control-btn');
      statusEl.innerText = 'Ative para receber notificações de login na barra do celular (estilo WhatsApp).';
    }
  } catch (err) {
    statusEl.innerText = 'Abra pelo link online (HTTPS) para ativar o Push no celular.';
  }
}

async function toggleAdmPushNotifications() {
  if (!isAdmin()) return;
  const btn = document.getElementById('btn-adm-push-toggle');
  if (!navigator.onLine) {
    showToast('Conecte-se à internet para configurar notificações push.');
    return;
  }

  if (btn) btn.disabled = true;
  try {
    const reg = await navigator.serviceWorker.ready;
    const existing = await reg.pushManager.getSubscription();

    if (existing) {
      await fetch('./api/push', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify({ endpoint: existing.endpoint })
      }).catch(() => {});
      await existing.unsubscribe();
      showToast('Notificações push desativadas neste aparelho.');
      await initAdmPushUI();
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      showToast('Permissão de notificação negada no navegador.');
      await initAdmPushUI();
      return;
    }

    const keyRes = await fetch('./api/push', {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    const keyData = await keyRes.json();
    if (!keyRes.ok || !keyData.ok || !keyData.publicKey) {
      throw new Error(keyData.error || 'Não foi possível obter a chave de push.');
    }

    const subscription = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(keyData.publicKey)
    });

    const saveRes = await fetch('./api/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ subscription })
    });
    const saveData = await saveRes.json();
    if (!saveRes.ok || !saveData.ok) {
      throw new Error(saveData.error || 'Erro ao salvar inscrição push.');
    }

    showToast('Push ativado! Você receberá notificações de login neste aparelho.');
    await initAdmPushUI();
  } catch (err) {
    showToast(err.message || 'Erro ao configurar push.');
    await initAdmPushUI();
  } finally {
    if (btn && Notification.permission !== 'denied') btn.disabled = false;
  }
}
