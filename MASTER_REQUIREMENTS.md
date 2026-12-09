# Shopernix — Master Requirements & Traceability Matrix

**Source:** `Shopernix_Project.pdf` (18 pages: 9 text pages + 9 reference images 01–09).
Requirement source types: **S** = source (verbatim from PDF text/images), **R** = recommendation (architect proposal, explicitly marked).
Status: all S requirements approved at document level; open items tracked in `DECISIONS.md` / `PROJECT_MEMORY.md`.

## 1. Business Model & Legal (PDF p.2, ref img 01)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| BR-01 | Multi-vendor e-commerce + networking platform for Bangladesh; target 10,000,000 registered users/entrepreneurs/sellers across web, mobile, social media | S | p.2 |
| BR-02 | Training & onboarding model: free video courses + certification to convert 1M entrepreneurs | S | p.2, p.3 |
| BR-03 | Legal prep: domain & trademark (DPDT), company registration (RJSC, Pvt. Ltd.), trade license (e-commerce/IT services), e-TIN + BIN (VAT 15%), DBID registration, corporate current account + payment gateway accounts (SSLCommerz, AmarPay, ShurjoPay, bKash, Nagad, Rocket), e-CAB membership | S | p.2–3 |
| BR-04 | Project timeline: 6-month operational plan (adjustable) | S | p.2, p.3 |
| BR-05 | Team structure: management + 4 teams — developer, marketing, trainer, call support | S | p.2, p.5 |

## 2. Platform Features — Customer Web + Mobile Apps (PDF p.2, p.7, ref img 02, 05, 06)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| CF-01 | Responsive website (PWA) + native/cross-platform Android (Play) & iOS (App Store) apps | S | p.2, p.7 |
| CF-02 | Smart search & discovery: typing search in Bangla & English, voice search, visual image search, AI-based personalized recommendations | S | p.7 |
| CF-03 | Marketplace & campaign module: flash-sale countdown, deal zones, category filtering, region-based seller filter, product comparison, short video product reels | S | p.7 |
| CF-04 | Fast checkout & payment: one-click checkout, guest checkout, COD, bKash/Nagad/Rocket/Upay, debit-credit cards, in-house "Bangladesh.com Wallet" (→ **Shopernix Wallet**, per rename decision) + cashback system | S | p.7, p.8 (img 06) |
| CF-05 | Live order tracking & support: courier API map-based real-time tracking, in-app live chat (buyer–seller direct), return/refund request panel, verified customer reviews & ratings | S | p.7 |
| CF-06 | Mobile app: order management, tracking, live chat, payment, push notifications (R — app feature parity) | R | p.2 |

## 3. Seller / Vendor Panel (PDF p.2, p.7, ref img 06)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| SF-01 | Vendor web panel + seller mobile app; simple Bangla & English UI | S | p.2, p.7 |
| SF-02 | Digital onboarding & e-KYC: NID, selfie verification, mobile OTP, trade license/DBID upload; automated verification; "Verified Entrepreneur" badge | S | p.7 |
| SF-03 | Product & inventory: single + bulk upload (Excel/CSV), AI product description generation, color/size variant setup, low-stock alerts | S | p.7 |
| SF-04 | Order & courier automation: push notifications on new orders, one-click Steadfast/Pathao/RedX courier booking, barcode invoices + shipping label printing | S | p.7, p.2 |
| SF-05 | Minishop & financial dashboard: custom shop link (shopernix.com/shop/{seller-name}), daily sales & P/L patterns, discount voucher creation, direct bank/mobile-banking payout withdrawal | S | p.7 (domain renamed) |
| SF-06 | Seller order tracking, invoice printing, payout withdrawal (explicit vendor panel scope) | S | p.2 |

## 4. LMS — Academy / Entrepreneur Academy (PDF p.2, p.3, p.7, ref img 06)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| LM-01 | Dedicated LMS at academy domain; video courses, live class links, quizzes, automated certificate issuance | S | p.2, p.6 |
| LM-02 | 5 structured course modules: (1) e-commerce basics & product selection, (2) low-cost sourcing & pricing, (3) mobile-based professional photography & content writing, (4) seller panel management & delivery, (5) social marketing & customer support | S | p.3 |
| LM-03 | Chapter-wise recorded video lessons, Zoom/live-stream integration, progress bar, downloadable Bangla guidebooks | S | p.7 |
| LM-04 | Assessment & auto-certification: end-of-module online quiz/exam; pass → QR-embedded verifiable digital certificate, linked directly to seller profile | S | p.7 |
| LM-05 | 4-step training funnel: (1) digital registration via social campaigns (youth, housewives, MSME), (2) 5-module curriculum, (3) certificate + verified-seller badge on quiz pass, (4) "trained entrepreneur" ambassadors (district & upazila community leaders guiding new local entrepreneurs) | S | p.3 |

