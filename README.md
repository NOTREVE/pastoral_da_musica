# 🎵 Cifras Liturgia & Louvor (App Offline)

Aplicativo offline desenvolvido para grupos de música, ministérios de louvor e equipes de celebração litúrgica.

---

## 🚀 Como Iniciar no Computador

Você pode abrir de duas formas simples:

1. **Modo Servidor Local (Recomendado para testar PWA e offline):**
   - Dê um duplo-clique no arquivo `iniciar.bat`.
   - Ele abrirá automaticamente o navegador em `http://localhost:8080`.

2. **Modo Direto:**
   - Dê um duplo-clique direto no arquivo `index.html`.

---

## ✨ Recursos Inclusos

### 1. Organização Litúrgica Completa
- **Momentos da Celebração:** Entrada, Ato Penitencial, Glória, Salmo, Aclamação, Ofertório, Santo, Cordeiro, Comunhão, Ação de Graças, Final, Louvor e Cânticos Marianos.
- **Tempos Litúrgicos:** Tempo Comum (Verde), Quaresma e Advento (Roxo), Natal e Páscoa (Dourado), Pentecostes (Vermelho), etc.
- Filtros instantâneos por momento, tempo e busca por texto/letra.

### 2. Compatível com Cifra Club e Músicas para Missa
- Vá na aba **"➕ Nova Cifra"**.
- Copie a cifra diretamente de qualquer site e cole na caixa de texto.
- O aplicativo alinha os acordes e formata em fonte monospaçada para não desalinharem da letra.
- **Edição de Cifras:** Ao abrir qualquer música, clique no botão **"✏️ Editar"** no topo para ajustar acordes, tom original, andamento (BPM), observações (ex: capotraste) ou letra a qualquer momento!

### 3. Modo Tocar & Ferramentas de Palco
- **Mudar o Tom:** Botões `+` e `-` que transpoem os acordes em tempo real (mantendo baixos invertidos como `A/C#`, `D/F#`).
- **Rolagem Automática (Auto-Scroll):** Botão `▶ Rolar` com velocidade ajustável (1x a 8x) para não tirar a mão do instrumento durante a música.
- **Tamanho da Fonte:** Botões `A-` e `A+`.
- **Tema Escuro / Claro:** Modo escuro de alto contraste ideal para ambientes com pouca iluminação.

### 4. Montador de Roteiro da Missa
- Na aba **"📋 Roteiro da Missa"**, defina a música de cada momento com antecedência.
- Toque em **"▶ Iniciar Modo Missa"**: o app abre a primeira música (Entrada) e adiciona os botões `◀ Anterior` e `Próxima ▶` para você navegar durante a missa sem precisar ficar buscando no índice.
- **Missa concluída:** depois que o dia/horário da missa passa, Coordenação/ADM pode marcar a celebração como concluída pelo botão **"Missa concluída"**. Ela fica verde no calendário e no roteiro; depois disso fica somente para consulta (músicas usadas e tons), sem iniciar o Modo Missa nem abrir cifras. Pode ser reaberta se precisar.
- **Imprimir / PDF:** imprime o roteiro da celebração com o resumo (músicas e tons) e as cifras completas de cada música em páginas separadas, com acordes em laranja e marcações de seção destacadas para facilitar a leitura.

### 5. Compartilhar com Todos os Integrantes
- **Exportar:** Na aba **"☁️ Compartilhar"**, clique em *Baixar Arquivo de Repertório (.json)* e envie no grupo do WhatsApp da banda.
- **Importar:** Os outros integrantes baixam o arquivo e tocam em *Selecionar Arquivo do WhatsApp* para atualizar o repertório deles instantaneamente.

### 6. Novidades da Versão 1.1
- **Compartilhar cifra (Coordenação/ADM):** botão no visualizador gera um link direto (`?song=...`) para enviar à equipe.
- **Imprimir / Salvar PDF:** cifra e roteiro da missa com layout limpo, em fundo branco e sem menus — o roteiro inclui o resumo das músicas/tons e as cifras completas de cada música.
- **Duplicar celebração:** copia a escala inteira (data, horário, equipe e repertório) para uma nova data.
- **Calendário litúrgico automático:** ao escolher a data de uma celebração, o app sugere o tempo litúrgico e a cor (Advento, Natal, Quaresma, Páscoa/Pentecostes, Tempo Comum e Festas).

---

## 🔐 Variáveis de Ambiente (Vercel)

A API usa funções serverless e um banco **Turso**. Configure em **Settings → Environment Variables**:

| Variável | Obrigatória | Para que serve |
|---|---|---|
| `TURSO_DB_URL` | sim | URL do banco Turso (libSQL) |
| `TURSO_AUTH_TOKEN` | sim | Token de acesso ao Turso |
| `AUTH_SECRET` | sim em produção | Assina as sessões de login. Gere com `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `ADMIN_USERNAME` | não | Login do primeiro ADM (padrão `admin`) |
| `ADMIN_PASSWORD` | sim no primeiro deploy | Senha inicial do ADM. Sem ela, o ADM não é criado em produção |
| `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` | não | Notificações push de login para o ADM |
| `APP_ORIGIN` | não | Origens extras liberadas no CORS (o domínio na Vercel e localhost já são aceitos) |

Um modelo está em `.env.example`. **Nunca comite o `.env` real** — ele já está no `.gitignore`.

---

## 🧪 Desenvolvimento

```bash
npm install      # instala as dependências (ESLint e web-push)
npm run lint     # verifica a qualidade/sintaxe do código
npm test         # testa transposição, parser, calendário litúrgico e duplicação de escalas
npm run check    # executa lint + testes
```

O CI roda automaticamente no GitHub Actions a cada push para `main` (`.github/workflows/ci.yml`).

---

## 📱 Como colocar no celular de todo o grupo (Totalmente Grátis)
Para que todos os integrantes tenham no iPhone ou Android:
1. Suba essa pasta em um serviço gratuito de hospedagem estática, como **Vercel**, **Netlify** ou **GitHub Pages**.
2. Envie o link gerado (ex: `nossogrupo.vercel.app`) para a banda.
3. Cada integrante abre o link no celular e clica em **"Adicionar à Tela Inicial"** ou **"Instalar Aplicativo"**.
4. Pronto! O aplicativo funcionará mesmo quando o celular estiver sem internet ou em modo avião.
