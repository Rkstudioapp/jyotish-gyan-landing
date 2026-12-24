import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config.js';
import { CTAButton } from './CTAButton.jsx';

export function StickyMobileBar({ onPurchaseClick }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 520;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 180;
      setVisible(scrolled && !nearBottom);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="sticky-mobile-bar" role="region" aria-label="ઝડપી ખરીદી">
      <div className="sticky-mobile-bar__info">
        <span className="sticky-mobile-bar__label">{SITE_CONFIG.productName} • 10 બોનસ</span>
        <strong className="sticky-mobile-bar__price">
          {SITE_CONFIG.CURRENCY_SYMBOL}
          {SITE_CONFIG.PRODUCT_PRICE}
        </strong>
      </div>
      <CTAButton label="હવે ખરીદો" variant="gold" size="sm" onClick={onPurchaseClick} />
    </div>
  );
}
