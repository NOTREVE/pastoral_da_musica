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
        "instrument": "Violino (Dó)",
        "url": "./partitura-exemplo-violino.svg",
        "fileName": "partitura-exemplo-violino.svg"
      },
      {
        "instrument": "Sax Alto (Mib)",
        "url": "./partitura-exemplo-sax.svg",
        "fileName": "partitura-exemplo-sax.svg"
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
        "instrument": "Prévia (p. 1)",
        "url": "./partituras/alegres-vamos-a-casa-do-pai-p1.svg",
        "fileName": "alegres-vamos-a-casa-do-pai-p1.svg"
      },
      {
        "instrument": "Prévia (p. 2)",
        "url": "./partituras/alegres-vamos-a-casa-do-pai-p2.svg",
        "fileName": "alegres-vamos-a-casa-do-pai-p2.svg"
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
    "artist": "JMJ Rio 2013",
    "originalKey": "Bm",
    "currentKey": "Bm",
    "momentoMissa": "Ato Penitencial",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "70",
    "capo": "Sem capotraste",
    "notes": "Ato Penitencial solene",
    "content": "Tom: Bm\n\n[Intro] Bm  G  Bm  G\n\nBm        A         G\nSenhor, que viestes salvar\nBm        A         F#\nOs corações arrependidos\n\n[Refrão 1]\nD         A\nKyrie eleison,\nF#7       Bm7\nEleison, eleison\nE         A\nEleison!\nD         A\nKyrie eleison,\nF#        Bm7\nEleison, eleison\nE         A\nEleison!\n\nBm        A         G\nÓ, Cristo, que viestes chamar\nBm        A         F#\nOs pecadores humilhados\n\n[Refrão 2]\nD         A\nChriste eleison,\nF#7       Bm\nEleison, eleison\nE         A\nEleison!\nD         A\nChriste eleison,\nF#7       Bm\nEleison, eleison\nE         A\nEleison!\n\nBm          A         G\nSenhor, que intercedeis por nós\nBm          A            F#\nJunto a Deus Pai que nos perdoa\n\n[Refrão 3]\nD         A\nKyrie eleison,\nF#7       Bm\nEleison, eleison\nE         A\nEleison!\nD         A\nKyrie eleison,\nF#        Bm\nEleison, eleison\nE         A    Bm\nEleison!",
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
    "artist": "Litúrgico",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Ato Penitencial",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "72",
    "capo": "Sem capotraste",
    "notes": "Ato penitencial tradicional",
    "content": "Tom: D\n\n[Intro] D  A  Bm  G  A  D\n\nD                 A      Bm\nSenhor que vieste salvar\n     G        Em       A4  A\nOs corações arrependidos:\nD         Bm     G  A  D   A\nPiedade, piedade de nós!\n\nD                  A      Bm\nÓ Cristo que vieste chamar\n     G         Em       A4  A\nOs pecadores tão humilhados:\nD         Bm     G  A  D   A\nPiedade, piedade de nós!\n\nD                     A       Bm\nSenhor que intercedeis por nós\n       G           Em        A4  A\nJunto ao Pai que nos perdoa:\nD         Bm     G  A  D\nPiedade, piedade de nós!"
  },
  {
    "id": "ejc-5",
    "title": "Glória, Anjos no Céu",
    "artist": "André Zamur",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Glória",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "95",
    "capo": "Sem capotraste",
    "notes": "Hino de Louvor festivo",
    "content": "Tom: G\n\n[Intro] G  Em  C  D  G\n\n[Refrão]\nG     Em    Bm\nGlória, glória, anjos no céu\nC         G         D7\nCantam, todos, seu amor!\nG     Em    Bm\nE, na terra, homens de paz:\nC       D7      G\n\"Deus merece o louvor!\"\n\nB7    Em\n1. Deus e Pai, nós vos louvamos,\nA      D7\nAdoramos, bendizemos\nC     Cm    G       Em\nDamos glória ao vosso nome,\nA       D7\nVossos dons agradecemos!\n\nB7    Em\n2. Senhor nosso, Jesus Cristo,\nA      D7\nUnigênito do Pai\nC     Cm    G       Em\nVós, de Deus, Cordeiro Santo,\nA       D7\nNossas culpas perdoai!\n\nB7    Em\n3. Vós, que estais junto do Pai,\nA      D7\nComo nosso intercessor\nC     Cm    G       Em\nAcolhei nossos pedidos,\nA       D7\nAtendei nosso clamor!\n\nB7    Em\n4. Vós, somente, sois o Santo,\nA      D7\nO Altíssimo, o Senhor\nC     Cm    G       Em\nCom o Espírito Divino,\nA       D7\nDe Deus Pai no esplendor!"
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
    "content": "Tom: C\n\n[Intro] C  F  Am  G\n\n[Refrão]\nC         F           C     G\nAleluia, aleluia, aleluia!\nAm        Dm   C/E    G     C\nAleluia, aleluia!\n\nF             C\nTua palavra é como fogo\nDm            C\nQue faz arder o coração\nA#        F         G4  G\nTraz a verdade e ilumina a nossa vida!\n\nF             C\nTua palavra é como fogo\nDm            C\nQue faz arder o coração\nA#        F         G4  G\nTraz a verdade e ilumina a nossa vida!\n\n[Refrão]\nC         F           C     G\nAleluia, aleluia, aleluia!\nAm        Dm   C/E    G     C\nAleluia, aleluia!"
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
    "content": "Tom: D\n\n[Intro] D  A  G  A  D\n\nD           A             Bm\nA nós descei, divina luz!\nG           Em            A\nA nós descei, divina luz!\nD           A             Bm\nEm nossas almas acendei\nG        A               D   A\nO amor, o amor de Jesus!\n\nD             A             Bm\nVinde, Santo Espírito, e enviai\nG        Em             A\nDo céu um raio de vossa luz!\nD           A             Bm\nVinde, Pai dos pobres, dai aos corações\nG          A             D\nVossos dons da salvação!"
  },
  {
    "id": "ejc-8",
    "title": "Aleluia, a Minh'alma Abrirei",
    "artist": "Litúrgico",
    "originalKey": "D",
    "currentKey": "D",
    "momentoMissa": "Aclamação ao Evangelho",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "90",
    "capo": "Sem capotraste",
    "notes": "Aleluia tradicional",
    "content": "Tom: D\n\n[Intro] D  G  A  D\n\nD       G          A     D\nAleluia, aleluia, aleluia!\nBm      Em         A     D\nAleluia, aleluia, aleluia!\n\nD         G         D\nA minh'alma abrirei,\nBm        Em        A\nTua palavra ouvirei\nD         G          D\nE meu coração vai se alegrar\nBm          A         D\nAo ver Tua luz brilhar!"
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
    "content": "Tom: D\n\n[Intro] D  A  G  A  D\n\nD       G       A      D\nAleluia, aleluia, aleluia!\nBm      Em      A      D\nAleluia, aleluia, aleluia!\n\nD               A            Bm\nVai falar no Evangelho Jesus Cristo, nosso irmão\nG               Em           A\nPrepara, meu irmão, tua mente e o coração\nD               A            Bm\nA palavra de Deus é a luz do meu caminhar\nG               A            D\nTua mensagem de vida eu quero escutar!"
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
    "content": "Tom: A\n\n[Intro] A  E/G#  F#m  D  E\n\nA       E/G# F#m A     E/G# F#m\nDaqui do meu lugar, eu olho o teu altar\nD           E     A       E/G# F#m E A\nE fico a imaginar aquele pão, aquela refeição\nA        E/G# F#m A            E/G# F#m\nPartiste aquele pão e o deste aos teus irmãos\nD          E     A        E/G# F#m E\nCriaste a religião do pão do céu, do pão que vem do céu\n\n[Refrão 1]\nA                D           A\nSomos a igreja do pão\nD            A                 E/G# A\nDo pão repartido e do abraço e da paz!\nA                D           A\nSomos a igreja do pão\nD            A                 E/G# A\nDo pão repartido e do abraço e da paz!\n\nA       E/G# F#m A     E/G# F#m\nDaqui do meu lugar, eu olho o teu altar\nD           E     A       E/G# F#m E A\nE fico a imaginar aquela paz, aquela comunhão\nA          E/G# F#m A            E/G# F#m\nViveste aquela paz, e a deste aos teus irmãos\nD         E    A       E/G# F#m E\nCriaste a religião do pão da paz, da paz que vem do céu\n\n[Refrão 2]\nA               D           A\nSomos a igreja da paz\nD              A                 E/G# A\nDa paz partilhada e do abraço e do pão!\nA               D           A\nSomos a igreja da paz\nD              A                 E/G# A\nDa paz partilhada e do abraço e do pão!"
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
    "content": "Tom: Em\n\n[Intro] Em  C  G  B7\n        Em  C  G  D\n\nEm           C\nMão na terra e o coração\nG              B7\nAlém deste céu\nEm           C\nE a semente que brota é\nG                D\nUm germe de eternidade\nEm         C/E    G/D\nVai brotando, crescendo, esperando\nEm         C/E    G/D     D\nÉ a vida que vem despontar\nC            G/B    Am   Am/G     D\nEste trigo maduro, a colheita o recolherá\n\n[Refrão]\nG         A7       C\nEstar em tuas mãos, ó Pai,\n          G     D/F#\nE a vida ofertar\nEm7       D        C\nNo pão e no vinho a Ti,\n          Am  D   D7\nE o céu se abrirá\nG         A7       C\nEstar em tuas mãos, Senhor,\n          G     D/F#\nE a vida entregar\nEm7                 C\nA minha oblação em Ti\n          Am    D7\nSe perderá... frutificará!\n\nEm           C\nDa videira a flor não restará,\nG            B7\nPassará\nEm           C\nE o fruto da terra surgirá,\nG         D\nBrotará\nEm         C/E    G/D\nPela força do vento, da chuva\nEm         C/E    G/D        D\nE do sol que traz vida e calor\nC            G/B    Am   Am/G     D\nCada dia, crescendo e aprendendo a recomeçar"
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
    "content": "Tom: G\n\n[Intro] G  D  C  D  G\n\n[Refrão]\nG                 C           G\nA mesa santa que preparamos,\n                 C         D\nMãos estendidas para ofertar:\nG               C          G\nPão e vinho, vida e louvor,\n           D7          G\nTudo Te damos, ó Senhor!\n\nG            Em          C        D\n1. Bendito sejais, Senhor Deus do universo,\nG            Em          C           D\nPelo pão que nós recebemos de Tua bondade.\nC            D         Bm       Em\nFruto da terra e do trabalho humano,\nAm          D7           G\nQue agora se torna pão da vida!\n\nG            Em          C        D\n2. Bendito sejais, Senhor Deus do universo,\nG            Em          C           D\nPelo vinho que recebemos de Tua bondade.\nC            D         Bm       Em\nFruto da videira e do trabalho humano,\nAm          D7           G\nQue agora se torna vinho da salvação!"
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
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC           G/B            Am\nUma noite de suor sobre o barco em alto mar,\nF            Dm          G\nO céu tão escuro, a rede vazia está.\nC           G/B            Am\nMas a voz que te chama outro mar te ensinará,\nF            G            C   C7\nE sobre a Tua palavra a rede se lançará!\n\n[Refrão]\nF        G        Em        Am\nDoa a tua vida como Maria aos pés da cruz,\nDm       G        C        C7\nE serás servo de cada homem, servo por amor,\nF        G        Em        Am\nSacerdote da humanidade,\nDm       G        C\nServo por amor, sacerdote da humanidade!\n\nC           G/B            Am\nAvançavas no silêncio, esperando contra a dor,\nF            Dm          G\nQue a semente caída na terra frutifique em amor.\nC           G/B            Am\nE agora o teu trigo maduro nas espigas do altar\nF            G            C   C7\nÉ o dom que o Senhor preparou para nos alimentar!"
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
    "content": "Tom: C\n\n[Intro] C  G  Am  F  G  C\n\nC          G         Am\nSanto, Santo, Santo é o Senhor,\nF          Dm         G\nSenhor Deus do universo!\nC          G         Am\nO céu e a terra proclamam\nF          G         C   C7\nProclamam a vossa glória!\n\n[Refrão]\nF         G       Em    Am\nHosana, hosana, hosana!\nDm        G       C    C7\nHosana nas alturas!\nF         G       Em    Am\nHosana, hosana, hosana!\nDm        G       C\nHosana nas alturas!\n\nC          G          Am\nBendito o que vem em nome,\nF          Dm         G\nEm nome do Senhor!\nF         G       Em    Am\nHosana, hosana, hosana!\nDm        G       C\nHosana nas alturas!"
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
    "content": "Tom: Dm\n\n[Intro] Dm  Bb  Gm  Dm\n\nDm          Bb          Gm\nSanto, Santo, Santo, Senhor,\n                 Dm\nDeus do Universo!\n             Bb\nCéus e terras proclamam,\n             Gm       C7\nA vossa glória!\n\n[Refrão]\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7          Dm\nHosana nas alturas!\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7          Dm\nHosana nas alturas!\n\nDm          Bb          Gm\nBendito aquele que vem,\n                     Dm\nEm nome do Senhor!\n             Bb\nCéus e terras proclamam,\n             Gm       C7\nVosso louvor!\n\n[Refrão Final]\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7          Dm\nHosana nas alturas!\nBb      C7      F   Dm  Bb\nHosana, Hosana, ô, ô, ô,\n        C7           Dm\nHosana, Santo é o Senhor!"
  },
  {
    "id": "ejc-16",
    "title": "Cordeiro Shalom",
    "artist": "Comunidade Shalom",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Cordeiro de Deus",
    "tempoLiturgico": "Tempo Comum",
    "bpm": "65",
    "capo": "Sem capotraste",
    "notes": "Fração do pão",
    "content": "Tom: G\n\n[Intro] G  Bm7  C9  D4  D\n        G  Bm7  C9  D4  D\n\nG        Bm7                  C9\nCordeiro de Deus que tirais o pecado do mundo,\nD4       D\nTende piedade!\nG        Bm7                  C9\nCordeiro de Deus que tirais o pecado do mundo,\nD        D#º\nTende piedade!\nEm       Bm                   C      D\nCordeiro de Deus que tirais o pecado do mundo...\n\n[Refrão]\nG    D/F#  C9  D\nDai-nos a paz, dai-nos a paz,\nEbº  Em    Bm    C9    Cm    G\nDai-nos a vossa paz, dai-nos a paz!"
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
    "content": "Tom: Bb\n\n[Intro] Bb  Dm  Gm  Eb  F  Bb\n\nBb   Dm   Gm   Dm\n1. Esta é a ceia do Pai, vinde todos,\nEb         Bb     F    F7\nTomai o alimento eterno.\nBb   Dm   Gm   Dm\nHoje desejo saciar vossa fome de\nEb         Bb    F     Bb\nPaz, acolhei-me no coração!\n\n[Refrão]\nEb           F     D           Gm\nAonde iremos nós? Aonde iremos nós?\nCm    F       Bb\nTu tens palavras de vida e amor!\nEb           F     D           Gm\nAonde iremos nós? Somos todos teus!\nCm    F              Bb\nTu és o verdadeiro Santo de Deus!\n\nBb   Dm   Gm\n2. Toda a verdade falei, feito\nDm   Eb         Bb       F   F7\nPão eu deixei o meu corpo na mesa.\nBb   Dm   Gm   Dm\nHoje desejo estar outra vez entre\nEb         Bb    F     Bb\nVós, acolhei-me no coração!\n\nBb   Dm   Gm   Dm\n3. Meu sangue deixei ficar feito\nEb         Bb          F    F7\nVinho no altar, quem beber tem a vida.\nBb   Dm   Gm   Dm\nHoje desejo unir todos vós, vinde a\nEb         Bb    F     Bb\nMim, acolhei-me no coração!"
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
    "content": "Tom: A\n\n[Intro] A  F#m  Bm  E7  A\n\nA                    F#m\nVejam, eu andei pelas vilas,\nBm                   E\nApontei as saídas como o Pai me pediu\nC#             F#m\nPortas, eu cheguei para abri-las,\nBm                  E7             A\nEu curei as feridas como nunca se viu!\n\n[Refrão]\nD                            E\nPor onde formos também nós\n                   C#m  F#m\nQue brilhe a tua luz!\nBm         E                   D   A\nFala, Senhor, na nossa voz, em nossa vida\nD                         E\nNosso caminho então conduz.\n                    C#m  F#m\nQueremos ser assim!\nBm         E                       A\nQue o pão da vida nos revigore no nosso \"SIM\"!\n\nA                                     F#m\nVejam, fiz de novo a leitura das raízes da vida\nBm                   E\nQue meu Pai vê melhor\nC#             F#m\nLuzes, acendi com brandura\nBm                  E7              A\nPara a ovelha perdida não medi meu suor!"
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
    "content": "Tom: C\n\n[Intro] C  G  F  G  C\n\nC           G          Am\nOlho em tudo e sempre encontro a Ti,\nF           Dm         G\nEstás no céu, na terra e onde for.\nC           G          Am\nEm tudo vejo a Tua mão de amor,\nF           G          C\nTu és a vida, a luz e o esplendor!\n\n[Refrão]\nC         G       Am\nGlória a Deus nas alturas!\nF         Dm      G\nGlória ao Pai criador!\nC         G       Am\nGlória ao Filho Redentor!\nF         G       C\nE ao Espírito de Amor!\n\nC           G          Am\nNa flor que nasce e no cantar do pássaro,\nF           Dm         G\nNa brisa suave e no calor do sol,\nC           G          Am\nEm cada irmão que estende a sua mão,\nF           G          C\nSentimos Tua doce presença em nós!"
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
    "content": "Tom: A\n\n[Intro] A  A7  D  E\n\nA               A7          D          E\nTomado pela mão com Jesus eu vou,\n          C#m             F#m\nSigo-o como ovelha que encontrou o pastor\n          D            E                 A   A7\nTomado pela mão, com Jesus eu vou aonde ele for!\nA               A7          D          E\nTomado pela mão com Jesus eu vou,\n          C#m             F#m\nSigo-o como ovelha que encontrou o pastor\n          D            E                 A\nTomado pela mão, com Jesus eu vou aonde ele for!\n\nD            E             C#m            F#m\n1. Se Jesus me diz: “Amigo, deixa tudo e vem comigo,\n      Bm              E               Em   A7\nOnde tudo é mais formoso e mais feliz”\nD            E             C#m            F#m\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo”\n      Bm             E               A   A7\nEu, minha mão porei na Sua e irei com Ele!\n\nD            E             C#m            F#m\n2. Eu te levarei, amigo, a um lugar comigo,\n      Bm              E               Em   A7\nOnde o sol e as estrelas brilham mais.\nD            E             C#m            F#m\nEu te levarei, amigo, a um lugar comigo,\n      Bm             E               A\nOnde tudo é mais formoso e mais feliz!"
  },
  {
    "id": "ejc-21",
    "title": "Abraço de Pai",
    "artist": "Walmir Alencar / Banda Rosa de Saron",
    "originalKey": "A",
    "currentKey": "A",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "68",
    "capo": "Sem capotraste",
    "notes": "Adoração e oração profunda",
    "content": "Tom: A\n\n[Intro] A  E/G#  F#m  D  A/C#  Bm  E\n\nA           E/G#           F#m\nQuanto eu esperei por este dia!\nD           A/C#           Bm       E\nQuanto eu desejei estar aqui em Tua presença!\nA           E/G#           F#m\nMesmo se eu falhar, Tua graça me sustenta,\nD           A/C#           Bm       E\nTua mão me resgatou do abismo da dor.\n\n[Refrão]\nA            E/G#          F#m\nSinto o Teu amor me envolvendo,\nD            A/C#          Bm        E\nTua doce paz curando o meu viver.\nA            E/G#          F#m\nEm Teus braços quero descansar,\nD            E             A\nE sentir o Teu abraço de Pai!\n\nD            E             C#m        F#m\nNão há nada que se compare ao Teu carinho,\nBm           E             A\nNão há lugar melhor que estar em Tuas mãos!"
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
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC           G/B            Am\nTenho esperado este momento,\nF           Dm             G\nTenho esperado que viesses a mim.\nC           G/B            Am\nTenho esperado que me falasses,\nF           Dm             G\nTenho esperado que estivesses assim.\n\nC           G/B            Am\nEu sei bem o que tens vivido,\nF           Dm             G\nEu sei bem o que tens chorado.\nC           G/B            Am\nEu sei bem o que tens sofrido,\nF           Dm             G\nPois de teu lado nunca me ausentei!\n\n[Refrão]\nC         G/B        Am\nNinguém te ama como Eu!\nF         Dm         G\nNinguém te ama como Eu!\nC         G/B        Am\nOlha pra cruz, esta é a minha grande prova,\nF         Dm         G\nNinguém te ama como Eu!\nC         G/B        Am\nNinguém te ama como Eu!\nF         Dm         G\nNinguém te ama como Eu!\nC         G/B        Am\nFoi por você, só por você que me entreguei,\nF         G          C\nNinguém te ama como Eu!"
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
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC             G/B          Am\nEspírito, enche a minha vida!\nF             Dm           G\nEnche-me com o Teu poder,\nC             G/B          Am\nPois de Ti eu quero ser,\nF             G            C   C7\nEspírito, enche o meu ser!\n\n[Refrão]\nF             G            Em       Am\nAs minhas mãos eu quero levantar,\nDm            G            C        C7\nE em louvor Te adorar!\nF             G            Em       Am\nMeu coração eu quero Te entregar,\nDm            G            C\nPara que reines em meu viver!"
  },
  {
    "id": "ejc-24",
    "title": "Quem É Essa Que Avança Como Aurora",
    "artist": "Domingos Sávio de Oliveira",
    "originalKey": "C",
    "currentKey": "C",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "110",
    "capo": "Sem capotraste",
    "notes": "Louvor mariano marcante do EJC",
    "content": "Tom: C\n\n[Intro] C  G  Am  F  G\n\nC       G       Am    F   G\nQuem é esta que avança como aurora,\nC       G       Am    F   G\nTemível como um exército em ordem de batalha?\nC       G       Am    F   G\nBrilhante como o sol e como a lua,\nC       G       Am    F   G\nMostrando o caminho aos filhos seus?\n\n[Refrão]\nC       G       Am    F   G\nAh, ah, ah, minha alma\nC       G       Am    F   G\nGlorifica ao Senhor!\nC       G       Am    F   G\nMeu espírito exulta\nC       G       Am    F   G\nEm Deus, meu salvador!\n\nC       G       Am    F   G\nMãe do céu, doce Mãe imaculada,\nC       G       Am    F   G\nRainha da paz, rogai por nós a Deus!\nC       G       Am    F   G\nSob o teu manto encontramos consolo,\nC       G       Am    F   G\nE com alegria seguimos a Jesus!"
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
    "content": "Tom: C\n\n[Intro] C  G/B  Am  F  G  C\n\nC           G/B            Am\nUma entre todas foi a escolhida:\nF           Dm             G\nFoste tu, Maria, serva do Senhor,\nC           G/B            Am\nMãe do meu Salvador,\nF           G              C   C7\nMãe do meu Salvador!\n\n[Refrão]\nF           G              Em        Am\nMaria, cheia de graça e consolo,\nDm          G              C         C7\nVenha caminhar com teu povo!\nF           G              Em        Am\nNossa Mãe sempre serás,\nDm          G              C\nRogai por nós, Rainha da Paz!"
  },
  {
    "id": "ejc-26",
    "title": "O Senhor É Rei",
    "artist": "Banda Amor e Adoração",
    "originalKey": "Dm",
    "currentKey": "Dm",
    "momentoMissa": "Louvor / Adoração",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "125",
    "capo": "Sem capotraste",
    "notes": "Louvor e animação forte",
    "content": "Tom: Dm\n\n[Intro] Dm  Bb  C  Dm\n\nDm          Bb\nO Senhor é Rei, o Senhor é Rei,\nC           Dm\nO Senhor é meu pastor e nada me faltará!\nDm          Bb\nO Senhor é Rei, o Senhor é Rei,\nC           Dm\nO Senhor é meu refúgio e fortaleza!\n\n[Refrão]\nBb          C              Dm\nErguei as mãos, louvai ao Senhor!\nBb          C              Dm\nCom alegria, batei palmas ao Rei!\nBb          C              F    C/E  Dm\nPois Ele é santo, digno de louvor,\nBb          C              Dm\nPara sempre cantarei o Seu amor!"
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
    "content": "Tom: E\n\n[Intro] E  B  A  B  E\n\nE                   B\nVem, vem, vem, Espírito Santo,\nA                   B\nTransforma a minha vida, quero renascer!\nE                   B\nVem, vem, vem, Espírito Santo,\nA                   B       E\nAcende em meu peito a chama do amor!\n\n[Refrão]\nA            B             G#m      C#m\nVem como brisa suave, vem como vento forte,\nA            B             E        E7\nEnche este lugar com Tua presença!\nA            B             G#m      C#m\nDerrama Tua unção, cura os corações,\nF#m          B             E\nEspírito de Deus, sopra sobre nós!"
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
    "content": "Tom: A\n\n[Intro] A  E/G#  F#m  D  A/C#  Bm  E\n\nA           E/G#           F#m\nSenhor, põe Teus olhos sobre mim,\nD           A/C#           Bm       E\nVem saciar a sede que há em meu viver!\nA           E/G#           F#m\nToca em minhas dores, renova o meu ser,\nD           A/C#           Bm       E\nFaz jorrar a fonte da Tua graça!\n\n[Refrão]\nA               E/G#\nDerrama o Teu amor aqui!\nF#m             C#m\nDerrama o Teu amor aqui!\nD               A/C#\nFaz chover a bênção do Teu coração,\nBm              E\nDerrama o Teu amor aqui!\nA               E/G#\nDerrama o Teu amor aqui!\nF#m             C#m\nDerrama o Teu amor aqui!\nD               E              A\nInunda a minha alma com a Tua unção!"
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
    "content": "Tom: B\n\n[Intro] B  F#  E  F#  B\n\nB             F#\nHá uma chuva de graça caindo aqui,\nE             F#             B\nÉ o Espírito Santo que vem nos ungir!\nB             F#\nAbre o coração, deixa fluir,\nE             F#             B\nA alegria de Deus vai nos invadir!\n\n[Refrão]\nE             F#             D#m     G#m\nChuva de graça, bênção de Deus,\nC#m           F#             B       B7\nDerrama a Tua vida sobre os filhos Teus!\nE             F#             D#m     G#m\nChuva de graça, fogo de amor,\nC#m           F#             B\nPra sempre exaltamos o Teu nome, Senhor!"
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
    "content": "Tom: D\n\n[Intro] D  G  A  D\n\nD                   G\nVamos cantar, cantar a paz de meu Senhor Jesus,\nA                   D\nDeixar que o amor de Deus seja a nossa luz!\nBm                  Em\nVamos sorrir, estender a nossa mão,\nA                   D\nSomos a família de Deus no coração!\n\n[Refrão]\nG           A          F#m    Bm\nBatei palmas, louvai com emoção!\nEm          A          D      D7\nJesus é o caminho, a nossa salvação!\nG           A          F#m    Bm\nBatei palmas, louvai com emoção!\nEm          A          D\nJesus vive em nosso coração!"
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
    "content": "Tom: Em\n\n[Intro] C  D  Em  Bm\n\nC             D\nTe chamam de Deus e de Senhor,\nEm            Bm\nTe chamam de Rei e Salvador,\nC             D\nE eu me atrevo a Te chamar\nEm        Bm\nDe meu amor!\n\n[Refrão]\nC         D\nYeshua, Yeshua,\nEm        Bm\nTu és tão lindo!\nC         D\nYeshua, Yeshua,\nEm        Bm\nTu és tão lindo!\n\nC                       D\nMeu amado é o mais belo entre milhares e milhares!\nEm                      Bm\nMeu amado é o mais belo entre milhares e milhares!"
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
    "content": "Tom: E\n\n[Intro] E  B  C#m  A  B  E\n\nE           B              C#m\nSenhor, eu sei que é Teu este lugar,\nA           F#m            B\nTodos querem Te adorar, toma Tua direção!\nE           B              C#m\nSim, ó vem, ó Santo Espírito, os espaços preencher,\nA           B              E    B\nReverência à Tua voz vamos fazer!\n\n[Refrão]\nE              B            C#m\nPodes reinar, Senhor Jesus, ó sim!\nA              F#m          B\nO Teu poder Teu povo sentirá!\nE              B            C#m\nQue bom, Senhor, saber que estás presente aqui,\nA              B            E\nReina, Senhor, neste lugar!"
  },
  {
    "id": "ejc-34",
    "title": "Regaço Acolhedor",
    "artist": "Comunidade Shalom",
    "originalKey": "G",
    "currentKey": "G",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "66",
    "capo": "Sem capotraste",
    "notes": "Consagração a Nossa Senhora",
    "content": "Tom: G\n\n[Intro] G  D/F#  Em  C  D  G\n\nG          D/F#          Em\nÓ Mãe, Teu regaço acolhedor\nC          Am            D4  D\nÉ abrigo seguro pro meu caminhar!\nG          D/F#          Em\nEnsina-me a amar como amaste a Jesus,\nC          D             G   G7\nLeva-me sempre aos pés da cruz!\n\n[Refrão]\nC          D             Bm         Em\nMaria, acolhe a minha prece e minha dor,\nC          D             G          G7\nEm Tuas mãos coloco todo o meu viver!\nC          D             Bm         Em\nConsagro a Ti minha história e meu louvor,\nAm         D             G\nÓ Mãe do Belo Amor!"
  },
  {
    "id": "ejc-35",
    "title": "Cheiro de Rosas",
    "artist": "Católica",
    "originalKey": "F#m",
    "currentKey": "F#m",
    "momentoMissa": "Cântico Mariano",
    "tempoLiturgico": "Geral / Qualquer Tempo",
    "bpm": "70",
    "capo": "Sem capotraste",
    "notes": "Presença da Mãe Maria",
    "content": "Tom: F#m\n\n[Intro] F#m  D  A  E\n\nF#m          D\nSinto um perfume suave no ar,\nA            E\nÉ a presença da Mãe a passar!\nF#m          D\nCheiro de rosas que invade o meu ser,\nA            E\nTrazendo a paz e a alegria de crer!\n\n[Refrão]\nD            E             A    E/G#  F#m\nMãe de Deus, Mãe do meu Senhor,\nD            E             A\nVem derramar sobre nós Teu amor!\nD            E             C#m        F#m\nGuarda os jovens no Teu coração,\nBm           E             A\nSegura forte a nossa mão!"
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
    "content": "Tom: Am\n\n[Intro] Am  Dm  G  C  F  Dm  E  Am\n\nAm          Dm\nConheço um coração tão manso e humilde,\nG           C\nQue nunca rejeita quem vem com amor.\nF           Dm\nConheço um coração ferido e chagado,\nE           Am\nCoração de Jesus, meu Senhor!\n\n[Refrão]\nAm          Dm\nSagrado Coração de Jesus,\nG           C\nFonte de vida e de luz!\nF           Dm\nToma a minha vida, cura a minha dor,\nE           Am\nMergulha a minh'alma em Teu amor!"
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
    "content": "Tom: G\n\n[Intro] G  D  Em  C\n\nG           D\nO meu lugar é o céu,\nEm          C\nÉ lá que eu quero morar!\nG           D\nO meu lugar é o céu,\nEm          C\nCom Jesus eu vou festejar!\n\n[Refrão]\nG           D             Em        C\nPor hoje não vou mais pecar, vou lutar até o fim!\nG           D             Em        C\nA santidade eu quero buscar, Deus tem o melhor pra mim!\nG           D             Em        C\nBate palmas quem vai pro céu!\nG           D             G\nO meu lugar é o céu!"
  }
];

