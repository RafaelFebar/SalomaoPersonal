# Pedro Salomão · Personal Trainer — Plano da Landing Page

> Status: **plano aprovado** — em desenvolvimento
> Fluxo de trabalho: este arquivo é aprovado → cada seção é gerada **uma por vez** → validação → próxima seção.

---

## 1. Objetivo da página

Vitrine profissional do Pedro Salomão para novos alunos: apresentar quem ele é, como funciona o trabalho, os resultados e os planos, e **conduzir o visitante até o formulário final**, que envia o contato qualificado pelo WhatsApp.

- Atendimento: **presencial em São Paulo (SP)** e **online para todo o Brasil**
- Idioma: **somente português**
- Textos, preços, fotos e contatos: **provisórios** até o Pedro enviar o material oficial

---

## 2. Ordem das seções na página

| # | Seção | Objetivo |
|---|-------|----------|
| 0 | Abertura (preloader) | Primeira impressão premium |
| 1 | Cabeçalho | Navegação + CTA "Agendar avaliação" |
| 2 | Banner | Impacto e apresentação |
| 3 | Sobre | História e credibilidade |
| 4 | Como funciona | Método em 4 etapas |
| 5 | Antes e depois | Prova de resultado |
| 6 | Depoimentos | Prova social |
| 7 | **Planos** | Deixar o visitante ciente das opções antes do formulário |
| 8 | **Formulário** | Conversão — envio pelo WhatsApp |
| 9 | Rodapé | Chamada final + contatos |

---

## 3. Ordem de desenvolvimento (uma etapa por vez, com validação)

| Etapa | Entrega | Status |
|-------|---------|--------|
| 0 | Base do projeto + sistema visual | ✅ |
| 1 | **Sobre** | ✅ |
| 2 | Como funciona | ✅ |
| 3 | Antes e depois | ✅ |
| 4 | Depoimentos | ✅ |
| 5 | Planos — aprovado; preços e benefícios reais a validar com o Pedro | ✅ |
| 6 | Formulário | ✅ |
| 7 | Banner — versão provisória no ar (rótulo, CREF, frase e botão "Agendar avaliação"); versão final quando chegar a foto | 🟡 |
| 8 | Cabeçalho + menu lateral (logo oficial aplicado) | 🔍 em validação |
| 9 | Rodapé (com recado do desenvolvedor) — botão flutuante a decidir | 🔍 em validação |
| 10 | Abertura (preloader) | ⏳ |
| 11 | Revisão final: performance, acessibilidade, SEO e deploy | ⏳ |

A etapa 0 é necessária para a seção Sobre funcionar (projeto, fontes, cores e rolagem suave). Ela é pequena e não tem visual próprio para validar.

---

## 4. Direção visual — "Editorial atlético"

Aparência de revista de moda esportiva, não de site de academia. Sofisticação por **tipografia, respiro e movimento controlado pela rolagem**.

### Cores (provisórias — ajustar com o arquivo oficial do logo)

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-white` | `#FFFFFF` | Fundo principal |
| `--color-paper` | `#F6F5F2` | Fundo alternado de seções |
| `--color-ink` | `#0E0E0E` | Títulos, textos, seções de contraste |
| `--color-graphite` | `#1E252B` | Tom do monograma "PS" |
| `--color-muted` | `#6B6B6B` | Textos secundários |
| `--color-line` | `rgba(14,14,14,.12)` | Linhas finas de 1px |
| `--color-orange` | `#EE5A24` | CTA principal, destaques pontuais, cursor |

Regra: **laranja com economia** — no máximo um destaque por seção além dos botões.

### Tipografia (Google Fonts)

- **Títulos:** Archivo (condensada, peso 800–900, caixa alta)
- **Destaques:** Instrument Serif *itálico* — palavras-chave dentro dos títulos (ex.: "Treino com *propósito*")
- **Textos:** Inter (300–500)
- **Rótulos de seção:** Inter, caixa alta, espaçamento largo, no formato `(01) ▮▮— SOBRE —▮▮`: o nome da seção é a "pegada" de uma barra com anilhas laranjas nas pontas (inspirada no logo). Ao entrar na tela, a barra se estende e as anilhas encaixam. Componente reutilizável `Barra`

### Linguagem visual

- Muito espaço em branco e linhas finas separando blocos
- Textura de grão muito sutil sobre o fundo
- Fotos reveladas por máscara (efeito cortina)
- Botões magnéticos com texto que rola ao passar o mouse
- Cursor customizado (círculo laranja que cresce e mostra "arraste" ou "ver" sobre elementos interativos — apenas desktop)

### Movimento

- Rolagem suave com inércia (Lenis)
- Animações ligadas à rolagem (GSAP + ScrollTrigger)
- Respeitar `prefers-reduced-motion`: animações desligadas ou simplificadas
- Nada de animação gratuita: todo movimento guia a leitura

---

### Chamadas para o formulário

Botão principal: componente `Button` (laranja, magnético, texto que rola e seta que gira no hover).