## 5. Social Media & Community (PDF p.2, p.3, p.7, ref img 06, 07)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| SM-01 | Integrated social ecosystem: Facebook page, YouTube (tutorials + success stories), TikTok, Instagram, LinkedIn — unified brand identity | S | p.2 |
| SM-02 | Meta Business Suite & catalog sync: blue-verified official page, Meta Pixel + Conversions API (CAPI), automatic Facebook Shop & Instagram Shopping catalog sync with site product feed | S | p.7 |
| SM-03 | AI chatbot & social commerce automation: 24/7 automated customer support & in-box order placement + tracking via Messenger & WhatsApp Business API; automated comment replies on posts | S | p.7 |
| SM-04 | Community & live commerce: moderated offline Facebook group, Facebook + YouTube live product showcases (Live Shopping), viral TikTok/YouTube Shorts product & success-story campaigns | S | p.7 |

## 6. Logistics & Courier (PDF p.2, p.7)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| LG-01 | Automated API integrations with Steadfast, Pathao, RedX, Paperfly for nationwide delivery | S | p.2 |
| LG-02 | One-click courier booking + live tracking from seller panel; map-based tracking for buyers | S | p.2, p.7 |
| LG-03 | Courier API: order-to-tracker data flow, invoice/shipping label generation | R | p.7 |

## 7. Security & Compliance (PDF p.8, ref img 07)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| SC-01 | 6-layer bank-grade security (bank-grade "সিকিউরিটি" program) | S | p.8 |
| SC-02 | L1 Network/DDoS: Cloudflare Enterprise + WAF, bot protection, rate limiting (esp. during campaigns) | S | p.8 |
| SC-03 | L2 Data encryption & SSL: TLS 1.3, wildcard SSL on all domains/subdomains, AES-256 at-rest for passwords/NID/bank data | S | p.8 |
| SC-04 | L3 Payment & escrow: PCI-DSS certified gateways (no card data stored on own servers); escrow payment system — buyer confirms receipt before seller payout | S | p.8 |
| SC-05 | L4 Accounts & access: mandatory 2FA (OTP) for seller & admin login, RBAC by role, full audit logging of logins/changes | S | p.8 |
| SC-06 | L5 Mobile & API: third-party VAPT before app launch, code obfuscation, app SSL pinning, OAuth 2.0 | S | p.8 |
| SC-07 | L6 Recovery: daily automatic encrypted DB backups, multi-region cloud storage, no data loss in disasters | S | p.8 |

## 8. Tech Stack & Architecture (PDF p.4, p.9, ref img 08, 09) — see SYSTEM_ARCHITECTURE.md & DECISIONS.md (locked 2026-07-09)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| AR-01 | Scalable microservices architecture; handle several million sellers & users | S | p.4, p.8 |
| AR-02 | Domain strategy: main customer site, seller subdomain, academy subdomain (LMS), api subdomain, cdn subdomain, admin subdomain (IP-locked high-security panel) | S | p.6, img 05 |
| AR-03 | Web frontend: SSR + PWA; SEO-optimized | S | p.9 |
| AR-04 | Backend: microservices — separate services for orders, payments, users, inventory | S | p.9 |
| AR-05 | Mobile: two separate high-performance apps (customer & seller) | S | p.9 |
| AR-06 | Data layer: relational DB + Redis in-memory cache + Elasticsearch for sub-second catalog search | S | p.9 |
| AR-07 | Cloud & DevOps: Docker, Kubernetes, auto-scaling groups for campaign traffic | S | p.9 |
| AR-08 | Operational software: omnichannel CRM + IP-PBX call center (call support), custom ERP (internal accounting & vendor payouts), analytics suite (marketing automation) | S | p.9 |

## 9. 6-Month Roadmap (PDF p.3–5, ref img 03–04)

| ID | Milestone | Type | Source |
|----|-----------|------|--------|
| RD-01 | M1 — Foundation: legal registrations complete (RJSC, trade license, TIN/BIN, DBID, payment gateways); architecture & branding finalized; dev team: UI/UX wireframes, database architecture, server setup; training: 5-course slides; marketing: logo, brand colors, social channels; call support: SOPs + FAQ docs | S | p.3–4, img 03 |
| RD-02 | M2 — Dev & content: core platform, seller dashboard, LMS front+backend; recorded tutorial shooting/editing + live webinar schedule; "10 lakh entrepreneur" teaser/infographic campaigns; CRM + hotline + ticketing setup, agent training | S | p.4, img 03 |
| RD-03 | M3 — Testing & pilot: system unit testing; payment gateway & courier API integrations; security audit; app alpha/beta; ad campaigns for first pilot registration; pilot training of **2,000–3,000 entrepreneurs (per handwritten annotation, approved 2026-07-09; printed value was 1,000)**; call-based onboarding for registered entrepreneurs | S | p.4, img 03 (annotation) |
| RD-04 | M4 — Soft launch: website public live; apps published (Play + App Store); first batch certification; **second batch onboarding target 10,000 (as printed, approved 2026-07-09; red-pen annotations 30,000/50,000 rejected)**; direct technical support to sellers (listing, photos, domain verification); first-batch success-story content | S | p.4, img 03 |
| RD-05 | M5 — Grand launch & sales: nationwide launch event with media/influencers; "Mega Launch Offer" + free delivery campaigns; trainee count to 50,000 via online mega-workshops; load balancing for high traffic + feedback-driven app updates; dedicated customer core for order confirmation, delivery tracking, returns | S | p.4, img 04 |
| RD-06 | M6 — Scaling & optimization: all-team 5-month KPI analysis (active sellers, daily orders, CAC, return rate); community ambassadors in all 64 districts (10-lakh target); AI product recommendations, seller analytics dashboards, loyalty points system; next-year scaling budget + partnerships with local producers & SMEs | S | p.5, img 04 |

