# Shopernix — UI/UX Blueprint v2 (owner-approved designs as scope)

> **v2 replaces the v1 draft.** Scope = the owner-approved visual design package: `designs/Shopernix_Desktop_Final/` (v0.7 register + **289 PNG**). Status: design-approved pending **final D-07 sign-off on implementation plan**. No development before that approval.
> v1 (draft, ~50 screens) remains in Git history (commit `649db5a`).
> Locked design decisions: **D-09/Q1–Q9** (see DECISIONS.md); tokens in `DESIGN_SYSTEM.md`; per-screen mapping in `DESIGN_TRACEABILITY.md`.

## 1. Authoritative artefacts

| Artefact | Role |
|---|---|
| `designs/Shopernix_Desktop_Final/01_Design_Register.md` v0.7 | Design system, palette, grid, states, screen inventory, requirement traceability |
| 289 PNG (18 module folders) | Approved visual reference — implement as drawn, no redesign |
| `DESIGN_SYSTEM.md` | Token layer (colors, type, grid, components, states, a11y, i18n) |
| `DESIGN_TRACEABILITY.md` | 234 screen IDs ↔ requirement IDs ↔ PNG ↔ wave; gaps log |

## 2. Design language (locked)
- **Palette:** Deep Noir `#1A1A1A` primary · Burnt Clay `#C45C3A` accent/CTA · Warm Paper `#F7F4EF` bg · Pure Cream White `#FFFEFA` surface · Soft Taupe `#E0D9CF` border · Deep Olive/Muted Gold/Soft Brick as success/warning/error. (The v1 "deep teal + warm accent" direction is superseded by the approved v06/v07 palette.)
- **Type:** Inter (EN) + Noto Sans Bengali (BN); Hero 48/64 → Label 14/22.
- **Grid:** 1440/834/390 → 12/8/4 columns; margin 64/32/16; gutter 24/16/12; radius 6/10/14/18; spacing ×4; touch ≥44×44; AA accessibility.
- **Numerals/i18n:** BN default with visible EN switch; Bengali numerals in BN, English in EN (D-09/Q7); ৳ currency.
- **States:** 55 designed state variants + derived loading/empty/error/offline/validation/permission states (D-09/Q3).

## 3. Surface & screen coverage (234 IDs — all carried over, none dropped)

| Surface | Modules | Screens | Highlights |
|---|---|---|---|
| Customer web (D/T/M responsive per Q1) | CW, PD, BY, AC | 66 | home, voice/image search, flash sale, compare, reels; guest/one-click checkout; COD + bKash/Nagad/Rocket/Upay + cards (gateway handoff) + Shopernix Wallet + disabled-but-present bank transfer (Q6); escrow-aware order tracking, chat, returns, wallet/cashback, loyalty |
| Apps & PWA | AP | 7 | install prompt, offline, permissions, push; **AP-03 retained, pending native design (Q2)** |
| Seller center | SE, SK, SO, FI | 43 | e-KYC (NID/selfie/OTP/license/DBID), mandatory OTP login; product entry, AI description, variant matrix, Excel/CSV import with row errors; QA status flow; one-click courier booking, barcode invoice + label print; escrow balance, vouchers, payout to bank/MFS with 3–5 WD states |
| Academy | LM, TR | 29 | 10-lakh campaign landing, free registration, 5 modules, live classes, quizzes, QR certificate + public verification, badge-to-profile; trainer cohorts, 64-district ambassador directory |
| Admin & ERP | AD, ER | 40 | IP-locked access, RBAC + audit, seller-verification & product-QA queues; full accounting (journal/ledger/TB/P&L/BS/cash-flow), escrow ledger, payout batches with release control, commission rules (G-01: data-driven, 0% default), gateway on/off, cashback/loyalty rules, configurable VAT/BIN (Q8 — nothing hardcoded) |
| Operations | LG, CR, SM, MG, OP | 49 | courier providers/coverage/rates, failed-booking investigation; omnichannel inbox, bot handoff, IP-PBX console; Meta/CAPI/catalog sync, bot flows, live shopping, campaigns/CAC; monthly KPI (4 metrics), milestones, legal status; service health, rate-limit, security evidence, backups |

Full per-screen table: `DESIGN_TRACEABILITY.md` §3 (ID · screen · requirement IDs · PNG · states · wave).

## 4. Business invariants expressed in the UI (unchanged)
- Escrow: buyer confirmation (AC-11) → escrow release states in FI/ER (FI-11-S50, ER-13/14) — seller is paid only after buyer confirms delivery.
- Payout 3–5 working days after successful delivery (FI-11, ER-15..17).
- QA gating: SK-09 draft→QA→correction→live; AD-11..13 approval queue with reason codes (KP-01).
- Training funnel: LM-01→LM-02→quizzes→LM-18 QR certificate→LM-20 badge→TR-07/08 64-district ambassadors.

## 5. Implementation waves (docs first; no code before D-07 sign-off)
Wave 0 token shell/i18n → 1 buyer commerce (47 screens) → 2 buyer account (26) → 3 seller center (43) → 4 academy (29) → 5 admin/ERP (40) → 6 operations (49). Totals verified in `DESIGN_TRACEABILITY.md` §2. Responsive web covers D/T/M from one system (Q1); native Flutter apps wait for their own approved design batch.

## 6. Open items carried forward
G-01..G-08, G-10 open (defaults in DECISIONS.md); G-09 rejected-closed. New from design review: native-app design batch (Q1/Q2), print-CSS validation for SO-06/07, official SVG logo replacement when available.

