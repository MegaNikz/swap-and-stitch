# Test checklist

Test on a real phone **and** on a computer with a phone-sized window
(Chrome: right-click → Inspect → phone icon → pick "iPhone SE" or similar).

## Opening & navigation
- [ ] Double-click `index.html` on a computer: the page opens with text and colours (no internet needed).
- [ ] On a phone-sized screen, tap **Menu**: all 8 pages are listed and each link opens.
- [ ] No page scrolls sideways on a phone.
- [ ] Buttons are easy to tap with a thumb.

## Language toggle
- [ ] Tap **English**: all text on the page changes to English, including the tab title.
- [ ] Go to another page: it stays in English.
- [ ] Tap **BM**: everything changes back to Bahasa Malaysia.
- [ ] Check tables, the Request Board, the Impact numbers and the Credits result in both languages.

## Check my credits
- [ ] `SS-0123` → balance **8**, 5 activities, newest first (20 Oct 2026 at the top).
- [ ] `ss-0456` (small letters) → balance **9**.
- [ ] `0789` (numbers only) → treated as SS-0789, balance **0**.
- [ ] `SS-9999` → friendly "code not found" message.
- [ ] `hello` or empty → "Please enter a member code like SS-0123".
- [ ] Only the typed code's activities are shown. No names anywhere.

## Offline / fallback
- [ ] With all sheet links empty, Credits / Donate / Impact show sample data with the blue "sample data" note.
- [ ] Put a wrong link in `config.js` → `sheets.impact`: the page still shows sample numbers.
- [ ] On the live site, turn on airplane mode and reload a page you already visited: no crash, sample note appears.
- [ ] After adding real sheet links: data from the sheet appears and the sample note disappears.

## Donate / Request
- [ ] With empty form links, buttons are greyed out with "Form link not set yet".
- [ ] With real links, buttons open the Google Forms in a new tab.
- [ ] Request Board shows only **open** requests, with item and size only (no names).

## Impact
- [ ] Numbers count up once. With "Reduce motion" turned on in the phone settings, numbers appear at once.
- [ ] The bar chart matches the numbers.

## Poster
- [ ] QR code appears. Scanning it with a phone opens the site (needs `siteUrl` set).
- [ ] Print preview fits on one A4 page, without header, menu or footer.

## Privacy
- [ ] No page asks for a name or phone number.
- [ ] The footer privacy note is on every page.
- [ ] Google Forms have "Collect email addresses" turned off.

## Optional: Lighthouse
- [ ] Chrome → Inspect → **Lighthouse** → Mobile → Performance + Accessibility → aim for 90+.
