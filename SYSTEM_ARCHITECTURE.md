# Shopernix — System Architecture

Locked per DECISIONS.md D-05 (2026-07-09). Source refs from MASTER_REQUIREMENTS.md §8.

## 1. High-level topology

```
[Customer Web PWA] [Flutter Customer App] [Flutter Seller App] [academy.* LMS Web]
        \                  |                      |                 /
         +----------------+---- API Gateway (OAuth2.0, rate-limit) -+
                              |
              +---------------+------------------+
              | NestJS microservices (K8s, AWS)  |
  users/auth (2FA, RBAC, audit) | catalog/inventory (Elasticsearch)
  orders (escrow state machine) | payments (gateways, wallet, cashback)
  couriers (Steadfast/Pathao/RedX/Paperfly) | LMS (courses, quizzes, certs)
  seller (minishop, vouchers, payouts) | social (Meta Pixel/CAPI, WhatsApp/Messenger bot)
  notifications (push, in-app, email) | analytics/KPI | ERP (accounting, vendor payouts)
              |
   PostgreSQL (relational) + Redis (cache) + Elasticsearch (search) + S3/CDN (media)
              |
   Cloudflare Enterprise (WAF, DDoS, bot) in front of all domains
```

## 2. Domains (AR-02, D-02)

| Domain | Purpose | Security |
|--------|---------|----------|
| shopernix.com (+ .com.bd redirect/canonical) | Main customer marketplace | Cloudflare + WAF |
| seller.shopernix.com | Seller web panel (10M sellers; isolated from storefront traffic spikes) | 2FA, RBAC |
| academy.shopernix.com | LMS (video, live classes, exams, certificates) | 2FA |
| api.shopernix.com | API gateway: apps, couriers, gateways real-time data exchange | OAuth 2.0, rate limiting |
| cdn.shopernix.com | Media/video CDN (lakh-scale product assets) | — |
| admin.shopernix.com | Central ERP & control panel | IP-locked (BR-604) + 2FA + audit |

## 3. Locked stack (D-05)

| Layer | Choice | Source |
|-------|--------|--------|
| Web frontend (customer + seller + academy) | Next.js (React) — SSR + PWA | AR-03 |
| Backend | Node.js (NestJS) microservices: separate order / payment / user / inventory services | AR-04 |
| Mobile | Flutter (single codebase, two apps: customer & seller) | AR-05 |
| Data | PostgreSQL (relational) + Redis (in-memory cache) + Elasticsearch (sub-second catalog search) | AR-06 |
| Cloud/DevOps | AWS: Docker + Kubernetes + auto-scaling groups (campaign traffic) | AR-07 |
| Security | Cloudflare Enterprise + WAF, TLS 1.3, wildcard SSL, AES-256, PCI-DSS gateways, 2FA/RBAC/audit, VAPT, SSL pinning | SC-* |
| Ops software | Omnichannel CRM + IP-PBX call center, custom ERP (accounting & vendor payouts), analytics suite | AR-08 |

**Alternatives noted but NOT selected** (source options, kept for record): Nuxt.js; Go/Laravel Octane; React Native / native Kotlin+Swift; GCP; MySQL.

## 4. Key service flows

1. **Order → Escrow → Payout**: Order placed → payment captured (gateway/wallet/COD) → funds held in escrow → courier books → delivery → buyer confirms → escrow releases → payout queue (3–5 working days, BR-204) → bank/mobile-bank transfer.
2. **e-KYC onboarding**: NID + selfie + OTP + (trade license/DBID) → verification pipeline → Verified Entrepreneur badge (BR-105).
3. **LMS certification**: 5 modules → per-module quiz → pass → QR certificate → auto-linked to seller profile.
4. **Search**: customer query (Bangla/English/voice/image) → Elasticsearch + AI recommendation layer.
5. **Social automation**: Meta Pixel + CAPI → FB/IG Shopping catalog sync; WhatsApp/Messenger API → AI bot (orders, tracking, replies).

## 5. Non-functional targets (recommendation pending G-07 confirmation)

- Availability 99.9%; API p95 < 500 ms; page LCP < 2.5 s; horizontal auto-scaling on campaign load.
- Backups: daily encrypted, multi-region (SC-07).
- Observability: centralized logs/metrics/traces; audit trail mandatory (SC-05).
