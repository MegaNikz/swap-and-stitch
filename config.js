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

  // Google Form links (the normal "Send" link of each form)
  forms: {
    donate: "",  // PLACEHOLDER: Donate form link
    request: ""  // PLACEHOLDER: Request an item form link
  },

  // Google Sheets "Publish to web" CSV links
  sheets: {
    ledger: "",   // PLACEHOLDER: columns member_code,date,action,credits
    requests: "", // PLACEHOLDER: columns date,item,size,status
    impact: ""    // PLACEHOLDER: columns metric,value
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
