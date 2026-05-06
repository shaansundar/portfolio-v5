---
description: Publish a new blog post to Shaan's portfolio. Walks through draft → validate → commit → push via scripts/publish-post.mjs. Pass a topic, headline, or draft text as the argument; with no argument, asks what to write about.
---

# Publish blog

Publish a new post to the portfolio site (`/writing/{slug}`) by calling the project's publish script.

The argument (if any): $ARGUMENTS

## Process

### 1. Establish the draft

- **If `$ARGUMENTS` contains a full draft** (multi-paragraph text), use it as the body and only solicit the title/excerpt/categories.
- **If `$ARGUMENTS` is a topic or headline** (one line), draft the post in the user's voice — restrained, observational, short paragraphs, specifics over abstractions. Show the draft to the user before publishing.
- **If `$ARGUMENTS` is empty**, ask: "What would you like to publish?" Then draft from there.

Match the existing posts' register: short paragraphs, at most one or two `## headings`, optional single `{% quote text="…" attribution="…" /%}`. Avoid `# H1` (the title renders as h1 automatically) and `>` markdown blockquotes (the design uses the `{% quote %}` tag).

### 2. Pick metadata

| Field | How to choose |
|---|---|
| `title` | Plain headline. No quotes. |
| `slug` | Optional — script auto-slugifies from title. Override only if title-slug is ugly or collides. |
| `date` | Default to today; only override if backdating. |
| `readTime` | Estimate honestly: ~200 words/minute. |
| `excerpt` | One or two sentences. Same voice as the body. |
| `cats` | Non-empty subset of: `engineering`, `experiments`, `tinkering`, `client-work`, `side`, `psychedelics`, `people`, `philosophy`, `two-cents`. |
| `coverTone` | `warm` (golden / paper), `muted` (overcast / neutral), `cool` (glass / mid-day), `deep` (shadowy / late-night). |
| `coverSubject` | Short phrase shown on the placeholder cover, e.g. "an invoice on a wooden desk". |

### 3. Confirm before publishing

For anything longer than ~300 words, or if you drafted the body yourself, show the user:

- the title
- the chosen `cats` and `coverTone`
- the body (or first paragraph + total length)

Wait for explicit "go" / "publish" / "ship it" before running the script. For tiny notes the user dictated themselves, you can publish directly.

### 4. Build the JSON payload

Construct the payload as a single JSON object. Be careful escaping: newlines in the body must be `\n`, double quotes inside string values must be `\"`. The body's Markdoc tags (`{% quote text="…" /%}`) include literal `"` chars that need escaping inside JSON.

A safe way to avoid quote-escape headaches: write the JSON to a temp file, then redirect stdin from the file:

```bash
cat > /tmp/post.json <<'EOF'
{
  "title": "…",
  "excerpt": "…",
  "cats": ["…"],
  "coverTone": "warm",
  "coverSubject": "…",
  "body": "Paragraph one.\n\n## Heading\n\nParagraph two.\n\n{% quote text=\"…\" attribution=\"…\" /%}"
}
EOF
pnpm publish:post < /tmp/post.json
```

(The script also accepts a single arg form: `node scripts/publish-post.mjs '<json-string>'` — useful for short payloads.)

### 5. Run it and parse the result

The script prints one line of JSON on success:

```json
{ "ok": true, "slug": "…", "path": "…", "committed": true, "pushed": true, "url": "/writing/…" }
```

Report back to the user with:
- the live URL (`/writing/{slug}`),
- whether the commit was pushed (if `pushed: false`, mention they'll need to `git push` to deploy),
- any anomalies (slug auto-derived differently than they expected, etc.).

## Failure modes

| Stderr says | Meaning | Action |
|---|---|---|
| `Validation failed: …` | Missing or bad field. The error lists *every* issue. | Fix the payload and retry. Don't loop blindly. |
| `A post already exists at …` | Slug collision. | Suggest a different slug (or version it `-2`). |
| `git commit` complaint | Pre-commit hook rejected, or git identity unset. | Surface the message verbatim — don't try to silence it. |
| `pushed: false` (success path) | No `origin` remote. | File is committed locally on `main`. Tell the user. |

## Don'ts

- Don't edit anything else in the working tree. The publish script `git add`s only the new file by design.
- Don't `git push --force` or amend prior post commits. Each post is its own commit.
- Don't fabricate quotes or attributions in the `{% quote %}` tag. If there's no real source, drop the quote.
- Don't use category ids outside the allowed list — the script will reject them and so will the build.

## See also

- `PUBLISHING.md` — the long-form publishing guide for humans.
- `scripts/publish-post.mjs` — the script this command wraps. Read it if behavior is unclear.
- `keystatic.config.ts` — the schema source of truth.
