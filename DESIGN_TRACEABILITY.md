# Shopernix — Design Traceability & Implementation Checklist

**Primary visual reference (owner-approved):** `designs/Shopernix_Desktop_Final/` — `01_Design_Register.md` v0.7 + **289 PNG** (233 screen PNG + 55 state variants + 1 full-page home).
**Authority order:** decisions D-01..D-09 > `MASTER_REQUIREMENTS.md` > design register > this file. Nothing here may override a locked decision, and no requirement may be dropped.
**Rule:** the approved designs are implemented as drawn. No independent redesign. Gaps are reported here, never silently invented.

Method: every screen row is generated from the register's own screen inventory and matched to the PNG files on disk by file-name prefix (`ID_…` = base screen, `ID-Snn_…` = state variant). Requirement mapping follows the register's own traceability table (register §ট্রেসেবিলিটি), grouped per module.

## 1. Module summary (verified against disk)

| Module | Folder | Screens | Base PNG | State PNG | Wave |
|---|---|---|---|---|---|

| CW | CW_Discovery | 19 | 20 | 12 | 1 |
| PD | PD_Product | 7 | 7 | 0 | 1 |
| BY | BY_Checkout | 14 | 14 | 8 | 1 |
| AC | AC_Account | 26 | 26 | 6 | 2 |
| AP | AP_Desktop-PWA | 7 | 6 | 1 | 1 |
| SE | SE_Seller-Onboarding | 11 | 11 | 5 | 3 |
| SK | SK_Seller-Catalog | 12 | 12 | 3 | 3 |
| SO | SO_Seller-Orders | 9 | 9 | 2 | 3 |
| FI | FI_Seller-Finance | 11 | 11 | 3 | 3 |
| LM | LM_Academy | 20 | 20 | 6 | 4 |
| TR | TR_Training | 9 | 9 | 0 | 4 |
| AD | AD_Administration | 15 | 15 | 3 | 5 |
| ER | ER_ERP | 25 | 25 | 0 | 5 |
| LG | LG_Logistics | 7 | 7 | 2 | 6 |
| CR | CR_Support | 14 | 14 | 3 | 6 |
| SM | SM_Marketing | 16 | 16 | 1 | 6 |
| MG | MG_Management | 7 | 7 | 0 | 6 |
| OP | OP_Operations | 5 | 5 | 0 | 6 |
| **মোট (18 modules)** | 18 folders | **234** | **234** | **55** | waves 1–6 |

## 2. Implementation waves (totals verified)

| Wave | Scope | Modules | Screens | State PNG |
|---|---|---|---|---|
| 0 | Design-token shell + i18n (BN/EN, numeral modes) | — | 0 | — |
| 1 | ক্রেতা কেনাকাটা: discovery → checkout | CW, PD, BY, AP | 47 (CW 19 + PD 7 + BY 14 + AP 7; AP-03 has no PNG — pending native design) | 21 |
| 2 | ক্রেতা অ্যাকাউন্ট: orders, tracking, wallet, returns | AC | 26 | 6 |
| 3 | সেলার সেন্টার: onboarding, catalog, fulfillment, finance | SE, SK, SO, FI | 43 | 13 |
| 4 | একাডেমি: LMS + trainer/community | LM, TR | 29 | 6 |
| 5 | প্রশাসন ও ERP | AD, ER | 40 | 3 |
| 6 | অপারেশনস: logistics, call center, marketing, management, tech-ops | LG, CR, SM, MG, OP | 49 | 6 |
| **মোট** | | 18 | **234** | **55** |

Wave order follows the register's batch sequence (buyer home → buyer discovery→refund → buyer app → next modules). Escrow + 3–5WD payout, QA gating and the QR-certificate chain are mandatory inside every wave that touches them (BY/FI/ER, SK/AD, LM/TR).

## 3. Screen checklist (all 234 screen IDs)

Columns: `ID` · screen · module · source requirements · base PNG on disk · state PNG · wave · note.
`PNG` = number of base screen files found. `State` = number of `-Snn` variant files found. `—` in note = design exists as drawn; any exception is written explicitly.

