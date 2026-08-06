/* =====================================================================
   Bandarbani Jama Masjid — CONTENT FILE
   বান্দরবানি জামে মসজিদ — কন্টেন্ট ফাইল
   ---------------------------------------------------------------------
   কমিটির জন্য নির্দেশনা / INSTRUCTIONS FOR THE COMMITTEE:
   এই একটি ফাইল সম্পাদনা করেই ওয়েবসাইটের সব লেখা, নম্বর ও সময় পরিবর্তন
   করা যায়। [ ] বন্ধনীর ভেতরের অংশ আসল তথ্য দিয়ে পূরণ করুন।
   Edit ONLY the text inside the quotes " ". Do not remove commas or braces.
   ===================================================================== */

/* ---- 1) MASJID CONFIG (location + prayer settings) ---- */
window.MASJID_CONFIG = {
  // Prayer time source: "auto" = calculated automatically, "manual" = fixed times below
  prayerMode: "auto",

  // For AUTO mode — set your masjid's coordinates & timezone
  location: {
    latitude: 23.8103,     // <-- আপনার মসজিদের অক্ষাংশ (Google Maps থেকে)
    longitude: 90.4125,    // <-- আপনার মসজিদের দ্রাঘিমাংশ
    timezone: 6,           // Bangladesh = +6
    method: "Karachi"      // Karachi | MWL | Egypt | Makkah | Tehran
  },

  // For MANUAL mode — fixed times in 24-hour format "HH:MM"
  manualTimes: {
    fajr: "05:00", dhuhr: "13:30", asr: "16:45",
    maghrib: "18:20", isha: "20:00"
  },

  // Jumu'ah (Friday) time — always shown separately, in 24-hour format
  jumuah: "13:30"
};

/* ---- 2) NOTICES / ঘোষণা (newest first) ---- */
window.MASJID_NOTICES = [
  {
    date: "2026-03-01",
    title: { bn: "রমজান মাস শুরু", en: "Ramadan Begins" },
    body:  { bn: "এশার নামাজের পর তারাবিহ অনুষ্ঠিত হবে। সকলকে অংশগ্রহণের অনুরোধ।",
             en: "Taraweeh prayer will be held after Isha. Everyone is requested to attend." }
  },
  {
    date: "2026-02-15",
    title: { bn: "সাপ্তাহিক তালিম", en: "Weekly Ta'lim" },
    body:  { bn: "প্রতি শুক্রবার মাগরিবের পর দ্বীনি আলোচনা।",
             en: "Islamic discussion every Friday after Maghrib." }
  }
];

