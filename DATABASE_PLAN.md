# Shopernix — Database Plan (logical model, pre-DDL)

No schema/DDL until Phase 2 (architecture freeze). This document locks the **logical** data model, updated for the approved design package (D-09/Q1–Q9). Engines (D-05): PostgreSQL (system of record) · Redis (cache/session) · Elasticsearch (catalog search) · S3+CDN (media).
Security: AES-256 at-rest for NID, bank credentials, passwords (SC-03); PII columns marked.

## 1. Core entity map

| Domain | Entities (logical) | Key requirements covered |
|--------|--------------------|------------------------|
| Identity | user, seller, kyc_verification, seller_badge, role, user_role | SF-02, SC-05, BR-105 |
| Catalog | product, product_variant (color/size), product_media, category, product_search_index (ES) | SF-03, CF-03, AR-06 |
| Order | order, order_item, payment, escrow_state, refund, review, rating | CF-04, CF-05, SC-04, KP-01 |
| Courier | shipment, courier_integration, tracking_event | LG-01, LG-02, SF-04 |
| Seller finance | payout, voucher, minishop, sales_report | SF-05, BR-204, G-01 |
| Wallet | wallet, wallet_tx, cashback | CF-04 |
| LMS | course, module, lesson, live_class, quiz, question, exam_result, certificate (QR), learner_progress | LM-01..LM-05, BR-105 |
| Social | social_channel, meta_pixel_event, ai_chat_session, comment_reply, live_shopping | SM-01..SM-04 |
| ERP/Admin | erp_accounting_entry, vendor_payout, audit_log, kpi_snapshot | AR-08, SC-05, KP-03 |
| QA | product_qa_review | KP-01 |
| Support | ticket, crm_contact, ipbx_call | AR-08 |
| Accounting (from ER-01..25 designs) | chart_of_accounts, journal_entry (+lines), general_ledger, fiscal_period, reconciliation_match | AR-08, ER designs |
| Commission rules (G-01, data-driven) | commission_rule (platform/category/seller scope), commission_rule_version | G-01, ER-19/20 |
| Payment config | payment_gateway (enable/disable), payment_method (bank transfer admin-controlled per Q6) | G-02, ER-21/22, Q6 |
| Tax/invoice config (no hardcoded rates) | tax_rule (rate, BIN, effective period), invoice_template | Q8, BR-03 |
| Loyalty/cashback rules | loyalty_rule, cashback_rule | RD-06, ER-24 |
| Courier config | courier_provider, coverage_rule, rate_card | G-05, LG-01..04 |
| Campaign | campaign, campaign_offer, kpi_metric_monthly | RD-05/06, SM-14..16, MG-01..04 |
| Localization | locale (bn/en), numeral_mode per Q7 (display-layer concern; stored data language-independent) | Q7, NFR-08 |

## 2. Key relationships

- seller 1—n kyc_verification; seller 1—n product; seller 1—n minishop; seller 1—n payout.
- user 1—n order; order 1—n order_item; order 1—1 payment → 1—n escrow_state (state machine: held→released/paidout).
- product n—m category; product 1—n product_variant; product → ES index (denormalized).
- seller/learner 1—n learner_progress n—1 course/module; exam_result → certificate (QR hash verifiable).
- shipment (courier) 1—n tracking_event; shipment n—1 order.
- audit_log (append-only) references actor + entity + before/after — powers SC-05.

## 3. Data characteristics & scaling notes

- **Volume:** 10M+ users/sellers, lakh-scale product media → S3/CDN mandatory (cdn.shopernix.com), never in DB.
- **Search:** product_search_index in Elasticsearch for sub-second results (AR-06); async sync from PostgreSQL.
- **Cache:** Redis for sessions, hot products, rate-limit counters (SC-02), wallet balances.
- **Escrow:** escrow_state is the single source of truth for payout release (BR-203/204); append-only transitions.
- **PII:** NID, bank/mobile-bank, passwords = AES-256 encrypted columns + key management (no card data ever — SC-04/PCI-DSS).
- **Backups:** daily encrypted, multi-region (SC-07).
- **KPI:** kpi_snapshot materialized monthly per BR-601.

## 4. Open data questions (flag, don't guess)

- G-01 commission/fee fields: keep as config-driven (no hardcoded rates). Q6: bank transfer payment method is admin-controlled (enabled/disabled flag), never removed.
- G-03 multi-currency: schema designed for single-currency (BDT) now; currency code field reserved for future. Financial values stored language-independent; Bengali/English numeral rendering is display-only (Q7).
- G-08 data residency: primary region TBD pending compliance (recommended ap-southeast). Q8: VAT/tax/BIN/invoice fields are configurable entities — no rate is hardcoded and no unverified legal rule is activated by default.
- Uptime 99.9% is an operational target (Q5), not schema-affecting.
- AP-03 native-app screens pending design (Q2) — no schema impact; identity/order entities are shared.

