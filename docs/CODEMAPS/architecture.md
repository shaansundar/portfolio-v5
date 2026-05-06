<!-- Generated: 2026-05-06 | Files scanned: 14 source + 1 css | Token estimate: ~700 -->

# Architecture

A static-content personal portfolio: Next.js 16 App Router, React 19, TypeScript 5, custom CSS. No backend, no database, no API routes — content lives in a single TypeScript module and ships pre-rendered.

## Stack

- **Next.js** 16.2.4 (App Router, RSC, `generateStaticParams`)
- **React** 19.2.4
- **TypeScript** 5 (`strict: true`, `paths: { "@/*": ["./*"] }`)
- **Tailwind CSS** 4 (via `@tailwindcss/postcss`) — present but unused; `globals.css` is hand-written
- **next/font/google** (Inter Tight, JetBrains Mono)
- **pnpm** workspace (`pnpm-workspace.yaml`)

## Top-level layout

```
portfolio-v5/
├── app/                  Next.js App Router root
│   ├── layout.tsx        Root layout: fonts + <body>
│   ├── page.tsx          Home (/)
│   ├── globals.css       ~1000 lines of custom "Field Notes" CSS
│   ├── data.ts           SOLE content source: POSTS, PROJECTS, CATEGORIES, ABOUT
│   ├── components/       PageShell, CategoryFilter, FieldImage, Interactive(unused)
│   ├── writing/          /writing + /writing/[slug]
│   ├── projects/         /projects + /projects/[slug]
│   └── about/            /about
├── public/               5 static SVGs (default Next template, unused in UI)
├── next.config.ts        Empty NextConfig
├── tsconfig.json         strict + bundler resolution
└── package.json          3 deps, 7 devDeps
```

## Render strategy

```
Build time
  └─ generateStaticParams() reads data.ts
       └─ pre-renders all /writing/[slug] + /projects/[slug] pages
Runtime
  └─ Static HTML served. PageShell hydrates only for sidebar/drawer state.
```

All routes are RSC by default. Only three components are `"use client"`:
- `Chrome.tsx` (PageShell) — mount animation + mobile drawer state
- `CategoryFilter.tsx` — filter pill state
- `Interactive.tsx` — LiveClock + WorkCursor (currently unused, stale)

## Data flow

```
data.ts
  ├─ CATEGORIES → CategoryFilter pills, Post page tags
  ├─ POSTS      → Home (slice 5), /writing, /writing/[slug] + prev/next nav
  ├─ PROJECTS   → Home (slice 3), /projects, /projects/[slug] + prev/next nav
  └─ ABOUT      → /about (intro, paragraphs, facts)
```

There is no fetch, no async I/O, no environment variables consumed at runtime. Content edits = code edits.

## Conventions

- Custom CSS class prefix `fn-` (Field Notes) for layout, `fi-` for FieldImage.
- Slugs are `kebab-case`; post nav assumes POSTS array is sorted newest-first (`POSTS[idx-1]` = newer).
- `Active` discriminated union (Chrome.tsx) drives sidebar highlight; `post`/`project` map to writing/projects respectively.
- Dynamic route params are `Promise<{slug}>` — Next.js 16 async params.
