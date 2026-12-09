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
- **NOW = Phase 0:** docs done; **next gate = UI_UX_BLUEPRINT.md approval (D-07).** No app/backend/DB code until it's approved.
- Phase 1: UI/UX approved → wireframes + DDL.
- Phase 2: architecture freeze → schema + CI/CD + first services.
- Phase 3: dev per DEVELOPMENT_ROADMAP.md week sequencing.

## Git/GitHub state (verified session 5, 2026-12-10)
- Canonical branch: local `main` tracking `origin/main`. The `master` name no longer exists in this repo; surviving `master` mentions in older notes are history only.
- Remote `origin` -> `https://github.com/arnobai70-del/Shopernix.git` (HTTPS; no credentials embedded in the URL - never commit tokens, keys or .env).
- HEAD = `origin/main` = `3b612ff` ("Add approved design reference: 289 PNG + screen index (zip excluded)"). Pushed this session; ahead/behind 0/0; working tree clean, no locks.
- `.gitignore` excludes `designs/Shopernix_Desktop_Final.zip` (97 MB archive present locally, never committed).

## Gotchas for future sessions
- Bengali transcription has ligature/spacing artifacts (e.g., "কাঠা মা" = "কাঠামো" framework). Don't treat OCR spacing as content; the reference images are authoritative.
- Keep MASTER_REQUIREMENTS.md IDs stable; reference them everywhere (code, tickets, docs).
- Escrow + 3–5WD payout + QA gating are **hard business invariants** (BUSINESS_RULES.md BR-203/204, BR-104) — never build around them.
- Token efficiency: for scope questions read MASTER_REQUIREMENTS.md; for "what did we decide" read DECISIONS.md + this file; don't re-read the PDF.