| CW-01 | হোম | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 2 | 0 | D/T/M | 1 |
| CW-02 | ডেলিভারি এলাকা নির্বাচন | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-03 | ভাষা নির্বাচন | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-04 | সব বিভাগ | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-05 | বিভাগের পণ্য তালিকা | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-06 | সার্চ সাজেশন ও সাম্প্রতিক অনুসন্ধান | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-07 | টেক্সট সার্চ ফলাফল | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 2 | D/T/M | 1 |
| CW-08 | ভয়েস সার্চ রেকর্ড ও ট্রান্সক্রিপ্ট | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 3 | D/T/M | 1 |
| CW-09 | ছবি তোলা বা আপলোড | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 1 | D/T/M | 1 |
| CW-10 | ছবির মিলের ফলাফল | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 1 | D/T/M | 1 |
| CW-11 | দাম বিভাগ জেলা ও বিক্রেতা ফিল্টার | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-12 | সাজানোর শিট | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-13 | ব্যক্তিগত সুপারিশ | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 1 | D/T/M | 1 |
| CW-14 | ফ্ল্যাশ সেল ও কাউন্টডাউন | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 2 | D/T/M | 1 |
| CW-15 | দৈনিক ডিল | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-16 | পণ্য তুলনার নির্বাচন | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 1 | D/T/M | 1 |
| CW-17 | পাশাপাশি পণ্য তুলনা | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| CW-18 | শপিং রিলস ফিড | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 1 | D/T/M | 1 |
| CW-19 | রিলে পণ্য দেখার শিট | CW | CF-01, CF-02, CF-03, NFR-02, NFR-03, NFR-08 | ✔ 1 | 0 | D/T/M | 1 |
| PD-01 | পণ্যের বিস্তারিত | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| PD-02 | ছবি ও ভিডিও গ্যালারি | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| PD-03 | রং ও সাইজ নির্বাচন | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| PD-04 | ডেলিভারি ও ফেরতের শর্ত | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| PD-05 | বিক্রেতার মিনি শপ | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| PD-06 | যাচাইকৃত উদ্যোক্তার প্রোফাইল ও সনদ | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| PD-07 | রেটিং ও যাচাইকৃত রিভিউ তালিকা | PD | CF-03, CF-05, SF-05, LM-04 | ✔ 1 | 0 | D/T/M | 1 |
| BY-01 | বিক্রেতাভিত্তিক কার্ট | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 2 | D/T/M | 1 |
| BY-02 | পরিমাণ সম্পাদনা ও অপসারণ | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| BY-03 | ভাউচার প্রয়োগ | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 1 | D/T/M | 1 |
| BY-04 | অতিথি চেকআউট | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| BY-05 | ঠিকানা ও যোগাযোগ ফর্ম | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 1 | D/T/M | 1 |
| BY-06 | ডেলিভারি অপশন | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 1 | D/T/M | 1 |
| BY-07 | সংরক্ষিত তথ্য দিয়ে এক ক্লিকে অর্ডার পর্যালোচনা | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| BY-08 | পেমেন্ট পদ্ধতি নির্বাচন | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 1 | D/T/M | 1 |
| BY-09 | গেটওয়েতে হস্তান্তর | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| BY-10 | Shopernix Wallet দিয়ে পরিশোধ | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 1 | D/T/M | 1 |
| BY-11 | COD নিশ্চিতকরণ | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| BY-12 | পেমেন্ট যাচাই চলছে | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 1 | D/T/M | 1 |
| BY-13 | ব্যর্থ বা বাতিল পেমেন্ট পুনরায় চেষ্টা | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| BY-14 | অর্ডার সফল ও রসিদ | BY | CF-04, SC-04, G-02, G-03 | ✔ 1 | 0 | D/T/M | 1 |
| AC-01 | সাইন ইন | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-02 | নিবন্ধন ও নম্বর যাচাই | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-03 | অ্যাকাউন্ট পুনরুদ্ধার | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-04 | অ্যাকাউন্ট হোম | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-05 | প্রোফাইল সম্পাদনা | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 1 | D/T/M | 2 |
| AC-06 | ঠিকানার তালিকা | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-07 | ঠিকানা সম্পাদনা | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-08 | অর্ডার তালিকা | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-09 | অর্ডারের বিস্তারিত | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-10 | লাইভ কুরিয়ার মানচিত্র ও টাইমলাইন | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 1 | D/T/M | 2 |
| AC-11 | পণ্য বুঝে পাওয়া নিশ্চিতকরণ | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-12 | বিক্রেতার সঙ্গে চ্যাট তালিকা | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-13 | চ্যাট থ্রেড | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-14 | রিভিউ ও রেটিং ফর্ম | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 1 | D/T/M | 2 |
| AC-15 | ফেরতযোগ্য পণ্য নির্বাচন | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-16 | কারণ প্রমাণ ও রিফান্ড ফর্ম | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-17 | রিটার্ন ও রিফান্ডের অগ্রগতি | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 3 | D/T/M | 2 |
| AC-18 | Wallet ব্যালান্স | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-19 | টপ-আপ পদ্ধতি ও পরিমাণ | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-20 | টপ-আপ ফলাফল | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-21 | ক্যাশব্যাক লেজার | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-22 | লেনদেনের বিস্তারিত | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-23 | লয়্যালটি পয়েন্ট ও ইতিহাস | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-24 | নোটিফিকেশন ইনবক্স | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-25 | নোটিফিকেশন পছন্দ | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AC-26 | সহায়তা ও FAQ | AC | CF-04, CF-05, CF-06, RD-06, D-06 | ✔ 1 | 0 | D/T/M | 2 |
| AP-01 | PWA ইনস্টল প্রম্পট | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✔ 1 | 0 | D/T/M | 1 |
| AP-02 | অফলাইন ও পুনঃসংযোগ | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✔ 1 | 1 | D/T/M | 1 |
| AP-03 | অ্যাপের প্রথম প্রবেশ ও ভাষা | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✖ 0 | 0 | D/T/M | 1 |
| AP-04 | পুশ অনুমতি | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✔ 1 | 0 | D/T/M | 1 |
| AP-05 | ক্যামেরা ও মাইক্রোফোন অনুমতি | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✔ 1 | 0 | D/T/M | 1 |
| AP-06 | নোটিফিকেশন থেকে অর্ডার খোলা | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✔ 1 | 0 | D/T/M | 1 |
| AP-07 | সেশন শেষ ও পুনঃপ্রবেশ | AP | CF-01, CF-06, AR-03, AR-05, SF-01 | ✔ 1 | 0 | D/T/M | 1 |
| SE-01 | বিক্রেতা নিবন্ধন | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-02 | লগইন | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-03 | বাধ্যতামূলক OTP ও পুনরায় পাঠানো | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 2 | D/T/M | 3 |
| SE-04 | অনবোর্ডিং অগ্রগতি | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-05 | NID আপলোড | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 1 | D/T/M | 3 |
| SE-06 | সেলফি যাচাই | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-07 | ট্রেড লাইসেন্স ও DBID | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-08 | আবেদন পর্যালোচনা ও জমা | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-09 | স্বয়ংক্রিয় যাচাইয়ের ফল ও সংশোধন | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 2 | D/T/M | 3 |
| SE-10 | প্রশিক্ষণ ও ব্যাজের যোগ্যতা | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SE-11 | সেলার ড্যাশবোর্ড | SE | SF-01, SF-02, SC-05, LM-05, NFR-10 | ✔ 1 | 0 | D/T/M | 3 |
| SK-01 | পণ্য তালিকা | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-02 | একক পণ্য এন্ট্রি | SK | SF-03, KP-01 | ✔ 1 | 1 | D/T/M | 3 |
| SK-03 | ফটো ও ভিডিও আপলোড | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-04 | AI বিবরণ খসড়া ও গ্রহণ | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-05 | রং সাইজ ভ্যারিয়েন্ট ম্যাট্রিক্স | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-06 | Excel বা CSV ইমপোর্ট | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-07 | কলাম মিল ও প্রিভিউ | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-08 | সারি পর্যায়ের ত্রুটি ও পুনরায় জমা | SK | SF-03, KP-01 | ✔ 1 | 1 | D/T/M | 3 |
| SK-09 | QA স্ট্যাটাস ও সংশোধন | SK | SF-03, KP-01 | ✔ 1 | 1 | D/T/M | 3 |
| SK-10 | ইনভেন্টরি তালিকা | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-11 | স্টক সমন্বয় | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SK-12 | কম স্টকের সীমা ও সতর্কতা | SK | SF-03, KP-01 | ✔ 1 | 0 | D/T/M | 3 |
| SO-01 | নতুন অর্ডার পুশ | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| SO-02 | অর্ডার তালিকা | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| SO-03 | অর্ডার বিস্তারিত | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| SO-04 | কুরিয়ার নির্বাচন ও এক ক্লিকে বুকিং | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 1 | D/T/M | 3 |
| SO-05 | বুকিং রসিদ বা পুনর্মিলন | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| SO-06 | বারকোড ইনভয়েস প্রিন্ট প্রিভিউ | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| SO-07 | শিপিং লেবেল প্রিন্ট প্রিভিউ | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| SO-08 | ডিসপ্যাচ ও ট্র্যাকিং | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 1 | D/T/M | 3 |
| SO-09 | ফেরত পার্সেল পর্যালোচনা | SO | SF-04, SF-06, LG-01, LG-02, LG-03 | ✔ 1 | 0 | D/T/M | 3 |
| FI-01 | মিনি শপ সেটিংস ও কাস্টম লিংক | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-02 | শপ প্রিভিউ ও সোশ্যাল শেয়ার | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-03 | দৈনিক বিক্রয় ড্যাশবোর্ড | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-04 | লাভ ক্ষতির রিপোর্ট | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-05 | ভাউচার তালিকা | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-06 | ভাউচার তৈরি ও সম্পাদনা | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-07 | এসক্রো ও উত্তোলনযোগ্য ব্যালান্স | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-08 | ব্যাংক বা মোবাইল ব্যাংকিং গন্তব্য | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-09 | উত্তোলন পর্যালোচনা | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-10 | পেআউট ইতিহাস | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 0 | D/T/M | 3 |
| FI-11 | পেআউট স্ট্যাটাস ও রসিদ | FI | SF-05, SF-06, KP-02, SC-04, G-01 | ✔ 1 | 3 | D/T/M | 3 |
| LM-01 | ১০ লাখ উদ্যোক্তা ক্যাম্পেইন ল্যান্ডিং | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-02 | বিনামূল্যে নিবন্ধন | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-03 | শিক্ষার্থী ড্যাশবোর্ড | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-04 | কোর্স ক্যাটালগ | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-05 | ভর্তি ও সিলেবাস | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 1 | D/T/M | 4 |
| LM-06 | ই-কমার্স ও পণ্য নির্বাচন | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-07 | সোর্সিং ও মূল্য নির্ধারণ | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-08 | মোবাইল ফটোগ্রাফি ও কনটেন্ট | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-09 | সেলার প্যানেল ও ডেলিভারি | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-10 | সোশ্যাল মার্কেটিং ও সাপোর্ট | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-11 | অধ্যায়ের ভিডিও ও অগ্রগতি | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-12 | বাংলা গাইডবুক ডাউনলোড | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-13 | লাইভ ক্লাস সূচি | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 2 | D/T/M | 4 |
| LM-14 | Zoom বা স্ট্রিমে যোগদান | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-15 | মডিউল কুইজ | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-16 | উত্তর পর্যালোচনা ও জমা | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-17 | ফলাফল ও পুনরায় পরীক্ষা | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 1 | D/T/M | 4 |
| LM-18 | QR সনদ | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 0 | D/T/M | 4 |
| LM-19 | পাবলিক সনদ যাচাই | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 1 | D/T/M | 4 |
| LM-20 | সেলার প্রোফাইলে সনদ ও ব্যাজ | LM | BR-01, BR-02, LM-01, LM-02, LM-03, LM-04, LM-05 | ✔ 1 | 1 | D/T/M | 4 |
| TR-01 | কোহর্ট তালিকা ও নিবন্ধন | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-02 | কোহর্ট বিস্তারিত ও উপস্থিতি | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-03 | পাঠ ও গাইডবুক সম্পাদনা | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-04 | কুইজ প্রশ্ন ও পাশের নিয়ম | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-05 | ওয়েবিনার ও ওয়ার্কশপ সময়সূচি | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-06 | সনদ ইস্যু ও ব্যতিক্রম | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-07 | ৬৪ জেলার অ্যাম্বাসাডর ডিরেক্টরি | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-08 | উপজেলা অ্যাসাইনমেন্ট | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| TR-09 | স্থানীয় শিক্ষার্থী ও মেন্টরিং অগ্রগতি | TR | LM-03, LM-05, RD-03, RD-04, RD-05, D-03, D-04 | ✔ 1 | 0 | D/T/M | 4 |
| AD-01 | IP অ্যাক্সেস সীমাবদ্ধতা | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-02 | অ্যাডমিন লগইন ও OTP | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-03 | ভূমিকাভিত্তিক ড্যাশবোর্ড | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-04 | ব্যবহারকারী ও কর্মী তালিকা | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-05 | রোল ও অনুমতি ম্যাট্রিক্স | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 1 | D/T/M | 5 |
| AD-06 | অনুমতি পরিবর্তন নিশ্চিতকরণ | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 1 | D/T/M | 5 |
| AD-07 | অডিট লগ | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-08 | পরিবর্তনের আগে পরে বিস্তারিত | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-09 | সেলার যাচাই কিউ | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-10 | আবেদন ও প্রমাণ পর্যালোচনা | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-11 | পণ্য QA কিউ | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-12 | মিডিয়া ভ্যারিয়েন্ট ও মান পর্যালোচনা | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-13 | অনুমোদন বা কারণসহ ফেরত | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 1 | D/T/M | 5 |
| AD-14 | ক্যাটাগরি ব্যবস্থাপনা | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| AD-15 | মার্কেটপ্লেস অর্ডার ও ব্যতিক্রম | AD | SF-02, SC-05, AR-02, KP-01, BR-05 | ✔ 1 | 0 | D/T/M | 5 |
| ER-01 | আর্থিক সারাংশ | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-02 | চার্ট অব অ্যাকাউন্টস | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-03 | জার্নাল তালিকা | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-04 | জার্নাল এন্ট্রি ও অনুমোদন | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-05 | জেনারেল লেজার | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-06 | ট্রায়াল ব্যালান্স | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-07 | আয় ব্যয় বিবরণী | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-08 | ব্যালান্স শিট | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-09 | নগদ প্রবাহ | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-10 | প্রাপ্য ও প্রদেয় হিসাব | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-11 | ব্যাংক ও গেটওয়ে রিকনসিলিয়েশন | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-12 | অমিল লেনদেন তদন্ত | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-13 | এসক্রো লেজার | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-14 | ডেলিভারি প্রমাণ ও হোল্ড রিলিজ | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-15 | পেআউট ব্যাচ | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-16 | পেআউট পর্যালোচনা ও অনুমোদন | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-17 | ব্যর্থ পেআউট পুনর্মিলন | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-18 | রিফান্ড কিউ ও অনুমোদন | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-19 | কমিশন নিয়ম তালিকা | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-20 | প্ল্যাটফর্ম ক্যাটাগরি বা সেলার কমিশন ফর্ম | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-21 | পেমেন্ট গেটওয়ে তালিকা | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-22 | গেটওয়ে সক্রিয় নিষ্ক্রিয় নিশ্চিতকরণ | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-23 | মুদ্রা প্রদর্শন সেটিংস | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-24 | ক্যাশব্যাক ও লয়্যালটি নিয়ম | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| ER-25 | হিসাবের সময়কাল ও ক্লোজিং | ER | AR-08, SC-04, KP-02, G-01, G-02, G-03, G-04 | ✔ 1 | 0 | D/T/M | 5 |
| LG-01 | কুরিয়ার তালিকা | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 0 | D/T/M | 6 |
| LG-02 | প্রোভাইডার যোগ ও সম্পাদনা | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 0 | D/T/M | 6 |
| LG-03 | অঞ্চল ও কভারেজ রুল | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 1 | D/T/M | 6 |
| LG-04 | রেট কার্ড সম্পাদনা | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 0 | D/T/M | 6 |
| LG-05 | বুকিং ও ট্র্যাকিং ইভেন্ট | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 1 | D/T/M | 6 |
| LG-06 | ব্যর্থ বুকিং তদন্ত | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 0 | D/T/M | 6 |
| LG-07 | ডেলিভারি ও রিটার্ন রিপোর্ট | LG | LG-01, LG-02, LG-03, G-05 | ✔ 1 | 0 | D/T/M | 6 |
| CR-01 | এজেন্ট ডেস্ক | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-02 | ওমনিচ্যানেল ইনবক্স | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-03 | বট থেকে মানব হ্যান্ডঅফ | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-04 | ক্রেতা বা সেলার CRM প্রোফাইল | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-05 | টিকিট তালিকা | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 1 | D/T/M | 6 |
| CR-06 | টিকিট খোলা | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-07 | টিকিট থ্রেড অ্যাসাইন ও সমাধান | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-08 | IP-PBX কল কিউ | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 1 | D/T/M | 6 |
| CR-09 | কল চলাকালীন কন্ট্রোল | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 1 | D/T/M | 6 |
| CR-10 | কল নোট ও ফলাফল | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-11 | আউটবাউন্ড অনবোর্ডিং | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-12 | অর্ডার নিশ্চিতকরণ ও ডেলিভারি অনুসন্ধান | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-13 | রিটার্ন এস্কেলেশন | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| CR-14 | SOP ও FAQ সম্পাদনা | CR | AR-08, CF-05, SM-03, NFR-09, RD-03 | ✔ 1 | 0 | D/T/M | 6 |
| SM-01 | চ্যানেল ও ব্র্যান্ড অ্যাসেট | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-02 | Meta Business ও পেজ ভেরিফিকেশন স্ট্যাটাস | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-03 | FB ও IG ক্যাটালগ সিঙ্ক | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 1 | D/T/M | 6 |
| SM-04 | ফিড ত্রুটি ও পুনরায় সিঙ্ক | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-05 | Pixel ও CAPI ইভেন্ট স্ট্যাটাস | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-06 | Messenger ও WhatsApp বট ফ্লো | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-07 | ইনবক্সে অর্ডার ও পেমেন্ট হস্তান্তর | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-08 | ইনবক্সে ট্র্যাকিং | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-09 | কমেন্ট অটো রিপ্লাই নিয়ম | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-10 | কমিউনিটি মডারেশন কিউ | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-11 | Facebook ও YouTube লাইভ শোকেস | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-12 | লাইভ শপিং পণ্য নির্বাচন | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-13 | TikTok Shorts ও সাফল্যের গল্প ক্যালেন্ডার | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-14 | ক্যাম্পেইন ও দর্শক নির্বাচন | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-15 | মেগা লঞ্চ ও ফ্রি ডেলিভারি অফার | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| SM-16 | ক্যাম্পেইন অ্যানালিটিক্স ও CAC | SM | SM-01, SM-02, SM-03, SM-04, RD-05 | ✔ 1 | 0 | D/T/M | 6 |
| MG-01 | মাসিক KPI ড্যাশবোর্ড | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| MG-02 | মাস ও জেলা অনুযায়ী KPI বিস্তারিত | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| MG-03 | সাপ্তাহিক অগ্রগতি ও চার ঝুঁকি | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| MG-04 | ৬ মাসের মাইলস্টোন | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| MG-05 | নিবন্ধন ও নথির অবস্থা | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| MG-06 | দল ও দায়িত্ব | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| MG-07 | পরবর্তী বছরের পরিকল্পনা ও পার্টনারশিপ | MG | BR-03, BR-04, BR-05, KP-03, KP-04, RD-01, RD-02, RD-03, RD-04, RD-05, RD-06, G-06, G-08, G-09, G-10 | ✔ 1 | 0 | D/T/M | 6 |
| OP-01 | সার্ভিস স্বাস্থ্য ও আপটাইম | OP | SC-01, SC-02, SC-03, SC-06, SC-07, AR-07, NFR-01, NFR-05, NFR-07, G-07 | ✔ 1 | 0 | D/T/M | 6 |
| OP-02 | ক্যাম্পেইন ট্রাফিক ও রেট লিমিট স্টেট | OP | SC-01, SC-02, SC-03, SC-06, SC-07, AR-07, NFR-01, NFR-05, NFR-07, G-07 | ✔ 1 | 0 | D/T/M | 6 |
| OP-03 | নিরাপত্তা নিয়ন্ত্রণের প্রমাণ | OP | SC-01, SC-02, SC-03, SC-06, SC-07, AR-07, NFR-01, NFR-05, NFR-07, G-07 | ✔ 1 | 0 | D/T/M | 6 |
| OP-04 | ব্যাকআপ ও পুনরুদ্ধারের অবস্থা | OP | SC-01, SC-02, SC-03, SC-06, SC-07, AR-07, NFR-01, NFR-05, NFR-07, G-07 | ✔ 1 | 0 | D/T/M | 6 |
| OP-05 | অ্যাপ রিলিজ পর্যালোচনা | OP | SC-01, SC-02, SC-03, SC-06, SC-07, AR-07, NFR-01, NFR-05, NFR-07, G-07 | ✔ 1 | 0 | D/T/M | 6 |

