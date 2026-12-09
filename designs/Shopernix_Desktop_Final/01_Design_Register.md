# Shopernix · ভিজ্যুয়াল ডিজাইন রেজিস্টার
সংস্করণ ০.৭ · ৯ ডিসেম্বর ২০২৬ · মালিক নির্ধারিত ডিজাইন সিস্টেম; v06 থিমে ডেস্কটপ ব্যাচ প্রস্তুত।

## ডিজাইন সিস্টেম
প্রথম নমুনা CW-01, কাস্টমার ওয়েবের বাংলা হোম। কেন্দ্রীয় ধারণা দেশের উদ্যোক্তাদের পণ্য সহজে আবিষ্কার। বর্তমান প্রচ্ছদে শহুরে ফ্যাশন, প্রযুক্তি ও উদ্যোক্তার গল্পের তিনটি প্রবেশপথ। ছবি, মূল্য ও বিক্রেতার নাম একই ক্রমে পড়া যাবে। প্রচ্ছদের বিক্রেতা, পণ্য, ছাড় ও কাউন্টডাউন নমুনা।
 
| উপাদান | ব্যবহারের নিয়ম |
|---|---|
| অক্ষর | ইংরেজি Inter, বাংলা Noto Sans Bengali। ফন্ট সাইজ/লাইন হাইট (px): Desktop Hero 48/64, H1 36/48, H2 28/36, Body 16/26, Label 14/22। |
| গ্রিড | রেফারেন্স ভিউপোর্ট 1440, 834, 390। যথাক্রমে ১২/৮/৪ কলাম, বাইরের মার্জিন 64/32/16, গাটার 24/16/12। নাটিভে safe area। ডেস্কটপে বড় সার্চ, ট্যাবলেটে পুনর্বিন্যাস, ফোনে পুরো প্রস্থের সার্চ। |
| মাপ | রেডিয়াস 6/10/14/18 px। স্পেসিং ৪-এর গুণিতক। টাচ টার্গেট অন্তত ৪৪×৪৪। ছায়া খুব নরম, কম অস্বচ্ছতার, গাঢ় টিল আভাযুক্ত কালো। |
| নেভিগেশন | ক্রেতা ওয়েবে উপরে ব্র্যান্ড, লোকেশন, ভাষা, অ্যাকাউন্ট ও ব্যাগ। ফোনে হোম, বিভাগ, অর্ডার, অ্যাকাউন্ট। সেলার ও অ্যাডমিনে ভূমিকা অনুযায়ী সাইডবার ও নির্বাচিত রেকর্ডের বিস্তারিত। ফোনে সাইডবার ড্রয়ার। |
| উপাদান | প্রধান, দ্বিতীয় ও destructive বোতাম; বাংলা লেবেলসহ ইনপুট ও inline error; সার্চ/ভয়েস/ক্যামেরা; মূল্য ও ভ্যারিয়েন্ট; যাচাই ব্যাজ; টেবিল, ফিল্টার, pagination; সময়রেখা; শিট, ডায়ালগ, টোস্ট; OTP; নথি আপলোড; নোটিফিকেশন ও কিউ। |
| ভিজ্যুয়াল ভাষা | প্রাকৃতিক আলোয় বাস্তব পণ্যচিত্র। বিশদ টেক্সচার, খালি জায়গা ও পরিষ্কার ক্রম। বিপণনে উষ্ণ টোন, হিসাব ও ডেটা স্ক্রিনে একই টোকেনের সংযত ব্যবহার। |
| প্রবেশগম্যতা | AA লক্ষ্য, বডি টেক্সটে 4.5:1, বড় টেক্সটে 3:1। দৃশ্যমান ফোকাস, স্থায়ী ফিল্ড লেবেল, আইকনের সঙ্গে লেখা, রং ছাড়াও স্ট্যাটাস বোঝানো, ভিডিও ক্যাপশন ও টাইপ করে সার্চের বিকল্প। |
| স্থানীয়করণ | বাংলা ডিফল্ট, দৃশ্যমান EN সুইচ, ৳ ও স্থানীয় সংখ্যা বিন্যাস। ভাষা বদলালে সমমূল্য। BDT দিয়ে শুরু। স্ক্রিনশট টেক্সট, সময় ও দাম প্রকাশের আগে প্রুফ চাই। |
| সংবেদনশীল তথ্য | মাস্ক করা NID ও ব্যাংক নম্বর, গেটওয়েতে কার্ড এন্ট্রি, OTP মেয়াদ ও পুনরায় পাঠানোর সময়, সীমিত অনুমতি, পরিবর্তনের কারণ ও অডিট রেফারেন্স। |
 
### নির্ধারিত কালার প্যালেট

| ভূমিকা | নাম | HEX |
|---|---|---|
| Primary | Deep Noir | #1A1A1A |
| Primary Hover | Soft Black | #111111 |
| Background | Warm Paper | #F7F4EF |
| Card / Surface | Pure Cream White | #FFFefA |
| Subtle Surface | Light Warm Gray | #F0EBE3 |
| Border | Soft Taupe | #E0D9CF |
| Text Primary | Near Black | #1A1A1A |
| Text Secondary | Warm Gray | #6B6560 |
| Accent (CTA, Offer, Highlight) | Burnt Clay | #C45C3A |
| Success | Deep Olive | #3A5C40 |
| Warning | Muted Gold | #C49A3C |
| Error | Soft Brick | #B03A3A |

## প্রয়োজনীয়তার সমন্বয়
১৮ পৃষ্ঠার PDF (পৃ ২–৯ প্রতিলিপি, ১০–১৮ মূল ছবি), মাস্টার তালিকা, সিদ্ধান্ত লগ ও খসড়া ব্লুপ্রিন্ট পর্যালোচিত। সিদ্ধান্ত লগের নাম ও লক্ষ্যমাত্রা অগ্রাধিকার পাবে। ব্র্যান্ড Shopernix, মুদ্রা BDT, Shopernix Wallet। মূল ওয়েব shopernix.com, .com.bd বিকল্প, seller/academy/admin আলাদা প্রবেশপথ, api/cdn প্রযুক্তিগত ডোমেইন। M3 পাইলট ২–৩ হাজার, M4 দ্বিতীয় ব্যাচ ১০ হাজার, M5 কর্মশালা ৫০ হাজার, সামগ্রিক লক্ষ্য ১০ লাখ, ৫ লাখ সক্ষমতার উপ-লক্ষ্য। 99.9% আপটাইম একটি লক্ষ্য।
 
