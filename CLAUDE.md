# CLAUDE.md — Shopernix Project Operating Guide

Project: **Shopernix** (multi-vendor e-commerce + entrepreneur-development platform, Bangladesh).
Source blueprint: `Shopernix_Project.pdf` in repo root (18 pages; 9 text + 9 reference images 01–09).
GitHub: `github.com/arnobai70-del/Shopernix`.
- Workspace: `C:\Shopernix` (permanent). Canonical branch: `main` (tracks `origin/main`); the name `master` is obsolete - do not recreate it.

## Phase status
- **Phase 0 (current): understanding + docs + UI/UX design & approval.** No application, backend, or database development yet.
- Phase 1: UI/UX blueprint approval → Phase 2: architecture freeze → Phase 3: development.

## Doc index (keep in sync)
| Doc | Purpose |
|-----|---------|
| MASTER_REQUIREMENTS.md | Every requirement with unique ID + source page refs (traceability matrix) |
| FEATURE_CHECKLIST.md | Build-order checklist, ID-linked; tick as features are delivered |
| BUSINESS_RULES.md | Invariants: escrow, payout timing, QA gating, KPIs, training funnel |
| SYSTEM_ARCHITECTURE.md | Microservices, domains, stack (locked decisions D-01..D-06) |
| UI_UX_BLUEPRINT.md | Screens, flows, design language — for approval before dev |
| DATABASE_PLAN.md | Entity/data model plan (no DDL until Phase 2) |
| DEVELOPMENT_ROADMAP.md | 6-month operational roadmap, week-level for team alignment |
| PROJECT_MEMORY.md | Cross-session memory: decisions, open questions, gotchas |
| PROGRESS.md | What changed when (append-only log) |
| DECISIONS.md | ADR-style record; open items G-01..G-10 |
| .clinerules | Persistent agent rules for every session (workspace, phase gate, invariants, token budget) |

## Rules for this repo
1. **No requirement may be silently dropped.** Every feature must have a requirement ID (from MASTER_REQUIREMENTS.md) in code, docs, or ticket refs.
2. Distinguish **source (S)** vs **recommendation (R)** requirements — never blend them without marking.
3. Source says "Bangladesh.com"; final name is **Shopernix** — use Shopernix in all new artifacts; keep Bangladesh.com only as source-blueprint reference (decision D-01).
4. Read only the relevant docs each session (token optimization); MASTER_REQUIREMENTS.md is the single source of truth for scope.
5. Update PROGRESS.md + PROJECT_MEMORY.md at the end of every work session.
6. Conflicts between transcription and reference images: **flag in PROJECT_MEMORY.md §Open Questions**, do not guess (done: D-03 pilot batch, D-04 Month-4 annotations).
7. Handwritten red-pen annotations in ref images are treated as owner intent only when confirmed — confirmations recorded in DECISIONS.md.
8. Persistent cross-session rules live in `.clinerules` - read it right after PROJECT_MEMORY.md.
9. Until the owner approves UI_UX_BLUEPRINT.md only documentation work is allowed (D-07 / D-08). No app, backend, DB, DDL or dependency work.

## Key locked decisions (2026-07-09, owner-approved)
- D-01 Name/domain: Shopernix; Bangladesh.com = original blueprint name only.
- D-02 Domains: shopernix.com (+ .com.bd) with seller/academy/api/cdn/admin subdomains.
- D-03 Pilot batch (M3): **2,000–3,000** (handwritten annotation overrides printed 1,000).
- D-04 Month-4 onboarding target: **10,000 as printed** (red annotations 30,000/50,000 NOT adopted).
- D-05 Tech stack locked: Next.js (SSR+PWA) · NestJS microservices · Flutter (customer + seller apps) · PostgreSQL + Redis + Elasticsearch · AWS (Docker/K8s, auto-scaling) · Cloudflare · Omnichannel CRM + IP-PBX + custom ERP.
- D-06 In-house wallet named **Shopernix Wallet**.

## Non-negotiable business invariants (full detail in BUSINESS_RULES.md)
- Escrow: seller paid only after buyer confirms delivery.
- Payouts: automated 3–5 working days post-successful-delivery.
- QA: every new product verified before approval (dedicated QA team).
- Training funnel: 5 modules → quiz → QR certificate → Verified Entrepreneur badge → ambassadors in 64 districts.
- KPI monthly tracking: 4 metrics (trained entrepreneurs, active sellers/products, delivery success & return ratio, repeat purchase rate).
