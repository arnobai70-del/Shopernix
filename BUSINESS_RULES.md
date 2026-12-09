# Shopernix — Business Rules

Source rules (S) vs recommendations (R) marked per line. Rule IDs are stable for traceability.

## Marketplace

| ID | Rule | Type |
|----|------|------|
| BR-101 | Platform is multi-vendor: sellers list, platform operates marketplace, LMS, logistics, payments, social commerce | S |
| BR-102 | Target user base: 10,000,000 registered users/entrepreneurs/sellers | S |
| BR-103 | All customer & seller surfaces are bilingual Bangla + English | S |
| BR-104 | Sellers may not list low-quality products; every new product goes through QA approval before going live | S |
| BR-105 | Verified Entrepreneur badge awarded on passing certification quiz; badge links certificate (QR) to seller profile | S |
| BR-106 | Minishop URL pattern: shopernix.com/shop/{seller-name} | S (domain renamed per D-01/D-02) |

## Payments, Escrow & Payouts

| ID | Rule | Type |
|----|------|------|
| BR-201 | Accepted: COD, bKash/Nagad/Rocket/Upay, debit/credit cards (via PCI-DSS gateways), in-house Shopernix Wallet + cashback | S |
| BR-202 | No card data stored on own servers — PCI-DSS certified gateway only | S |
| BR-203 | Escrow: buyer funds released to seller only after delivery-confirmed-receipt | S |
| BR-204 | Payout timing: automated transfer to seller bank/mobile-banking 3–5 working days after successful delivery | S |
| BR-205 | Platform commission/fee percentage on seller payouts | OPEN (G-01 — not in source; must be defined before payment service build) |

## Training & Onboarding Funnel

| ID | Rule | Type |
|----|------|------|
| BR-301 | Free video courses; 5 fixed modules (see LM-02) | S |
| BR-302 | End-of-module online quiz; pass → QR-embedded verifiable digital certificate | S |
| BR-303 | M3 pilot batch size: 2,000–3,000 entrepreneurs (per owner-confirmed annotation D-03; printed value 1,000 superseded) | S-annotated |
| BR-304 | M4 second-batch onboarding target: 10,000 | S |
| BR-305 | M5 target: 50,000 trained entrepreneurs via online mega-workshops | S |
| BR-306 | M6: community ambassadors deployed in all 64 districts to guide local new entrepreneurs | S |

## Logistics

| ID | Rule | Type |
|----|------|------|
| BR-401 | Courier partners: Steadfast, Pathao, RedX, Paperfly (automated APIs) | S |
| BR-402 | Seller books courier in one click; live tracking visible to both parties; barcode invoice + shipping label printable | S |
| BR-403 | Delivery-confirmation event drives escrow release (BR-203) | S |

## Social Commerce

| ID | Rule | Type |
|----|------|------|
| BR-501 | Unified brand identity across Facebook, YouTube, TikTok, Instagram, LinkedIn | S |
| BR-502 | Facebook Shop & Instagram Shopping catalog auto-syncs with website product feed (Meta Pixel + CAPI) | S |
| BR-503 | Messenger & WhatsApp Business API: 24/7 AI support, in-box order placement & tracking, auto comment replies | S |
| BR-504 | Moderated offline Facebook group + FB/YouTube Live Shopping | S |

## KPI & Governance

| ID | Rule | Type |
|----|------|------|
| BR-601 | Monthly KPI review of 4 metrics: (1) newly registered & trained entrepreneurs, (2) active sellers + products uploaded, (3) successful deliveries & return ratio, (4) customer repeat-purchase rate | S |
| BR-602 | Weekly cross-team progress reviews (4 teams: dev, marketing, trainer, call support) | S |
| BR-603 | Security: 2FA mandatory (seller+admin), RBAC, audit trail, VAPT pre-launch, TLS 1.3, AES-256, daily encrypted multi-region backups | S |
| BR-604 | Admin panel IP-locked | S |