কমিশন শুরু ০%, প্ল্যাটফর্ম/ক্যাটাগরি/সেলার অনুযায়ী পরিবর্তনযোগ্য। একাধিক নিয়ম মিললে অগ্রাধিকার এখনও নির্ধারিত নয়। COD, bKash, Nagad, Rocket, Upay, কার্ড, Wallet এবং SSLCommerz, AmarPay, ShurjoPay অন্তর্ভুক্ত। নিষ্ক্রিয় পদ্ধতি দৃশ্যমান কিন্তু নির্বাচন বন্ধ। Steadfast, Pathao, RedX, Paperfly ও নতুন কুরিয়ার যুক্ত করার ব্যবস্থা। ডেলিভারি নিশ্চিত হলে এসক্রো ছাড় ও ৩–৫ কর্মদিবসের পেআউট স্ট্যাটাস। KYC যাচাই ও প্রশিক্ষণের সনদ আলাদা প্রমাণ হিসেবে দেখাতে হবে।
 
মাস্টারে BR-03-এ “VAT 15%”, PDF পৃ ২-এ ১৫ ডিজিটের BIN। G-08 যাচাইাধীন থাকায় হার, আবাসন অঞ্চল বা আইনগত সম্মতির দাবি নমুনায় স্থির করা হবে না। G-06 বাজেটও খোলা। ক্যাশব্যাক অর্জন ও টপ-আপের চূড়ান্ত নিয়ম, প্রচ্ছদের ক্যাম্পেইন এবং ভাষা সুইচের অবস্থান প্রস্তাব। সোশ্যাল গ্রুপের জন্য মূল বাংলা PDF অনুযায়ী অফিসিয়াল Facebook গ্রুপ ধরা হয়েছে। উৎসের অ্যাকাউন্টিং পরিধি পূরণে বিস্তারিত ERP পর্দাগুলো ডিজাইন প্রস্তাব; প্রতিটি উপ-পর্দার আলাদা ব্যবসায়িক অনুমোদন এখনও হয়নি।
 
## প্রতিটি স্ক্রিনের আলাদা আর্টবোর্ড
CW/PD/BY/AC ক্রেতা ওয়েব D/T/M এবং ক্রেতা Android/iOS; SE/SK/SO/FI সেলার ওয়েব D/T/M ও পৃথক সেলার Android/iOS। LM শিক্ষার্থী ওয়েব D/T/M ও অ্যাপের একাডেমি প্রবেশপথ। TR/AD/ER/LG/CR/SM/MG/OP অপারেটর ওয়েব ডেস্কটপ ও ট্যাবলেট, মোবাইলে অনুমোদন, স্ট্যাটাস, কিউ ও সংক্ষিপ্ত রিপোর্ট। প্রিন্ট, ডেস্ক ফোন কনসোল ও বহুকলামের হিসাব ডেস্কটপে পূর্ণ প্রিভিউ। AP অনুমতি ও ইনস্টল স্টেট সংশ্লিষ্ট OS/PWA অনুযায়ী। সামাজিক প্ল্যাটফর্মের নিজস্ব UI-তে শুধু Shopernix কনটেন্ট ও হ্যান্ডঅফ ডিজাইন হবে।
 
নামকরণ: Shopernix / platform / module / screen-ID / viewport / state / revision.png। প্রতিটি সারি একটি আলাদা ডিজাইন আইটেম। একই আইডির প্রযোজ্য ভিউপোর্ট ও ভিন্ন দৃশ্যমান স্টেট পৃথক PNG। প্রগ্রেস ধাপ: পরিকল্পিত → PNG প্রস্তুত → পাঠ/বিন্যাস যাচাই → মালিকের অনুমোদন। এই সংস্করণে CW-01 অনুমোদন ব্যাচ; অন্য সব পর্দা পরিকল্পিত।
 
## স্টেট ও ভ্যারিয়েন্ট চেকলিস্ট
| প্রবাহ | আলাদা দৃশ্যমান স্টেট |
|---|---|
| সকল প্রযোজ্য তালিকা ও ফর্ম | প্রাথমিক, লোডিং, খালি, ফল নেই, অফলাইন, ত্রুটি ও পুনরায় চেষ্টা, ফোকাস, অসম্পূর্ণ ফর্ম, সফল জমা, অনুমতি প্রত্যাখ্যাত। মোবাইলে শিট, ডেস্কটপে ডায়ালগ। |
| ডিসকভারি | ভয়েস শুনছে/ভুল শুনেছে/অনুমতি নেই, ছবি আপলোড/অমিল, সেল আসন্ন/চলছে/শেষ, তুলনায় কম পণ্য, রিল স্থগিত, নতুন বনাম পুরনো ক্রেতার সুপারিশ। |
| কেনাকাটা | মূল্য বা স্টক বদল, ভুল ভাউচার, সেবার বাইরে ঠিকানা, নিষ্ক্রিয় গেটওয়ে, কম ব্যালান্স, পেমেন্ট বাতিল/অমীমাংসিত/সফল, ডুপ্লিকেট জমা প্রতিরোধ। |
| অর্ডার | বুকড/যাত্রাপথে/বিলম্ব/ডেলিভার্ড, ম্যাপ সাময়িক পুরনো, গ্রহণ নিশ্চিতকরণ, ফেরত চাওয়া/গৃহীত/প্রত্যাখ্যাত/অর্থ ফেরত, যাচাইকৃত রিভিউয়ের যোগ্যতা। |
| সেলার | ভুল বা মেয়াদোত্তীর্ণ OTP, নথি অস্পষ্ট/পর্যালোচনাধীন/পুনরায় জমা/যাচাইকৃত, ড্রাফট/QA কিউ/সংশোধন/লাইভ, কম স্টক, আংশিক ইমপোর্ট, বুকিং টাইমআউট, পেআউট হোল্ড/রিলিজ/ব্যর্থ। |
| একাডেমি | শুরু হয়নি/চলছে/সম্পন্ন, ক্লাস আসন্ন/লাইভ/শেষ, কুইজ ফেল/রিটেক/পাস, সনদ প্রস্তুত/অবৈধ QR, প্রোফাইলে লিংক মুলতবি। |
| অপারেশনস | অননুমোদিত ভূমিকা, তথ্য মাস্ক করা, পরিবর্তন পর্যালোচনা, কারণসহ অনুমোদন/প্রত্যাখ্যান, লেজার অমিল, কভারেজ দ্বন্দ্ব, গেটওয়ে নিষ্ক্রিয়, সিঙ্ক ব্যর্থ ও পুনরুদ্ধার, কল মিসড/হোল্ড/ট্রান্সফার, বট হ্যান্ডঅফ। |
 