// App State
let songs = [];
let activeSongId = null;
let viewerPartituraMode = false;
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
let folderMode = 'momento'; // 'momento', 'tempo', 'all'
let activeFolder = null;    // null or string folder name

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
const DB_VERSION = 'ejc-v5';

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
    if ((!Array.isArray(existing.partituras) || existing.partituras.length === 0)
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
  if (/^[0-9]\./.test(trimmed)) return false; // verse numbers

  // Tokens by whitespace
  const tokens = trimmed.split(/\s+/);
  if (tokens.length === 0) return false;

  let chordCount = 0;
  const chordRegex = /^[A-G](#|b)?(m|M|maj|min|dim|aug|sus|add|º|ø)?[0-9]*((\+|-)?[0-9]*)?(\/[A-G](#|b)?)?$/;

  for (let t of tokens) {
    // clean punctuation like |, (, )
    let cleanT = t.replace(/[|()]/g, '');
    if (!cleanT) continue;
    if (chordRegex.test(cleanT)) {
      chordCount++;
    }
  }

  return (chordCount / tokens.length) >= 0.5;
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

// Render formatted chord sheet with highlights
function formatChordSheet(text, semitones) {
  const lines = String(text == null ? '' : text).split('\n');
  const chordRegex = /([A-G][#b]?(?:m|M|maj|min|dim|aug|sus|add|º|ø)?[0-9]*(?:(?:\+|-)?[0-9]*)?(?:\/[A-G][#b]?)?)/g;

  return lines.map(line => {
    // Escapa TODO o conteúdo antes de inserir HTML. Sem isso, uma cifra
    // importada com <script> executaria código no navegador.
    const safeLine = escapeHtml(line);

    // Section headers like [Intro] C G Am F
    if (line.includes('[') && line.includes(']')) {
      return safeLine.replace(/\[([^\]]+)\]/g, (m, content) => {
        return `<span style="color:var(--text-muted);font-weight:bold;">[${content}]</span>`;
      }).replace(chordRegex, match => {
        let transposed = transposeChordToken(match, semitones);
        return `<span class="chord-token">${escapeHtml(transposed)}</span>`;
      });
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

// ------------------------------------------
// UI LOGIC & NAVIGATION
// ------------------------------------------
function switchTab(tabName) {
  if ((tabName === 'add' || tabName === 'backup') && !canEditContent()) {
    showToast('Faça login como Coordenação ou ADM para acessar.');
    openAuthModal();
    return;
  }
  if (tabName === 'users' && !isAdmin()) {
    showToast('Apenas o Administrador pode gerenciar usuários.');
    return;
  }

  document.body.classList.remove('in-viewer');
  clearSongUrlParam();
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  document.getElementById('view-songs').style.display = tabName === 'songs' ? 'block' : 'none';
  document.getElementById('view-roteiro').style.display = tabName === 'roteiro' ? 'block' : 'none';
  document.getElementById('view-add').style.display = tabName === 'add' ? 'block' : 'none';
  document.getElementById('view-backup').style.display = tabName === 'backup' ? 'block' : 'none';
  const usersView = document.getElementById('view-users');
  if (usersView) usersView.style.display = tabName === 'users' ? 'block' : 'none';
  document.getElementById('view-viewer').style.display = 'none';

  stopAutoScroll();
  if (typeof closeKeyPopover === 'function') closeKeyPopover();

  if (tabName === 'songs') {
    renderSongList();
  } else if (tabName === 'roteiro') {
    renderRoteiro();
  } else if (tabName === 'users') {
    populateOwnAccountForm();
    loadLoginLogs(false);
    initAdmPushUI();
    loadUsersList();
  }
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
    <span>${getTempoIcon(result.tempo)} <b>${result.tempo}</b> — calculado pela data</span>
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
}

function openFolder(folderName) {
  activeFolder = folderName;
  renderSongList();
  window.scrollTo({ top: 120, behavior: 'smooth' });
}

function closeFolder() {
  activeFolder = null;
  renderSongList();
}

function clearSearch() {
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  renderSongList();
}

function getMomentoIcon(m) {
  switch (m) {
    case 'Entrada': return '🚪';
    case 'Santíssima Trindade': return '🔺';
    case 'Ato Penitencial': return '🙇‍♂️';
    case 'Glória': return '🕊️';
    case 'Salmo Responsorial': return '📜';
    case 'Aclamação ao Evangelho': return '📖';
    case 'Ofertório': return '🌾';
    case 'Santo': return '👑';
    case 'Amém': return '🙏';
    case 'Paz': return '🤝';
    case 'Cordeiro de Deus': return '🐑';
    case 'Comunhão': return '🍞';
    case 'Pós-Comunhão / Ação de Graças': return '🍷';
    case 'Consagração a Nossa Senhora': return '💙';
    case 'Final / Envio': return '✝️';
    case 'Louvor / Adoração': return '🙌';
    case 'Cântico Mariano': return '🌹';
    default: return '📁';
  }
}

function getTempoIcon(t) {
  switch (t) {
    case 'Tempo Comum': return '🌿';
    case 'Advento': return '🕯️';
    case 'Natal': return '⭐';
    case 'Quaresma': return '💜';
    case 'Páscoa / Pentecostes': return '🔥';
    case 'Festas e Solenidades': return '🎉';
    default: return '⛪';
  }
}

function getMomentoColor(m) {
  switch (m) {
    case 'Entrada': return '#3b82f6';
    case 'Santíssima Trindade': return '#a855f7';
    case 'Ato Penitencial': return '#f97316';
    case 'Glória': return '#eab308';
    case 'Salmo Responsorial': return '#22c55e';
    case 'Aclamação ao Evangelho': return '#f59e0b';
    case 'Ofertório': return '#10b981';
    case 'Santo': return '#ef4444';
    case 'Amém': return '#fbbf24';
    case 'Paz': return '#38bdf8';
    case 'Cordeiro de Deus': return '#e4e4e7';
    case 'Comunhão': return '#f59e0b';
    case 'Pós-Comunhão / Ação de Graças': return '#22c55e';
    case 'Consagração a Nossa Senhora': return '#60a5fa';
    case 'Final / Envio': return '#f97316';
    case 'Louvor / Adoração': return '#ef4444';
    case 'Cântico Mariano': return '#a855f7';
    default: return '#9ca3af';
  }
}

function getTempoColor(t) {
  switch (t) {
    case 'Tempo Comum': return '#22c55e';
    case 'Advento': return '#a855f7';
    case 'Natal': return '#fbbf24';
    case 'Quaresma': return '#9333ea';
    case 'Páscoa / Pentecostes': return '#ef4444';
    case 'Festas e Solenidades': return '#f59e0b';
    default: return '#3b82f6';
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
          <span class="badge badge-momento">${escapeHtml(s.momentoMissa || 'Momento')}</span>
          <span class="badge badge-liturgico">${escapeHtml(s.tempoLiturgico || 'Geral')}</span>
          ${s.bpm ? `<span>${escapeHtml(s.bpm)} BPM</span>` : ''}
          ${s.capo && s.capo !== 'Sem capotraste' ? `<span class="badge badge-momento">${escapeHtml(s.capo)}</span>` : ''}
          ${Array.isArray(s.partituras) && s.partituras.length > 0 ? `<span class="badge badge-partitura">🎼 Partitura${s.partituras.length > 1 ? ` (${s.partituras.length})` : ''}</span>` : ''}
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
  const query = (searchInput ? searchInput.value : '').toLowerCase().trim();

  // 1. DIRECT SEARCH (when query has text)
  if (query.length > 0) {
    const results = songs.filter(s => {
      return (s.title && s.title.toLowerCase().includes(query)) ||
             (s.artist && s.artist.toLowerCase().includes(query)) ||
             (s.content && s.content.toLowerCase().includes(query));
    });

    if (results.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding: 2.5rem 1rem; color: var(--text-muted);">
          <p style="font-weight:700; margin-bottom:0.25rem; color:var(--text-main);">Nenhuma cifra encontrada para "${escapeHtml(query)}"</p>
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
      folderSongs = songs.filter(s => (s.momentoMissa || 'Outro') === activeFolder);
    } else if (folderMode === 'tempo') {
      folderSongs = songs.filter(s => (s.tempoLiturgico || 'Geral / Qualquer Tempo') === activeFolder);
    }

    folderSongs.sort((a, b) => a.title.localeCompare(b.title));

    container.innerHTML = `
      <div class="folder-open-header">
        <button class="btn-secondary" onclick="closeFolder()" style="font-size:0.85rem; padding:0.45rem 0.85rem;">
          <span>‹ Voltar às Pastas</span>
        </button>
        <div style="text-align:right;">
          <div style="font-weight:800; font-size:1.05rem; color:var(--text-main);">${escapeHtml(activeFolder)}</div>
          <div style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">${folderSongs.length} ${folderSongs.length === 1 ? 'cifra' : 'cifras'}</div>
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
      <div style="margin-bottom:0.75rem; font-size:0.84rem; color:var(--text-muted); font-weight:700;">
        Repertório Geral (${sorted.length} músicas)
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
      const m = s.momentoMissa || 'Outro';
      if (!folderKeys.includes(m)) folderKeys.push(m);
    });

    const folderItems = folderKeys.map(key => {
      const count = songs.filter(s => (s.momentoMissa || 'Outro') === key).length;
      const color = getMomentoColor(key);
      const icon = getMomentoIcon(key);
      return { key, count, color, icon };
    }).filter(f => f.count > 0 || MOMENTOS_MISSA.includes(f.key));

    container.innerHTML = `
      <div class="folder-view-header">
        <span style="font-size:0.84rem; color:var(--text-muted); font-weight:700;">
          📁 Momentos da Missa (${folderItems.length})
        </span>
      </div>
      <div class="folder-grid">
        ${folderItems.map(f => `
          <div class="folder-card" style="--folder-color:${f.color};" role="button" tabindex="0" onclick="openFolder(${jsArg(f.key)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
            <div class="folder-card-top">
              <div class="folder-card-icon">${f.icon}</div>
              <span class="folder-card-dot"></span>
            </div>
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
      const icon = getTempoIcon(key);
      return { key, count, color, icon };
    });

    container.innerHTML = `
      <div class="folder-view-header">
        <span style="font-size:0.84rem; color:var(--text-muted); font-weight:700;">
          ⛪ Tempos Litúrgicos (${folderItems.length})
        </span>
      </div>
      <div class="folder-grid">
        ${folderItems.map(f => `
          <div class="folder-card" style="--folder-color:${f.color};" role="button" tabindex="0" onclick="openFolder(${jsArg(f.key)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
            <div class="folder-card-top">
              <div class="folder-card-icon">${f.icon}</div>
              <span class="folder-card-dot"></span>
            </div>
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
function openSongViewer(songId, fromRoteiro = false) {
  const song = songs.find(s => s.id === songId);
  if (!song) return;

  document.body.classList.add('in-viewer');
  activeSongId = songId;
  updateSongUrlParam(songId);
  semitoneDelta = 0;
  viewerMinorMode = isMinorKey(song.originalKey || 'C');

  // Hide other views
  document.querySelectorAll('main > section').forEach(sec => sec.style.display = 'none');
  const viewer = document.getElementById('view-viewer');
  viewer.style.display = 'flex';

  document.getElementById('viewer-title').innerText = song.title;
  document.getElementById('viewer-artist').innerText = song.artist || 'Música Litúrgica';
  document.getElementById('viewer-momento').innerText = song.momentoMissa;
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

  updateViewerChords();
  updatePartituraButtonVisibility(song);
  showPartituraMode(false);
  closeKeyPopover();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ------------------------------------------
// COMPARTILHAR CIFRA (COORDENAÇÃO / ADM)
// ------------------------------------------
function getSongShareUrl(songId) {
  return `${window.location.origin}${window.location.pathname}?song=${encodeURIComponent(songId)}`;
}

function updateSongUrlParam(songId) {
  const url = getSongShareUrl(songId);
  if (window.location.href === url) return;
  window.history.replaceState({}, document.title, url);
}

function clearSongUrlParam() {
  const params = new URLSearchParams(window.location.search || '');
  if (!params.has('song')) return;
  window.history.replaceState({}, document.title, window.location.origin + window.location.pathname);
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
    showToast('🔗 Link da cifra copiado!');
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
  const sheetHtml = sheet ? sheet.innerHTML : formatChordSheet(song.content || '', semitoneDelta);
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

function printRoteiro() {
  const active = getActiveEscala();
  if (!active) {
    showToast('Nenhuma missa agendada para imprimir.');
    return;
  }

  const moments = MOMENTOS_MISSA.filter(m => m !== 'Outro' && m !== 'Cântico Mariano');
  const sections = moments.map(moment => {
    const ids = getEscalaMomentSongIds(active.songs, moment);
    const resolved = ids.map(id => songs.find(s => s.id === id)).filter(Boolean);
    if (resolved.length === 0) return '';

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

    return `
      <div class="print-moment">
        <h3>${escapeHtml(moment)}</h3>
        ${songRows}
      </div>
    `;
  }).filter(Boolean).join('');

  const dayName = getDayOfWeekName(active.date);
  const formattedDate = formatEscalaDate(active.date);
  const html = `
    <div class="print-doc">
      <h1>${escapeHtml(active.title)}</h1>
      <div class="print-sub">${escapeHtml(dayName ? dayName + ', ' : '')}${formattedDate}${active.time ? ' às ' + escapeHtml(active.time) : ''} · ${escapeHtml(active.tempoLiturgico || 'Tempo Comum')}</div>
      ${active.notes ? `<div class="print-notes"><b>Equipe / Obs:</b> ${escapeHtml(active.notes)}</div>` : ''}
      <h2>Repertório da Celebração</h2>
      ${sections || '<p>Nenhuma música definida para esta celebração.</p>'}
    </div>
  `;

  runPrintDocument(html, `${active.title} - Roteiro`);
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
    btn.innerHTML = `<span>🎼 Partitura${list.length > 1 ? ` (${list.length})` : ''}</span>`;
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
      btn.innerHTML = '<span>🎸 Ver Cifra</span>';
    }
    if (activePartituraIndex >= list.length) activePartituraIndex = 0;
    renderActivePartitura();
  } else {
    if (chordBox) chordBox.style.display = 'block';
    if (controlBar) controlBar.style.display = 'flex';
    if (panel) panel.style.display = 'none';
    if (btn) {
      btn.classList.remove('active');
      btn.innerHTML = `<span>🎼 Partitura${list.length > 1 ? ` (${list.length})` : ''}</span>`;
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
            <span>📎 Arquivo</span>
            <input type="file" accept="image/*,application/pdf" style="display:none;" onchange="handlePartituraFileUpload(this, '${mode}', ${idx})">
          </label>
        </div>
        ${fileLabel ? `<div class="partitura-file-badge">✅ ${escapeHtmlAttr(fileLabel)}</div>` : ''}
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
  const origPitch = getNoteIndex(normOrig);
  const origIsMinor = isMinorKey(normOrig);
  const canonicalOrig = origPitch !== -1
    ? (origIsMinor ? MINOR_KEYS[origPitch] : MAJOR_KEYS[origPitch])
    : normOrig;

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

function updateViewerChords() {
  const song = songs.find(s => s.id === activeSongId);
  if (!song) return;

  const currentKey = getCurrentDisplayedKey(song.originalKey || 'C');
  const keyEl = document.getElementById('display-current-key');
  if (keyEl) {
    keyEl.innerText = currentKey;
  }
  renderKeyPopover(song.originalKey || 'C', currentKey);

  const formattedHtml = formatChordSheet(song.content, semitoneDelta);
  const sheetEl = document.getElementById('chord-sheet-display');
  sheetEl.innerHTML = formattedHtml;
  sheetEl.style.fontSize = `${fontSize}px`;
}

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

// Font Size
function changeFontSize(delta) {
  fontSize = Math.max(11, Math.min(26, fontSize + delta));
  document.getElementById('chord-sheet-display').style.fontSize = `${fontSize}px`;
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

function renderRoteiro() {
  const activeEscala = getActiveEscala();
  const selectEl = document.getElementById('select-active-escala');
  const detailsEl = document.getElementById('active-escala-details');
  const container = document.getElementById('roteiro-list-container');
  const actionsEl = document.getElementById('roteiro-action-buttons');

  if (!escalas || escalas.length === 0 || !activeEscala) {
    if (selectEl) {
      selectEl.innerHTML = '<option value="">(Nenhuma missa agendada)</option>';
      selectEl.disabled = true;
    }
    if (detailsEl) {
      detailsEl.innerHTML = `
        <div style="text-align:center; padding:1.2rem 0.5rem;">
          <div style="font-size:2.2rem; margin-bottom:0.4rem;">📅</div>
          <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:0.25rem;">Nenhuma celebração agendada</h3>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
            Não há escalas ativas no momento. Quando houver uma missa para planejar, agende abaixo:
          </p>
          <button class="btn-primary" onclick="openNewEscalaModal()" style="margin:0 auto; font-size:0.85rem;">
            <span>➕ Agendar Nova Missa</span>
          </button>
        </div>
      `;
    }
    if (actionsEl) actionsEl.style.display = 'none';
    if (container) container.innerHTML = '';
    return;
  }

  // Active escala exists
  if (actionsEl) actionsEl.style.display = 'flex';

  // 1. Render Escalas Dropdown Selector
  if (selectEl) {
    selectEl.disabled = false;
    selectEl.innerHTML = escalas.map(e => {
      const fDate = formatEscalaDate(e.date);
      const isSelected = e.id === activeEscala.id ? 'selected' : '';
      return `<option value="${escapeHtmlAttr(e.id)}" ${isSelected}>📅 ${escapeHtml(fDate)} - ${escapeHtml(e.title)} ${e.time ? '(' + escapeHtml(e.time) + ')' : ''}</option>`;
    }).join('');
  }

  const momentsToInclude = MOMENTOS_MISSA.filter(m => m !== 'Outro' && m !== 'Cântico Mariano');
  const escalaSongs = activeEscala.songs || {};

  // 2. Render Active Escala Details Header Card
  if (detailsEl) {
    const fDate = formatEscalaDate(activeEscala.date);
    const dayName = getDayOfWeekName(activeEscala.date);
    const countFilled = momentsToInclude.filter(m => getEscalaMomentSongIds(escalaSongs, m).length > 0).length;
    const totalMoments = momentsToInclude.length;

    detailsEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.4rem;">
        <div>
          <h3 style="font-size:1.05rem; font-weight:800; color:var(--text-main); margin-bottom:0.25rem;">
            ${escapeHtml(activeEscala.title)}
          </h3>
          <div style="font-size:0.85rem; color:var(--text-muted); display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;">
            <span><b>${escapeHtml(dayName ? dayName + ', ' : '')}${escapeHtml(fDate)}</b> ${activeEscala.time ? 'às ' + escapeHtml(activeEscala.time) : ''}</span>
            <span class="badge badge-liturgico">${escapeHtml(activeEscala.tempoLiturgico || 'Tempo Comum')}</span>
          </div>
        </div>
        <div class="escala-counter-pill">
          ${countFilled} de ${totalMoments} momentos
        </div>
      </div>
      ${activeEscala.notes ? `
        <div style="font-size:0.82rem; color:var(--text-muted); border-top:1px dashed var(--border-color); padding-top:0.4rem; margin-top:0.4rem;">
          <b>Equipe / Obs:</b> ${escapeHtml(activeEscala.notes)}
        </div>
      ` : ''}
    `;
  }

  // 3. Render Song Moment Cards for the Active Escala
  const editable = canEditContent();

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
                    <div class="roteiro-multi-item-info" role="button" tabindex="0" onclick="openSongViewer(${jsArg(s.id)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" style="cursor:pointer;">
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
        <div class="roteiro-song-selected" ${selectedSong ? `role="button" tabindex="0" onclick="openSongViewer(${jsArg(selectedSong.id)})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}" style="cursor:pointer;"` : ''}>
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
    songs: {}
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
    songs: cloneEscalaSongs(source.songs)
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

function quickAddSongForMoment(moment) {
  closeModal('modal-song-picker');
  switchTab('add');
  const inputMomento = document.getElementById('input-momento');
  if (inputMomento && moment) {
    inputMomento.value = moment;
  }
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

  renderSongPickerList();
  document.getElementById('modal-song-picker').style.display = 'flex';
}

function renderSongPickerList() {
  const moment = pickerCurrentMoment;
  if (!moment) return;

  const isMulti = moment === MULTI_SONG_MOMENT;
  const listEl = document.getElementById('modal-song-picker-list');
  const tempoSelect = document.getElementById('picker-tempo-filter');
  const selectedTempo = tempoSelect ? tempoSelect.value : '';

  const active = getActiveEscala();
  const alreadySelected = new Set(active ? getEscalaMomentSongIds(active.songs, moment) : []);

  // Filter strictly by the current moment (and optional Tempo Litúrgico)
  const filtered = songs
    .filter(s => {
      if (s.momentoMissa !== moment) return false;
      if (selectedTempo && s.tempoLiturgico !== selectedTempo) return false;
      return true;
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  if (filtered.length === 0) {
    const safeMoment = moment.replace(/'/g, "\\'");
    listEl.innerHTML = `
      <div style="text-align:center; padding: 1.8rem 1rem; color: var(--text-muted);">
        <div style="font-size:2rem; margin-bottom:0.4rem;">🎵</div>
        <p style="font-weight:700; margin-bottom:0.35rem; color:var(--text-main);">
          Nenhuma música de "${escapeHtml(moment)}"${selectedTempo ? ` em "${escapeHtml(selectedTempo)}"` : ''}.
        </p>
        <p style="font-size:0.82rem; margin-bottom:1rem;">
          ${selectedTempo
            ? 'Tente escolher outro Tempo Litúrgico ou ver todos os tempos deste momento.'
            : 'Cadastre uma cifra com este momento para ela aparecer aqui.'}
        </p>
        <div style="display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap;">
          ${selectedTempo ? `
            <button type="button" class="btn-secondary" onclick="resetPickerTempoFilter()" style="font-size:0.82rem;">Ver todos os tempos</button>
          ` : ''}
          <button type="button" class="btn-primary" onclick="quickAddSongForMoment('${safeMoment}')" style="font-size:0.82rem;">
            ➕ Cadastrar em ${escapeHtml(moment)}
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
  openSongViewer(activeRoteiroOrder[0].songId, true);
}

function nextRoteiroSong() {
  if (currentRoteiroIndex < activeRoteiroOrder.length - 1) {
    currentRoteiroIndex++;
    openSongViewer(activeRoteiroOrder[currentRoteiroIndex].songId, true);
  }
}

function prevRoteiroSong() {
  if (currentRoteiroIndex > 0) {
    currentRoteiroIndex--;
    openSongViewer(activeRoteiroOrder[currentRoteiroIndex].songId, true);
  }
}

function getEscalaSyncUrl(active) {
  const baseHref = window.location.origin + window.location.pathname;
  if (!active || !active.id) return baseHref;
  return `${baseHref}?missa=${encodeURIComponent(active.id)}`;
}

function copyEscalaLink() {
  const active = getActiveEscala();
  if (!active) {
    showToast('Nenhuma celebração selecionada!');
    return;
  }
  const syncUrl = getEscalaSyncUrl(active);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(syncUrl);
    showToast('🔗 Link copiado! Envie no WhatsApp para os músicos salvarem no aparelho.');
  } else {
    alert('Copie o link: ' + syncUrl);
  }
}

function shareRoteiroWhatsApp() {
  const active = getActiveEscala();
  if (!active) {
    showToast('Nenhuma missa agendada para compartilhar!');
    return;
  }

  const formattedDate = formatEscalaDate(active.date);
  const dayName = getDayOfWeekName(active.date);
  const syncUrl = getEscalaSyncUrl(active);

  let text = `⛪ *PASTORAL DA MÚSICA - EJC GLÓRIA DO GOITÁ*\n`;
  text += `📋 *ESCALA DA CELEBRAÇÃO*\n\n`;
  text += `✨ *${active.title}*\n`;
  text += `📅 *Data:* ${dayName ? dayName + ', ' : ''}${formattedDate}\n`;
  if (active.time) text += `⏰ *Horário:* ${active.time}\n`;
  if (active.tempoLiturgico) text += `💜 *Tempo Litúrgico:* ${active.tempoLiturgico}\n`;
  if (active.notes) text += `👥 *Equipe:* ${active.notes}\n`;
  text += `\n─────────────────────\n*MÚSICAS DA MISSA:*\n─────────────────────\n`;

  let count = 0;
  for (let m of MOMENTOS_MISSA) {
    const ids = getEscalaMomentSongIds(active.songs, m);
    const resolved = ids.map(id => songs.find(x => x.id === id)).filter(Boolean);
    if (resolved.length === 1) {
      const s = resolved[0];
      text += `\n🎵 *${m}:*\n   👉 *${s.title}* (Tom: *${s.originalKey}*)${s.capo && s.capo !== 'Sem capotraste' ? ' [' + s.capo + ']' : ''}\n`;
      count++;
    } else if (resolved.length > 1) {
      text += `\n🎵 *${m}:*\n`;
      resolved.forEach((s, idx) => {
        text += `   ${idx + 1}. *${s.title}* (Tom: *${s.originalKey}*)${s.capo && s.capo !== 'Sem capotraste' ? ' [' + s.capo + ']' : ''}\n`;
        count++;
      });
    }
  }

  if (count === 0) {
    showToast('Ainda não há músicas definidas para esta celebração!');
    return;
  }

  text += `\n─────────────────────\n`;
  text += `📲 *Toque no link abaixo para abrir e salvar esta escala no seu celular:*\n`;
  text += `${syncUrl}\n`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
    showToast('✅ Escala com Link copiada! Cole no grupo do WhatsApp.');
  } else {
    alert(text);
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
      btn.innerHTML = '✅ Cifra Colada!';
      setTimeout(() => { btn.innerHTML = orig; }, 1800);
    }
    showToast('⚡ Cifra colada e preenchida! Confira os campos e salve.');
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
    showToast('⚡ Informações detectadas automaticamente da cifra!');
  }
}

function saveNewSong(e) {
  e.preventDefault();
  if (!requireEditorAccess()) return;
  const title = document.getElementById('input-title').value.trim();
  const artist = document.getElementById('input-artist').value.trim();
  const rawKey = document.getElementById('input-key').value.trim();
  const key = rawKey ? normalizeMusicalKey(rawKey) : 'C';
  const momento = document.getElementById('input-momento').value;
  const tempo = document.getElementById('input-tempo').value;
  const bpm = document.getElementById('input-bpm').value.trim();
  const notes = document.getElementById('input-notes').value.trim();
  const content = document.getElementById('input-content').value;

  if (!title || !content) {
    alert('Por favor, informe o título e cole a cifra da música.');
    return;
  }

  const capoDetected = importedCapoCache || (/capo(?:traste)?\s*(?:na\s*)?(\d+[ªºa]?\s*casa)/i.exec(notes)?.[0] || '');

  const newSong = {
    id: 'song-' + Date.now(),
    title,
    artist: artist || 'Litúrgico',
    originalKey: key || 'C',
    currentKey: key || 'C',
    momentoMissa: momento,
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
  document.getElementById('edit-momento').value = song.momentoMissa || 'Entrada';
  document.getElementById('edit-tempo').value = song.tempoLiturgico || 'Tempo Comum';
  document.getElementById('edit-bpm').value = song.bpm || '';
  document.getElementById('edit-notes').value = song.notes || '';
  document.getElementById('edit-content').value = song.content || '';
  renderPartituraEditor('edit', song.partituras || []);

  document.getElementById('modal-edit-song').style.display = 'flex';
}

function saveEditedSong(e) {
  e.preventDefault();
  if (!requireEditorAccess()) return;
  const song = songs.find(s => s.id === activeSongId);
  if (!song) return;

  song.title = document.getElementById('edit-title').value.trim();
  song.artist = document.getElementById('edit-artist').value.trim();
  const rawEditKey = document.getElementById('edit-key').value.trim();
  song.originalKey = rawEditKey ? normalizeMusicalKey(rawEditKey) : 'C';
  song.momentoMissa = document.getElementById('edit-momento').value;
  song.tempoLiturgico = document.getElementById('edit-tempo').value;
  song.bpm = document.getElementById('edit-bpm').value.trim();
  song.notes = document.getElementById('edit-notes').value.trim();
  song.content = document.getElementById('edit-content').value;
  song.partituras = collectPartiturasFromEditor('edit');

  saveSongs();
  if (window.tursoSync) {
    window.tursoSync.pushSong(song);
  }
  closeModal('modal-edit-song');
  openSongViewer(song.id);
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
    momentoMissa: MOMENTOS_MISSA.includes(raw.momentoMissa) ? raw.momentoMissa : 'Outro',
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
    songs: songsMap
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
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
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
  if (meta) meta.setAttribute('content', theme === 'light' ? '#FEFCFF' : '#020003');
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
        showToast(`🎉 Escala "${importedEscala.title}" (${formatEscalaDate(importedEscala.date)}) sincronizada no seu celular!`);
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

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('cifras_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  applyThemeColor(savedTheme);
  setupModalAccessibility();

  initAuthSession();
  initStorage();
  checkUrlEscalaImport();
  renderSongList();
  renderRoteiro();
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
  const inputMomento = document.getElementById('input-momento');
  MOMENTOS_MISSA.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m;
    opt.innerText = m;
    inputMomento.appendChild(opt);
  });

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
  const editMomento = document.getElementById('edit-momento');
  if (editMomento) {
    MOMENTOS_MISSA.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.innerText = m;
      editMomento.appendChild(opt);
    });
  }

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
  if (inputMomento) inputMomento.value = "Louvor / Adoração";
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
        cloudBadge.style.color = 'var(--text-muted)';
        cloudBadge.style.background = 'rgba(148, 163, 184, 0.2)';
        cloudBadge.innerText = '○ Offline (Modo Local)';
      }
    } else if (status === 'syncing') {
      syncBtn.classList.add('syncing');
      if (textEl) textEl.innerText = 'Sincronizando...';
      if (cloudBadge) {
        cloudBadge.style.color = 'var(--accent)';
        cloudBadge.style.background = 'var(--accent-soft)';
        cloudBadge.innerText = 'Sincronizando...';
      }
    } else if (status === 'error') {
      syncBtn.classList.add('error');
      if (textEl) textEl.innerText = 'Offline';
      if (cloudBadge) {
        cloudBadge.style.color = 'var(--danger)';
        cloudBadge.style.background = 'rgba(239, 68, 68, 0.2)';
        cloudBadge.innerText = '⚠️ Erro ao conectar';
      }
    } else if (status === 'pending') {
      syncBtn.classList.add('syncing');
      if (textEl) textEl.innerText = 'Pendente';
      if (cloudBadge) {
        cloudBadge.style.color = 'var(--accent)';
        cloudBadge.style.background = 'var(--accent-soft)';
        cloudBadge.innerText = '⏳ Alterações aguardando envio';
      }
    } else {
      // Synced / online
      if (textEl) textEl.innerText = 'Sincronizado';
      if (cloudBadge) {
        cloudBadge.style.color = 'var(--success)';
        cloudBadge.style.background = 'rgba(16, 185, 129, 0.2)';
        cloudBadge.innerText = '● Conectado (Turso)';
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
      showToast('✅ Sincronizado com o Turso com sucesso!');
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
