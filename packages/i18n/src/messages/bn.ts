/**
 * Bangla message catalog (default language, D-09/Q7).
 * `en.ts` must mirror this shape exactly — TypeScript enforces it via `Messages`.
 * Keep brand name "Shopernix" in Latin script; all other UI copy is Bengali.
 */
export const bn = {
  app: {
    name: 'Shopernix',
    tagline: 'বাংলাদেশের উদ্যোক্তাদের জন্য মার্কেটপ্লেস',
    skipToContent: 'মূল কনটেন্টে যান',
  },
  locale: {
    label: 'ভাষা',
    switchLabel: 'ভাষা পরিবর্তন করুন',
    bn: 'বাংলা',
    en: 'English',
  },
  nav: {
    label: 'প্রধান নেভিগেশন',
    home: 'হোম',
    categories: 'বিভাগ',
    orders: 'অর্ডার',
    account: 'অ্যাকাউন্ট',
    seller: 'সেলার সেন্টার',
    academy: 'একাডেমি',
    admin: 'প্রশাসন',
    support: 'সহায়তা',
    search: 'সার্চ',
    searchPlaceholder: 'পণ্য, ব্র্যান্ড বা দোকান খুঁজুন',
    bag: 'ব্যাগ',
    wishlist: 'পছন্দের তালিকা',
    menu: 'মেনু',
    openMenu: 'মেনু খুলুন',
    closeMenu: 'মেনু বন্ধ করুন',
    deliverTo: 'ডেলিভারি এলাকা',
    sidebar: 'সাইডবার নেভিগেশন',
    breadcrumb: 'আপনি এখানে আছেন',
    currentPage: 'বর্তমান পৃষ্ঠা',
  },
  actions: {
    retry: 'আবার চেষ্টা করুন',
    save: 'সংরক্ষণ করুন',
    cancel: 'বাতিল',
    confirm: 'নিশ্চিত করুন',
    continue: 'চালিয়ে যান',
    back: 'পেছনে',
    next: 'পরবর্তী',
    previous: 'আগের',
    delete: 'মুছে ফেলুন',
    edit: 'সম্পাদনা',
    submit: 'জমা দিন',
    viewAll: 'সব দেখুন',
    dismiss: 'বন্ধ করুন',
    upload: 'আপলোড করুন',
    copy: 'কপি করুন',
    close: 'বন্ধ করুন',
    refresh: 'রিফ্রেশ',
    signIn: 'লগ ইন',
    signOut: 'লগ আউট',
  },
  states: {
    loading: { title: 'লোড হচ্ছে', description: 'একটু অপেক্ষা করুন, তথ্য আনা হচ্ছে।' },
    empty: {
      title: 'এখনো কিছু নেই',
      description: 'এখানে নতুন কিছু যোগ করলে এখানেই দেখা যাবে।',
    },
    noResults: {
      title: 'কোনো ফলাফল পাওয়া যায়নি',
      description: 'ফিল্টার বা সার্চ শব্দ বদলে আবার চেষ্টা করুন।',
    },
    error: {
      title: 'কিছু একটা সমস্যা হয়েছে',
      description: 'আমরা সমস্যাটি পেয়েছি। আবার চেষ্টা করুন বা সহায়তায় যোগাযোগ করুন।',
    },
    success: { title: 'সফল হয়েছে', description: 'আপনার অনুরোধ সফলভাবে সম্পন্ন হয়েছে।' },
    offline: {
      title: 'আপনি এখন অফলাইনে আছেন',
      description: 'ইন্টারনেট সংযোগ ফিরে এলে আবার চেষ্টা করুন।',
    },
    permissionDenied: {
      title: 'আপনার অনুমতি নেই',
      description: 'এই পৃষ্ঠা দেখতে প্রয়োজনীয় অনুমতি নেই। প্রয়োজনে প্রশাসকের সাথে যোগাযোগ করুন।',
    },
    validation: {
      title: 'কিছু তথ্য আবার দেখুন',
      description: 'চিহ্নিত ঘরগুলো ঠিক করে আবার জমা দিন।',
    },
    maintained: {
      title: 'সাময়িকভাবে বন্ধ',
      description: 'রক্ষণাবেক্ষণের কাজ চলছে, কিছুক্ষণ পরে আবার আসুন।',
    },
  },
  forms: {
    required: 'এই তথ্যটি আবশ্যক',
    optional: 'ঐচ্ছিক',
    requiredMark: 'আবশ্যক',
    invalidEmail: 'সঠিক ইমেইল ঠিকানা দিন',
    invalidPhone: '১১ ডিজিটের সঠিক মোবাইল নম্বর দিন',
    tooShort: 'অন্তত {min} অক্ষর লিখুন',
    tooLong: 'সর্বোচ্চ {max} অক্ষর লিখুন',
    reviewErrors: 'ভুলগুলো ঠিক করুন',
    uploading: 'আপলোড হচ্ছে…',
  },
  table: {
    label: 'তথ্য তালিকা',
    empty: 'কোনো তথ্য নেই',
    loading: 'তালিকা লোড হচ্ছে…',
    actions: 'কার্যক্রম',
  },
  notifications: {
    label: 'নোটিফিকেশন',
    title: 'নোটিফিকেশন',
    markAllRead: 'সব পড়া হয়েছে হিসেবে চিহ্নিত করুন',
    close: 'নোটিফিকেশন বন্ধ করুন',
  },
  a11y: {
    loadingSpinner: 'লোড হচ্ছে',
    externalLink: 'নতুন ট্যাবে খুলবে',
    closeDialog: 'ডায়ালগ বন্ধ করুন',
    pagination: 'পৃষ্ঠা পরিবর্তন',
    step: 'ধাপ',
    of: 'এর মধ্যে',
  },
  footer: {
    about: 'Shopernix সম্পর্কে',
    help: 'সহায়তা কেন্দ্র',
    legal: 'নীতিমালা ও শর্তাবলী',
    contact: 'যোগাযোগ',
    copyright: 'সর্বস্বত্ব সংরক্ষিত',
  },
  foundation: {
    eyebrow: 'ওয়েভ ০ · ডেভেলপমেন্ট ফাউন্ডেশন',
    title: 'ডিজাইন সিস্টেম ও ফাউন্ডেশন যাচাই',
    description:
      'অনুমোদিত UI/UX ব্লুপ্রিন্ট v2 (২৩৪ স্ক্রিন) থেকে তৈরি টোকেন, টাইপোগ্রাফি, আন্তর্জাতিকীকরণ ও কম্পোনেন্ট ফাউন্ডেশন। স্ক্রিন বাস্তবায়ন শুরু হবে ওয়েভ ১-এ।',
    sections: {
      tokens: 'রঙ ও টোকেন',
      typography: 'টাইপোগ্রাফি',
      numerals: 'সংখ্যা, মুদ্রা ও তারিখ',
      components: 'কম্পোনেন্ট',
      forms: 'ফর্ম',
      dataDisplay: 'ডেটা প্রদর্শন',
      states: 'স্টেট প্যাটার্ন',
      navigation: 'নেভিগেশন ও শেল',
      quality: 'কোয়ালিটি গেট',
    },
    labels: {
      primary: 'প্রাইমারি',
      secondary: 'সেকেন্ডারি',
      outline: 'আউটলাইন',
      ghost: 'ঘোস্ট',
      destructive: 'ডেস্ট্রাকটিভ',
      disabled: 'নিষ্ক্রিয়',
      loading: 'লোডিং',
      small: 'ছোট',
      medium: 'মাঝারি',
      large: 'বড়',
      statuses: 'স্টেটাস চিপ',
      searchPlaceholder: 'যেমন: শাড়ি',
      sampleProduct: 'নমুনা পণ্য',
      perMonth: 'প্রতি মাসে',
      viewStates: 'সব স্টেট প্যাটার্ন দেখুন',
      price: 'দাম',
      payoutIn: 'পেআউট সময়',
      escrow: 'এসক্রো সুরক্ষা',
    },
    requirements: {
      note: 'প্রতিটি সিদ্ধান্ত অনুমোদিত ডিজাইন ও রিকোয়ারমেন্ট আইডি মেনে চলবে; কোনো হার্ডকোড করা কমিশন, ট্যাক্স বা পেমেন্ট নিয়ম নেই (G-01, G-02, G-08)।',
    },
  },
  meta: {
    homeTitle: 'Shopernix — ফাউন্ডেশন',
    homeDescription: 'Shopernix ডিজাইন সিস্টেম ও ডেভেলপমেন্ট ফাউন্ডেশন যাচাই পৃষ্ঠা।',
    statesTitle: 'স্টেট প্যাটার্ন — Shopernix',
    statesDescription: 'লোডিং, খালি, ত্রুটি, সফল, অফলাইন ও অনুমতি-অভাব স্টেট প্যাটার্ন।',
  },
} satisfies Record<string, unknown>;

/**
 * Shape contract for every catalog. `en.ts` is checked against it, so a key added to
 * Bangla without an English counterpart (or vice versa) becomes a compile error.
 */
export type Messages = typeof bn;