## ভূমিকা ও পরবর্তী ব্যাচ
ক্রেতা → সেলার/যাচাইকৃত উদ্যোক্তা → শিক্ষার্থী, প্রশিক্ষক ও অ্যাম্বাসাডর → QA, অর্থ ও ব্যবস্থাপনা → কল সাপোর্ট → মার্কেটিং → প্রযুক্তি দল ও সুপার অ্যাডমিন। প্রথমে ক্রেতার হোম অনুমোদন, তারপর ক্রেতা ওয়েবের অনুসন্ধান থেকে রিফান্ড পর্যন্ত, তারপর ক্রেতা অ্যাপ ও পরবর্তী মডিউল। প্রতি ব্যাচে সংশ্লিষ্ট screen-ID, ভিউপোর্ট, স্টেট, PNG নাম ও সিদ্ধান্ত লিখতে হবে।

## স্ক্রিন ইনভেন্টরি

### কাস্টমার · ডিসকভারি · CW

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| CW-01 | হোম |
| CW-02 | ডেলিভারি এলাকা নির্বাচন |
| CW-03 | ভাষা নির্বাচন |
| CW-04 | সব বিভাগ |
| CW-05 | বিভাগের পণ্য তালিকা |
| CW-06 | সার্চ সাজেশন ও সাম্প্রতিক অনুসন্ধান |
| CW-07 | টেক্সট সার্চ ফলাফল |
| CW-08 | ভয়েস সার্চ রেকর্ড ও ট্রান্সক্রিপ্ট |
| CW-09 | ছবি তোলা বা আপলোড |
| CW-10 | ছবির মিলের ফলাফল |
| CW-11 | দাম বিভাগ জেলা ও বিক্রেতা ফিল্টার |
| CW-12 | সাজানোর শিট |
| CW-13 | ব্যক্তিগত সুপারিশ |
| CW-14 | ফ্ল্যাশ সেল ও কাউন্টডাউন |
| CW-15 | দৈনিক ডিল |
| CW-16 | পণ্য তুলনার নির্বাচন |
| CW-17 | পাশাপাশি পণ্য তুলনা |
| CW-18 | শপিং রিলস ফিড |
| CW-19 | রিলে পণ্য দেখার শিট |

### পণ্য ও উদ্যোক্তা · PD

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| PD-01 | পণ্যের বিস্তারিত |
| PD-02 | ছবি ও ভিডিও গ্যালারি |
| PD-03 | রং ও সাইজ নির্বাচন |
| PD-04 | ডেলিভারি ও ফেরতের শর্ত |
| PD-05 | বিক্রেতার মিনি শপ |
| PD-06 | যাচাইকৃত উদ্যোক্তার প্রোফাইল ও সনদ |
| PD-07 | রেটিং ও যাচাইকৃত রিভিউ তালিকা |

### কেনাকাটা · BY

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| BY-01 | বিক্রেতাভিত্তিক কার্ট |
| BY-02 | পরিমাণ সম্পাদনা ও অপসারণ |
| BY-03 | ভাউচার প্রয়োগ |
| BY-04 | অতিথি চেকআউট |
| BY-05 | ঠিকানা ও যোগাযোগ ফর্ম |
| BY-06 | ডেলিভারি অপশন |
| BY-07 | সংরক্ষিত তথ্য দিয়ে এক ক্লিকে অর্ডার পর্যালোচনা |
| BY-08 | পেমেন্ট পদ্ধতি নির্বাচন |
| BY-09 | গেটওয়েতে হস্তান্তর |
| BY-10 | Shopernix Wallet দিয়ে পরিশোধ |
| BY-11 | COD নিশ্চিতকরণ |
| BY-12 | পেমেন্ট যাচাই চলছে |
| BY-13 | ব্যর্থ বা বাতিল পেমেন্ট পুনরায় চেষ্টা |
| BY-14 | অর্ডার সফল ও রসিদ |

### ক্রেতার অ্যাকাউন্ট · AC

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| AC-01 | সাইন ইন |
| AC-02 | নিবন্ধন ও নম্বর যাচাই |
| AC-03 | অ্যাকাউন্ট পুনরুদ্ধার |
| AC-04 | অ্যাকাউন্ট হোম |
| AC-05 | প্রোফাইল সম্পাদনা |
| AC-06 | ঠিকানার তালিকা |
| AC-07 | ঠিকানা সম্পাদনা |
| AC-08 | অর্ডার তালিকা |
| AC-09 | অর্ডারের বিস্তারিত |
| AC-10 | লাইভ কুরিয়ার মানচিত্র ও টাইমলাইন |
| AC-11 | পণ্য বুঝে পাওয়া নিশ্চিতকরণ |
| AC-12 | বিক্রেতার সঙ্গে চ্যাট তালিকা |
| AC-13 | চ্যাট থ্রেড |
| AC-14 | রিভিউ ও রেটিং ফর্ম |
| AC-15 | ফেরতযোগ্য পণ্য নির্বাচন |
| AC-16 | কারণ প্রমাণ ও রিফান্ড ফর্ম |
| AC-17 | রিটার্ন ও রিফান্ডের অগ্রগতি |
| AC-18 | Wallet ব্যালান্স |
| AC-19 | টপ-আপ পদ্ধতি ও পরিমাণ |
| AC-20 | টপ-আপ ফলাফল |
| AC-21 | ক্যাশব্যাক লেজার |
| AC-22 | লেনদেনের বিস্তারিত |
| AC-23 | লয়্যালটি পয়েন্ট ও ইতিহাস |
| AC-24 | নোটিফিকেশন ইনবক্স |
| AC-25 | নোটিফিকেশন পছন্দ |
| AC-26 | সহায়তা ও FAQ |

### ক্রেতা ও বিক্রেতার অ্যাপ এবং PWA · AP

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| AP-01 | PWA ইনস্টল প্রম্পট |
| AP-02 | অফলাইন ও পুনঃসংযোগ |
| AP-03 | অ্যাপের প্রথম প্রবেশ ও ভাষা |
| AP-04 | পুশ অনুমতি |
| AP-05 | ক্যামেরা ও মাইক্রোফোন অনুমতি |
| AP-06 | নোটিফিকেশন থেকে অর্ডার খোলা |
| AP-07 | সেশন শেষ ও পুনঃপ্রবেশ |

### সেলার সেন্টার · SE

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| SE-01 | বিক্রেতা নিবন্ধন |
| SE-02 | লগইন |
| SE-03 | বাধ্যতামূলক OTP ও পুনরায় পাঠানো |
| SE-04 | অনবোর্ডিং অগ্রগতি |
| SE-05 | NID আপলোড |
| SE-06 | সেলফি যাচাই |
| SE-07 | ট্রেড লাইসেন্স ও DBID |
| SE-08 | আবেদন পর্যালোচনা ও জমা |
| SE-09 | স্বয়ংক্রিয় যাচাইয়ের ফল ও সংশোধন |
| SE-10 | প্রশিক্ষণ ও ব্যাজের যোগ্যতা |
| SE-11 | সেলার ড্যাশবোর্ড |

