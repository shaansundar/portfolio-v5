# Publishing guide

This site is content-managed by **Keystatic** (a free, git-backed CMS). Content lives in the repo as files under `content/`. You can edit it two ways — through Keystatic's visual editor, or by editing the markdown files directly. They are interchangeable: edits made in either place are the same files.

---

## Setup (one-time)

```sh
pnpm install
pnpm dev
```

Open two tabs:

- **The site:** http://localhost:3000
- **The admin:** http://localhost:3000/keystatic

The admin runs only locally (`storage: { kind: "local" }`). It writes directly to the working tree, so anything you save there shows up immediately in the site dev server and as a regular file change in `git status`.

---

## Publishing a new post via the Keystatic UI

This is the path most of the time.

1. Visit http://localhost:3000/keystatic.
2. In the sidebar click **Posts → Add Post**.
3. Fill the fields:

   | Field | What goes here |
   |---|---|
   | **Title** | The post's display title — e.g. `On building interfaces that disappear` |
   | **URL slug** | Auto-generated from the title; you can override. Use kebab-case. This becomes `/writing/{slug}` |
   | **Date** | Publication date (calendar picker). Posts list newest-first by this field |
   | **Read time** | Minutes (1–60) |
   | **Excerpt** | 1–2 sentences shown on the listings page and in `<meta description>` |
   | **Categories** | Multi-select. Pick one or more from the 9 fixed categories (see list below) |
   | **Cover tone** | `warm` / `muted` / `cool` / `deep` — controls the duotone of the placeholder cover |
   | **Cover subject** | Short phrase that appears as a caption on the placeholder cover (e.g. `a quiet workspace at golden hour`) |
   | **Body** | The post content (rich editor — see "Body syntax" below) |

4. Click **Create** (top-right).
5. The file is written to `content/posts/{slug}.mdoc`. The site dev server picks it up immediately. Visit `/writing/{slug}` to see it.
6. To ship it: `git add content/posts/{slug}.mdoc && git commit -m "post: …"` and push.

That's it.

---

## Publishing by editing files directly

If you'd rather just write markdown:

1. Create a file at `content/posts/your-slug.mdoc`. The filename **is** the URL slug — keep it kebab-case.
2. Paste this template and fill it in:

   ```markdown
   ---
   title: A title in plain text
   date: 2026-05-06
   readTime: 6
   excerpt: >-
     One or two sentences. The >- means "fold newlines, strip the trailing one"
     — useful for soft-wrapping in the source while keeping a single string.
   cats:
     - engineering
     - philosophy
   coverTone: warm
   coverSubject: a short phrase for the placeholder caption
   ---
   First paragraph goes right after the closing `---`. Blank lines separate
   paragraphs.

   ## A subheading

   Subheadings are `##` (level 2). Other levels render as level 2 too — keep
   it flat.

   {% quote text="The quote you want to pull out, no surrounding curly quotes." attribution="Author Name" /%}

   Another paragraph. Markdown emphasis like *italics* and **bold** works
   inside paragraphs.
   ```

3. Save. Reload the dev server tab — the post appears at `/writing/your-slug`.

---

## Body syntax (Markdoc)

The body field uses [Markdoc](https://markdoc.dev) — markdown plus a couple of named tags. The site only renders three things specially:

| Element | Source |
|---|---|
| **Paragraphs** | Plain text separated by blank lines |
| **Section heading** | `## Heading text` (level 2 — accent dash + serif weight) |
| **Pull quote with attribution** | `{% quote text="…" attribution="…" /%}` (self-closing) |

Inline emphasis (`*italics*`, `**bold**`, `[links](url)`, `` `code` ``) renders with the default markdoc renderers.

**Things to avoid for now:**
- `# H1` — the page already renders an h1 from the `title` field.
- Custom HTML — the safelist is intentionally tiny.
- `>` blockquote markdown — the design uses the `{% quote %}` tag instead so quotes get an attribution slot.

---

## Categories (fixed list)

The 9 valid category ids are defined in `app/types.ts` and surfaced by the multi-select. Use the **value**, not the label:

| Label | id |
|---|---|
| Engineering | `engineering` |
| Experiments | `experiments` |
| Tinkering | `tinkering` |
| Client Work | `client-work` |
| Side Projects | `side` |
| Psychedelics | `psychedelics` |
| People | `people` |
| Philosophy | `philosophy` |
| 2 Cents | `two-cents` |

