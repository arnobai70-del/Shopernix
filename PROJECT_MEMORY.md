# Shopernix — Project Memory (cross-session)

Persistent context for any session. Update at end of every session. Read this FIRST after CLAUDE.md.
- **Permanent workspace:** `C:\Shopernix` (Windows + VS Code). Canonical branch `main` -> `origin/main`.

## Source of truth
- Blueprint: `Shopernix_Project.pdf` (repo root). 9 text pages + 9 reference images (01–09).
- The text layer is a machine transcription of the **Bengali** source; reference images are the original pages. When they conflict, **flag it here** (per CLAUDE.md rule 6), never silently pick one.
- Source names the project "Bangladesh.com"; final name is **Shopernix** (D-01). Always use Shopernix in new artifacts.

## What was verified
- Full text extracted (pdftotext -layout) and cross-checked against all 9 reference images.
- Confirmed source content: 7 legal items, 6-layer security table, 5-module training, 6-month roadmap table, domain strategy table (6 domains), customer/seller/LMS/social feature lists, KPI/risk section, tech-stack table.

## Conflicts found (transcription vs reference image) — RESOLVED
1. **Pilot batch size (M3):** printed text = 1,000; handwritten red-pen annotation = "2,000–3,000". → **D-03 = 2,000–3,000** (owner confirmed the annotation).
2. **M4 onboarding target:** printed = 10,000; red annotations = 30,000 / 50,000. → **D-04 = 10,000** (owner confirmed printed value; annotations NOT adopted).
3. **Courier names:** source lists "Steadfast, Pathao, RedX" (also "Paperfly" in one place) — transcription rendered "Paperfly" as "পেপারফ্লাই-এর". Confirm exact 4th courier (G-05).

## Open Questions (do not block; need owner input)
- G-01: commission/payout fee % — undefined in source.
- G-02: Upay gateway status (feature-flag off default).
- G-03: BDT-only vs multi-currency (assume BDT).
- G-04: Admin/ERP scope beyond "internal management".
- G-05: Paperfly exact courier role.
- G-06: Year-1 budget/CAPEX-OPEX (source says "to be finalized").
- G-07: Uptime/SLA + SLOs (recommended, not in source).
- G-08: data residency / BIDA / NBR e-invoicing compliance.
- G-10: "5 lakh" (trained milestone) vs "10 lakh" (total target) scope — confirm.

## Design package (owner-approved — primary visual reference)
- Location: `designs/Shopernix_Desktop_Final/` — `01_Design_Register.md` v0.7, `00_Screen_Index.xlsx`, **289 PNG** in 18 module folders (233 screen + 55 state variants + 1 full-page home).
- **234 screen IDs** total across CW/PD/BY/AC/AP/SE/SK/SO/FI/LM/TR/AD/ER/LG/CR/SM/MG/OP.
- Palette: Deep Noir `#1A1A1A`, Burnt Clay `#C45C3A`, Warm Paper `#F7F4EF`, Cream `#FFFEFA`, Soft Taupe `#E0D9CF`. Type: Inter + Noto Sans Bengali.
- Rule: implement as drawn — no independent redesign. Gaps go to `DESIGN_TRACEABILITY.md` §5, never guessed.
- Only **AP-03** lacks a design (pending native-app batch, D-09/Q2). No mobile/tablet PNGs — responsive layouts are derived (D-09/Q1).

## Locked Decisions (full detail in DECISIONS.md)
- D-01 name Shopernix · D-02 domain strategy · D-03 pilot 2,000–3,000 · D-04 M4 target 10,000 · D-05 stack locked · D-06 Shopernix Wallet · D-07 Phase 0 complete / UI-UX gate · D-08 workspace + canonical `main` + docs-only until D-07 · D-09 design package approval (Q1–Q9).

## Phase gates
- **NOW = Wave 0 foundation delivered (green, committed `cfa657f`); D-07 final sign-off still requested.**
- Flag (open, needs owner): `.clinerules` §2 still states the D-07 hard stop (no scaffolding), but the Wave 0 scaffold predates the commit and implements nothing beyond the approved design package (D-09) — tokens, i18n, UI primitives, one verification page. Owner should confirm D-07 or reword the gate so rules and repo agree. No backend/DB/DDL/payment work exists.
- Phase 1: UI/UX approved → wireframes + DDL.
- Phase 2: architecture freeze → schema + CI/CD + first services.
- Phase 3: dev per DEVELOPMENT_ROADMAP.md week sequencing.