### সেলার ক্যাটালগ · SK

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| SK-01 | পণ্য তালিকা |
| SK-02 | একক পণ্য এন্ট্রি |
| SK-03 | ফটো ও ভিডিও আপলোড |
| SK-04 | AI বিবরণ খসড়া ও গ্রহণ |
| SK-05 | রং সাইজ ভ্যারিয়েন্ট ম্যাট্রিক্স |
| SK-06 | Excel বা CSV ইমপোর্ট |
| SK-07 | কলাম মিল ও প্রিভিউ |
| SK-08 | সারি পর্যায়ের ত্রুটি ও পুনরায় জমা |
| SK-09 | QA স্ট্যাটাস ও সংশোধন |
| SK-10 | ইনভেন্টরি তালিকা |
| SK-11 | স্টক সমন্বয় |
| SK-12 | কম স্টকের সীমা ও সতর্কতা |

### ফুলফিলমেন্ট · SO

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| SO-01 | নতুন অর্ডার পুশ |
| SO-02 | অর্ডার তালিকা |
| SO-03 | অর্ডার বিস্তারিত |
| SO-04 | কুরিয়ার নির্বাচন ও এক ক্লিকে বুকিং |
| SO-05 | বুকিং রসিদ বা পুনর্মিলন |
| SO-06 | বারকোড ইনভয়েস প্রিন্ট প্রিভিউ |
| SO-07 | শিপিং লেবেল প্রিন্ট প্রিভিউ |
| SO-08 | ডিসপ্যাচ ও ট্র্যাকিং |
| SO-09 | ফেরত পার্সেল পর্যালোচনা |

### সেলার শপ ও অর্থ · FI

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| FI-01 | মিনি শপ সেটিংস ও কাস্টম লিংক |
| FI-02 | শপ প্রিভিউ ও সোশ্যাল শেয়ার |
| FI-03 | দৈনিক বিক্রয় ড্যাশবোর্ড |
| FI-04 | লাভ ক্ষতির রিপোর্ট |
| FI-05 | ভাউচার তালিকা |
| FI-06 | ভাউচার তৈরি ও সম্পাদনা |
| FI-07 | এসক্রো ও উত্তোলনযোগ্য ব্যালান্স |
| FI-08 | ব্যাংক বা মোবাইল ব্যাংকিং গন্তব্য |
| FI-09 | উত্তোলন পর্যালোচনা |
| FI-10 | পেআউট ইতিহাস |
| FI-11 | পেআউট স্ট্যাটাস ও রসিদ |

### একাডেমি · LM

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| LM-01 | ১০ লাখ উদ্যোক্তা ক্যাম্পেইন ল্যান্ডিং |
| LM-02 | বিনামূল্যে নিবন্ধন |
| LM-03 | শিক্ষার্থী ড্যাশবোর্ড |
| LM-04 | কোর্স ক্যাটালগ |
| LM-05 | ভর্তি ও সিলেবাস |
| LM-06 | ই-কমার্স ও পণ্য নির্বাচন |
| LM-07 | সোর্সিং ও মূল্য নির্ধারণ |
| LM-08 | মোবাইল ফটোগ্রাফি ও কনটেন্ট |
| LM-09 | সেলার প্যানেল ও ডেলিভারি |
| LM-10 | সোশ্যাল মার্কেটিং ও সাপোর্ট |
| LM-11 | অধ্যায়ের ভিডিও ও অগ্রগতি |
| LM-12 | বাংলা গাইডবুক ডাউনলোড |
| LM-13 | লাইভ ক্লাস সূচি |
| LM-14 | Zoom বা স্ট্রিমে যোগদান |
| LM-15 | মডিউল কুইজ |
| LM-16 | উত্তর পর্যালোচনা ও জমা |
| LM-17 | ফলাফল ও পুনরায় পরীক্ষা |
| LM-18 | QR সনদ |
| LM-19 | পাবলিক সনদ যাচাই |
| LM-20 | সেলার প্রোফাইলে সনদ ও ব্যাজ |

### প্রশিক্ষক ও কমিউনিটি · TR

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| TR-01 | কোহর্ট তালিকা ও নিবন্ধন |
| TR-02 | কোহর্ট বিস্তারিত ও উপস্থিতি |
| TR-03 | পাঠ ও গাইডবুক সম্পাদনা |
| TR-04 | কুইজ প্রশ্ন ও পাশের নিয়ম |
| TR-05 | ওয়েবিনার ও ওয়ার্কশপ সময়সূচি |
| TR-06 | সনদ ইস্যু ও ব্যতিক্রম |
| TR-07 | ৬৪ জেলার অ্যাম্বাসাডর ডিরেক্টরি |
| TR-08 | উপজেলা অ্যাসাইনমেন্ট |
| TR-09 | স্থানীয় শিক্ষার্থী ও মেন্টরিং অগ্রগতি |

### প্রশাসন ও QA · AD

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| AD-01 | IP অ্যাক্সেস সীমাবদ্ধতা |
| AD-02 | অ্যাডমিন লগইন ও OTP |
| AD-03 | ভূমিকাভিত্তিক ড্যাশবোর্ড |
| AD-04 | ব্যবহারকারী ও কর্মী তালিকা |
| AD-05 | রোল ও অনুমতি ম্যাট্রিক্স |
| AD-06 | অনুমতি পরিবর্তন নিশ্চিতকরণ |
| AD-07 | অডিট লগ |
| AD-08 | পরিবর্তনের আগে পরে বিস্তারিত |
| AD-09 | সেলার যাচাই কিউ |
| AD-10 | আবেদন ও প্রমাণ পর্যালোচনা |
| AD-11 | পণ্য QA কিউ |
| AD-12 | মিডিয়া ভ্যারিয়েন্ট ও মান পর্যালোচনা |
| AD-13 | অনুমোদন বা কারণসহ ফেরত |
| AD-14 | ক্যাটাগরি ব্যবস্থাপনা |
| AD-15 | মার্কেটপ্লেস অর্ডার ও ব্যতিক্রম |

