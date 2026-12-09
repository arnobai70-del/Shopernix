# Shopernix — UI/UX Blueprint (Draft v1, for owner approval)

> **Status: DRAFT — awaiting approval (gate D-07).** No development starts until this blueprint is approved. Source coverage per MASTER_REQUIREMENTS.md IDs.

## 1. Design direction (recommendation — R)

- **Brand:** Shopernix — Bangladesh-first, trust-forward. Primary palette: deep teal/emerald (trust, commerce) + warm accent (launch energy); bilingual Bangla/English type (Noto Sans Bengali / Inter family).
- **Principles:** (1) mobile-first (majority traffic via Flutter apps), (2) Bangla-language-first with EN toggle, (3) trust cues everywhere (Verified badge, escrow indicator, QR certificate), (4) low-literacy-friendly: large tap targets, image-led product cards, voice/image search as first-class, (5) campaign-ready: flash-sale zones designed for high-traffic spikes.
- **Accessibility:** WCAG 2.1 AA target (R).

## 2. Screen inventory (S = source requirement, R = recommended)

### Customer web PWA + app
| Screen | Covers | Notes |
|--------|--------|-------|
| Home (campaign/flash zone) | CF-03 | countdown deals, reels row, category chips |
| Search results (text/voice/image) | CF-02 | voice + camera entry points; Bangla/EN |
| Product listing (filters) | CF-03 | category, region-based seller filter, compare |
| Product detail | CF-03, CF-05 | reels, compare, reviews, stock, seller Verified badge |
| Cart & one-click checkout / guest checkout | CF-04 | COD default, wallet/cards/gateways |
| Payment | CF-04 | bKash/Nagad/Rocket/Upay, cards, Shopernix Wallet + cashback |
| Order tracking (map) | CF-05 | live courier map, events |
| In-app live chat | CF-05 | buyer↔seller direct |
| Returns/refunds panel | CF-05 | request + status |
| Reviews & ratings | CF-05 | verified-purchase only (R) |
| Wallet & cashback | CF-04 | balance, top-up, cashback ledger |
| Account | CF-06 | orders, addresses, notifications |

### Seller web panel + app
| Screen | Covers | Notes |
|--------|--------|-------|
| e-KYC onboarding wizard | SF-02 | NID, selfie, OTP, trade license/DBID; progress states |
| Product upload (single + bulk Excel/CSV) | SF-03 | AI description assist; variants; low-stock toggle |
| Inventory | SF-03 | stock, alerts |
| Orders | SF-04, SF-06 | push-driven list, new-order highlight |
| Courier booking | SF-04, LG-02 | one-click Steadfast/Pathao/RedX; barcode invoice + label print |
| Minishop | SF-05 | custom link preview, share-to-social |
| Financial dashboard | SF-05 | daily sales, P/L patterns, voucher creation, payout status |
| Payouts | SF-05 | bank/mobile-bank withdrawal, 3–5 WD escrow notice (BR-204) |

### Academy (academy.shopernix.com)
| Screen | Covers | Notes |
|--------|--------|-------|
| Course catalog + 5 modules | LM-01, LM-02 | video lessons, live-class link slots, guidebook download, progress bar |
| Quiz/exam | LM-04 | end-of-module, auto-graded |
| Certificate (QR) | LM-04, BR-105 | verifiable QR, auto-link to seller profile |
| Learner dashboard | LM-01 | enrolled, completed, next step |

### Admin / ERP (admin.shopernix.com, IP-locked)
| Screen | Covers | Notes |
|---------|--------|--------|
| QA product approval queue | KP-01 | verify-before-live workflow |
| Escrow & payout control | SC-04, BR-204 | release/hold actions, audit |
| Users/RBAC + audit logs | SC-05 | roles, login/modification trail |
| KPI dashboard | KP-03 | 4 monthly metrics + live gauges |

## 3. Key flows (wireframe-level, to be drawn in M1)

1. **Buyer:** Home → search (text/voice/image) → PDP → cart → one-click/guest checkout → COD/wallet/gateway → order map tracking → confirm delivery → review.
2. **Seller onboarding:** Register → e-KYC (NID/selfie/OTP) → course enrollment (Academy) → quiz → certificate+badge → product upload (QA-approved) → minishop live.
3. **Order fulfillment:** Seller gets push → book courier (one-click) → print barcode/label → dispatch → live tracking → buyer confirms → escrow release → payout 3–5 WD.
4. **Support:** AI bot (Messenger/WhatsApp) 24/7 → human handoff (CRM + ticketing + IP-PBX) → returns/refunds panel.

## 4. Open UX questions (do not block approval)

- Campaign landing page style for "10 লাখ উদ্যোক্তা" funnel (SM marketing).
- Wallet: top-up methods & cashback earning rules (ties to G-01/G-02).
- Language switcher placement (header vs OS-detect).
