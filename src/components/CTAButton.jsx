import React from 'react';
import { SITE_CONFIG } from '../config.js';
import { ArrowRightIcon } from './Icons.jsx';

/**
 * Reusable Purchase CTA Button
 * - All buttons across the page share identical behavior via `onPurchaseClick`.
 * - Never navigates to a broken/fake URL when checkout is pending.
 * - Fires Meta Pixel `InitiateCheckout` ONLY inside `onPurchaseClick` when a real URL is configured.
 */
export function CTAButton({
  label = `હવે ખરીદો – ${SITE_CONFIG.CURRENCY_SYMBOL}${SITE_CONFIG.PRODUCT_PRICE}`,
  variant = 'gold',
  size = 'lg',
  fullWidth = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cta-btn cta-btn--${variant} cta-btn--${size} ${fullWidth ? 'cta-btn--full' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowRightIcon />
    </button>
  );
}
