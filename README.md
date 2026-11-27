# Abhilasha Malik — Marketing Portfolio

A marketing portfolio built with TanStack Start, React, TypeScript, and Tailwind CSS.

## Development

Install [Bun](https://bun.sh) or Node.js, then:

```sh
bun install   # or: npm install
bun run dev   # or: npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Script          | Description              |
| --------------- | ------------------------ |
| `bun run dev`   | Start Vite dev server    |
| `bun run build` | Production build (Nitro) |
| `bun run preview` | Preview production build |
| `bun run test`  | Run Vitest               |
| `bun run lint`  | ESLint                   |

## Project structure

- `src/lib/portfolio-data.ts` — portfolio content (edit copy and case studies here)
- `src/components/portfolio/` — layout and presentation
- `src/routes/` — file-based routes (TanStack Router)
- `src/server.ts` — SSR entry wrapper with error handling

## Stack

- [TanStack Start](https://tanstack.com/start) & [TanStack Router](https://tanstack.com/router)
- React 19
- Tailwind CSS 4
- Nitro (production server bundle)# portfolio
