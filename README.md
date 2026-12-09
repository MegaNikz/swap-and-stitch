# Swap & Stitch – community website

A small, free website for our **Preloved Clothes Swap Rack** (MPU1043 Entrepreneurial Skills SDG project, MSU Shah Alam).
It is plain HTML, CSS and JavaScript: no login, no server, no build step.

**Try it now:** double-click `index.html`. It works on your computer with built-in sample data.
On the Credits page, try code `SS-0123` (balance 8) or `SS-0456` (balance 9).

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `config.js` | Form links, sheet links, credit rules, products, site address | **Yes** |
| `i18n.js` | All the words on the site, in BM and English | **Yes** |
| `sample-data.js` | Demo data shown when a sheet link is empty or offline | Sometimes |
| `sample-data/*.csv` | The same demo data as CSV files, to copy into Google Sheets | Optional |
| `*.html` | The 8 pages | Rarely |
| `style.css` | Colours and layout (colours are at the top) | Rarely |
| `app.js` | Shared logic (header, language, loading sheets, pages) | No |
| `qrcode.js` | QR code library (MIT licence, Kazuhiko Arase) | No |

---

## 1. Create the 3 Google Sheets

Create **one Google Sheet** with **3 tabs** (or 3 separate sheets). The first row must have these
column names exactly, in small letters:

**Tab "Ledger"**: one row per activity. Use negative numbers when a member spends credits.
```
member_code,date,action,credits
SS-0123,2026-09-01,starter,3
SS-0123,2026-09-15,take_clothes,-3
```

**Tab "Requests"**: no names. `status` is `open` or `fulfilled` (only `open` is shown).
```
date,item,size,status
2026-10-01,School shirt (white),10,open
```

**Tab "Impact"**: totals only.
```
metric,value
items_swapped,342
kg_saved,128
items_repaired,57
upcycled_made,46
volunteer_hours,96
active_members,38
```

Tips:
- Quick start: in Google Sheets use **File → Import → Upload** and pick a file from the `sample-data/` folder.
- **Dates:** write them as `YYYY-MM-DD` (example `2026-10-20`). Select the date column →
  **Format → Number → Custom date and time** → type `yyyy-mm-dd`. The site uses this to show the newest activities first.
- **Action codes** in the Ledger: if you use one of these codes, the site shows it in BM or English automatically:
  `starter`, `donate`, `repair`, `sort`, `sew`, `report`, `tidy`, `take_clothes`, `take_upcycle`.
  Any other text is shown exactly as typed.
- **Member codes:** give each member a code like `SS-4827`. Use random numbers, not 0001, 0002, 0003,
  so codes are hard to guess. Write the code on a small card for the member.
  **Never put names or phone numbers in these sheets.** Keep the "who has which code" list
  in a separate private place (never published).

### Publish each tab as CSV

1. Open the sheet → **File → Share → Publish to web**.
2. In the first dropdown pick the tab (for example **Ledger**). In the second pick **Comma-separated values (.csv)**.
3. Click **Publish** → **OK**. Copy the link (it ends with `output=csv`).
4. Paste it in `config.js`:
   ```js
   sheets: {
     ledger: "https://docs.google.com/spreadsheets/d/e/....../pub?gid=0&single=true&output=csv",
     requests: "...",
     impact: "..."
   },
   ```
5. Repeat for Requests and Impact.

Changes in the sheet appear on the site after a few minutes (Google refreshes published files about every 5 minutes).

> ⚠️ **Privacy note:** "Publish to web" makes that tab readable by anyone who has the link.
> That is why the sheets must contain **only member codes, never names**. The Ledger shows what each code did,
> so keep codes random and do not publish anything else in the same file.

If a link is empty, wrong, or the phone is offline, the site shows the sample data with a small note.

## 2. Connect the Google Forms

Make two Google Forms, for example:
- **Donate form**: member code (optional), number of items, type (Wear / Repair / Upcycle), size.
- **Request form**: item, size, member code (optional).

Do **not** ask for names or phone numbers. Add this line to each form description:
*"Your answers are private and only used for a class project."*
In form **Settings**, turn **off** "Collect email addresses".

Then click **Send → link icon 🔗 → Copy** and paste the links in `config.js`:
```js
forms: { donate: "https://forms.gle/....", request: "https://forms.gle/...." },
```
Your team then copies approved requests into the **Requests** tab (item, size, status only).

## 3. Change the text and credit rules

- **Words:** open `i18n.js`. Find the line and change only the text inside the quotes.
  Each sentence is there twice: once in `ms` (BM) and once in `en` (English).
- **Credit rules:** open `config.js` and change the numbers in `credits` and `products`.
  The "How it works" and "Upcycle Shop" pages update automatically.
- **Team names / partner:** team names are in `about.html` (`[Name 1]` …). The partner and contact
  sentences are in `i18n.js` (`ab.partner`, `ab.contact`).
- **Colours:** top of `style.css` (`--brand`, `--wear`, …).
- **Default language:** `defaultLang: "ms"` or `"en"` in `config.js`.

**Changes not showing?** Each page loads its files with a version number, like `i18n.js?v=3`.
After you edit a file, raise that number by 1 (v=3 → v=4) in all 8 `.html` files so phones load the new copy.
Otherwise browsers may show the old version for up to 10 minutes.

Use a plain text editor (Notepad, VS Code, or edit directly on GitHub). Keep the quotes `"` and commas `,`.
If the page goes blank after an edit, you probably deleted a quote or comma.

## 4. Put it online for free

### Option A: GitHub Pages
1. Make a free account at github.com.
2. Click **+ → New repository**, name it `swap-and-stitch`, set it **Public**, click **Create**.
3. Click **uploading an existing file**, drag in **all files and the `sample-data` folder**, then **Commit changes**.
4. Go to **Settings → Pages**. Under **Branch** choose `main` and `/ (root)` → **Save**.
5. Wait 1–2 minutes. Your site is at `https://YOUR-USERNAME.github.io/swap-and-stitch/`.

### Option B: Netlify
1. Make a free account at netlify.com.
2. Go to **Sites → Add new site → Deploy manually**.
3. Drag the whole `swap-and-stitch` folder onto the page.
4. Your site gets a link like `https://random-name.netlify.app` (you can rename it under **Site settings**).
5. To update later, drag the folder in again under **Deploys**.

After it is online, put the address in `config.js` → `siteUrl`, and upload again.

## 5. Print the QR poster

1. Make sure `siteUrl` in `config.js` is your live address (otherwise the QR points to the wrong place).
2. Open the **QR Poster** page on the live site. Choose BM or English with the language button.
3. Click **Print poster (A4)**. In the print window choose **A4**, and turn on **Background graphics** for colours.
4. Test the QR with 2–3 different phones before you stick it on the rack.

---

## What is still a placeholder
- Google Form links (`config.js` → `forms`)
- Google Sheet CSV links (`config.js` → `sheets`)
- Live site address (`config.js` → `siteUrl`)
- Credit rules (draft, to confirm with lecturer)
- Team names (`about.html`), community partner, location and opening hours (`i18n.js`)
- Photos: none used. Product pictures are simple drawings (SVG) in `app.js`.
