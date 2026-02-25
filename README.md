# Floresce – Clínica de Medicina e Psicoterapia

Site institucional da Clínica Floresce, desenvolvido em Next.js 14 com App Router, TypeScript e Tailwind CSS.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** v3
- **Lucide React** (ícones)
- Google Fonts: Cormorant Garamond + Outfit

## Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Header + Footer)
│   ├── page.tsx            # Home page
│   ├── sobre/page.tsx      # Sobre Nós
│   ├── clinicas/page.tsx   # Nossas Clínicas
│   ├── servicos/page.tsx   # Serviços (accordion)
│   ├── educacao/page.tsx   # Educação Continuada
│   └── not-found.tsx       # 404
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Topbar + nav + mobile menu
│   │   └── Footer.tsx      # Footer completo
│   ├── sections/
│   │   ├── HeroSection.tsx         # Hero da home
│   │   └── HomeSections.tsx        # TrustBar, Audience, About, Services, Clinics, Process, Media
│   └── ui/
│       └── index.tsx       # SectionTag, SectionHeading, PageHero, CtaBanner, TagPill
├── lib/
│   └── data.ts             # Todos os dados/conteúdo do site
└── styles/
    └── globals.css         # CSS global + Tailwind + custom classes
```

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Build de produção
npm run build
npm start
```

O site ficará disponível em: http://localhost:3000

## Personalização

### Conteúdo
Todo o conteúdo do site está centralizado em **`src/lib/data.ts`**:
- `SITE` — telefone, WhatsApp, e-mail, redes sociais
- `SERVICES` — os 6 serviços com título, descrição e tags
- `CLINICS` — as 3 unidades com endereço e detalhes
- `TEAM` — as sócias com bio e especialidades
- `PROCESS_STEPS` — etapas da jornada de cuidado

### Cores
As cores principais estão definidas como variáveis CSS em `globals.css`:
```css
--teal:    #2a7a6e   /* verde principal */
--navy:    #1a2e3b   /* azul escuro */
--gold:    #b8925a   /* dourado/terracota */
```

E também no `tailwind.config.ts` para uso com classes do Tailwind.

### Imagens
Para adicionar fotos reais da clínica:
1. Adicione as imagens em `public/images/`
2. Use `<Image>` do Next.js nos componentes que têm placeholders de emoji
3. Os principais pontos para trocar são: `HeroSection.tsx`, `AboutPreview` (foto das sócias), `HomeSections.tsx` (clinics cards) e `sobre/page.tsx`

## Deploy

O projeto está pronto para deploy na **Vercel**:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Ou conecte o repositório GitHub diretamente na Vercel para deploy automático.
