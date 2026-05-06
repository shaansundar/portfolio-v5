<!-- Generated: 2026-05-06 | Files scanned: package.json + 9 source files | Token estimate: ~550 -->

# Dependencies

## Runtime (3)

| Package | Version | Used for |
|---------|---------|----------|
| `next`     | 16.2.4 | App Router, `Link`, `notFound()`, `next/font/google`, `Metadata` type |
| `react`    | 19.2.4 | Components, hooks (`useState`, `useEffect`, `useMemo`, `useRef`) |
| `react-dom`| 19.2.4 | Renderer (transitive — not imported directly) |

## Dev (8)

| Package | Version | Purpose |
|---------|---------|---------|
| `@tailwindcss/postcss` | ^4 | PostCSS plugin (configured but no utility classes used in `globals.css`) |
| `tailwindcss`          | ^4 | Tailwind v4 |
| `typescript`           | ^5 | Compiler |
| `@types/node`          | ^20 | Node types |
| `@types/react`         | ^19 | React types |
| `@types/react-dom`     | ^19 | React DOM types |
| `eslint`               | ^9 | Linter |
| `eslint-config-next`   | 16.2.4 | Next ESLint preset |
| `ws`                   | ^8.20.0 | WebSocket lib (devDep — likely a Next 16 dev-server transitive expectation; no source code imports it) |

## External services / APIs

**None.** No fetch, no API client, no database driver, no auth provider, no analytics, no telemetry. The site is fully self-contained.

## Fonts (loaded via next/font/google)

- `Inter Tight` — weights 400/500/600, normal + italic → CSS var `--font-inter-tight`
- `JetBrains Mono` — weights 400/500 → CSS var `--font-jetbrains-mono`

Both with `display: swap`, latin subset only. Self-hosted by Next.js at build (no runtime Google fetch).

## Browser APIs in use

- `window.requestAnimationFrame` / `cancelAnimationFrame` (Interactive.tsx — unused)
- `window.matchMedia('(pointer: coarse)')` (Interactive.tsx — unused)
- `Intl.DateTimeFormat` with `timeZone: "Europe/Berlin"` (Interactive.tsx — unused)
- `document.body.style.overflow` lock + `keydown` Escape (Chrome.tsx mobile drawer)
- `setTimeout` for mount-animation gate (Chrome.tsx PageShell)

## Dead / latent code

`app/components/Interactive.tsx` is not imported by any page or component. Its Tailwind classes (`bg-cinnabar`, `text-paper`, etc.) reference theme tokens that are not configured anywhere — they would not resolve if the file were re-introduced without a Tailwind theme update.

## Package manager

`pnpm` (lockfile + `pnpm-workspace.yaml`). `package.json#name` = `portfolio-v5`, `private: true`.

## Scripts

```
pnpm dev    → next dev
pnpm build  → next build
pnpm start  → next start
pnpm lint   → eslint
```

No test runner, no typecheck script (relies on Next build for tsc), no formatter.