## 10. KPIs & Risk Management (PDF p.5, ref img 04)

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| KP-01 | Dedicated QA team (alongside call support) validates every new product before approval; new sellers prohibited from uploading low-quality items | S | p.5 |
| KP-02 | Fast payment settlement: automated payouts to sellers' bank/mobile-banking accounts 3–5 working days after successful delivery | S | p.5 |
| KP-03 | Monthly KPI tracking (4 metrics): (1) newly registered & trained entrepreneurs, (2) active sellers + products uploaded, (3) successful deliveries & return ratio, (4) customer repeat-purchase rate | S | p.5 |
| KP-04 | 6-month weekly progress reviews + focus on the four risk areas (KPI & risk management section) | S | p.5 |

## 11. Non-Functional Requirements

| ID | Requirement | Type | Source |
|----|-------------|------|--------|
| NFR-01 | Scale: several million concurrent users & 10M+ sellers/users (multi-million user base) | S | p.4, p.6 |
| NFR-02 | Sub-second catalog search experience | S | p.9 |
| NFR-03 | Fast page loads (SSR) + top SEO rank | S | p.9 |
| NFR-04 | Enterprise cloud architecture | S | p.6 |
| NFR-05 | Auto-scaling for campaign traffic spikes | S | p.9 |
| NFR-06 | 6-layer security per SC-01..SC-07 | S | p.8 |
| NFR-07 | Daily disaster recovery / multi-region | S | p.8 |
| NFR-08 | Bangla + English bilingual UI across customer & seller surfaces | S | p.2, p.7 |
| NFR-09 | 24/7 automated support capability (chatbot + AI) | S | p.7 |
| NFR-10 | Data privacy: NID & bank info encrypted AES-256 | S | p.8 |

## 12. Open Items / Gaps (flagged, not guessed — see PROJECT_MEMORY.md §Open Questions)

| # | Gap | Affects |
|---|-----|---------|
| G-01 | Payment fees/commission model & seller payout fee % not stated | AR, SF-05, SC-04 |
| G-02 | "Upay" gateway listed alongside bKash/Nagad/Rocket — Upay availability/timing to confirm | CF-04 |
| G-03 | Currency (BDT only?) and multi-currency not stated | CF-04 |
| G-04 | No explicit admin/ERP functional scope beyond "internal management" (p.9) | AR-08 |
| G-05 | Paperfly API: listed with couriers but its actual service scope (last-mile vs national) to confirm | LG-01 |
| G-06 | No budget/CAPEX-OPEX figures (only "next-year scaling budget to be finalized") | RD-06 |
| G-07 | No target uptime/SLA or response-time SLOs | NFR-01 |
| G-08 | No data-residency or BIDA/NBR e-invoicing compliance stated | SC, BR |
| G-09 | Handwritten Month-4 annotations 30,000/50,000 rejected per owner (2026-07-09) — logged in DECISIONS.md | RD-04 |
| G-10 | "50 lakh উদ্যোক্তা" phrasing on ref img 05/06 (p.7) vs "10 lakh" target elsewhere — clarify 5L vs 10L scope | BR-01, LM |

## Roles (explicit from source)

Customer/buyer, Seller/vendor (entrepreneur), Trainee/learner (entrepreneur-in-training), Verified Entrepreneur (badged), Community Ambassador (district/upazila leader), QA team, Call support agent, Call-center team, Marketing team, Training team, Dev team, Management (admin), Super-admin.

## Modules / Screens inventory (for UI_UX_BLUEPRINT.md)

Customer web+app: Home, Search (text/voice/image), Category, Product listing, Product detail (compare, reels), Cart, One-click/Guest checkout, Payment (COD/wallet/cards/gateways), Order tracking (map), Live chat, Reviews, Returns/refunds, Wallet + cashback, Account.
Seller web+app: e-KYC onboarding, Product upload (single/bulk), Inventory, Variants, Orders, Courier booking, Invoice/label print, Minishop (custom link), Financial dashboard, Vouchers, Payouts.
Academy (LMS): Course catalog, 5 modules, Video lessons, Live class link, Progress, Quiz/exam, QR certificate, Seller-profile link.
Admin/ERP: IP-locked dashboard, RBAC users, QA product approval, Escrow/payout control, Audit logs, Analytics.
Call center: CRM, ticketing, hotline.
Social: Meta Pixel/CAPI, FB/IG Shopping sync, WhatsApp/Messenger AI bot, FB group, Live shopping.
