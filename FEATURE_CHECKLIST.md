# Shopernix — Feature Checklist (source-derived)

Tickboxes: [ ] pending · [x] delivered (dev not started — all pending by design).
IDs map to MASTER_REQUIREMENTS.md. No feature may be built without its ID appearing here.

## Customer Web & Mobile App
- [ ] CF-01 PWA + Android/iOS native or cross-platform apps
- [ ] CF-02 Bangla/English typing search
- [ ] CF-02 Voice search
- [ ] CF-02 Visual image search (photo upload)
- [ ] CF-02 AI personalized recommendations
- [ ] CF-03 Flash sale countdown
- [ ] CF-03 Deal zones
- [ ] CF-03 Category filtering
- [ ] CF-03 Region-based seller filter
- [ ] CF-03 Product comparison
- [ ] CF-03 Short video product reels
- [ ] CF-04 One-click checkout
- [ ] CF-04 Guest checkout
- [ ] CF-04 Cash on Delivery
- [ ] CF-04 bKash / Nagad / Rocket / Upay
- [ ] CF-04 Debit/credit card (via PCI-DSS gateway)
- [ ] CF-04 Shopernix Wallet (in-house; source says "Bangladesh.com Wallet") + cashback
- [ ] CF-05 Map-based real-time courier tracking
- [ ] CF-05 In-app live chat (buyer↔seller)
- [ ] CF-05 Return/refund request panel
- [ ] CF-05 Verified customer reviews & ratings
- [ ] CF-06 App order management, push notifications

## Seller / Vendor Panel
- [ ] SF-01 Seller web panel + seller mobile app (Bangla/English UI)
- [ ] SF-02 NID upload, selfie verification, mobile OTP, trade license/DBID upload
- [ ] SF-02 Automated e-KYC verification + "Verified Entrepreneur" badge
- [ ] SF-03 Single product upload
- [ ] SF-03 Bulk upload (Excel/CSV)
- [ ] SF-03 AI product description generator
- [ ] SF-03 Color/size variant setup
- [ ] SF-03 Low-stock alerts
- [ ] SF-04 Push notification on new order
- [ ] SF-04 One-click courier booking (Steadfast/Pathao/RedX)
- [ ] SF-04 Barcode invoice + shipping label printing
- [ ] SF-05 Custom minishop link (shopernix.com/shop/{seller-name})
- [ ] SF-05 Daily sales & P/L dashboard
- [ ] SF-05 Discount voucher creation
- [ ] SF-05 Payout withdrawal to bank/mobile-banking
- [ ] SF-06 Seller-side order tracking, invoice printing, payout withdrawal

## Academy / LMS
- [ ] LM-01 LMS at academy.* subdomain (video courses, live class links, quizzes, auto-certificates)
- [ ] LM-02 5 modules: (1) e-commerce basics & product selection (2) low-cost sourcing & pricing (3) mobile photography & content writing (4) seller panel & delivery management (5) social marketing & customer support
- [ ] LM-03 Chapter-wise recorded videos, Zoom/live-stream integration, progress bar, downloadable Bangla guidebooks
- [ ] LM-04 End-of-module online quiz/exam
- [ ] LM-04 QR-embedded verifiable digital certificate
- [ ] LM-04 Certificate auto-linked to seller profile
- [ ] LM-05 4-step funnel: registration → curriculum → certificate+badge → district/upazila community ambassadors

## Social & Marketing
- [ ] SM-01 Facebook page, YouTube channel, TikTok, Instagram, LinkedIn (unified brand identity)
- [ ] SM-02 Meta Business Suite, blue-verified page
- [ ] SM-02 Meta Pixel + Conversions API (CAPI)
- [ ] SM-02 Automatic Facebook Shop & Instagram Shopping catalog sync
- [ ] SM-03 24/7 AI chatbot via Messenger & WhatsApp Business API (support, in-box orders, tracking)
- [ ] SM-03 Automated comment reply system
- [ ] SM-04 Moderated offline Facebook group
- [ ] SM-04 Facebook + YouTube Live Shopping
- [ ] SM-04 TikTok/YouTube Shorts viral campaigns

## Logistics
- [ ] LG-01 Steadfast / Pathao / RedX / Paperfly automated API integrations
- [ ] LG-02 One-click courier booking (seller) + live tracking
- [ ] LG-03 Order↔tracker data flow, invoice/label generation

## Security
- [ ] SC-02 Cloudflare Enterprise + WAF, bot protection, rate limiting
- [ ] SC-03 TLS 1.3 + wildcard SSL on all domains/subdomains
- [ ] SC-03 AES-256 at-rest (passwords, NID, bank data)
- [ ] SC-04 PCI-DSS certified gateways (no card data on own servers)
- [ ] SC-04 Escrow: payout to seller only after buyer confirms receipt
- [ ] SC-05 Mandatory 2FA (OTP) for seller & admin logins
- [ ] SC-05 Role-Based Access Control (RBAC)
- [ ] SC-05 Audit logging (all logins & modifications)
- [ ] SC-06 VAPT pre-launch, code obfuscation, SSL pinning, OAuth 2.0
- [ ] SC-07 Daily automatic encrypted DB backups, multi-region storage

## Admin / ERP / Operations
- [ ] AR-08 Omnichannel CRM + IP-PBX call center
- [ ] AR-08 Custom ERP (internal accounting & vendor payouts)
- [ ] AR-08 Marketing analytics suite
- [ ] AR-02 admin.* subdomain — IP-locked high-security control panel
- [ ] KP-01 QA approval queue for every new product

## Roadmap / KPI
- [ ] RD-01..RD-06 milestones (see DEVELOPMENT_ROADMAP.md)
- [ ] KP-03 Monthly KPI dashboard: registered+trained entrepreneurs, active sellers + products uploaded, successful deliveries & return ratio, repeat-purchase rate
- [ ] RD-06 Loyalty points system (M6)
- [ ] RD-06 Seller analytics dashboards (M6)
- [ ] RD-06 AI product recommendations (M6)
