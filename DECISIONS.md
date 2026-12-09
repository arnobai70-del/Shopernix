# Shopernix — Decision Log

Format: ID · date · decision · status (Locked / Open). Open items G-xx await owner input.

## Locked

| ID | Date | Decision | Rationale |
|----|------|----------|-----------|
| D-01 | 2026-07-09 | Project name **Shopernix**; all artifacts use Shopernix branding | Owner instruction; source blueprint's "Bangladesh.com" name is superseded but retained as reference only |
| D-02 | 2026-07-09 | Domain strategy: **shopernix.com** (primary) + **shopernix.com.bd** (redirect/canonical both) — mirroring the blueprint's dual .com/.com.bd model; subdomains: seller., academy., api., cdn., admin. | Owner chose Shopernix domains (recommended option) |
| D-03 | 2026-07-09 | M3 pilot training batch = **2,000–3,000 entrepreneurs** (handwritten red-pen annotation in ref image 03 overrides printed 1,000) | Owner confirmed annotation as intended value |
| D-04 | 2026-07-09 | M4 second-batch onboarding target = **10,000** (as printed; red annotations 30,000/50,000 NOT adopted) | Owner confirmed printed value |
| D-05 | 2026-07-09 | Tech stack locked (full detail in SYSTEM_ARCHITECTURE.md): Next.js SSR+PWA · NestJS microservices · Flutter customer+seller apps · PostgreSQL + Redis + Elasticsearch · AWS (Docker, K8s, auto-scaling) · Cloudflare Enterprise WAF | Owner chose "lock now" with recommended stack |
| D-06 | 2026-07-09 | Wallet naming: in-house wallet is **"Shopernix Wallet"** (source: "Bangladesh.com Wallet") | Consistency with D-01 |
| D-07 | 2026-07-09 | Phase 0 complete: full requirement set extracted, no dev work started; next gate = UI/UX blueprint approval | Owner instruction (first goal: understanding → UI/UX approval) |
| D-08 | Phase A (session 4) | Permanent workspace `C:\Shopernix`; canonical branch `main` (tracks `origin/main`); documentation-only work enforced until the UI/UX blueprint is approved (D-07 gate) | Owner instruction; removes the obsolete `master` reference and prevents premature scaffolding |
| D-09 | Phase A (session 4) | **Design decisions from Phase A (owner-approved, Q1–Q9):** Q1 responsive web (desktop/tablet/mobile) derived from the approved design system — native Flutter apps need their own approved design; Q2 AP-03 stays pending dedicated native design (requirement kept); Q3 all applicable loading/empty/error/success/offline/validation/permission-denied states derived from the approved system; Q4 use existing brand assets + approved tokens, official SVG logo replaceable, Inter + Noto Sans Bengali; Q5 99.9% uptime = operational target, not a guaranteed SLA; Q6 bank transfer retained with admin-controlled activation/deactivation; Q7 Bengali numerals in BN mode, English numerals in EN mode, financial math language-independent; Q8 VAT/tax/BIN/invoice compliance configurable — no hardcoded rates, no unverified legal rule activated; Q9 `UI_UX_BLUEPRINT.md` v2 covers all 234 screen IDs with v1 preserved in Git history | Owner answers to the design-review questions; designs under `designs/Shopernix_Desktop_Final` are the primary visual reference |

## Open (await owner input)

| ID | Question | Default assumption until answered |
|----|----------|-----------------------------------|
| G-01 | Platform commission % / seller payout fee structure? | Build fee config as data-driven (no hardcoding); default 0% pending finance decision |
| G-02 | Is "Upay" a confirmed gateway at launch or future addition? | Include in payment service design, feature-flag off |
| G-03 | Currency: BDT only, or multi-currency? | BDT only |
| G-04 | Admin/ERP functional scope beyond "internal management"? | Minimal admin (users, QA queue, escrow, audit, analytics); expand in Phase 2 |
| G-05 | Paperfly role: last-mile or national courier? | Treat as 4th bookable courier (API-agnostic) |
| G-06 | Budget/CAPEX-OPEX targets for Year 1? | No budget gates in roadmap; flagged to management |
| G-07 | Uptime/SLA & response-time SLOs? | Recommend 99.9% availability, p95 page < 2s, API p95 < 500ms (recommendation, not source) |
| G-08 | Data residency / BIDA, NBR e-invoicing compliance requirements? | Store primary data in AWS ap-southeast (regional) — recommendation pending compliance check |
| G-10 | Ref images 05/06 say "৫০ লাখ উদ্যোক্তা" (5 lakh) while overall target is 10 lakh — clarify scope | 10 lakh = total platform users; 5 lakh = trained-entrepreneur milestone; needs confirmation |

## Closed / rejected gaps

| ID | Status | Reason |
|----|--------|--------|
| G-09 | **Rejected - closed** | Month-4 handwritten red-pen annotations (ref image 03) read 30,000 / 50,000 additional onboardings. Per CLAUDE.md rule 7 such annotations count as owner intent only when confirmed, and on 2026-07-09 the owner confirmed the printed value **10,000** (D-04). Both annotations are therefore explicitly **not adopted** - not deferred and not to be revisited without a new owner decision. Consequence: RD-04 stays 10,000; roadmap capacity, CRM/hotline sizing and trainer load are planned against 10,000. |
