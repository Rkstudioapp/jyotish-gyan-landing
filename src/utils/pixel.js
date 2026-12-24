import { SITE_CONFIG, isPixelReady } from '../config.js';

/**
 * Meta Pixel Helper — Paid Meta (Facebook / Instagram) Ads Only
 *
 * Strict Tracking Rules:
 * 1. Initializes ONCE per page load (guards against React StrictMode double mounts).
 * 2. Fires `PageView` automatically when the landing page loads (only with a valid numeric Pixel ID).
 * 3. Fires `InitiateCheckout` ONLY when a visitor clicks a purchase CTA AND is redirected
 *    to a real, configured SuperProfile CHECKOUT_URL.
 * 4. Fires `Purchase` ONLY after verified successful payment (e.g. from a server-verified
 *    thank-you page / webhook callback) — NEVER on a button click!
 */

let pixelInitialized = false;

export function initMetaPixel() {
  if (typeof window === 'undefined') return;
  if (pixelInitialized || window.__jyotishPixelInitialized) return;
  if (!isPixelReady()) return;

  const pixelId = String(SITE_CONFIG.META_PIXEL_ID).trim();

  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');

  pixelInitialized = true;
  window.__jyotishPixelInitialized = true;
}

export function trackInitiateCheckout() {
  if (typeof window === 'undefined') return;
  if (!isPixelReady() || typeof window.fbq !== 'function') return;

  window.fbq('track', 'InitiateCheckout', {
    content_name: `${SITE_CONFIG.productName} - Gujarati PDF Ebook`,
    content_category: 'Ebook',
    value: SITE_CONFIG.PRODUCT_PRICE,
    currency: SITE_CONFIG.CURRENCY_CODE,
    num_items: 1,
  });
}

/**
 * DO NOT call this from any button click handler on the landing page.
 * Use ONLY on a verified post-payment confirmation page after confirming
 * the payment status with SuperProfile / your payment backend.
 */
export function trackVerifiedPurchase({ transactionId, verified = false } = {}) {
  if (!verified || typeof window === 'undefined') return;
  if (!isPixelReady() || typeof window.fbq !== 'function') return;

  const payload = {
    content_name: `${SITE_CONFIG.productName} - Gujarati PDF Ebook`,
    content_category: 'Ebook',
    value: SITE_CONFIG.PRODUCT_PRICE,
    currency: SITE_CONFIG.CURRENCY_CODE,
    num_items: 1,
  };

  if (transactionId) {
    window.fbq('track', 'Purchase', payload, { eventID: String(transactionId) });
    return;
  }

  window.fbq('track', 'Purchase', payload);
}
