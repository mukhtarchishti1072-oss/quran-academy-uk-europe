# Online Quran Academy — Setup & Launch Guide (UK & Europe)

Ye poora website folder **100% ready** hai upload karne ke liye. Sirf neeche diye gaye **4 simple steps** follow karein:

## Step 1: Apni Details Dalein (`config.js`)
`config.js` ko Notepad / VS Code mein open karein aur ye lines edit karein:
- `academyName`: Apni academy ka naam
- `teacherName`: Apna naam (e.g. `"Qari Ahmed & Female Tutors"`)
- `whatsappNumber`: Country code ke saath sirf digits (e.g. `"923001234567"` ya `"447700900123"`)
- `contactEmail`: Apna email address
- `websiteUrl`: Live hone ke baad apna URL daal dein (same URL `robots.txt` aur `sitemap.xml` mein bhi replace karein)

## Step 2: Free Live Website Upload (Netlify Drop — 2 minutes)
1. [app.netlify.com/drop](https://app.netlify.com/drop) open karein (free account banaein).
2. Poora `noor-quran-academy` folder (ya unzip karke andar ki files) drag-and-drop kar dein.
3. Aapko free `https://...netlify.app` live link mil jayega.
4. **Trial Bookings:** Netlify dashboard mein **Forms → `quran-free-trial`** ke andar har parent ki booking automatically aati rahegi. **Notifications** mein apna email add kar dein taake har booking ka email alert aaye!

## Step 3: Google Par Rank Karein (SEO)
1. [search.google.com/search-console](https://search.google.com/search-console) par apni site add aur verify karein.
2. **Sitemaps** section mein `sitemap.xml` submit karein.
3. Is website mein pehle hi 5 UK/Europe pages shamil hain:
   - `london.html`
   - `birmingham.html`
   - `manchester.html`
   - `germany.html`
   - `france-netherlands.html`
   - `privacy.html` (UK & EU GDPR notice)

## Step 4: Rozana Students Lane Ka Formula
- TikTok / Instagram Reels / YouTube Shorts par hafte mein 3 chhoti **Tajweed correction** videos dalein (scripts aapke Teacher Hub app mein hain).
- Bio mein apna live booking link lagayein.
- UK/Europe Facebook & WhatsApp Muslim parent groups mein hafte mein 1–2 dafa politely post karein.
- Har happy parent ko referral discount offer karein (e.g. 1 month off jab woh kisi family ko refer karein).

---
### Included Files
- `index.html` — Main homepage (`EN / اردو / DE / FR`, `£ GBP / € EUR`, live time-zone slots, sibling discount, booking form)
- `london.html`, `birmingham.html`, `manchester.html`, `germany.html`, `france-netherlands.html` — Dedicated SEO landing pages
- `privacy.html` — UK & EU GDPR privacy notice
- `config.js` — Easy no-code settings
- `styles.css` & `app.js` — Responsive design & booking logic
- `assets/hero.jpg` — Hero photograph
- `robots.txt`, `sitemap.xml`, `netlify.toml` — SEO & Netlify hosting config
