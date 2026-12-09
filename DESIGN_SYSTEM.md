# Shopernix — Design System (owner-approved visual reference)

**Source of truth:** `designs/Shopernix_Desktop_Final/01_Design_Register.md` (v0.7) + 289 PNGs. **Do not redesign** — implement these tokens exactly. Decisions D-09/Q1–Q9 owner-approved.

## 1. Color tokens (HEX locked)

| Token | Name | HEX | Usage |
|---|---|---|---|
| `--color-primary` | Deep Noir | #1A1A1A | Primary buttons, brand text |
| `--color-primary-hover` | Soft Black | #111111 | Primary hover |
| `--color-bg` | Warm Paper | #F7F4EF | Page background |
| `--color-surface` | Pure Cream White | #FFFEFA | Cards |
| `--color-surface-muted` | Light Warm Gray | #F0EBE3 | Subtle sections |
| `--color-border` | Soft Taupe | #E0D9CF | Borders, dividers |
| `--color-text` | Near Black | #1A1A1A | Body text |
| `--color-text-muted` | Warm Gray | #6B6560 | Secondary text |
| `--color-accent` | Burnt Clay | #C45C3A | CTA, offers, countdown, links |
| `--color-success` | Deep Olive | #3A5C40 | Success, escrow released |
| `--color-warning` | Muted Gold | #C49A3C | Pending, QA queue |
| `--color-error` | Soft Brick | #B03A3A | Errors, destructive |

Note: early register drafts mentioned "deep teal"; the approved v06/v07 palette above is authoritative (Deep Noir + Burnt Clay on Warm Paper).

## 2. Typography
- English **Inter**, Bangla **Noto Sans Bengali** (D-09/Q4).
- Scale (px size/line-height): Hero 48/64 · H1 36/48 · H2 28/36 · Body 16/26 · Label 14/22.
- Numerals: Bangla mode → Bengali numerals (৳১,৮৫০); EN mode → English numerals. **Financial calculations are language-independent** (format at display layer only).

## 3. Layout & grid
- Reference viewports **1440 / 834 / 390** → 12 / 8 / 4 columns; outer margin 64/32/16; gutter 24/16/12.
- Responsive web derived from this system for desktop/tablet/mobile (D-09/Q1). Native Flutter customer+seller apps get a dedicated design batch + approval before build.
- Navigation: customer web = top bar (brand · location · language · account · bag) + category rail; seller/admin = role-based sidebar + record detail; phone = drawer/bottom tabs (হোম, বিভাগ, অর্ডার, অ্যাকাউন্ট).

## 4. Shape, spacing, elevation
- Radius scale 6/10/14/18 px; spacing multiples of 4; touch target ≥ 44×44.
- Shadows: very soft, low opacity, deep-teal-tinted black.

## 5. Components inventory
Primary/secondary/destructive buttons · inputs with Bangla labels + inline errors · search/voice/camera fields · price & variant pickers · Verified Entrepreneur badge · tables, filters, pagination · timelines · sheets (mobile) & dialogs (desktop) · toasts · OTP input · document upload · notification & queue widgets · stepper (checkout 4-step) · sticky order summary · KPI stat cards · charts (sales trend, area) · escrow/payout status chips.

## 6. States (D-09/Q3 — derive, don't guess)
All applicable lists/forms get designed states: loading, empty, no-results, offline, error+retry, focus, incomplete form, success submit, permission-denied. Flow-specific states follow the register checklist (discovery, shopping, order, seller, academy, operations). 55 state PNGs exist (`-Sxx` suffix); the rest are derived per this checklist.

## 7. Localization & sensitive data
- Bangla default with visible EN switch (D-09/Q7); ৳ + local number format.
- Sensitive data: masked NID/bank numbers, card entry only inside gateway (PCI-DSS), OTP expiry + resend timers, audit reference on changes (SC-04/05, NFR-10).
- VAT/tax/BIN: configurable display, **no hardcoded rates**; inactive legal rules never shown as active (D-09/Q8).
- Bank transfer payment option retained, admin-controlled activation/deactivation (D-09/Q6).

## 8. Accessibility
WCAG 2.1 AA: 4.5:1 body text, 3:1 large text, visible focus, permanent field labels, icon+text pairing, status not color-only, video captions, typed-search alternative.

## 9. Brand assets
Raster logo PNGs from the design pack + approved tokens are the reference; official **SVG logo remains replaceable** (D-09/Q4). Logo lockup: mark + lowercase wordmark.
