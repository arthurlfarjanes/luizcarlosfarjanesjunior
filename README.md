# Luiz Carlos Farjanes Junior — Portfólio & Infraestrutura de TI

Landing page portfólio 3D interativa desenvolvida em **PT-BR** para **Luiz Carlos Farjanes Junior**, Analista de Suporte Técnico (N1/N2) e Infraestrutura de TI com mais de 20 anos de experiência em ambientes corporativos e setor público.

## Visão Geral & Funcionalidades

- **Hero 3D Interativa:** cenário em `<canvas>` 2D com projeção 3D matemática pura (cubo de servidor wireframe, lâminas internas e malha topológica com nós `#06B6D4`), interativo ao mouse e sincronizado ao scroll (zoom-out, rotação no eixo Y e parallax) via GSAP ScrollTrigger.
- **Indicadores de Autoridade:** 4 KPIs com contadores animados na entrada e faixa monocromática de ambientes atendidos (*Dell, Sonda I.T., Câmara Municipal de São Vicente, Assistec e DMI Solutions*).
- **Serviços (Bento Grid):** 5 cards técnicos com efeito 3D tilt, *spotlight border* acompanhando o cursor, ícones SVG autorais e tags em `JetBrains Mono`.
- **Sobre (Moldura HUD):** retrato editorial com cantoneiras HUD, parallax suave no scroll, elevação Z no hover e acesso direto ao currículo completo em PDF.
- **Trajetória Profissional:** timeline vertical com linha central luminosa preenchida progressivamente pelo scroll (2002–2025) e CTA para visualização do currículo em nova aba.
- **Formação Acadêmica & Técnica:** 3 cards no estilo crachá digital corporativo com entrada lateral escalonada.
- **Contato / Footer 3D:** globo de partículas 3D sutil com ponto pulsante destacado nas coordenadas do litoral de SP (São Vicente / Baixada Santista) e links diretos para WhatsApp, E-mail e LinkedIn.
- **CTA Flutuante WhatsApp:** botão fixo no canto inferior direito com efeito `pulse` contínuo e link direto para orçamento.

## Stack Técnica

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Static Prerendering)
- **UI & Estilização:** [React 19](https://react.dev/) + [Tailwind CSS v4](https://tailwindcss.com/)
- **Animações:** [GSAP 3](https://gsap.com/) + `ScrollTrigger`
- **Gráficos 3D:** HTML5 Canvas 2D com projeção 3D nativa (zero dependência de WebGL, pausa automática via `IntersectionObserver`)
- **Linguagem:** TypeScript
- **Ativos:** Imagens otimizadas em WebP (`sharp`) + ícones SVG puros sem bibliotecas externas

## Identidade Visual

| Token | Valor | Uso |
| --- | --- | --- |
| Fundo principal | `#0B0F19` | Background base |
| Superfície / Cards | `#131B2E` | Cards Enterprise Dark + Glassmorphism sutil |
| Primária | `#2563EB` | Botões principais e acentos |
| Acento 3D | `#06B6D4` | Nós 3D, bordas HUD, tags e timeline |
| Status | `#10B981` | Badge pulsante de disponibilidade e beacon SP |
| Texto principal | `#F8FAFC` | Títulos e destaques |
| Texto secundário | `#94A3B8` | Parágrafos e metadados |

- **Tipografia:** `Space Grotesk` (títulos), `Inter` (corpo) e `JetBrains Mono` (datas, códigos e tags).

## Estrutura do Projeto

```text
├── public/
│   ├── docs/
│   │   └── V1_Curriculo_Luiz_Carlos_Farjanes_Junior.pdf
│   └── imagens/
│       ├── favicon.webp
│       ├── hero-foto.webp
│       ├── logo_horizontal.webp
│       └── sobre-foto.webp
├── src/
│   ├── app/
│   │   ├── apple-icon.png
│   │   ├── globals.css
│   │   ├── icon.png
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── AuthoritySection.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── EducationSection.tsx
│   │   ├── FooterGlobe3D.tsx
│   │   ├── HeroScene3D.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Icons.tsx
│   │   ├── Navbar.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── TimelineSection.tsx
│   │   └── WhatsAppFloat.tsx
│   └── data/
│       └── portfolio.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Como Executar Localmente

Pré-requisitos: **Node.js 20+** e **npm**.

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Build de Produção

```bash
npm run build
npm run start
```

## Personalização de Conteúdo & SEO

- **Textos, contatos, KPIs, serviços, experiências e formação:** centralizados em [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **SEO, Open Graph e Schema.org (JSON-LD):** centralizados em [`src/lib/seo.ts`](src/lib/seo.ts), [`src/app/robots.ts`](src/app/robots.ts), [`src/app/sitemap.ts`](src/app/sitemap.ts) e [`src/app/manifest.ts`](src/app/manifest.ts).
- **Domínio de produção:** defina `NEXT_PUBLIC_SITE_URL` (veja `.env.example`) na plataforma de hospedagem para gerar URLs canônicas, Open Graph, `sitemap.xml` e `robots.txt` apontando para o domínio final.
- **Imagens e logotipo:** substituíveis em `public/imagens/` (formato WebP recomendado; preview social em `public/imagens/og-image.png`).
- **Currículo em PDF:** substituível em `public/docs/` (atualize `CONTACT.resumeUrl` em `src/data/portfolio.ts` caso mude o nome do arquivo).