### ERP · হিসাব ও নিয়ন্ত্রণ · ER

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| ER-01 | আর্থিক সারাংশ |
| ER-02 | চার্ট অব অ্যাকাউন্টস |
| ER-03 | জার্নাল তালিকা |
| ER-04 | জার্নাল এন্ট্রি ও অনুমোদন |
| ER-05 | জেনারেল লেজার |
| ER-06 | ট্রায়াল ব্যালান্স |
| ER-07 | আয় ব্যয় বিবরণী |
| ER-08 | ব্যালান্স শিট |
| ER-09 | নগদ প্রবাহ |
| ER-10 | প্রাপ্য ও প্রদেয় হিসাব |
| ER-11 | ব্যাংক ও গেটওয়ে রিকনসিলিয়েশন |
| ER-12 | অমিল লেনদেন তদন্ত |
| ER-13 | এসক্রো লেজার |
| ER-14 | ডেলিভারি প্রমাণ ও হোল্ড রিলিজ |
| ER-15 | পেআউট ব্যাচ |
| ER-16 | পেআউট পর্যালোচনা ও অনুমোদন |
| ER-17 | ব্যর্থ পেআউট পুনর্মিলন |
| ER-18 | রিফান্ড কিউ ও অনুমোদন |
| ER-19 | কমিশন নিয়ম তালিকা |
| ER-20 | প্ল্যাটফর্ম ক্যাটাগরি বা সেলার কমিশন ফর্ম |
| ER-21 | পেমেন্ট গেটওয়ে তালিকা |
| ER-22 | গেটওয়ে সক্রিয় নিষ্ক্রিয় নিশ্চিতকরণ |
| ER-23 | মুদ্রা প্রদর্শন সেটিংস |
| ER-24 | ক্যাশব্যাক ও লয়্যালটি নিয়ম |
| ER-25 | হিসাবের সময়কাল ও ক্লোজিং |

### লজিস্টিকস নিয়ন্ত্রণ · LG

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| LG-01 | কুরিয়ার তালিকা |
| LG-02 | প্রোভাইডার যোগ ও সম্পাদনা |
| LG-03 | অঞ্চল ও কভারেজ রুল |
| LG-04 | রেট কার্ড সম্পাদনা |
| LG-05 | বুকিং ও ট্র্যাকিং ইভেন্ট |
| LG-06 | ব্যর্থ বুকিং তদন্ত |
| LG-07 | ডেলিভারি ও রিটার্ন রিপোর্ট |

### কল সেন্টার · CR

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| CR-01 | এজেন্ট ডেস্ক |
| CR-02 | ওমনিচ্যানেল ইনবক্স |
| CR-03 | বট থেকে মানব হ্যান্ডঅফ |
| CR-04 | ক্রেতা বা সেলার CRM প্রোফাইল |
| CR-05 | টিকিট তালিকা |
| CR-06 | টিকিট খোলা |
| CR-07 | টিকিট থ্রেড অ্যাসাইন ও সমাধান |
| CR-08 | IP-PBX কল কিউ |
| CR-09 | কল চলাকালীন কন্ট্রোল |
| CR-10 | কল নোট ও ফলাফল |
| CR-11 | আউটবাউন্ড অনবোর্ডিং |
| CR-12 | অর্ডার নিশ্চিতকরণ ও ডেলিভারি অনুসন্ধান |
| CR-13 | রিটার্ন এস্কেলেশন |
| CR-14 | SOP ও FAQ সম্পাদনা |

### সোশ্যাল ও মার্কেটিং · SM

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| SM-01 | চ্যানেল ও ব্র্যান্ড অ্যাসেট |
| SM-02 | Meta Business ও পেজ ভেরিফিকেশন স্ট্যাটাস |
| SM-03 | FB ও IG ক্যাটালগ সিঙ্ক |
| SM-04 | ফিড ত্রুটি ও পুনরায় সিঙ্ক |
| SM-05 | Pixel ও CAPI ইভেন্ট স্ট্যাটাস |
| SM-06 | Messenger ও WhatsApp বট ফ্লো |
| SM-07 | ইনবক্সে অর্ডার ও পেমেন্ট হস্তান্তর |
| SM-08 | ইনবক্সে ট্র্যাকিং |
| SM-09 | কমেন্ট অটো রিপ্লাই নিয়ম |
| SM-10 | কমিউনিটি মডারেশন কিউ |
| SM-11 | Facebook ও YouTube লাইভ শোকেস |
| SM-12 | লাইভ শপিং পণ্য নির্বাচন |
| SM-13 | TikTok Shorts ও সাফল্যের গল্প ক্যালেন্ডার |
| SM-14 | ক্যাম্পেইন ও দর্শক নির্বাচন |
| SM-15 | মেগা লঞ্চ ও ফ্রি ডেলিভারি অফার |
| SM-16 | ক্যাম্পেইন অ্যানালিটিক্স ও CAC |

### ম্যানেজমেন্ট ও অপারেশনস · MG

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| MG-01 | মাসিক KPI ড্যাশবোর্ড |
| MG-02 | মাস ও জেলা অনুযায়ী KPI বিস্তারিত |
| MG-03 | সাপ্তাহিক অগ্রগতি ও চার ঝুঁকি |
| MG-04 | ৬ মাসের মাইলস্টোন |
| MG-05 | নিবন্ধন ও নথির অবস্থা |
| MG-06 | দল ও দায়িত্ব |
| MG-07 | পরবর্তী বছরের পরিকল্পনা ও পার্টনারশিপ |

### প্রযুক্তি অপারেশনস · OP

| ID | পর্দা / ফর্ম / ওভারলে |
|---|---|
| OP-01 | সার্ভিস স্বাস্থ্য ও আপটাইম |
| OP-02 | ক্যাম্পেইন ট্রাফিক ও রেট লিমিট স্টেট |
| OP-03 | নিরাপত্তা নিয়ন্ত্রণের প্রমাণ |
| OP-04 | ব্যাকআপ ও পুনরুদ্ধারের অবস্থা |
| OP-05 | অ্যাপ রিলিজ পর্যালোচনা |

## উৎস থেকে ডিজাইনে ট্রেসেবিলিটি

নিচের মডিউল কোড উপরের নম্বরযুক্ত পর্দায় নিয়ে যায়। প্রযুক্তিগত ও সাংগঠনিক বিষয় ডিজাইনে প্রতিফলিত হলেও কার্যকারিতার প্রমাণ আলাদা। CF-06 ও LG-03 মূল তালিকায় সুপারিশ।

