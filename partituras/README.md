# Partituras instrumentais — piloto

Partituras compactas para revisão dos músicos. Cada PDF traz melodia (violino/flauta),
sax soprano em Bb (escrito 2 semitons acima) e teclado em dois pentagramas, com cifras
acima da melodia e letra-guia abaixo. Não há partes separadas nem staff de violão.

No app, cada música tem abas de **Prévia** (páginas em SVG, visualização rápida e
offline) e **Partitura completa (PDF)** (arquivo para impressão). O botão “Abrir” leva
ao arquivo selecionado.

## Arquivos

| Música | PDF | MusicXML | Prévia SVG |
| --- | --- | --- | --- |
| Alegres Vamos à Casa do Pai (ejc-2) | `alegres-vamos-a-casa-do-pai.pdf` | `alegres-vamos-a-casa-do-pai.musicxml` | `alegres-vamos-a-casa-do-pai-p1.svg`, `-p2.svg` |
| Kyrie Eleison (JMJ Rio 2013) (ejc-3) | `kyrie-eleison-jmj-rio-2013.pdf` | `kyrie-eleison-jmj-rio-2013.musicxml` | `kyrie-eleison-jmj-rio-2013-p1.svg` |
| Tão Sublime Sacramento (ejc-31) | `tao-sublime-sacramento.pdf` | `tao-sublime-sacramento.musicxml` | `tao-sublime-sacramento-p1.svg` |
| Vamos Celebrar (ejc-1) | `vamos-celebrar.pdf` | `vamos-celebrar.musicxml` | `vamos-celebrar-p1.svg`, `vamos-celebrar-p2.svg` |

## Tons, forma e fontes

- **Alegres Vamos à Casa do Pai** — Dó maior, 2/4, semínima = 100. Forma: Intro →
  Refrão → Versos 1–3 → D.C. al Fine. Fonte gratuita: `cantos.psjb.org.br`
  (partitura original em Fá). A melodia foi transposta para Dó para seguir o tom
  exibido no app; a cifra é a do app. Se a equipe preferir o Fá original, o MusicXML
  pode ser transposto sem refazer o layout.
- **Kyrie Eleison (JMJ Rio 2013)** — Si menor, 4/4, semínima = 70. Forma: Intro →
  Verso 1 → Refrão (Kyrie, 2x) → Verso 2 → Refrão (Christe, 2x) → Verso 3 →
  Refrão (Kyrie, 2x). Fonte gratuita: transcrição de Humberto Ramos
  (`humbertoramos.net`). A melodia/ritmo do refrão foi simplificada para leitura;
  é o item que mais precisa de validação dos músicos.
- **Tão Sublime Sacramento** — Ré maior, 4/4, semínima = 60. Duas estrofes. A
  partitura traz a 1ª estrofe como letra-guia; a 2ª está no app. Melodia de
  J. F. Wade (tune *St. Thomas* / *Tantum ergo*, domínio público); harmonia conforme
  a cifra do app. O compasso final “Amém” pertence à 2ª estrofe.
- **Vamos Celebrar** — Mi maior, 4/4, semínima = 118. Forma: Intro → Versos →
  Refrão. Melodia extraída da cifra melódica de `ciframelodica.com.br`
  (transcrição do colaborador Security), conferida com o vídeo de referência
  (`youtube.com/watch?v=EjiJtKA2_O4`); harmonia e letra conforme a cifra do app.
  O ritmo é uma transcrição simplificada da equipe (a cifra melódica informa as
  alturas, não as figuras rítmicas).

## Revisão sugerida

1. Conferir alturas e ritmos da melodia, principalmente no Kyrie.
2. Conferir se as cifras e a realização do teclado representam a harmonia usada pela equipe.
3. Conferir a letra-guia (sílabas, elisões e melismas) e a necessidade de incluir a 2ª estrofe.
4. Conferir a transposição do sax soprano (escrito em Bb) e a tessitura de violino/flauta.
5. Avaliar se o layout de 1–2 páginas atende à leitura no palco e se as dinâmicas bastam.

## Como foi gerado

MusicXML próprio (4 partes: melodia, sax, teclado com 2 pentagramas), renderizado com
Verovio e impresso em PDF A4 pelo Chrome headless. As fontes são gratuitas e não foram
usadas partituras pagas. O áudio não foi usado nesta etapa.

Os arquivos `.musicxml` são a fonte editável; qualquer editor MusicXML (inclusive o
MuseScore, se a equipe já tiver) pode abri-los. O PDF é o arquivo anexado ao app.