To add or rename a category, edit `CATEGORIES` in `app/types.ts` (it's the source of truth for both the schema and the runtime renderers).

---

## Cover tones

Covers are placeholder duotones, not real images. Pick the tone that fits the post:

| value | feel |
|---|---|
| `warm` | golden, dusk, paper |
| `muted` | overcast, dry, neutral |
| `cool` | grey-blue, glass, mid-day |
| `deep` | shadowy, late-night, charcoal |

The `coverSubject` is shown as a tiny caption tag inside the placeholder. If/when you wire in real images later, you can extend `FieldImage` to read a `src` (the prop is already there).

---

## Editing projects

Projects live in `content/projects/*.yaml`. Same flow as posts but no Markdoc body — the case-study content is structured as an ordered list of `sections` (`h` heading + `p` paragraph). The `shots` array pairs 1-for-1 with `sections` for inline placeholders; trailing shots beyond the section count render as standalone images at the end.

Use the Keystatic UI under **Projects → Add Project**, or edit YAML directly.

---

## Editing the About page

`content/about/index.yaml` is a singleton (one file, not a collection). Edit it under **About page** in the Keystatic sidebar, or directly in the file. `paragraphs` is an array of text blocks; `facts` is a list of `{k, v}` rows shown in the side panel.

---

## Where things live

```
content/
  posts/                  # one .mdoc per post
    interfaces-that-disappear.mdoc
    …
  projects/               # one .yaml per project
    aurora.yaml
    …
  about/
    index.yaml            # singleton

keystatic.config.ts       # collections + fields schema

app/
  types.ts                # CATEGORIES, Tone, fnDate, fnYear (shared)
  content.ts              # server-only reader API used by all pages
  components/PostBody.tsx # Markdoc → React (paragraph / heading / quote)
  keystatic/              # the /keystatic admin UI
  api/keystatic/          # the route handler that reads/writes files
```

`app/data.ts` is gone — its job is now split between `types.ts` (constants/types) and `content.ts` (the reader).

---

## Publishing from an agent (Hermes)

There's a small Node script — `scripts/publish-post.mjs` — that the Hermes agent calls to publish a post end-to-end:

1. Validates the input against the Keystatic schema (categories, tones, date format, slug shape).
2. Writes `content/posts/{slug}.mdoc` with proper YAML frontmatter + Markdoc body.
3. `git add` + `git commit -m "post: {title}"` for that one file (won't sweep up unrelated dirty state).
4. `git push origin HEAD:main` if a remote called `origin` exists; otherwise commits locally and reports `pushed: false`.

### Calling it

```sh
echo '{
  "title": "On charging more than feels comfortable",
  "excerpt": "The number that makes you flinch is the right number.",
  "cats": ["client-work", "two-cents"],
  "coverTone": "warm",
  "coverSubject": "an invoice on a wooden desk",
  "body": "First paragraph.\n\n## A subheading\n\nAnother paragraph.\n\n{% quote text=\"Pulled-out line.\" attribution=\"Author\" /%}"
}' | pnpm publish:post
```

Or directly: `node scripts/publish-post.mjs <json-string>` (single arg form, useful for ad-hoc testing).

### Input schema

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Display title |
| `slug` | no | kebab-case; auto-derived from `title` if omitted |
| `date` | no | `YYYY-MM-DD`; defaults to today (UTC) |
| `readTime` | no | integer 1–60; defaults to 5 |
| `excerpt` | yes | listing description |
| `cats` | yes | non-empty array of ids from the categories table above |
| `coverTone` | no | `warm` \| `muted` \| `cool` \| `deep`; defaults to `warm` |
| `coverSubject` | yes | placeholder caption |
| `body` | yes | Markdoc string (paragraphs, `## headings`, `{% quote text="…" attribution="…" /%}`) |

### Output

The script writes a single line of JSON to stdout on success:

```json
{ "ok": true, "slug": "charging-more", "path": "content/posts/charging-more.mdoc",
  "committed": true, "pushed": true, "url": "/writing/charging-more" }
```

…or on failure, exit code `1` with a human-readable error on stderr (e.g. `Validation failed: …`, `A post already exists at …`).

### Failure modes Hermes should expect

- **Slug collision** — another post already lives at that slug. Pick a different one (or version the slug, e.g. `-2`).
- **Validation error** — the agent passed bad/missing fields. Stderr lists every issue, not just the first.
- **`pushed: false`** — file was committed locally but no `origin` remote exists. Commit lives on `main` and ships next time you push manually.

### Things to know

- The script intentionally `git add`s only the new file, so any other dirty state in the working tree stays out of the commit.
- Production middleware (`middleware.ts`) blocks `/keystatic` on deploys — Hermes doesn't need it. Its only contract is "produce a valid `.mdoc` on `main`."
- If you later switch to GitHub-mode storage, the script still works (file writes + commits are platform-agnostic), but you may want it to push to a `hermes/` branch and open a PR instead of committing to `main` — easy one-line change.

---

## Build / deploy

```sh
pnpm build   # next build, statically pre-renders every post + project
pnpm start   # serve the production build locally
```

Posts and projects are pre-rendered at build time via `generateStaticParams`. After you commit a new post, the next deploy will include it.

**Note on production storage:** `storage: { kind: "local" }` means the admin can only meaningfully save in local dev. Beyond that, `middleware.ts` returns a 404 for `/keystatic*` and `/api/keystatic/*` whenever `NODE_ENV === "production"` — so the admin is fully unreachable on deployed builds, even just to browse. Local `next dev` is unaffected.

If you ever want editors to save from a deployed site, switch to `storage: { kind: "github", repo: "owner/repo" }` (per [Keystatic's GitHub mode](https://keystatic.com/docs/github-mode)) — Keystatic will commit + open PRs through the GitHub API, and you should remove or relax the production guard in `middleware.ts` so the admin route is reachable again.
