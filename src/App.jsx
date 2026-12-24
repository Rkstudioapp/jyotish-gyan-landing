import React, { useEffect, useState } from 'react';
import { SITE_CONFIG, isCheckoutReady } from './config.js';
import { initMetaPixel, trackInitiateCheckout } from './utils/pixel.js';
import {
  HERO_HIGHLIGHTS,
  TRUST_ITEMS,
  PROBLEMS,
  SOLUTION_STEPS,
  LEARNING_PARTS,
  BONUSES,
  AUDIENCE,
  OFFER_ITEMS,
  FAQS,
  VERIFIED_TESTIMONIALS,
} from './data/content.js';
import { Header } from './components/Header.jsx';
import { CTAButton } from './components/CTAButton.jsx';
import { StickyMobileBar } from './components/StickyMobileBar.jsx';
import {
  PaymentPendingModal,
  ImageLightboxModal,
  PolicyModal,
} from './components/Modals.jsx';
import {
  LotusDivider,
  BrandEmblem,
  FeatureIcon,
  CheckIcon,
  ZoomIcon,
} from './components/Icons.jsx';

export default function App() {
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [activePolicy, setActivePolicy] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const checkoutLive = isCheckoutReady();

  // Initialize Meta Pixel once if a valid real Pixel ID is configured
  useEffect(() => {
    initMetaPixel();
  }, []);

  // Subtle scroll-reveal respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Single unified handler for all purchase CTA buttons
  const handlePurchaseClick = () => {
    if (checkoutLive) {
      // Only fire InitiateCheckout when actually sending user to a live checkout URL
      trackInitiateCheckout();
      window.location.href = SITE_CONFIG.CHECKOUT_URL.trim();
      return;
    }
    // Checkout is pending — do NOT fire InitiateCheckout or send to a broken link
    setPaymentModalOpen(true);
  };

  const openLightbox = (src, alt, caption) => {
    setLightboxImage({ src, alt, caption });
  };

  return (
    <div className="page-wrapper">
      <Header onPurchaseClick={handlePurchaseClick} />

      <main>
        {/* ======================================================
            SECTION 1 – HERO
        ====================================================== */}
        <section id="hero" className="hero">
          <div className="hero-ornament" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__content">
              <div className="hero-badge">
                <span className="hero-badge__dot" aria-hidden="true" />
                <span>{SITE_CONFIG.brandName} • ગુજરાતી ડિજિટલ PDF ઈ-બુક</span>
              </div>

              <h1 className="hero__title">હવે શૂન્યથી શીખો જન્મકુંડળી વાંચવાની કળા!</h1>

              <p className="hero__subtitle">
                સરળ ગુજરાતી ભાષામાં પરાશરી વૈદિક જ્યોતિષનું સંપૂર્ણ માર્ગદર્શન.
              </p>

              <p className="hero__book-meta">
                <strong>‘{SITE_CONFIG.productName}’</strong> — {SITE_CONFIG.productSubtitle}. 184
                પાના, 40 પ્રકરણો, 8 અભ્યાસ ભાગ અને 3 પ્રેક્ટિકલ કુંડળી કેસ સ્ટડી સાથે.
              </p>

              <div className="hero__bonus-pill">
                <span className="hero__bonus-tag">+ 10 બોનસ</span>
                <span>સંપૂર્ણ ઈ-બુક સાથે 10 ઉપયોગી સંદર્ભ ગાઈડ્સ સામેલ</span>
              </div>

              <div className="hero__offer-box">
                <div className="hero__price-block">
                  <span className="hero__price-label">સંપૂર્ણ ઈ-બુક + 10 બોનસ</span>
                  <div className="hero__price">
                    <span className="hero__currency">{SITE_CONFIG.CURRENCY_SYMBOL}</span>
                    <span>{SITE_CONFIG.PRODUCT_PRICE}</span>
                  </div>
                </div>

                <div className="hero__cta-wrap">
                  <CTAButton
                    label={`હવે ખરીદો – માત્ર ${SITE_CONFIG.CURRENCY_SYMBOL}${SITE_CONFIG.PRODUCT_PRICE}`}
                    variant="gold"
                    size="lg"
                    onClick={handlePurchaseClick}
                  />
                  {!checkoutLive && (
                    <span className="pending-note">
                      નોંધ: SuperProfile ઓનલાઇન પેમેન્ટ લિંક સેટઅપના તબક્કામાં છે.
                    </span>
                  )}
                </div>
              </div>

              <div className="hero__stats" role="list" aria-label="ઈ-બુકની મુખ્ય વિગતો">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div className="hero-stat" key={item.label} role="listitem">
                    <strong>{item.label}</strong>
                    <span>{item.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero__media">
              <div className="cover-frame">
                <img
                  src={SITE_CONFIG.IMAGES.heroCover}
                  alt="જ્યોતિષ જ્ઞાન – શૂન્યથી જન્મકુંડળી વાંચતા શીખો 3D ઈ-બુક કવર, RK DIGITAL STORE"
                  width="1000"
                  height="1500"
                  fetchPriority="high"
                  decoding="async"
                  className="cover-frame__img"
                />
              </div>
              <p className="hero__media-caption">
                ગુજરાતી ડિજિટલ PDF ઈ-બુક • {SITE_CONFIG.brandName}
              </p>
            </div>
          </div>
        </section>

        {/* Factual Trust Strip (no fake scarcity or fabricated claims) */}
        <section className="trust-strip" aria-label="મુખ્ય ખાસિયતો અને વિશ્વસનીયતા">
          <div className="container trust-strip__grid">
            {TRUST_ITEMS.map((item) => (
              <div className="trust-item" key={item.title}>
                <CheckIcon />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================
            SECTION 2 – CUSTOMER PROBLEM
        ====================================================== */}
        <section id="problems" className="section section--cream">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">શરૂઆત કરતી વખતે થતી મૂંઝવણ</span>
              <h2 className="section-title">
                જ્યોતિષ શીખવા માંગો છો, પણ ક્યાંથી શરૂઆત કરવી તે સમજાતું નથી?
              </h2>
              <p className="section-desc">
                ઘણા ગુજરાતી વાચકોને વૈદિક જ્યોતિષમાં ઊંડો રસ હોય છે, પરંતુ વ્યવસ્થિત માર્ગદર્શનના અભાવે
                નીચેની સામાન્ય મુશ્કેલીઓનો સામનો કરવો પડે છે:
              </p>
              <LotusDivider />
            </div>

            <div className="problem-grid">
              {PROBLEMS.map((item, idx) => (
                <article className="problem-card reveal" key={item.id}>
                  <div className="problem-card__icon">
                    <FeatureIcon name={item.icon} />
                  </div>
                  <span className="problem-card__num">0{idx + 1}</span>
                  <h3 className="problem-card__title">{item.title}</h3>
                  <p className="problem-card__desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 3 – THE SOLUTION
        ====================================================== */}
        <section id="solution" className="section section--parchment">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">વ્યવસ્થિત ઉકેલ</span>
              <h2 className="section-title">
                એક જ પુસ્તકમાં શૂન્યથી પ્રેક્ટિકલ કુંડળી વાંચન સુધીની ક્રમબદ્ધ સફર
              </h2>
              <p className="section-desc">
                <strong>‘{SITE_CONFIG.productName}’</strong> તમને વિખરાયેલી માહિતીને બદલે 8 સ્પષ્ટ
                અભ્યાસ ભાગ અને 40 પ્રકરણો દ્વારા પગલું-દર-પગલું પરાશરી વૈદિક જ્યોતિષ શીખવે છે.
              </p>
              <LotusDivider />
            </div>

            <div className="solution-layout">
              <div className="solution-steps">
                {SOLUTION_STEPS.map((item) => (
                  <div className="solution-step reveal" key={item.step}>
                    <div className="solution-step__badge">{item.step}</div>
                    <div>
                      <h3 className="solution-step__title">{item.title}</h3>
                      <p className="solution-step__desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="solution-highlight reveal">
                <div className="solution-highlight__inner">
                  <span className="solution-highlight__eyebrow">‘જ્યોતિષ જ્ઞાન’ કેમ ઉપયોગી છે?</span>
                  <h3 className="solution-highlight__title">
                    સરળ ગુજરાતી ભાષા + સંદર્ભ ગાઈડ્સ + પ્રેક્ટિસ
                  </h3>
                  <ul className="solution-checklist">
                    <li>
                      <CheckIcon />
                      <span>184 પાનાની સુવ્યવસ્થિત ગુજરાતી PDF ઈ-બુક</span>
                    </li>
                    <li>
                      <CheckIcon />
                      <span>પાયાના સિદ્ધાંતોથી D1, D9, D10 સુધીની સમજ</span>
                    </li>
                    <li>
                      <CheckIcon />
                      <span>27 નક્ષત્રો અને વિંશોતરી દશાનો સરળ અભ્યાસ</span>
                    </li>
                    <li>
                      <CheckIcon />
                      <span>3 કાલ્પનિક કેસ સ્ટડી અને 30 અભ્યાસ પ્રશ્નો-ઉત્તર</span>
                    </li>
                    <li>
                      <CheckIcon />
                      <span>ગુજરાતી–English શબ્દકોશ અને 10 બોનસ</span>
                    </li>
                  </ul>
                  <CTAButton
                    label={`માત્ર ₹${SITE_CONFIG.PRODUCT_PRICE}માં મેળવો`}
                    variant="gold"
                    size="md"
                    fullWidth
                    onClick={handlePurchaseClick}
                  />
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 4 – WHAT YOU WILL LEARN (8 Parts, 40 Chapters)
        ====================================================== */}
        <section id="curriculum" className="section section--maroon">
          <div className="container">
            <div className="section-head section-head--light reveal">
              <span className="section-eyebrow section-eyebrow--gold">અભ્યાસક્રમની વિગત</span>
              <h2 className="section-title section-title--light">તમે આ ઈ-બુકમાં શું શીખશો?</h2>
              <p className="section-desc section-desc--light">
                કુલ <strong>8 અભ્યાસ ભાગ</strong> • <strong>40 પ્રકરણો</strong> •{' '}
                <strong>184 પાના</strong> — મૂળભૂત પાયો, રાશિ, ગ્રહ, ભાવ, નક્ષત્ર, દશા,
                વર્ગકુંડળી અને પ્રેક્ટિકલ કેસ સ્ટડીનું સંપૂર્ણ માળખું.
              </p>
              <LotusDivider className="lotus-divider--light" />
            </div>

            <div className="curriculum-grid">
              {LEARNING_PARTS.map((item) => (
                <article className="part-card reveal" key={item.part}>
                  <div className="part-card__top">
                    <span className="part-card__badge">{item.part}</span>
                    <span className="part-card__chapters">{item.chapters}</span>
                  </div>
                  <h3 className="part-card__title">{item.title}</h3>
                  <ul className="part-card__list">
                    {item.topics.map((topic, idx) => (
                      <li key={idx}>{topic}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="section-cta-center reveal">
              <CTAButton
                label={`સંપૂર્ણ 40 પ્રકરણો મેળવો – માત્ર ₹${SITE_CONFIG.PRODUCT_PRICE}`}
                variant="gold"
                size="lg"
                onClick={handlePurchaseClick}
              />
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 5 – INSIDE THE EBOOK
        ====================================================== */}
        <section id="inside" className="section section--cream">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">અંદરની ઝલક</span>
              <h2 className="section-title">ઈ-બુકના અંદરના પાના કેવા દેખાય છે?</h2>
              <p className="section-desc">
                સ્પષ્ટ ગુજરાતી ફોન્ટ, આકર્ષક ચાર્ટ્સ, સરળ બુલેટ પોઇન્ટ્સ અને વ્યવસ્થિત લેઆઉટ જેથી
                વાંચવામાં અને સમજવામાં સરળતા રહે.
              </p>
              <LotusDivider />
            </div>

            <div className="preview-showcase reveal">
              <button
                type="button"
                className="preview-frame"
                onClick={() =>
                  openLightbox(
                    SITE_CONFIG.IMAGES.interiorSpread,
                    'જ્યોતિષ જ્ઞાન ગુજરાતી ઈ-બુક અંદરના પાનાનું પ્રીવ્યૂ - ભાગ 1, રાશિ ચક્ર અને કુંડળી વાંચન ચેકલિસ્ટ',
                    'જ્યોતિષ જ્ઞાન ઈ-બુકની અંદરની ઝલક: ભાગ 1 (જ્યોતિષ એટલે શું?), 12 રાશિ ચક્ર અને ડિગ્રી, તથા બોનસ 6 કુંડળી વાંચન ચેકલિસ્ટ.'
                  )
                }
                aria-label="ઈ-બુકના અંદરના પાનાની છબી મોટી કરીને જુઓ"
              >
                <img
                  src={SITE_CONFIG.IMAGES.interiorSpread}
                  alt="જ્યોતિષ જ્ઞાન ગુજરાતી ઈ-બુક અંદરના પાનાનું પ્રીવ્યૂ - ભાગ 1, રાશિ ચક્ર અને ડિગ્રી, બોનસ 6 કુંડળી વાંચન ચેકલિસ્ટ"
                  width="1440"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  className="preview-frame__img"
                />
                <span className="preview-frame__zoom">
                  <ZoomIcon />
                  <span>મોટું કરીને જુઓ</span>
                </span>
              </button>

              <div className="preview-highlights">
                <div className="preview-pill">
                  <strong>ભાગ 1 • પાનું 06</strong>
                  <span>‘જ્યોતિષ એટલે શું?’ — સરળ અને સ્પષ્ટ શરૂઆત</span>
                </div>
                <div className="preview-pill">
                  <strong>રાશિ ચક્ર • પાનું 18</strong>
                  <span>12 રાશિઓ અને 360° ડિગ્રી (અંશ)નું દૃશ્ય ચક્ર</span>
                </div>
                <div className="preview-pill">
                  <strong>બોનસ 6 • ચેકલિસ્ટ</strong>
                  <span>કુંડળી વાંચન માટે સ્ટેપ-બાય-સ્ટેપ તપાસ યાદી</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 6 – 10 BONUS RESOURCES
        ====================================================== */}
        <section id="bonuses" className="section section--parchment">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">અભ્યાસને સરળ બનાવતા વધારાના સંસાધનો</span>
              <h2 className="section-title">ઈ-બુક સાથે મળતા 10 બોનસ સંસાધનો</h2>
              <p className="section-desc">
                ₹{SITE_CONFIG.PRODUCT_PRICE} ની મુખ્ય ઈ-બુક સાથે તમને નીચેની તમામ 10 ઉપયોગી સંદર્ભ
                ગાઈડ્સ અને પ્રેક્ટિસ સામગ્રી મળે છે:
              </p>
              <LotusDivider />
            </div>

            <div className="bonus-bundle-wrap reveal">
              <button
                type="button"
                className="preview-frame preview-frame--gold"
                onClick={() =>
                  openLightbox(
                    SITE_CONFIG.IMAGES.bonusBundle,
                    'જ્યોતિષ જ્ઞાન મુખ્ય ઈ-બુક અને 10 બોનસ સંસાધનોનું બંડલ',
                    'જ્યોતિષ જ્ઞાન મુખ્ય ગુજરાતી ઈ-બુક અને તમામ 10 બોનસ સંદર્ભ ગાઈડ્સ (RK DIGITAL STORE).'
                  )
                }
                aria-label="10 બોનસ બંડલની છબી મોટી કરીને જુઓ"
              >
                <img
                  src={SITE_CONFIG.IMAGES.bonusBundle}
                  alt="જ્યોતિષ જ્ઞાન મુખ્ય ઈ-બુક અને 10 બોનસ સંદર્ભ ગાઈડ્સનું સંપૂર્ણ બંડલ"
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  className="preview-frame__img"
                />
                <span className="preview-frame__zoom">
                  <ZoomIcon />
                  <span>બંડલ ઝૂમ કરો</span>
                </span>
              </button>
            </div>

            <div className="bonus-grid">
              {BONUSES.map((bonus) => (
                <article className="bonus-card reveal" key={bonus.number}>
                  <span className="bonus-card__badge">{bonus.number}</span>
                  <h3 className="bonus-card__title">{bonus.title}</h3>
                  <p className="bonus-card__desc">{bonus.desc}</p>
                </article>
              ))}
            </div>

            <div className="section-cta-center reveal">
              <CTAButton
                label={`ઈ-બુક + 10 બોનસ મેળવો – માત્ર ₹${SITE_CONFIG.PRODUCT_PRICE}`}
                variant="maroon"
                size="lg"
                onClick={handlePurchaseClick}
              />
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 7 – PRACTICAL CASE STUDIES
        ====================================================== */}
        <section id="case-studies" className="section section--cream">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">પ્રેક્ટિકલ અભ્યાસ</span>
              <h2 className="section-title">3 કાલ્પનિક પ્રેક્ટિકલ કુંડળી કેસ સ્ટડી</h2>
              <p className="section-desc">
                માત્ર થિયરી વાંચવાથી કુંડળી વાંચતા આવડતું નથી. તેથી આ ઈ-બુકમાં અભ્યાસ માટે{' '}
                <strong>ત્રણ કાલ્પનિક પ્રેક્ટિકલ કુંડળી કેસ સ્ટડી</strong> સામેલ છે — જેમાં પ્રશ્નો
                અને નમૂના ઉત્તર દ્વારા તમે જાતે પ્રેક્ટિસ કરી શકો છો.
              </p>
              <LotusDivider />
            </div>

            <div className="case-layout">
              <div className="case-media reveal">
                <button
                  type="button"
                  className="preview-frame"
                  onClick={() =>
                    openLightbox(
                      SITE_CONFIG.IMAGES.caseStudies,
                      '3 પ્રેક્ટિકલ કુંડળી કેસ સ્ટડીનું પ્રીવ્યૂ - કેસ સ્ટડી 1, 2 અને 3, D1, D9 અને દશા ક્રમ',
                      'અભ્યાસ માટેના 3 કાલ્પનિક પ્રેક્ટિકલ કુંડળી કેસ સ્ટડીનું પ્રીવ્યૂ (D1, D9 અને દશા ક્રમ ઉદાહરણ સાથે).'
                    )
                  }
                  aria-label="કેસ સ્ટડી પ્રીવ્યૂ મોટું કરીને જુઓ"
                >
                  <img
                    src={SITE_CONFIG.IMAGES.caseStudies}
                    alt="જ્યોતિષ જ્ઞાન 3 પ્રેક્ટિકલ કુંડળી કેસ સ્ટડી પ્રીવ્યૂ – કેસ સ્ટડી 1, 2 અને 3 સાથે D1, D9 અને દશા ક્રમ"
                    width="1440"
                    height="810"
                    loading="lazy"
                    decoding="async"
                    className="preview-frame__img"
                  />
                  <span className="preview-frame__zoom">
                    <ZoomIcon />
                    <span>મોટું કરીને જુઓ</span>
                  </span>
                </button>
              </div>

              <div className="case-points reveal">
                <div className="case-point">
                  <span className="case-point__num">1</span>
                  <div>
                    <h3>કાલ્પનિક અભ્યાસ કુંડળીઓ</h3>
                    <p>
                      કોઈ વ્યક્તિના અંગત ડેટા વિના, શીખવા માટે ખાસ તૈયાર કરેલા ત્રણ કાલ્પનિક
                      ઉદાહરણો દ્વારા કુંડળી વાંચવાની પદ્ધતિ સમજાવવામાં આવી છે.
                    </p>
                  </div>
                </div>
                <div className="case-point">
                  <span className="case-point__num">2</span>
                  <div>
                    <h3>D1, D9 અને દશા ક્રમનો અભ્યાસ</h3>
                    <p>
                      જન્મકુંડળી (D1), નવાંશ (D9) અને દશા ક્રમના ઉદાહરણોને એકસાથે કેવી રીતે જોવા તે
                      સરળતાથી સમજી શકાય છે.
                    </p>
                  </div>
                </div>
                <div className="case-point">
                  <span className="case-point__num">3</span>
                  <div>
                    <h3>અભ્યાસ પ્રશ્નો અને નમૂના ઉત્તર</h3>
                    <p>
                      દરેક કેસ સ્ટડી સાથે પ્રશ્નો અને નમૂના ઉત્તર આપવામાં આવ્યા છે, જેથી તમે તમારી
                      સમજણ જાતે ચકાસી શકો.
                    </p>
                  </div>
                </div>
                <p className="case-disclaimer-note">
                  નોંધ: આ ત્રણેય કેસ સ્ટડી માત્ર શૈક્ષણિક પ્રેક્ટિસ માટેના કાલ્પનિક ઉદાહરણો છે.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 8 – WHO SHOULD READ THIS BOOK?
        ====================================================== */}
        <section id="audience" className="section section--parchment">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">કોના માટે ઉપયોગી?</span>
              <h2 className="section-title">આ ઈ-બુક કોણે વાંચવી જોઈએ?</h2>
              <LotusDivider />
            </div>

            <div className="audience-grid">
              {AUDIENCE.map((item) => (
                <article className="audience-card reveal" key={item.title}>
                  <div className="audience-card__icon">
                    <FeatureIcon name={item.icon} />
                  </div>
                  <h3 className="audience-card__title">{item.title}</h3>
                  <p className="audience-card__desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 9 – TESTIMONIALS
            (Uses supplied visual ONLY — zero invented extra reviews)
        ====================================================== */}
        <section id="testimonials" className="section section--cream">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">વાચકોના પ્રતિભાવ</span>
              <h2 className="section-title">અમારા વાચકોના પ્રતિભાવ</h2>
              <LotusDivider />
            </div>

            {SITE_CONFIG.TESTIMONIAL_MODE === 'cards' && VERIFIED_TESTIMONIALS.length > 0 ? (
              <div className="testimonial-cards-grid reveal">
                {VERIFIED_TESTIMONIALS.map((review, idx) => (
                  <article className="testimonial-card" key={idx}>
                    <p className="testimonial-card__quote">“{review.quote}”</p>
                    <div className="testimonial-card__author">
                      <strong>{review.name}</strong>
                      {review.city && <span>{review.city}</span>}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="testimonial-banner-wrap reveal">
                <img
                  src={SITE_CONFIG.IMAGES.testimonialBanner}
                  alt="જ્યોતિષ જ્ઞાન ગુજરાતી ઈ-બુક વાચકોના પ્રતિભાવ બેનર"
                  width="1440"
                  height="480"
                  loading="lazy"
                  decoding="async"
                  className="testimonial-banner__img"
                />
              </div>
            )}
          </div>
        </section>

        {/* ======================================================
            SECTION 10 – PRICE AND OFFER
        ====================================================== */}
        <section id="offer" className="section section--maroon-deep">
          <div className="container">
            <div className="offer-card reveal">
              <div className="offer-card__visual">
                <img
                  src={SITE_CONFIG.IMAGES.heroCover}
                  alt="જ્યોતિષ જ્ઞાન ગુજરાતી PDF ઈ-બુક"
                  width="1000"
                  height="1500"
                  loading="lazy"
                  decoding="async"
                  className="offer-card__cover"
                />
              </div>

              <div className="offer-card__content">
                <span className="offer-card__eyebrow">{SITE_CONFIG.brandName} • ડિજિટલ PDF</span>
                <h2 className="offer-card__title">
                  સંપૂર્ણ ઈ-બુક અને 10 બોનસ માત્ર ₹{SITE_CONFIG.PRODUCT_PRICE}
                </h2>
                <p className="offer-card__subtitle">
                  {SITE_CONFIG.productName} — {SITE_CONFIG.productSubtitle}
                </p>

                <ul className="offer-list">
                  {OFFER_ITEMS.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="offer-price-row">
                  <div className="offer-price-display">
                    <span className="offer-price-label">કુલ કિંમત</span>
                    <span className="offer-price-amount">
                      {SITE_CONFIG.CURRENCY_SYMBOL}
                      {SITE_CONFIG.PRODUCT_PRICE}
                    </span>
                  </div>
                  <div className="offer-format-note">
                    <strong>ગુજરાતી PDF</strong>
                    <span>ડિજિટલ ઈ-બુક</span>
                  </div>
                </div>

                <CTAButton
                  label={`હવે ખરીદો – માત્ર ₹${SITE_CONFIG.PRODUCT_PRICE}`}
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={handlePurchaseClick}
                />

                {!checkoutLive && (
                  <p className="offer-pending-msg">
                    પેમેન્ટ ઇન્ટિગ્રેશન બાકી છે: SuperProfile ચેકઆઉટ લિંક તૈયાર થતાં જ આ બટન સીધું
                    સુરક્ષિત ચુકવણી પેજ પર લઈ જશે.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 11 – FAQ
        ====================================================== */}
        <section id="faq" className="section section--cream">
          <div className="container container--narrow">
            <div className="section-head reveal">
              <span className="section-eyebrow">વારંવાર પૂછાતા પ્રશ્નો</span>
              <h2 className="section-title">તમારા પ્રશ્નોના સ્પષ્ટ જવાબો</h2>
              <LotusDivider />
            </div>

            <div className="faq-list reveal">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      className="faq-panel"
                      role="region"
                      hidden={!isOpen}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            SECTION 12 – FINAL CTA AND FOOTER
        ====================================================== */}
        <section id="final-cta" className="section section--final">
          <div className="container container--narrow reveal">
            <span className="section-eyebrow section-eyebrow--gold">
              પરાશરી વૈદિક જ્યોતિષનો વ્યવસ્થિત અભ્યાસ
            </span>
            <h2 className="final-cta__title">{SITE_CONFIG.productName}</h2>
            <p className="final-cta__subtitle">
              {SITE_CONFIG.productSubtitle} • 184 પાનાની ગુજરાતી PDF ઈ-બુક + 10 બોનસ સંસાધનો
            </p>
            <div className="final-cta__price">
              માત્ર <strong>₹{SITE_CONFIG.PRODUCT_PRICE}</strong>
            </div>
            <CTAButton
              label={`હવે ખરીદો – ₹${SITE_CONFIG.PRODUCT_PRICE}`}
              variant="gold"
              size="lg"
              onClick={handlePurchaseClick}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="footer-brand">
            <BrandEmblem size={38} />
            <div>
              <strong>{SITE_CONFIG.brandName}</strong>
              <span>{SITE_CONFIG.productName} — ગુજરાતી ડિજિટલ PDF ઈ-બુક</span>
            </div>
          </div>

          <nav className="footer-links" aria-label="કાનૂની અને સંપર્ક લિંક્સ">
            <button type="button" onClick={() => setActivePolicy('contact')}>
              સંપર્ક (Contact)
            </button>
            <button type="button" onClick={() => setActivePolicy('privacy')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => setActivePolicy('terms')}>
              Terms &amp; Conditions
            </button>
            <button type="button" onClick={() => setActivePolicy('disclaimer')}>
              Disclaimer
            </button>
          </nav>

          <p className="footer-disclaimer">
            અસ્વીકરણ: આ ઈ-બુક માત્ર શૈક્ષણિક અને જ્યોતિષ અભ્યાસ માટે છે. આ કોઈપણ તબીબી, કાનૂની કે
            નાણાકીય સલાહનો વિકલ્પ નથી.
          </p>

          <p className="footer-copy">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. સર્વાધિકાર સુરક્ષિત.
          </p>
        </div>
      </footer>

      <StickyMobileBar onPurchaseClick={handlePurchaseClick} />

      <PaymentPendingModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
      />
      <ImageLightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