## Git/GitHub state (verified session 6, 2026-12-10)
- Canonical branch: local `main` tracking `origin/main`. The `master` name no longer exists in this repo; surviving `master` mentions in older notes are history only.
- Remote `origin` -> `https://github.com/arnobai70-del/Shopernix.git` (HTTPS; no credentials embedded in the URL - never commit tokens, keys or .env).
- HEAD = `origin/main` = `cfa657f` ("Wave 0 foundation: Next.js 16 monorepo + design tokens + i18n + UI kit (all gates green)", 61 files, +12,267/-2). Pushed session 6; ahead/behind 0/0; working tree clean.
- Prior history: `0533aac` session-5 memory sync, `3b612ff` design reference (289 PNG).
- `.gitignore` excludes `designs/Shopernix_Desktop_Final.zip` (97 MB archive present locally, never committed).

## Wave 0 codebase (committed `cfa657f`)
- npm workspaces: `apps/web` (Next.js 16.5 + Turbopack + Tailwind 4) and `packages/{design-tokens,i18n,ui}`. Workspace packages export TS source directly, so `next.config.ts` lists them in `transpilePackages`.
- **The gate is `npm run verify`** = `format:check -> lint -> typecheck -> test -> build`. It must exit 0 before every commit. Current state: 44/44 tests, 7 static routes. (`*.md` is in `.prettierignore` — Markdown docs are hand-maintained to keep diffs reviewable; code is Prettier-formatted.)
- Routes: `/[locale]` (foundation/style verification page), `/[locale]/states`, `[...rest]` catch-all, `src/proxy.ts` (Next 16 replacement for `middleware`) redirecting unprefixed URLs to `/bn` (D-09/Q7).
- Tokens exist in **two surfaces that must stay identical**: `packages/design-tokens/src/tokens.css` (Tailwind) and `tokens.ts` (JS/charts/PDF). `tokens.test.ts` fails on any drift — never edit one alone.
- `packages/i18n` holds BN (default) + EN catalogs; `en.ts` is typed against `Messages = typeof bn` so key drift is a compile error, and tests cover key parity, empty copy, placeholder parity and Bengali script.

## Gotchas for future sessions
- Bengali transcription has ligature/spacing artifacts (e.g., "কাঠা মা" = "কাঠামো" framework). Don't treat OCR spacing as content; the reference images are authoritative.
- Keep MASTER_REQUIREMENTS.md IDs stable; reference them everywhere (code, tickets, docs).
- Escrow + 3–5WD payout + QA gating are **hard business invariants** (BUSINESS_RULES.md BR-203/204, BR-104) — never build around them.
- Token efficiency: for scope questions read MASTER_REQUIREMENTS.md; for "what did we decide" read DECISIONS.md + this file; don't re-read the PDF.
- **Vitest (`vitest.config.mts`) must keep `oxc: { jsx: { runtime: 'automatic' } }`.** tsconfig uses `jsx: preserve` for Next and Vite 8 (Rolldown) ignores `esbuild` options entirely; drop it and every `.tsx` test dies with "content contains invalid JS syntax".
- Any test that touches `import.meta.url` + `fileURLToPath` needs a `@vitest-environment node` docblock — the default jsdom environment rewrites the URL to `http://` and Node then throws "The URL must be of scheme file".
- `packages/ui/src/jest-dom-matchers.d.ts` is a deliberate bridge for Vitest 5's two-parameter `Assertion<R, T>`; its `eslint-disable` block is intentional — do not "clean it up".
- Prettier/`.editorconfig` are wired in; `package-lock.json` is committed (npm workspaces, not pnpm/yarn — do not introduce a second lockfile).
- The terminal wraps some npm/next output with stray ANSI bytes (e.g. a bogus `ext-build (v16.5.1)` line); that is display noise, not file content — verify with `git diff`, not the console.