| উৎস ID | প্রয়োজন / সিদ্ধান্ত | ডিজাইন গন্তব্য |
|---|---|---|
| BR-01 | Multi-vendor e-commerce + networking platform for Bangladesh; target **1,000,000 (10 lakh)** entrepreneurs across web, mobile, social media | LM |
| BR-02 | Training & onboarding model: free video courses + certification to convert 1M entrepreneurs | LM |
| BR-03 | Legal prep: domain & trademark (DPDT), company registration (RJSC, Pvt. Ltd.), trade license (e-commerce/IT services), e-TIN + BIN (VAT 15%), DBID registration, corporate current account + payment gateway accounts (SSLCommerz, AmarPay, ShurjoPay, bKash, Nagad, Rocket), e-CAB membership | MG |
| BR-04 | Project timeline: 6-month operational plan (adjustable) | MG |
| BR-05 | Team structure: management + 4 teams — developer, marketing, trainer, call support | AD, MG |
| CF-01 | Responsive website (PWA) + native/cross-platform Android (Play) & iOS (App Store) apps | CW, AP |
| CF-02 | Smart search & discovery: typing search in Bangla & English, voice search, visual image search, AI-based personalized recommendations | CW |
| CF-03 | Marketplace & campaign module: flash-sale countdown, deal zones, category filtering, region-based seller filter, product comparison, short video product reels | CW, PD |
| CF-04 | Fast checkout & payment: one-click checkout, guest checkout, COD, bKash/Nagad/Rocket/Upay, debit-credit cards, in-house "Bangladesh.com Wallet" (→ **Shopernix Wallet**, per rename decision) + cashback system | BY, AC |
| CF-05 | Live order tracking & support: courier API map-based real-time tracking, in-app live chat (buyer–seller direct), return/refund request panel, verified customer reviews & ratings | PD, AC, CR |
| CF-06 | Mobile app: order management, tracking, live chat, payment, push notifications (R — app feature parity) | AC, AP |
| SF-01 | Vendor web panel + seller mobile app; simple Bangla & English UI | AP, SE |
| SF-02 | Digital onboarding & e-KYC: NID, selfie verification, mobile OTP, trade license/DBID upload; automated verification; "Verified Entrepreneur" badge | SE |
| SF-03 | Product & inventory: single + bulk upload (Excel/CSV), AI product description generation, color/size variant setup, low-stock alerts | SK |
| SF-04 | Order & courier automation: push notifications on new orders, one-click Steadfast/Pathao/RedX courier booking, barcode invoices + shipping label printing | SO |
| SF-05 | Minishop & financial dashboard: custom shop link (shopernix.com/shop/{seller-name}), daily sales & P/L patterns, discount voucher creation, direct bank/mobile-banking payout withdrawal | PD, FI |
| SF-06 | Seller order tracking, invoice printing, payout withdrawal (explicit vendor panel scope) | SO, FI |
| LM-01 | Dedicated LMS at academy domain; video courses, live class links, quizzes, automated certificate issuance | LM, TR |
| LM-02 | 5 structured course modules: (1) e-commerce basics & product selection, (2) low-cost sourcing & pricing, (3) mobile-based professional photography & content writing, (4) seller panel management & delivery, (5) social marketing & customer support | LM |
| LM-03 | Chapter-wise recorded video lessons, Zoom/live-stream integration, progress bar, downloadable Bangla guidebooks | LM, TR |
| LM-04 | Assessment & auto-certification: end-of-module online quiz/exam; pass → QR-embedded verifiable digital certificate, linked directly to seller profile | PD, LM, TR |
| LM-05 | 4-step training funnel: (1) digital registration via social campaigns (youth, housewives, MSME), (2) 5-module curriculum, (3) certificate + verified-seller badge on quiz pass, (4) "trained entrepreneur" ambassadors (district & upazila community leaders guiding new local entrepreneurs) | SE, LM, TR |
| SM-01 | Integrated social ecosystem: Facebook page, YouTube (tutorials + success stories), TikTok, Instagram, LinkedIn — unified brand identity | SM |
| SM-02 | Meta Business Suite & catalog sync: blue-verified official page, Meta Pixel + Conversions API (CAPI), automatic Facebook Shop & Instagram Shopping catalog sync with site product feed | SM |
| SM-03 | AI chatbot & social commerce automation: 24/7 automated customer support & in-box order placement + tracking via Messenger & WhatsApp Business API; automated comment replies on posts | CR, SM |
| SM-04 | Community & live commerce: moderated offline Facebook group, Facebook + YouTube live product showcases (Live Shopping), viral TikTok/YouTube Shorts product & success-story campaigns | SM |
| LG-01 | Automated API integrations with Steadfast, Pathao, RedX, Paperfly for nationwide delivery | SO, LG |
| LG-02 | One-click courier booking + live tracking from seller panel; map-based tracking for buyers | SO, LG |
| LG-03 | Courier API: order-to-tracker data flow, invoice/shipping label generation | SO, LG |
| SC-01 | 6-layer bank-grade security (bank-grade "সিকিউরিটি" program) | OP |
| SC-02 | L1 Network/DDoS: Cloudflare Enterprise + WAF, bot protection, rate limiting (esp. during campaigns) | OP |
| SC-03 | L2 Data encryption & SSL: TLS 1.3, wildcard SSL on all domains/subdomains, AES-256 at-rest for passwords/NID/bank data | OP |
| SC-04 | L3 Payment & escrow: PCI-DSS certified gateways (no card data stored on own servers); escrow payment system — buyer confirms receipt before seller payout | BY, FI, ER |
| SC-05 | L4 Accounts & access: mandatory 2FA (OTP) for seller & admin login, RBAC by role, full audit logging of logins/changes | SE, AD |
| SC-06 | L5 Mobile & API: third-party VAPT before app launch, code obfuscation, app SSL pinning, OAuth 2.0 | OP |
| SC-07 | L6 Recovery: daily automatic encrypted DB backups, multi-region cloud storage, no data loss in disasters | OP |
| AR-01 | Scalable microservices architecture; handle several million sellers & users | স্থাপত্য · সরাসরি পর্দা নেই |
| AR-02 | Domain strategy: main customer site, seller subdomain, academy subdomain (LMS), api subdomain, cdn subdomain, admin subdomain (IP-locked high-security panel) | AD |
| AR-03 | Web frontend: SSR + PWA; SEO-optimized | AP |
| AR-04 | Backend: microservices — separate services for orders, payments, users, inventory | সার্ভিস বিভাজন · সরাসরি পর্দা নেই |
| AR-05 | Mobile: two separate high-performance apps (customer & seller) | AP |
| AR-06 | Data layer: relational DB + Redis in-memory cache + Elasticsearch for sub-second catalog search | CW সার্চ অভিজ্ঞতা; ডেটা স্তর আলাদা যাচাই |
| AR-07 | Cloud & DevOps: Docker, Kubernetes, auto-scaling groups for campaign traffic | OP · স্কেলিং অবকাঠামো |
| AR-08 | Operational software: omnichannel CRM + IP-PBX call center (call support), custom ERP (internal accounting & vendor payouts), analytics suite (marketing automation) | ER, CR, SM |
| RD-01 | M1 — Foundation: legal registrations complete (RJSC, trade license, TIN/BIN, DBID, payment gateways); architecture & branding finalized; dev team: UI/UX wireframes, database architecture, server setup; training: 5-course slides; marketing: logo, brand colors, social channels; call support: SOPs + FAQ docs | CR, MG |
| RD-02 | M2 — Dev & content: core platform, seller dashboard, LMS front+backend; recorded tutorial shooting/editing + live webinar schedule; "10 lakh entrepreneur" teaser/infographic campaigns; CRM + hotline + ticketing setup, agent training | CR, SM, MG |
| RD-03 | M3 — Testing & pilot: system unit testing; payment gateway & courier API integrations; security audit; app alpha/beta; ad campaigns for first pilot registration; pilot training of **2,000–3,000 entrepreneurs (per handwritten annotation, approved 2026-07-09; printed value was 1,000)**; call-based onboarding for registered entrepreneurs | TR, CR, MG |
| RD-04 | M4 — Soft launch: website public live; apps published (Play + App Store); first batch certification; **second batch onboarding target 10,000 (as printed, approved 2026-07-09; red-pen annotations 30,000/50,000 rejected)**; direct technical support to sellers (listing, photos, domain verification); first-batch success-story content | TR, CR, MG |
| RD-05 | M5 — Grand launch & sales: nationwide launch event with media/influencers; "Mega Launch Offer" + free delivery campaigns; trainee count to 50,000 via online mega-workshops; load balancing for high traffic + feedback-driven app updates; dedicated customer core for order confirmation, delivery tracking, returns | TR, CR, SM, MG |
| RD-06 | M6 — Scaling & optimization: all-team 5-month KPI analysis (active sellers, daily orders, CAC, return rate); community ambassadors in all 64 districts (10-lakh target); AI product recommendations, seller analytics dashboards, loyalty points system; next-year scaling budget + partnerships with local producers & SMEs | AC, TR, MG |
| KP-01 | Dedicated QA team (alongside call support) validates every new product before approval; new sellers prohibited from uploading low-quality items | SK, AD |
| KP-02 | Fast payment settlement: automated payouts to sellers' bank/mobile-banking accounts 3–5 working days after successful delivery | FI, ER |
| KP-03 | Monthly KPI tracking (4 metrics): (1) newly registered & trained entrepreneurs, (2) active sellers + products uploaded, (3) successful deliveries & return ratio, (4) customer repeat-purchase rate | MG |
| KP-04 | 6-month weekly progress reviews + focus on the four risk areas (KPI & risk management section) | MG |
| NFR-01 | Scale: several million concurrent users & 10M+ sellers/users (multi-million user base) | OP · ধারণক্ষমতা আলাদা যাচাই |
| NFR-02 | Sub-second catalog search experience | CW · সার্চ অপেক্ষা ও ফলাফল |
| NFR-03 | Fast page loads (SSR) + top SEO rank | CW, PD · পেজ লোড, SEO আলাদা যাচাই |
| NFR-04 | Enterprise cloud architecture | OP · ক্লাউড আর্কিটেকচার |
| NFR-05 | Auto-scaling for campaign traffic spikes | OP · ক্যাম্পেইন স্কেল |
| NFR-06 | 6-layer security per SC-01..SC-07 | OP, AD, ER · নিরাপত্তা |
| NFR-07 | Daily disaster recovery / multi-region | OP · পুনরুদ্ধার |
| NFR-08 | Bangla + English bilingual UI across customer & seller surfaces | CW |
| NFR-09 | 24/7 automated support capability (chatbot + AI) | CR |
| NFR-10 | Data privacy: NID & bank info encrypted AES-256 | SE, FI, AD · মাস্কিং; এনক্রিপশন আলাদা যাচাই |
| G-01 | Commission/payout fee structure | ER |
| G-02 | Upay + all gateways | BY, ER |
| G-03 | Currency | BY, ER |
| G-04 | Admin/ERP scope | AD, ER |
| G-05 | Courier management | LG |
| G-06 | Year-1 budget | MG |
| G-07 | Uptime/SLO | OP |
| G-08 | Data residency / legal | MG |
| G-09 | **REJECTED-CLOSED (D-04, owner 2026-07-09):** M4 red-pen annotations 30,000/50,000 NOT adopted; printed 10,000 confirmed. See DECISIONS.md "Closed / rejected gaps". | MG · M4 |
| G-10 | 5L vs 10L target | MG · লক্ষ্য ও সক্ষমতা |
| D-01 | Project name **Shopernix**; all artifacts use Shopernix branding | সকল পর্দা · ব্র্যান্ড |
| D-02 | Domain strategy: **shopernix.com** (primary) + **shopernix.com.bd** (redirect/canonical both) — mirroring the blueprint's dual .com/.com.bd model; subdomains: seller., academy., api., cdn., admin. | CW, SE, LM, AD · ডোমেইন |
| D-03 | M3 pilot training batch = **2,000–3,000 entrepreneurs** (handwritten red-pen annotation in ref image 03 overrides printed 1,000) | TR, MG · পাইলট |
| D-04 | M4 second-batch onboarding target = **10,000** (as printed; red annotations 30,000/50,000 NOT adopted) | TR, MG · দ্বিতীয় ব্যাচ |
| D-05 | Tech stack locked (full detail in SYSTEM_ARCHITECTURE.md): Next.js SSR+PWA · NestJS microservices · Flutter customer+seller apps · PostgreSQL + Redis + Elasticsearch · AWS (Docker, K8s, auto-scaling) · Cloudflare Enterprise WAF | আর্কিটেকচার সিদ্ধান্ত · সরাসরি পর্দা নেই |
| D-06 | Wallet naming: in-house wallet is **"Shopernix Wallet"** (source: "Bangladesh.com Wallet") | AC, BY · Wallet |
| D-07 | Phase 0 complete: full requirement set extracted, no dev work started; next gate = UI/UX blueprint approval | CW-01 · অনুমোদন গেট |
| D-08 | Permanent workspace C:\Shopernix; canonical branch main; documentation-only until UI/UX approval (session 3) | প্রক্রিয়া · গেট |
| D-09 | Design decisions (Phase A, owner-approved): Q1 responsive web derived from design system; Q2 AP-03 pending for dedicated native-app design (requirement retained); Q3 all applicable UI states derived from approved system; Q4 existing brand assets + replaceable SVG logo, Inter + Noto Sans Bengali; Q5 99.9% uptime as operational target (not guaranteed SLA); Q6 bank transfer retained with admin-controlled activation; Q7 Bengali numerals in BN mode, English in EN mode, language-independent financial math; Q8 configurable VAT/tax/BIN, no hardcoded rates; Q9 UI_UX_BLUEPRINT.md v2 covering all 234 screen IDs (v1 preserved in Git history) | Q1–Q9 · ডিজাইন গেট |


