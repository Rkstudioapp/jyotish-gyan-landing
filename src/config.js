/**
 * Central Configuration — Jyotish Gyan Landing Page (RK DIGITAL STORE)
 *
 * IMPORTANT:
 * - This project is completely independent from https://rkdigital.store/
 * - Deploy ONLY to https://jyotish.rkdigital.store/
 * - Update CHECKOUT_URL and META_PIXEL_ID here when ready.
 */

export const SITE_CONFIG = {
  brandName: 'RK DIGITAL STORE',
  productName: 'જ્યોતિષ જ્ઞાન',
  productSubtitle: 'શૂન્યથી જન્મકુંડળી વાંચતા શીખો',
  productDescription: 'પરાશરી વૈદિક જ્યોતિષનું સંપૂર્ણ માર્ગદર્શન.',
  subdomainUrl: 'https://jyotish.rkdigital.store/',

  // Pricing (INR)
  PRODUCT_PRICE: 199,
  CURRENCY_SYMBOL: '₹',
  CURRENCY_CODE: 'INR',

  /**
   * SuperProfile Checkout URL
   * Leave empty ('') until the SuperProfile payment page is live.
   * When empty, purchase buttons open a clean "payment pending" notice
   * instead of navigating to a broken or fake URL.
   * Example when ready: 'https://superprofile.bio/vp/your-product-slug'
   */
  CHECKOUT_URL: 'https://superprofile.bio/vp/જ્યોતિષ-જ્ઞાન-–-શૂન્યથી-જન્મકુંડળી-વાંચતા-શીખો',

  /**
   * Meta Pixel ID (Dedicated Pixel for jyotish.rkdigital.store)
   * Leave empty ('') until your real Pixel ID is ready.
   * Do NOT reuse or alter the root domain's Meta Pixel settings unintentionally.
   * Example when ready: '1234567890123456'
   */
  META_PIXEL_ID: '25669468292710275',

  /**
   * Contact placeholders — replace with verified store contact details before launch.
   */
  CONTACT_EMAIL: '',
  CONTACT_WHATSAPP_URL: '',

  /**
   * Testimonial display configuration.
   * Swap `useImageBanner` to false and populate `verifiedTestimonials`
   * in src/data/content.js once verified customer reviews are collected.
   */
  TESTIMONIAL_MODE: 'image-banner', // 'image-banner' | 'cards'

  /**
   * Relative image paths (served from public/images/)
   */
  IMAGES: {
    heroCover: './images/jyotish-hero.webp',
    interiorSpread: './images/jyotish-spread.webp',
    bonusBundle: './images/jyotish-10-bonuses.webp',
    caseStudies: './images/jyotish-case-studies.webp',
    testimonialBanner: './images/testimonial-banner.webp',
  },
};

export function isCheckoutReady() {
  const url = (SITE_CONFIG.CHECKOUT_URL || '').trim();
  return /^https?:\/\/.+/i.test(url) && !url.includes('YOUR_') && !url.includes('placeholder');
}

export function isPixelReady() {
  const id = String(SITE_CONFIG.META_PIXEL_ID || '').trim();
  return /^\d{8,20}$/.test(id);
}
