<!-- Generated: 2026-05-06 | Files scanned: app/** | Token estimate: ~250 -->

# Backend

There is no backend. This codemap is intentionally short.

## What's not here

- No `app/api/**` route handlers
- No Server Actions (no `"use server"` directives)
- No middleware (`middleware.ts` absent)
- No database client, no ORM
- No external service SDK (Stripe, Supabase, Auth provider, etc.)
- No environment variables consumed by runtime code (no `process.env.*` reads in `app/**`)

## What looks like backend but isn't

`generateStaticParams()` and `generateMetadata()` in `app/writing/[slug]/page.tsx` and `app/projects/[slug]/page.tsx` run **at build time only**. They read in-process from `app/data.ts` — pure synchronous array `.find` / `.map`.

```
app/writing/[slug]/page.tsx → POSTS.find(p => p.slug === slug) → notFound() | render
app/projects/[slug]/page.tsx → PROJECTS.find(p => p.slug === slug) → notFound() | render
```

`notFound()` from `next/navigation` is the only "edge" case — it returns Next's built-in 404.

## Implication

If a backend is ever added (forms, comments, RSS generation, view counters), it should live under `app/api/**` as Next 16 Route Handlers and a new section should be added here with the route → handler → service → store mapping.
