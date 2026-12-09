# Portfolio — Benjamin Schou Knudsen

Personal portfolio site deployed at [benjaminschou.dk](https://benjaminschou.dk).

## Stack

- Next.js 16 (App Router) + TypeScript strict + Tailwind CSS v3
- Lenis for smooth scrolling
- Google Fonts via `next/font` (Hanken Grotesk, Instrument Serif, JetBrains Mono)
- Static site — no backend, database, auth, or CMS
- Deployed to Vercel (main → production)

## Scripts

```bash
npm run dev        # Development server
npm run build      # Production build (must pass)
npm run lint       # ESLint (must pass)
npm run typecheck  # TypeScript (must pass)
```

**Quality gate:** `build`, `lint`, and `typecheck` must all be green before every commit.

## PR-port (the gate that actually runs)

Merges go through `~/.hermes/bin/pr_merge.sh` (config: `~/.hermes/state/pr_gate.json`). The portfolio port verifies the pushed commit in a clean worktree with:
`npm ci` → `npm run build` → `npm run lint` → `npm run typecheck`, plus a route smoke test (`next start` on port 3217; `/`, `/en`, `/da` must return 200) and a colour invariant (no hex literals in `src/**/*.ts(x)` — colours come from the tokens in `globals.css`).

Never push `main`; commit with the GitHub noreply identity.

## Design System

Design tokens are CSS custom properties in `src/app/globals.css` (light default, dark via `<html data-theme="dark">`). Tailwind config in `tailwind.config.ts` mirrors the same values.

**Never invent your own colors, spacing, or font sizes — use the tokens.**

## Critical Conventions

0. **Mobilmenu og Lenis**: `body { overflow: hidden }` stopper ikke Lenis — panelet scroller bagved hvis du ikke også kalder `lenis.stop()` / `lenis.start()`. Gem instansen (fx `window.__lenis`) så menu-koden kan nå den.
1. **Theme toggle uses `data-theme` attribute, NOT class.** `darkMode: ["class", '[data-theme="dark"]']`.
2. **NO color/background transitions** on body, buttons, pills, or controls — they break the theme switch (text goes dark-on-dark). Transition only `transform` and `box-shadow`.
3. **Section spacing uses `margin-top`**, not `padding-top` (padding gets overridden by container).
4. **Pills and buttons need `white-space: nowrap`** or text breaks out of the pill shape.
5. **Outline titles (`color: transparent; -webkit-text-stroke`) must be `color: var(--ink)` under 760px** — invisible on touch otherwise.
6. **GlyphStrip needs `vertical-align: bottom` + fixed `width: 12ch`** to prevent layout shift.
7. **Burger stack MUST be `flex-direction: column`** — NOT `display: grid; place-items: center`. Grid stretches rows to 34px, making the real gap ~12px instead of the 5.5px the translateY(±5.5px) animation expects — resulting in a chevron instead of an X.

## Fact-Check (MUST Respect)

- **Hermes Agent** is Nous Research's open-source agent. Benjamin set it up and tuned it — he did NOT build it.
- **Stride** connects only to **Strava** (not Garmin).
- **Minetilbud acquired AVIOU** — that's why he works at Minetilbud (Dayli) now.
- Dayli Publisher and AVIOU catalog platform are **work projects → go under Experience**, not Projects.

## Project Structure

```
src/
├── app/
│   ├── [locale]/     # Root layout (html lang, fonts, theme script) + page, not-found, not-found-page, og image
│   ├── providers.tsx # Client bridge: initialLang + theme + Lenis
│   ├── robots.ts     # robots.txt
│   └── sitemap.ts    # both locales + hreflang alternates
├── proxy.ts          # rewrites / -> /da; unmatched paths -> branded [locale] 404; skips static assets
├── components/       # React components (nav, hero, footer, etc.)
├── lib/              # Utilities (copy.ts data, i18n provider, lenis, theme, animations)
└── assets/fonts/     # Local TTFs for the OG image
public/
├── memoji.png        # Avatar
├── stride-preview.png # Project preview for CursorPeek
└── hermes.svg        # Hermes logo (LOCAL — never CDN)
```

## Language & Theme State

- Language is **route-determined**: `/` = DA (proxy rewrites it to `/da`), `/en` = EN. `src/app/[locale]/layout.tsx` sets `<html lang>` and passes the locale to `<Providers initialLang={locale}>`, so the server HTML contains the right copy — no pre-paint language script and no flash.
- `LangProvider` takes `initialLang` from the server and **never overwrites it after mount**. `LangToggle`/`setLang`/`toggleLang` navigate to the other locale's URL (full page load) and keep the current `#hash`; clicking the active locale is a no-op.
- `localStorage['bk-lang']` is only a persistence hint written on switch (e.g. for prefetch). It is **never** a rendering source.
- 404: `src/proxy.ts` rewrites every unmatched URL (`/foo`, `/da/nope`) to `/[locale]/not-found-page`, which renders the branded `[locale]/not-found.tsx` boundary with a 404 status. The proxy matcher skips static assets (`_next`, `public/` files, `robots.txt`, `sitemap.xml`), so those are served as-is.
- Light is default theme, dark via toggle → `localStorage['bk-theme']`, applied pre-paint by the inline head script in `[locale]/layout.tsx` (theme only).
- On language change (a navigation), word-reveal headings re-split on the fresh load. The in-place re-split + `transform: none` logic in `WordReveal` stays as a safety net for any future client-side language change.

## Animationer (A1–A18)

A1–A16: se `design_handoff_portfolio/README.md` §6 (lokal mappe, ikke i repoet).

A17 (Burger → X): streg 1 `translateY(5.5px) rotate(45deg)`, streg 2 `opacity: 0`, streg 3 `translateY(-5.5px) rotate(-45deg)`, `.4s cubic-bezier(.2,.8,.2,1)`. Kun < 820px.

A18 (MobileMenu ind/ud): panel `opacity 0→1` `.35s`, `translateY(-8px)→0` `.45s`; links stagger `translateY(14px)→0` `.5s` med delay `.06/.12/.18/.24s`; footer `opacity` `.5s` delay `.28s`. Lenis stoppes mens åben.

`prefers-reduced-motion`: alle transitions → `none`. Panelet skifter øjeblikkeligt.

## State

| State | Default | Persistens | Effekt |
|---|---|---|---|
| `lang` | ruten (`da` på `/`, `en` på `/en`) | `localStorage['bk-lang']` (kun hint) | `<html lang>`, copy, LangToggle-navigation |
| `theme` | `'light'` | `localStorage['bk-theme']` | `<html data-theme="dark">` |
| `copied` | `false` | — | Knap-label i 1.5s |
| `peek` | `{visible, src, label, x, y}` | — | CursorPeek |
| `menuOpen` | `false` | — | `#msheet.open`, `body.menu-open`, Lenis stoppet |
