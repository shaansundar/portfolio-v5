<!-- Generated: 2026-05-06 | Files scanned: app/data.ts | Token estimate: ~600 -->

# Data

There is no database. All content is a single TypeScript module: `app/data.ts` (~320 lines). It is the system of record.

## Types

```ts
Tone      = "warm" | "muted" | "cool" | "deep"
Cover     = { tone: Tone; subject: string }
BodyBlock = { kind: "p" | "h"; text: string }
          | { kind: "quote"; text: string; attribution: string }

Post      = { title; slug; date(YYYY-MM-DD); readTime; cats: string[];
              excerpt; cover: Cover; body: BodyBlock[] }
Project   = { slug; title; year; role; client; duration; team; summary;
              tags: string[]; cover: Cover; shots: Cover[];
              sections: { h: string; p: string }[] }
Category  = { id: string; label: string }
```

## Exports & usage

| Export | Shape | Read by |
|--------|-------|---------|
| `CATEGORIES` | `Category[]` (9) | `/`, `/writing`, post page (label lookup by `id`) |
| `POSTS` | `Post[]` (9) | `/`, `/writing`, `/writing/[slug]`, `generateStaticParams` |
| `PROJECTS` | `Project[]` (5) | `/`, `/projects`, `/projects/[slug]`, `generateStaticParams` |
| `ABOUT` | `{ intro; paragraphs[]; facts: {k,v}[] }` | `/about` |
| `fnDate(iso)` | `"Apr 22"` | post listings, post head |
| `fnYear(iso)` | `2026` | post listings, post head |

## Categories

`engineering · experiments · tinkering · client-work · side · psychedelics · people · philosophy · two-cents`

A post's `cats: string[]` references `Category.id`. `CategoryFilter` computes counts per category dynamically.

## Ordering invariants

- **POSTS**: newest-first by date. `/writing/[slug]` post-nav assumes this:
  - `prev = POSTS[idx + 1]` → older
  - `next = POSTS[idx - 1]` → newer
  - Display number = `POSTS.length - idx` (so #1 is the oldest).
- **PROJECTS**: most recent first by year. `/projects/[slug]` post-nav uses naive index:
  - `prev = PROJECTS[idx - 1]`, `next = PROJECTS[idx + 1]`.

## Cover system

Every Post and Project has a `cover: Cover`. Project additionally has `shots: Cover[]` — paired 1-for-1 with `sections` in `/projects/[slug]`; trailing shots beyond `sections.length` render as standalone images. `FieldImage` maps `tone` → CSS gradient via `data-tone="warm|muted|cool|deep"`. No real images; everything is a generated duotone+grain+vignette placeholder. `FieldImage` accepts an optional `src` prop but no caller currently passes one.

## Adding content

```
1. Edit app/data.ts
2. Add object to POSTS or PROJECTS (slug must be unique, kebab-case)
3. For posts: prepend to keep newest-first order
4. Build → generateStaticParams picks it up automatically
```

## Not present

- No CMS, no MDX, no markdown loader.
- No `public/` images referenced from content (only default Next template SVGs).
- No `.env`, no API keys, no fetch.