## 4. State-variant inventory (55 PNG)

| CW-07-S01 | CW-07 | CW-07-S01_টেক্সট_সার্চ_ফলাফল_·_ফলাফল_নেই_Desktop.png |
| CW-07-S02 | CW-07 | CW-07-S02_টেক্সট_সার্চ_ফলাফল_·_ফলাফল_লোড_হচ্ছে_Desktop.png |
| CW-08-S03 | CW-08 | CW-08-S03_ভয়েস_সার্চ_রেকর্ড_ও_ট্রান্সক্রিপ্ট_·_মাইক্রোফোন_বন্ধ_Desktop.png |
| CW-08-S04 | CW-08 | CW-08-S04_ভয়েস_সার্চ_রেকর্ড_ও_ট্রান্সক্রিপ্ট_·_ট্রান্সক্রিপ্ট_সংশোধন_Desktop.png |
| CW-08-S55 | CW-08 | CW-08-S55_ভয়েস_সার্চ_রেকর্ড_ও_ট্রান্সক্রিপ্ট_·_ভয়েস_সার্চ_শুনছে_Desktop.png |
| CW-09-S05 | CW-09 | CW-09-S05_ছবি_তোলা_বা_আপলোড_·_আপলোড_ব্যর্থ_Desktop.png |
| CW-10-S06 | CW-10 | CW-10-S06_ছবির_মিলের_ফলাফল_·_ছবির_মিল_নেই_Desktop.png |
| CW-13-S07 | CW-13 | CW-13-S07_ব্যক্তিগত_সুপারিশ_·_নতুন_ক্রেতা_Desktop.png |
| CW-14-S08 | CW-14 | CW-14-S08_ফ্ল্যাশ_সেল_ও_কাউন্টডাউন_·_আসন্ন_সেল_Desktop.png |
| CW-14-S09 | CW-14 | CW-14-S09_ফ্ল্যাশ_সেল_ও_কাউন্টডাউন_·_সেল_শেষ_Desktop.png |
| CW-16-S10 | CW-16 | CW-16-S10_পণ্য_তুলনার_নির্বাচন_·_একটি_পণ্য_নির্বাচিত_Desktop.png |
| CW-18-S11 | CW-18 | CW-18-S11_শপিং_রিলস_ফিড_·_ভিডিও_বিরতিতে_Desktop.png |
| BY-01-S12 | BY-01 | BY-01-S12_বিক্রেতাভিত্তিক_কার্ট_·_খালি_ব্যাগ_Desktop.png |
| BY-01-S13 | BY-01 | BY-01-S13_বিক্রেতাভিত্তিক_কার্ট_·_স্টক_ও_মূল্য_বদল_Desktop.png |
| BY-03-S14 | BY-03 | BY-03-S14_ভাউচার_প্রয়োগ_·_ভাউচার_অকার্যকর_Desktop.png |
| BY-05-S15 | BY-05 | BY-05-S15_ঠিকানা_ও_যোগাযোগ_ফর্ম_·_অসম্পূর্ণ_ঠিকানা_Desktop.png |
| BY-06-S16 | BY-06 | BY-06-S16_ডেলিভারি_অপশন_·_কভারেজের_বাইরে_Desktop.png |
| BY-08-S17 | BY-08 | BY-08-S17_পেমেন্ট_পদ্ধতি_নির্বাচন_·_গেটওয়ে_বন্ধ_Desktop.png |
| BY-10-S18 | BY-10 | BY-10-S18_Shopernix_Wallet_দিয়ে_পরিশোধ_·_ব্যালান্স_কম_Desktop.png |
| BY-12-S19 | BY-12 | BY-12-S19_পেমেন্ট_যাচাই_চলছে_·_অনুরোধ_ইতিমধ্যে_জমা_Desktop.png |
| AC-05-S53 | AC-05 | AC-05-S53_প্রোফাইল_সম্পাদনা_·_পরিবর্তন_সংরক্ষিত_Desktop.png |
| AC-10-S20 | AC-10 | AC-10-S20_লাইভ_কুরিয়ার_মানচিত্র_ও_টাইমলাইন_·_স্ক্যান_বিলম্বিত_Desktop.png |
| AC-14-S21 | AC-14 | AC-14-S21_রিভিউ_ও_রেটিং_ফর্ম_·_রিভিউ_অপেক্ষমাণ_Desktop.png |
| AC-17-S22 | AC-17 | AC-17-S22_রিটার্ন_ও_রিফান্ডের_অগ্রগতি_·_ফেরত_প্রত্যাখ্যাত_Desktop.png |
| AC-17-S23 | AC-17 | AC-17-S23_রিটার্ন_ও_রিফান্ডের_অগ্রগতি_·_রিফান্ড_সম্পন্ন_Desktop.png |
| AC-17-S47 | AC-17 | AC-17-S47_রিটার্ন_ও_রিফান্ডের_অগ্রগতি_·_ফেরত_অনুমোদিত_Desktop.png |
| AP-02-S24 | AP-02 | AP-02-S24_অফলাইন_ও_পুনঃসংযোগ_·_সংযোগ_ফিরে_এসেছে_Desktop.png |
| SE-03-S25 | SE-03 | SE-03-S25_বাধ্যতামূলক_OTP_ও_পুনরায়_পাঠানো_·_OTP_মেয়াদ_শেষ_Desktop.png |
| SE-03-S48 | SE-03 | SE-03-S48_বাধ্যতামূলক_OTP_ও_পুনরায়_পাঠানো_·_ভুল_কোড_Desktop.png |
| SE-05-S26 | SE-05 | SE-05-S26_NID_আপলোড_·_অস্পষ্ট_NID_Desktop.png |
| SE-09-S27 | SE-09 | SE-09-S27_স্বয়ংক্রিয়_যাচাইয়ের_ফল_ও_সংশোধন_·_যাচাই_অপেক্ষমাণ_Desktop.png |
| SE-09-S28 | SE-09 | SE-09-S28_স্বয়ংক্রিয়_যাচাইয়ের_ফল_ও_সংশোধন_·_পরিচয়_যাচাইকৃত_Desktop.png |
| SK-02-S29 | SK-02 | SK-02-S29_একক_পণ্য_এন্ট্রি_·_খসড়া_সংরক্ষিত_Desktop.png |
| SK-08-S30 | SK-08 | SK-08-S30_সারি_পর্যায়ের_ত্রুটি_ও_পুনরায়_জমা_·_আংশিক_ইমপোর্ট_Desktop.png |
| SK-09-S31 | SK-09 | SK-09-S31_QA_স্ট্যাটাস_ও_সংশোধন_·_পণ্য_প্রকাশিত_Desktop.png |
| SO-04-S32 | SO-04 | SO-04-S32_কুরিয়ার_নির্বাচন_ও_এক_ক্লিকে_বুকিং_·_বুকিং_অমীমাংসিত_Desktop.png |
| SO-08-S49 | SO-08 | SO-08-S49_ডিসপ্যাচ_ও_ট্র্যাকিং_·_পার্সেল_ডেলিভার্ড_Desktop.png |
| FI-11-S33 | FI-11 | FI-11-S33_পেআউট_স্ট্যাটাস_ও_রসিদ_·_পেআউট_স্থগিত_Desktop.png |
| FI-11-S34 | FI-11 | FI-11-S34_পেআউট_স্ট্যাটাস_ও_রসিদ_·_পেআউট_ব্যর্থ_Desktop.png |
| FI-11-S50 | FI-11 | FI-11-S50_পেআউট_স্ট্যাটাস_ও_রসিদ_·_পেআউট_ছাড়_হয়েছে_Desktop.png |
| LM-05-S35 | LM-05 | LM-05-S35_ভর্তি_ও_সিলেবাস_·_শুরু_হয়নি_Desktop.png |
| LM-13-S36 | LM-13 | LM-13-S36_লাইভ_ক্লাস_সূচি_·_ক্লাস_শেষ_Desktop.png |
| LM-13-S46 | LM-13 | LM-13-S46_লাইভ_ক্লাস_সূচি_·_লাইভ_ক্লাস_আসন্ন_Desktop.png |
| LM-17-S37 | LM-17 | LM-17-S37_ফলাফল_ও_পুনরায়_পরীক্ষা_·_পাস_ও_সনদ_প্রস্তুত_Desktop.png |
| LM-19-S38 | LM-19 | LM-19-S38_পাবলিক_সনদ_যাচাই_·_অবৈধ_সনদ_Desktop.png |
| LM-20-S39 | LM-20 | LM-20-S39_সেলার_প্রোফাইলে_সনদ_ও_ব্যাজ_·_সনদ_লিংক_হচ্ছে_Desktop.png |
| AD-05-S40 | AD-05 | AD-05-S40_রোল_ও_অনুমতি_ম্যাট্রিক্স_·_শুধু_দেখার_অনুমতি_Desktop.png |
| AD-06-S54 | AD-06 | AD-06-S54_অনুমতি_পরিবর্তন_নিশ্চিতকরণ_·_পরিবর্তন_বাতিল_Desktop.png |
| AD-13-S41 | AD-13 | AD-13-S41_অনুমোদন_বা_কারণসহ_ফেরত_·_সংশোধনের_জন্য_ফেরত_Desktop.png |
| LG-03-S42 | LG-03 | LG-03-S42_অঞ্চল_ও_কভারেজ_রুল_·_জোন_দ্বন্দ্ব_Desktop.png |
| LG-05-S51 | LG-05 | LG-05-S51_বুকিং_ও_ট্র্যাকিং_ইভেন্ট_·_ইভেন্ট_লোড_ব্যর্থ_Desktop.png |
| CR-05-S52 | CR-05 | CR-05-S52_টিকিট_তালিকা_·_ফিল্টারে_কোনো_টিকিট_নেই_Desktop.png |
| CR-08-S44 | CR-08 | CR-08-S44_IP-PBX_কল_কিউ_·_মিসড_কল_Desktop.png |
| CR-09-S43 | CR-09 | CR-09-S43_কল_চলাকালীন_কন্ট্রোল_·_হোল্ড_ও_ট্রান্সফার_Desktop.png |
| SM-03-S45 | SM-03 | SM-03-S45_FB_ও_IG_ক্যাটালগ_সিঙ্ক_·_সিঙ্ক_পুনরুদ্ধার_Desktop.png |