## আগের পর্যালোচনা · CW-01 · সংস্করণ ০.১
| PNG | পিক্সেল | অবস্থা |
|---|---|---|
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Desktop_v01.png | 1536×1024 | থিম পর্যালোচনা |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Tablet_v01.png | 1122×1402 | থিম পর্যালোচনা |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Mobile_v02.png | 910×1728 | থিম পর্যালোচনা, হেডারে ভয়েস, ক্যামেরা ও বাংলা/EN যুক্ত |
 
দেখার বিষয়: বাংলা হেডলাইনের আকার, স্থানীয় পণ্যের প্রচ্ছদ, ডিভাইসভেদে ৪/৩/২ কার্ডের গ্রিড। ট্যাবলেটে চতুর্থ কার্ড একা দ্বিতীয় সারিতে আছে; চূড়ান্ত লেআউটে আরও পণ্য বা অনুভূমিক সারি দিয়ে ওই খালি জায়গা সামলাতে হবে। এটি হোমের প্রথম দৃশ্যমান অংশের অনুমোদন ব্যাচ। ক্রেতা হোমের পরবর্তী অংশ ও অন্যান্য স্টেট পরিকল্পনায় আছে।

## পূর্ববর্তী পর্যালোচনা · CW-01 · সংস্করণ ০.২

