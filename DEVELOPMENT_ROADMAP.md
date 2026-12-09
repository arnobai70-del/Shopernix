# Shopernix — Development Roadmap (6-Month Operational Plan)

Source: PDF p.3–5 + ref images 03–04 (RD-01..RD-06). This is the **operational** roadmap from the blueprint. Phase-gating for dev work is added (R) and kept distinct from source milestones.

> Phase 0 (now): understanding + docs + UI/UX approval (D-07). Dev work starts only after D-07 passes.

## Month-level plan (S = source)

| Month | Milestone (S) | Dev team (S) | Marketing (S) | Training (S) | Call Support (S) | Management (S) |
|-------|---------------|--------------|---------------|--------------|------------------|----------------|
| **M1** — Foundation & planning | Legal registration complete; system architecture & branding finalized | Website + app UI/UX wireframes; database architecture; server setup | Logo; brand color guidelines; open FB/YouTube/TikTok/Instagram/LinkedIn pages | 5-course slides + presentation | Customer + seller support SOPs; FAQ doc | Company registration (RJSC), trade license, TIN/BIN, DBID, payment gateway setup |
| **M2** — Dev & content | Core platform, course recording, pre-launch branding | E-commerce website, seller dashboard, LMS front+backend coding | "10 lakh entrepreneur" teaser videos, infographics, brand story | Recorded video shooting + editing; live webinar schedule | CRM software; hotline number + ticketing setup; agent internal training | — |
| **M3** — Testing & pilot batch | System unit testing; first **2,000–3,000** entrepreneur pilot training (D-03) | Payment gateway + courier API integration; security audit; mobile app alpha/beta | Ad campaigns for first pilot-batch registration | Pilot batch onboarding: live + recorded training | Registration-call follow-ups; enrollment + class-link support | — |
| **M4** — Soft launch | Platform live; product uploads; **10,000** second-batch onboarding (D-04) | Website public-live; apps to Google Play + App Store | First-batch success stories + product showcases | First-batch certification; second-batch 10,000 training start | Direct technical support to sellers: listing, photos, domain verification | — |
| **M5** — Grand launch & sales | Nationwide launch event; purchase-attraction campaigns | Load balancing for high traffic; feedback-driven app updates | Media + influencer grand-launch event; "Mega Launch Offer" + free delivery campaigns | Online mega-workshops; trained-entrepreneur count → 50,000 | Dedicated customer core: order confirmation, delivery tracking, return management | — |
| **M6** — Scaling & optimization | Performance review, automation, district rollout | AI product recommendations; seller analytics dashboards; loyalty points system | — | Community ambassadors in all 64 districts; decentralized training network (10-lakh goal) | — | 5-month KPI analysis; next-year scaling budget; local producer & SME partnerships |

## Week-level dev sequencing (R — recommendation, pending approval)

- **W1–2:** Repo/scaffold, CI/CD, K8s namespaces, domain + wildcard SSL, Cloudflare WAF (SC-02/03).
- **W3–4:** identity service (users, sellers, 2FA, RBAC, audit), e-KYC pipeline (SF-02).
- **W5–6:** catalog + inventory + Elasticsearch; bulk upload + AI descriptions + variants (SF-03).
- **W7–8:** order service + escrow state machine; checkout (one-click/guest/COD/wallet/gateways) (CF-04, SC-04).
- **W9–10:** courier API integrations (Steadfast/Pathao/RedX/Paperfly) + tracking + invoice/label (SF-04, LG-*).
- **W11–12:** seller finance (minishop, vouchers, payouts 3–5WD) + QA approval queue (SF-05, KP-01).
- **W12–13:** LMS (5 modules, quizzes, QR certs, live-class integration) (LM-*).
- **W13–14:** AI search (voice/image/recommendations) + flash/campaign module (CF-02/03).
- **W14–15:** social commerce (Meta Pixel/CAPI, FB/IG catalog, WhatsApp/Messenger bot) (SM-*).
- **W15–16:** Flutter apps (customer + seller) beta; VAPT + SSL pinning (SC-06).
- **W16:** soft-launch readiness; security audit; pilot cohort (2,000–3,000).

> Weeks are a planning guide; source milestones (M1–M6) are the contractual dates.

## Exit criteria per month (R)

- M3 exit: pilot cohort trained + certified; payment/courier integrations green in staging; security audit passed.
- M4 exit: storefront + apps public; 10,000 onboarding pipeline live; seller tech-support channel live.
- M5 exit: national launch executed; load balancing verified under campaign load; 50,000 trained.
- M6 exit: 64-district ambassador network live; AI recommendations + loyalty + seller analytics shipping; KPI review done.
