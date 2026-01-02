# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
npm run test     # Run tests with Vitest
npm run preview  # Preview production build
```

## Environment Setup

Copy `env.example` to `.env` and add your OpenAI API key:
- `OPENAI_API_KEY` - Required for AI features
- `OPENAI_MODEL` - Optional, defaults to `gpt-4o-mini`

## Architecture

This is a **TanStack Start** application (React 19 + full-stack SSR framework) with file-based routing.

### Key Technologies
- **TanStack Start**: Full-stack React framework with SSR/streaming via Nitro
- **TanStack Router**: File-based routing in `src/routes/`
- **Tailwind CSS v4**: Using `@theme` directive for design tokens in `src/styles.css`
- **Vite**: Build tool with `vite-tsconfig-paths` for `@/*` path aliases

### Route Structure
- `src/routes/__root.tsx` - App shell with layout, meta tags, and devtools
- `src/routes/index.tsx` - Landing page
- `src/routes/search.tsx` - Quick idea search
- `src/routes/wizard.tsx` - Multi-step problem-first wizard (state persisted to localStorage)

### Server Functions
Uses TanStack Start's `createServerFn` for RPC-style server functions:
- `src/server/ideas.server.ts` - `searchBuildIdeas()` for quick search
- `src/server/wizard.server.ts` - `generateProblems()`, `generateSolutions()`, `generateExecutionPlan()` for wizard steps
- `src/server/llm.server.ts` - Shared `callOpenAI()` helper with retry/backoff logic

Server functions are called directly from components and run on the server.

### UI Components
Located in `src/components/ui/`:
- `Button`, `Card`, `Badge`, `Input` - Core components using `cn()` from `cn.ts` for class merging
- Card variants: `default`, `elevated`, `outline`, `accent`, `dark`

### Design System
Monochrome black/white theme in `src/styles.css` using Tailwind v4's `@theme`:
- Surface colors: `bg` (#FFFFFF), `surface`, `surface2`, `surface3`
- Text: `ink` (#000000), `muted`, `muted2`
- Accent: Pure black (`accent` = #000000)
- Typography: Space Grotesk (display), JetBrains Mono (code)
- Animation utilities: `animate-fade-in`, `animate-fade-in-up`, `animate-slide-in-right`

### Footer
Styled after learnaigowhere.com with:
- Navigation links
- "grit" dictionary definition branding
- "Built by JustGritIt" attribution with link