## 5. Known gaps and how they are handled

| # | Gap | Status / decision |
|---|---|---|
| 1 | No mobile or tablet PNG batch | **Closed by D-09/Q1** — responsive web (desktop/tablet/mobile) is derived from the approved system; native Flutter apps need their own approved design batch |
| 2 | AP-03 has no design | **Closed by D-09/Q2** — requirement retained, pending dedicated native-app design; not removed |
| 3 | 179 screens have no state PNG | **Closed by D-09/Q3** — applicable loading/empty/error/success/offline/validation/permission-denied states are derived from the approved system |
| 4 | Only raster logo, no SVG/font files | **Closed by D-09/Q4** — use existing brand assets; official SVG logo stays replaceable; Inter + Noto Sans Bengali |
| 5 | "99.9% uptime" shown in designs | **Closed by D-09/Q5** — operational target, not a contractual SLA (G-07 stays a recommendation) |
| 6 | Bank transfer shown disabled (BY-08) | **Closed by D-09/Q6** — retained, admin-controlled activate/deactivate |
| 7 | All numerals rendered in Bengali | **Closed by D-09/Q7** — BN mode Bengali numerals, EN mode English numerals, financial math language-independent |
| 8 | No VAT/BIN figures on designs | **Closed by D-09/Q8** — VAT/tax/BIN/invoice compliance configurable; no hardcoded rates; no unverified legal rule activated (G-08 still open) |
| 9 | Blueprint v1 had ~50 screens vs 234 designed | **Closed by D-09/Q9** — `UI_UX_BLUEPRINT.md` v2 covers all 234 IDs; v1 preserved in Git history |
| 10 | `01_Design_Register.md` predates D-08/D-09 and listed G-09 as open | **Fixed** — register rows corrected to show D-08, D-09 and G-09 as rejected-closed |
| 11 | Native app screens (customer/seller) not designed | Open — design batch required before Flutter build (D-05 stack unchanged) |
| 12 | Printable artefacts (invoice SO-06, label SO-07) sized for desktop only | Open — print CSS to be validated at implementation, layout not redesigned |

