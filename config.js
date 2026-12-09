/* =========================================================
   SWAP & STITCH – SETTINGS FILE
   Edit this file to connect your Google Forms / Sheets and
   to change the credit rules. Keep the quotes "" and commas.
   If a link is empty "", the site shows built-in sample data.
   ========================================================= */
window.CONFIG = {
  siteName: "Swap & Stitch",
  defaultLang: "ms", // "ms" = Bahasa Malaysia, "en" = English

  // Full web address of the live site (used for the QR poster).
  // Example: "https://yourname.github.io/swap-and-stitch/"
  siteUrl: "https://meganikz.github.io/swap-and-stitch/",

  // Google Form links. Use the "viewform" link (Send → link), NOT the "edit" link.
  forms: {
    donate: "https://docs.google.com/forms/d/1T2otRnpkEkw1Tb8CmLxjOPqjKIsbHJVHTOTiYDi9sTE/viewform",
    request: "https://docs.google.com/forms/d/1aLmylMRKn450sy7Ed0ESWPlRqCJrKxzYXJPWqZ4rYu8/viewform",
    feedback: "https://docs.google.com/forms/d/e/1FAIpQLSc94YiUjDamRcS7-9ynbtBJy55WmA2SBaZOpqrR38CbefShJg/viewform" // after-demo feedback form (shown in the footer)
  },

  // Google Sheets "Publish to web" CSV links
  sheets: {
    ledger: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQgLPftw0skQ1w8yGUXUJsvteOqHjtpzQfRAl7AeETC7lQLmp9Za12TJLRIkWOir-v68Nk3j9Eaiqv0/pub?gid=1260946582&single=true&output=csv",   // columns member_code,date,action,credits
    requests: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTd0chLkmlkOKtvyOcGBs6800JEwkB1gIbiAwvldxpSND77fBjkVl1Sdbvr9a-Vc7U110sQBMX0rOw2/pub?gid=392476188&single=true&output=csv", // columns date,item,size,status
    impact: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQl_qeZXCSFfVxVkC4Yya-u_C1ExEz_qK42T7NNo2XFlfc2yE0MjEOHFLrBf5-dpHxre1hpLOr4E5nI/pub?gid=467790451&single=true&output=csv"    // columns metric,value
  },

  // Credit rules (PLACEHOLDER – to confirm with lecturer)
  credits: {
    donate: 1,   // per clean wearable item donated
    hourHelp: 2, // per hour of repairing, sorting or sewing
    report: 1,   // report a problem / help tidy the rack
    starter: 3   // starter credits for new members
  },

  // Upcycled products and their credit cost
  products: [
    { id: "tote",  name_ms: "Beg tote",     name_en: "Tote bag",           cost: 3 },
    { id: "pouch", name_ms: "Pouch",        name_en: "Pouch",              cost: 2 },
    { id: "cloth", name_ms: "Set kain lap", name_en: "Cleaning cloth set", cost: 1 }
  ]
};
