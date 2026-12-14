<div align="center">

<img src="public/logo/logo.webp" alt="Pedro Salomão · Personal Trainer" width="320" />

# Pedro Salomão · Personal Trainer

**Treino planejado. Resultado acompanhado.**

Landing page profissional para personal trainer em São Paulo, com atendimento presencial e online.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=black)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Lenis-1.3-ee5a24?style=flat-square)](https://lenis.darkroom.engineering/)
[![WhatsApp](https://img.shields.io/badge/Leads-WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/5511977208885)

</div>

---

## Sobre o projeto

Site de página única feito para apresentar o trabalho do **Pedro Salomão**, bacharel em Educação Física pela **Unesp** (CREF 211401-G/SP), e transformar visitantes em alunos. Todo o caminho leva ao mesmo lugar: uma **avaliação agendada pelo WhatsApp**, com as respostas do visitante já organizadas na mensagem.

O visual é sóbrio e editorial, em **branco, preto e laranja**, com tipografia condensada nos títulos, serifa itálica nos destaques e animações guiadas pela rolagem.

---

## Seções

| Seção | O que faz |
|-------|-----------|
| **Banner** | Frase de impacto, CREF e chamada para agendar a avaliação |
| **Sobre** | Apresentação, formação, especialidades e números animados |
| **Método** | As 4 etapas do acompanhamento em rolagem horizontal no desktop, com números que se preenchem |
| **Resultados** | Comparador de antes e depois com arraste |
| **Depoimentos** | Depoimentos que trocam sozinhos, com barras de progresso |
| **Planos** | Planos presenciais e online. Ao escolher um, ele já chega selecionado no formulário |
| **Avaliação** | Formulário em 10 etapas, uma pergunta por vez, enviado pelo WhatsApp |

### Destaques

- **Formulário guiado:** barra de progresso, validação por etapa, resumo final com edição e atalhos de teclado no desktop.
- **Estado e cidade:** lista de cidades carregada da API do IBGE, com campo de texto livre caso a consulta falhe.
- **Integração com WhatsApp:** a mensagem chega pronta, com nome, idade, cidade, objetivo, plano e as demais respostas.
- **Animações:** GSAP + ScrollTrigger com rolagem suave (Lenis), respeitando quem prefere menos movimento (`prefers-reduced-motion`).
- **Responsivo:** pensado para celular e desktop. Os planos se empilham como um baralho no celular.
- **Menu lateral:** navegação entre seções, contatos e redes sociais.
- **Imagens otimizadas:** um script converte as fotos originais em WebP leves.

---

## Stack

```
React 18             →  Interface
Vite 5               →  Servidor de desenvolvimento e build
GSAP + ScrollTrigger →  Animações guiadas pela rolagem
@gsap/react          →  Integração do GSAP com React (useGSAP)
Lenis                →  Rolagem suave
React Icons          →  Ícones
Sharp + heic-convert →  Otimização de imagens (WebP)
CSS puro             →  Um arquivo de estilo por componente
```

---

## Rodando localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/salomao-personal.git
cd salomao-personal

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:5173** no navegador.

### Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre a versão de produção localmente |
| `npm run images:optimize` | Converte as imagens de `assets/source-images` em WebP dentro de `public/` |

---

## Imagens

As fotos originais ficam em `assets/source-images`, separadas por pasta. O script de otimização converte cada uma em WebP, já redimensionada, mantendo o nome do arquivo:

| Pasta de origem | Destino | Largura máxima |
|-----------------|---------|----------------|
| `Banner/` | `public/Banner/` | 1920 px |
| `FotosPedro/` | `public/FotosPedro/` | 1200 px |
| `AntesDepois/` | `public/AntesDepois/` | 1400 px |
| `logo/logo.png` | `public/logo/` e `public/favicon.png` | — |

Basta colocar o arquivo na pasta e rodar `npm run images:optimize`. Fotos HEIC do iPhone também são aceitas.

---

## Estrutura do projeto

```
├── assets/source-images/   # Imagens originais (entrada do script)
├── public/                 # Imagens otimizadas, logo e favicon
├── scripts/
│   └── optimize-images.mjs # Conversão das imagens para WebP
└── src/
    ├── components/         # Header, menu lateral, rodapé, botão, logo…
    ├── data/               # Todos os textos e dados do site (planos, perguntas, contatos…)
    ├── hooks/              # useLenis (rolagem suave)
    ├── pages/
    │   ├── Home.jsx        # Página principal
    │   └── sections/       # Banner, Sobre, Método, Resultados, Depoimentos, Planos, Avaliação
    ├── styles/             # Variáveis e estilos globais
    └── utils/              # WhatsApp, cidades do IBGE, rolagem, destaque de palavras
```