/* ---- 3) TRANSLATIONS / অনুবাদ (bn = বাংলা, en = English) ---- */
window.MASJID_I18N = {
  "site.name":            { bn: "বান্দরবানি জামে মসজিদ", en: "Bandarbani Jama Masjid" },
  "site.tagline":         { bn: "প্রশান্তি ও ইবাদতের স্থান", en: "A place of peace & worship" },

  "nav.home":             { bn: "প্রথম পাতা", en: "Home" },
  "nav.prayer":           { bn: "নামাজের সময়", en: "Prayer Times" },
  "nav.about":            { bn: "পরিচিতি", en: "About" },
  "nav.notices":          { bn: "নোটিশ", en: "Notices" },
  "nav.donate":           { bn: "দান", en: "Donate" },
  "nav.contact":          { bn: "যোগাযোগ", en: "Contact" },

  "home.welcome":         { bn: "বান্দরবানি জামে মসজিদে স্বাগতম", en: "Welcome to Bandarbani Jama Masjid" },
  "home.subtitle":        { bn: "আমাদের সম্প্রদায়ের ইবাদত, শিক্ষা ও মিলনের কেন্দ্র", en: "The center of worship, learning and community" },
  "home.cta_prayer":      { bn: "নামাজের সময় দেখুন", en: "View Prayer Times" },
  "home.cta_donate":      { bn: "দান করুন", en: "Donate" },

  "prayer.title":         { bn: "আজকের নামাজের সময়", en: "Today's Prayer Times" },
  "prayer.jumuah":        { bn: "জুমার নামাজ", en: "Jumu'ah Prayer" },
  "prayer.fajr":          { bn: "ফজর", en: "Fajr" },
  "prayer.dhuhr":         { bn: "যোহর", en: "Dhuhr" },
  "prayer.asr":           { bn: "আসর", en: "Asr" },
  "prayer.maghrib":       { bn: "মাগরিব", en: "Maghrib" },
  "prayer.isha":          { bn: "এশা", en: "Isha" },
  "prayer.next":          { bn: "পরবর্তী", en: "Next" },
  "prayer.mode_auto":     { bn: "সময় স্বয়ংক্রিয়ভাবে গণনা করা হয়েছে — কমিটির নির্ধারিত সময়ের সাথে সামান্য পার্থক্য হতে পারে।",
                            en: "Times are calculated automatically — may vary slightly from the committee's schedule." },
  "prayer.mode_manual":   { bn: "সময় কমিটি কর্তৃক নির্ধারিত।", en: "Times are set by the masjid committee." },

  "about.title":          { bn: "মসজিদ পরিচিতি", en: "About the Masjid" },
  "about.body1":          { bn: "বান্দরবানি জামে মসজিদ আমাদের গ্রামের একটি কেন্দ্রীয় উপাসনালয়। এখানে প্রতিদিন পাঁচ ওয়াক্ত নামাজ, জুমার নামাজ এবং ধর্মীয় শিক্ষার ব্যবস্থা রয়েছে।",
                            en: "Bandarbani Jama Masjid is a central place of worship in our village, offering five daily prayers, Jumu'ah, and religious education." },
  "about.body2":          { bn: "মসজিদটি সম্প্রদায়ের সহযোগিতায় পরিচালিত হয় এবং সকলের জন্য উন্মুক্ত।",
                            en: "The masjid is run with the community's support and is open to all." },
  "about.fact1_num":      { bn: "৫", en: "5" },
  "about.fact1_label":    { bn: "ওয়াক্ত নামাজ", en: "Daily Prayers" },
  "about.fact2_num":      { bn: "১", en: "1" },
  "about.fact2_label":    { bn: "জুমার জামাত", en: "Jumu'ah Jamaat" },
  "about.fact3_label":    { bn: "সকলের জন্য উন্মুক্ত", en: "Open to all" },
  "about.committee_title":{ bn: "ইমাম ও কমিটি", en: "Imam & Committee" },
  "about.role_imam":      { bn: "ইমাম", en: "Imam" },
  "about.role_president": { bn: "সভাপতি", en: "President" },
  "about.role_secretary": { bn: "সম্পাদক", en: "Secretary" },
  "about.imam_name":      { bn: "[ইমামের নাম]", en: "[Imam's name]" },
  "about.president_name": { bn: "[সভাপতির নাম]", en: "[President's name]" },
  "about.secretary_name": { bn: "[সম্পাদকের নাম]", en: "[Secretary's name]" },

  "notices.title":        { bn: "নোটিশ ও ঘোষণা", en: "Notices & Announcements" },
  "notices.empty":        { bn: "এই মুহূর্তে কোনো নোটিশ নেই।", en: "No notices at the moment." },

  "donate.title":         { bn: "দান ও অনুদান", en: "Donation" },
  "donate.lead":          { bn: "মসজিদের উন্নয়ন ও পরিচালনায় আপনার অবদান রাখুন। জাযাকাল্লাহু খাইরান।",
                            en: "Support the maintenance and development of the masjid. JazakAllahu Khairan." },
  "donate.bkash":         { bn: "বিকাশ", en: "bKash" },
  "donate.nagad":         { bn: "নগদ", en: "Nagad" },
  "donate.bank":          { bn: "ব্যাংক", en: "Bank" },
  "donate.bkash_num":     { bn: "[বিকাশ নম্বর]", en: "[bKash number]" },
  "donate.nagad_num":     { bn: "[নগদ নম্বর]", en: "[Nagad number]" },
  "donate.bank_num":      { bn: "[অ্যাকাউন্ট নম্বর]", en: "[Account number]" },
  "donate.personal":      { bn: "পার্সোনাল", en: "Personal" },
  "donate.bank_name":     { bn: "[ব্যাংকের নাম ও শাখা]", en: "[Bank name & branch]" },

  "gallery.title":        { bn: "ছবি", en: "Gallery" },
  "gallery.note":         { bn: "মসজিদের প্রকৃত ছবি এখানে যোগ করা হবে।", en: "Real photos of the masjid will be added here." },

  "contact.title":        { bn: "যোগাযোগ", en: "Contact" },
  "contact.address":      { bn: "[মসজিদের ঠিকানা], বান্দরবানি গ্রাম", en: "[Masjid address], Bandarbani Village" },
  "contact.phone":        { bn: "[ফোন নম্বর]", en: "[Phone number]" },
  "contact.hours":        { bn: "প্রতিদিন ৫ ওয়াক্ত খোলা", en: "Open for all five daily prayers" },
  "contact.map_note":     { bn: "গুগল ম্যাপ লোকেশন এখানে যোগ করা হবে", en: "Google Maps location will be added here" },

  "footer.dua":           { bn: "আল্লাহ আমাদের সকলের ইবাদত কবুল করুন। আমীন।", en: "May Allah accept the worship of us all. Ameen." }
};

/* Month labels for notice dates */
window.MASJID_MONTHS = {
  bn: ["জানু","ফেব","মার্চ","এপ্রি","মে","জুন","জুলাই","আগ","সেপ্ট","অক্টো","নভে","ডিসে"],
  en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
};