| Onde | Chamada | Por quê |
|------|---------|---------|
| Banner | **"Agendar avaliação"** (principal) + "Ver planos" (secundário) | Primeira decisão, como no site do Mateus |
| Cabeçalho | "Agendar avaliação" | Sempre acessível durante a navegação |
| Botão flutuante | "Agendar" | Aparece depois do banner e some no formulário |
| Cards de planos | "Escolher este plano" | Leva ao formulário com o plano já selecionado |
| Rodapé | "Pronto para *começar*?" | Última chance antes de sair da página |

As seções de conteúdo (Sobre, Como funciona, Antes e depois, Depoimentos) ficam sem botão próprio, para a leitura fluir e a página não parecer insistente.

---

## 5. Stack e estrutura

**Stack:** React 18 · Vite · GSAP + ScrollTrigger + `@gsap/react` · Lenis · React Icons · Sharp (otimização de imagens) · CSS puro por componente (mesmo padrão de organização do projeto do Mateus). Componentes do 21st.dev usados como referência e adaptados ao visual.

```
SalomaoPersonal/
├── assets/source-images/     # originais (não vão para o site)
│   ├── Banner/
│   ├── FotosPedro/
│   ├── AntesDepois/
│   └── logo/
├── public/                   # imagens otimizadas (.webp)
│   ├── Banner/
│   ├── FotosPedro/
│   ├── AntesDepois/
│   └── logo/
├── scripts/
│   └── optimize-images.mjs
└── src/
    ├── components/           # Button, SectionLabel, Cursor, Header, Footer…
    ├── data/                 # TEXTOS e DADOS editáveis (sobre, planos, depoimentos, contatos)
    ├── hooks/                # useLenis, useReducedMotion…
    ├── pages/
    │   ├── Home.jsx
    │   └── sections/         # Sobre, ComoFunciona, AntesDepois, Depoimentos, Planos, Formulario, Banner
    ├── styles/               # global.css (tokens, fontes, reset)
    └── utils/                # formatWhatsApp
```

Ajustes em relação à estrutura copiada: `FotosMateus` → `FotosPedro`; `Cicatrizadas` e `Portfolio` → `AntesDepois`; `i18n/` removida (só português); nova pasta `src/data/` para o Pedro trocar textos e preços sem mexer nos componentes; nova pasta `src/hooks/`.

---

## 6. Detalhamento das seções

### Etapa 1 — Sobre

**Conteúdo**
- Rótulo: `(01) — SOBRE`
- Manifesto em texto grande (provisório): *"Eu não monto treinos. Eu construo **rotinas** que mudam a forma como você vive."*
- Foto do Pedro (placeholder até o envio)
- 2 parágrafos curtos sobre trajetória e filosofia (provisórios)
- Credenciais: Bacharel em Educação Física · CREF 211401-G/SP · especializações (provisório)
- Números: `2 anos de experiência` · `+50 alunos acompanhados` · `100% treinos personalizados`

**Visual e movimento**
- Manifesto que **acende palavra por palavra** conforme a rolagem (cinza claro → preto), com a palavra-chave em serifa itálica laranja
- Foto revelada por **cortina** (máscara que se abre) com leve aproximação
- Números em fonte fina e enorme, girando como **odômetro** ao entrar na tela
- Linhas finas separando credenciais

**Mobile:** coluna única — manifesto, foto, texto, números em grade 2×2.

**Critérios de validação:** leitura clara, efeito de palavra por palavra suave, foto e números funcionando no celular, sem travamentos.

---

### Etapa 2 — Como funciona

**Conteúdo:** 4 etapas, cada uma com número, título, texto curto e foto/ícone
1. **Conversa e avaliação** — objetivos, histórico de saúde, rotina e avaliação física
2. **Planejamento sob medida** — treino estruturado para a pessoa
3. **Treino acompanhado** — presencial ou online, com suporte
4. **Reavaliação e ajustes** — medir evolução e evitar estagnação

**Visual e movimento:** seção **trava na tela** e as etapas deslizam **horizontalmente** enquanto o usuário rola para baixo, como capítulos. Número gigante em contorno, barra laranja fina indicando progresso. Fundo preto para quebrar o branco da página.

**Mobile:** sem trava horizontal; etapas empilhadas com linha vertical laranja que se preenche na rolagem.

---

### Etapa 3 — Antes e depois

**Conteúdo:** título "Resultados *reais*"; para cada aluno: fotos antes/depois, primeiro nome, objetivo e tempo de treino (ex.: "16 semanas · emagrecimento"). Placeholders até as fotos chegarem.

**Visual e movimento:** a linha divisória entre antes e depois **atravessa a foto conforme a rolagem**; o usuário também pode arrastar. Setas e contador `01 / 04` para trocar de aluno, com transição de máscara.

**Observação:** publicar somente com autorização dos alunos.

---

### Etapa 4 — Depoimentos

**Conteúdo:** depoimentos com texto, nome, objetivo/plano e resultado (provisórios).

**Visual e movimento:** **um depoimento por vez** em tipografia grande, aspas gigantes em serifa itálica laranja, nome e resultado em texto pequeno. Troca automática e manual com transição de máscara.

