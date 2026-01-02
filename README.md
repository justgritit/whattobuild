# WhatToBuild

AI-powered startup idea generator. Generate ideas in seconds with quick search, or go deep with the problem-first discovery wizard.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (React 19 + SSR)
- **Routing**: [TanStack Router](https://tanstack.com/router) (file-based)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **AI**: [OpenAI Responses API](https://platform.openai.com/docs/api-reference/responses) with Zod structured outputs
- **Build**: [Vite](https://vitejs.dev/)
- **Testing**: [Vitest](https://vitest.dev/)

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment file and add your OpenAI API key
cp env.example .env

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | Your OpenAI API key |
| `OPENAI_MODEL` | No | Model to use (default: `gpt-4o-mini`) |

## Project Structure

```
src/
├── components/
│   ├── ui/           # Button, Card, Badge, Input
│   ├── Header.tsx
│   └── BrandMark.tsx
├── routes/
│   ├── __root.tsx    # App shell & layout
│   ├── index.tsx     # Landing page
│   ├── search.tsx    # Quick idea search
│   └── wizard.tsx    # Problem-first wizard
├── server/
│   ├── llm.server.ts     # OpenAI helper
│   ├── schemas.ts        # Zod schemas
│   ├── ideas.server.ts   # Search API
│   └── wizard.server.ts  # Wizard APIs
└── styles.css        # Tailwind config & theme
```

## Features

### Quick Search
Type a domain, audience, or keyword. Get structured ideas with difficulty ratings, MVP steps, and tech stack suggestions.

### Build Wizard
Three-step guided workflow:
1. **Problem Discovery** - Generate problem statements using JTBD framework
2. **Solution Exploration** - Explore solutions using SIT, TRIZ, Blue Ocean frameworks
3. **Execution Plan** - Generate PRD, epics, milestones, and risk assessment

Export your plan to Markdown with one click.

## Scripts

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
npm run preview  # Preview production build
npm run test     # Run tests
```

## License

MIT
