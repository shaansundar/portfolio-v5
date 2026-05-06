<!-- Generated: 2026-05-06 | Files scanned: 9 tsx + 1 css | Token estimate: ~750 -->

# Frontend

App Router page tree, component hierarchy, and client/server boundaries.

## Page tree

```
/                         app/page.tsx              [RSC]   Hero + recent 5 posts + top 3 projects
/writing                  app/writing/page.tsx      [RSC]   All posts with category filter (wide)
/writing/[slug]           app/writing/[slug]/page.tsx [RSC] Post body, FieldImage cover, prev/next
/projects                 app/projects/page.tsx     [RSC]   All projects, alternating flip layout
/projects/[slug]          app/projects/[slug]/page.tsx [RSC] Case study sections + shots, prev/next
/about                    app/about/page.tsx        [RSC]   Bio paragraphs + facts table + portrait
```

All `[slug]` routes pre-render via `generateStaticParams` from POSTS/PROJECTS. Each exports `generateMetadata` (async params).

## Component hierarchy

```
RootLayout (layout.tsx)
└── <html className="{interTight} {jetbrainsMono}">
    └── <body>
        └── PageShell (Chrome.tsx) ─────────── "use client"
            ├── Sidebar (desktop ≥960px)
            │   ├── Monogram
            │   ├── name + meta (notebook №, started, edition)
            │   ├── Nav links (Home/2 Cents/Projects/About)
            │   ├── NowBlock
            │   └── Elsewhere (email/twitter/github)
            ├── MobileBar (<960px sticky header)
            ├── MobileDrawer (slide-in panel, Esc-dismissible)
            ├── <main> { children }
            └── Footer (find me / pages / colophon)
```

## Per-route children

- **Home**: `<header.fn-hero>` + `<section>` × 2 → `CategoryFilter(limit=5,compact)` + 3× `FieldImage` cards
- **/writing**: `<header.fn-page-head>` + `CategoryFilter(variant=wide,showCounts)`
- **/writing/[slug]**: post head → `FieldImage` cover (16/8) → body blocks (`p`/`h`/`quote`) → signature → prev/next
- **/projects**: header + `PROJECTS.map` × `FieldImage` (4/3) with `data-flip={i%2===1}`
- **/projects/[slug]**: stats grid → `FieldImage` cover (16/9) → sections, each followed by an inline shot if available → trailing extra shots → prev/next
- **/about**: 2-col grid `<div.fn-about-text>` + `<aside>` (portrait + facts)

## Components

| File | Boundary | Purpose | Exports |
|------|----------|---------|---------|
| `components/Chrome.tsx` | client | Page shell, navigation, mobile drawer, mount animation | `PageShell`, `Active` |
| `components/CategoryFilter.tsx` | client | Pill-button category filter + entry list with date side rail | `CategoryFilter` |
| `components/FieldImage.tsx` | server | Duotone+grain+vignette figure placeholder, tone-themed | `FieldImage` |
| `components/Interactive.tsx` | client | `LiveClock` (Berlin tz), `WorkCursor` (cursor follow). **Unused.** | `LiveClock`, `WorkCursor` |

## Client-side state

- `PageShell.mounted` — boolean, flips after 30ms `setTimeout` to drive `data-mounted` entrance animation (CSS reads it for opacity/translateY).
- `PageShell.drawerOpen` — boolean, mobile drawer; `useEffect` locks `document.body.style.overflow` and listens for `Escape`.
- `CategoryFilter.activeCat` — string, default `"all"`. `useMemo` filters posts when it or `posts`/`limit` change.

## Styling

- Single `globals.css` (~1000 lines), custom-property-driven palette: `--paper`, `--ink`, `--accent` (cinnabar #b73318).
- All component styles use `fn-` and `fi-` class prefixes; no CSS Modules, no styled-components, no Tailwind utilities (Tailwind 4 is installed but the stylesheet is hand-written).
- Responsive breakpoint at 960px (sidebar collapses → mobile bar/drawer); secondary at 420px.
- `prefers-reduced-motion` disables all transitions/animations globally.