উষ্ণ ক্রিম প্রচ্ছদ, গাঢ় টিল বোতাম, প্রাকৃতিক আলোয় কর্মশালার দৃশ্য। ট্যাবলেটে তিনটি পণ্য ও পরবর্তী পণ্য দেখার তীর। মূল HEX ও টাইপ মাপ উপরের স্পেসিফিকেশনে নির্ধারিত; PNG দৃশ্যরূপের নমুনা।

| ফাইল | পিক্সেল | অবস্থা |
|---|---|---|
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Desktop_v03.png | 1672×941 | অনুমোদন অপেক্ষমাণ |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Tablet_v03.png | 1122×1402 | অনুমোদন অপেক্ষমাণ |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Mobile_v03.png | 910×1727 | অনুমোদন অপেক্ষমাণ |

## পূর্ববর্তী পর্যালোচনা · CW-01 · সংস্করণ ০.৩

ক্রেতা ওয়েবের হোমপেজে Deep Midnight প্রধান বোতাম, Warm Ivory পটভূমি ও Soft Clay টাইমারের নমুনা। HEX মানের রেফারেন্স উপরের টেবিল। হোমপেজের অনুমোদন অপেক্ষমাণ।

| PNG | পিক্সেল |
|---|---|
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Desktop_v04.png | 1672×941 |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Tablet_v04.png | 1122×1402 |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Mobile_v04.png | 910×1728 |

## পূর্ববর্তী পর্যালোচনা · CW-01 · সংস্করণ ০.৪

Deep Noir লোগো, Warm Paper পটভূমি ও Burnt Clay প্রধান CTA। টাইমারে মাটিরঙা বর্ডার ও গাঢ় অঙ্ক। হোমপেজের মালিক অনুমোদন অপেক্ষমাণ।

| PNG | পিক্সেল |
|---|---|
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Desktop_v05.png | 1672×941 |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Tablet_v05.png | 1122×1402 |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Mobile_v05.png | 910×1728 |

## বর্তমান পর্যালোচনা · CW-01 · The Market Edit

নতুন হোমপেজের বিন্যাস ও লোগো প্রস্তাব। সর্বশেষ Deep Noir ও Burnt Clay প্যালেট ধরে ডেস্কটপে বিভাগ ডিরেক্টরি, ট্যাবলেটে বিভাগ মেনু, ফোনে নিচে বিভাগ। প্রচ্ছদে ফ্যাশন, প্রযুক্তি ও উদ্যোক্তার ভিডিও। অফারে ছবি, বিক্রেতা ও বর্তমান/পুরনো দাম একসঙ্গে। মোবাইলে অফার তালিকা ও দুই কলামের সুপারিশ। আগের সিদ্ধান্তের পরিবর্তে এই দৃশ্যরূপ অনুমোদনের অপেক্ষায়।

| PNG | পিক্সেল |
|---|---|
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Desktop_v06.png | 1536×1024 |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Tablet_v06.png | 1122×1402 |
| Shopernix_CustomerWeb_Discovery_CW-01_Home_Mobile_v06.png | 910×1728 |



## ডেস্কটপ ডিজাইন হস্তান্তর · v07

মালিক v06-এর উপর পূর্ণ ডেস্কটপ ডিজাইন করতে বলেছেন। এই ব্যাচে মূল ইনভেন্টরির ২৩৩টি ডেস্কটপ স্ক্রিন, ৫৫টি পৃথক UI স্টেট, সব পণ্যের জন্য PD-01 ও সব সেলারের জন্য PD-05 শেয়ার্ড টেমপ্লেট এবং একটি পূর্ণ দৈর্ঘ্যের হোমপেজ আছে। AP-03 নেটিভ অ্যাপের প্রথম প্রবেশ, তাই ডেস্কটপ সূচির বাইরে। মোট ২৮৯টি PNG। মিনি শপগুলোর দোকান, দাম ও অর্ডার নমুনা। বিভিন্ন বিক্রেতা একই সেলার সেন্টারের কাজের ধাপ ব্যবহার করবেন। মোবাইল ব্যাচ মালিকের সিদ্ধান্তের অপেক্ষায়।

| মডিউল | PNG |
|---|---|
| ক্রেতার অ্যাকাউন্ট | ৩২ |
| প্রশাসন ও QA | ১৮ |
| ক্রেতা ও বিক্রেতার অ্যাপ এবং PWA | ৭ |
| কেনাকাটা | ২২ |
| কল সেন্টার | ১৭ |
| কাস্টমার · ডিসকভারি | ৩২ |
| ERP · হিসাব ও নিয়ন্ত্রণ | ২৫ |
| সেলার শপ ও অর্থ | ১৪ |
| লজিস্টিকস নিয়ন্ত্রণ | ৯ |
| একাডেমি | ২৬ |
| ম্যানেজমেন্ট ও অপারেশনস | ৭ |
| প্রযুক্তি অপারেশনস | ৫ |
| পণ্য ও উদ্যোক্তা | ৭ |
| সেলার সেন্টার | ১৬ |
| সেলার ক্যাটালগ | ১৫ |
| সোশ্যাল ও মার্কেটিং | ১৭ |
| ফুলফিলমেন্ট | ১১ |
| প্রশিক্ষক ও কমিউনিটি | ৯ |

প্রতি পৃষ্ঠার ফাইল ঠিকানা ও সংশ্লিষ্ট অনুমোদিত প্রয়োজন 00_Screen_Index.xlsx-এ নথিভুক্ত। এগুলো স্থির ভিজ্যুয়াল উদাহরণ। ক্লিকযোগ্যতা, লাইভ পেমেন্ট ও সার্ভারের আচরণ উন্নয়ন পর্যায়ের যাচাই।