---

### Etapa 5 — Planos

**Conteúdo (preços provisórios, editáveis em `src/data/planos.js`)**

*Presencial*
| Plano | Nome | Preço provisório |
|-------|------|------------------|
| 2x/semana | Início | R$ 400/mês |
| 3x/semana | Consistência — **Mais escolhido** | R$ 560/mês |
| 4x/semana | Performance | R$ 700/mês |
| 5x/semana | Evolução máxima | R$ 820/mês |

*Online (todo o Brasil)*
| Plano | Preço provisório |
|-------|------------------|
| Mensal | R$ 150/mês |
| Trimestral | R$ 130/mês |
| Semestral | R$ 120/mês |

Cada card: nome, frequência, preço, 3–4 benefícios e botão **"Escolher plano"**, que rola até o formulário com o plano **já selecionado**.

**Visual e movimento:** seletor `Presencial | Online` com indicador deslizante e preços trocando com animação numérica. Cards brancos com borda fina; o plano em destaque é preto com preço laranja e brilho sutil que segue o mouse.

**Mobile:** cards que **se empilham** na rolagem (efeito baralho).

---

### Etapa 6 — Formulário

**Formato:** conversacional, uma pergunta por vez em tipografia grande, opções em botões grandes, avanço com Enter, barra de progresso e botão de voltar.

**Perguntas**
1. Qual é o seu nome?
2. ~~Qual é o seu WhatsApp?~~ — removida: a mensagem já chega pelo WhatsApp da pessoa
3. Qual a sua idade?
4. Qual é o seu principal objetivo? — Emagrecimento · Ganho de massa muscular · Condicionamento físico · Saúde e qualidade de vida · Performance esportiva · Reabilitação e dores
5. Qual a sua experiência com treino? — Nunca treinei · Iniciante · Intermediário · Avançado
6. Prefere qual modalidade? — Presencial · Online
7. Quantos dias por semana você pode treinar? — 2 · 3 · 4 · 5 ou mais
8. Possui alguma lesão, dor ou restrição médica? (opcional)
9. Qual plano te interessa? — lista com os planos da modalidade escolhida + **"Ainda quero conversar com o personal"** (vem preenchido se o usuário clicou em um card de plano)
10. Quer deixar alguma mensagem? (opcional)

**Final:** resumo das respostas + botão **"Enviar pelo WhatsApp"** com mensagem formatada para o número do Pedro (provisório).

---

### Etapa 7 — Banner

**Conteúdo:** rótulo "PERSONAL TRAINER · CREF 211401-G/SP", nome **PEDRO SALOMÃO**, frase provisória ("Treino planejado. Resultado *acompanhado*."), botão **"Agendar avaliação"** (formulário). Demais elementos (nome, selos "Presencial" e "Online", botão secundário) serão decididos junto com a foto.

**Visual e movimento:** o nome gigante ocupa a largura da tela com a **foto aparecendo por dentro das letras**; ao rolar, as letras se expandem até a foto ficar em tela cheia, e então entram frase, botões e selos.

**Requisito da foto:** horizontal, mínimo 1920px de largura, com espaço livre de um lado para o texto. Ideal ter também uma versão vertical para celular.

---

### Etapa 8 — Cabeçalho

Logo PS, links (Sobre, Método, Resultados, Planos), botão laranja **"Agendar avaliação"**. Transparente sobre o banner e branco com desfoque ao rolar; esconde ao descer e reaparece ao subir. Menu mobile em tela cheia com links grandes animados.

### Etapa 9 — Rodapé + botão flutuante

Rodapé preto revelado por baixo da página (efeito cortina), chamada final "Pronto para *começar*?" com botão, contatos, Instagram, CREF, "São Paulo — SP" e recado do desenvolvedor.
Botão flutuante "Agendar" que aparece após o banner e some ao chegar no formulário.

### Etapa 10 — Abertura

Contador 0 → 100 com o monograma PS desenhado em traço; cortina sobe revelando o banner. ~2 segundos, apenas na primeira visita da sessão.

### Etapa 11 — Revisão final

Performance (meta: 90+ no PageSpeed mobile), acessibilidade (contraste, navegação por teclado, textos alternativos), SEO local (título, descrição, dados estruturados de "Personal Trainer em São Paulo"), favicon, imagem de compartilhamento e deploy na Vercel.

---

## 7. Pendências com o Pedro

- [x] Logo oficial (PNG com fundo transparente; versões geradas por `npm run images:optimize`)
- [ ] Foto horizontal para o banner (+ versão vertical, se possível)
- [ ] Fotos dele para o Sobre
- [ ] Fotos de antes e depois (com autorização dos alunos)
- [ ] Texto do Sobre e frase do banner
- [ ] CREF, número de anos de experiência e de alunos
- [ ] Planos e preços reais
- [ ] Depoimentos reais
- [x] Número de WhatsApp e Instagram — (11) 97720-8885 · @salomao.personal · CREF 211401-G/SP
