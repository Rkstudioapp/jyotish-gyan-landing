import React from 'react';
import { SITE_CONFIG } from '../config.js';
import { BrandEmblem } from './Icons.jsx';
import { CTAButton } from './CTAButton.jsx';

export function Header({ onPurchaseClick }) {
  return (
    <>
      <div className="ad-topbar" role="region" aria-label="ઓફર માહિતી">
        <div className="container ad-topbar__inner">
          <span>
            {SITE_CONFIG.productName} • 184 પાનાની ગુજરાતી PDF + 10 બોનસ —{' '}
            <strong>માત્ર ₹{SITE_CONFIG.PRODUCT_PRICE}</strong>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#hero" className="brand-link" aria-label="જ્યોતિષ જ્ઞાન - હોમ">
            <BrandEmblem size={34} />
            <div className="brand-link__text">
              <span className="brand-link__name">{SITE_CONFIG.productName}</span>
              <span className="brand-link__store">{SITE_CONFIG.brandName}</span>
            </div>
          </a>

          <nav className="header-nav" aria-label="ઝડપી વિભાગો">
            <a href="#curriculum">અભ્યાસક્રમ</a>
            <a href="#inside">અંદરની ઝલક</a>
            <a href="#bonuses">10 બોનસ</a>
            <a href="#faq">પ્રશ્નો</a>
          </nav>

          <div className="header-action">
            <CTAButton
              label={`₹${SITE_CONFIG.PRODUCT_PRICE} – ખરીદો`}
              variant="gold"
              size="sm"
              onClick={onPurchaseClick}
            />
          </div>
        </div>
      </header>
    </>
  );
}