## 6. Verification log

Verification run (scripted against disk, no manual counting):

| Check | Result |
|---|---|
| Screen IDs parsed from register inventory | **234** (18 modules) |
| PNG files on disk | **289** — 233 screen PNG + 55 `-Snn` state PNG + 1 `CW-01-Full-Page` |
| Screen IDs with ≥1 base PNG | **233 / 234** — only **AP-03** missing (D-09/Q2: pending native-app design, requirement retained) |
| State PNG matched to a screen ID | **55 / 55** (all prefixes resolve) |
| Wave screen totals | 47 + 26 + 43 + 29 + 40 + 49 = **234** ✔ |
| Wave state totals | 21 + 6 + 13 + 6 + 3 + 6 = **55** ✔ |
| Requirement IDs mapped (register §ট্রেসেবিলিটি) | BR, CF, SF, LM, SM, LG, SC, AR, RD, KP, NFR = **60+ IDs**, none missing; AR-01/AR-04/AR-06/AR-07 and NFR items are architectural, correctly flagged as "no direct screen" |
| Register inconsistencies | **Fixed** — G-09 marked rejected-closed (was listed open); D-08 and D-09 rows added |
| Mobile/tablet PNGs | none — responsive web is derived from the system per D-09/Q1, not invented |

Cross-check note: CW-01 has 2 base PNGs (screen + full-page) which is why base-PNG total (234) is one higher than covered-screen count (233).
