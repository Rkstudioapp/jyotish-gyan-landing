# જ્યોતિષ જ્ઞાન (Jyotish Gyan) – Paid Ads Landing Page

Lightweight, mobile-first Gujarati ebook sales landing page built exclusively for **paid Meta (Facebook & Instagram) advertising** for **RK DIGITAL STORE**.

- **Target Subdomain:** `https://jyotish.rkdigital.store/`
- **Separate Repository Name:** `jyotish-gyan-landing`
- **No SEO Bloat:** No `robots.txt` / `sitemap.xml` / JSON-LD / keyword stuffing. `index.html` uses `noindex, nofollow`.
- **Isolation Rule:** Completely independent from the live `https://rkdigital.store/` (Vastu Samadhan) website, GitHub repo, DNS, and Pixel. Never deploy to the root domain's `public_html`.

---

## Conversion & Speed Priorities
- Slim top ₹199 offer bar + tight mobile-first Hero (₹199 offer & CTA clearly visible immediately).
- Factual Trust Strip below Hero (zero fake countdowns, fake popups, or fabricated reviews).
- Only the **5 active WebP images** shipped in `public/images/` (~833 KB total; originals preserved untouched in `assets/image/`).
- Click-to-zoom lightbox previews for Interior Spread, 10 Bonus Bundle, and 3 Fictional Case Studies.
- Sticky mobile bottom purchase bar for effortless thumb-tap checkout.

---

## Central Config (`src/config.js`)

1. **SuperProfile Checkout URL (Pending)**
   ```js
   CHECKOUT_URL: 'https://superprofile.bio/vp/your-product-slug',
   ```
   - Every CTA across the page routes through this single URL.
   - When empty, CTAs open a clean "Payment Pending" modal and do **not** redirect or fire `InitiateCheckout`.

2. **Dedicated Meta Pixel ID (Pending)**
   ```js
   META_PIXEL_ID: '1234567890123456',
   ```
   - `PageView`: Fires **once** when the landing page loads (only when valid numeric Pixel ID is set).
   - `InitiateCheckout`: Fires **only** when a visitor clicks a purchase CTA and is redirected to a live `CHECKOUT_URL`.
   - `Purchase`: **Never** fires on button click. Use `trackVerifiedPurchase({ transactionId, verified: true })` from `src/utils/pixel.js` **only** after verified payment confirmation (e.g., SuperProfile webhook / verified thank-you workflow).

3. **Contact & Testimonials**
   - Update `CONTACT_EMAIL` / `CONTACT_WHATSAPP_URL` in `src/config.js`.
   - Section 9 displays the supplied `testimonial-banner.webp`. Switch `TESTIMONIAL_MODE: 'cards'` and populate `VERIFIED_TESTIMONIALS` in `src/data/content.js` once verified reviews are collected.

---

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run build    # Build lightweight production bundle in dist/
npm run preview  # Preview dist/ locally
```

---

## GitHub Push (Separate Repo Only)

Do **not** push to the existing `rkdigital.store` repository. Confirm the new repo URL first:

```bash
git init
git add .
git commit -m "Initial commit: Jyotish Gyan paid-ads landing page"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/jyotish-gyan-landing.git
git push -u origin main
```

---

## Hostinger Deployment (`https://jyotish.rkdigital.store/`)

Upload **only the contents of `dist/`** to the new subdomain's dedicated document root (never root `public_html/`). Enable SSL (HTTPS).
