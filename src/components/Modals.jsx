import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../config.js';

function useEscapeClose(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);
}

export function PaymentPendingModal({ isOpen, onClose }) {
  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="બંધ કરો">
          ×
        </button>

        <div className="modal-badge">પેમેન્ટ ઇન્ટિગ્રેશન બાકી છે</div>
        <h3 id="payment-modal-title" className="modal-title">
          ઓનલાઇન ચેકઆઉટ ટૂંક સમયમાં શરૂ થશે
        </h3>
        <p className="modal-text">
          ‘<strong>{SITE_CONFIG.productName}</strong>’ ({SITE_CONFIG.CURRENCY_SYMBOL}
          {SITE_CONFIG.PRODUCT_PRICE}) માટેનું SuperProfile પેમેન્ટ પેજ હાલમાં સેટઅપના તબક્કામાં છે.
          ચુકવણી લિંક લાઈવ થતાં જ અહીંથી સીધું સુરક્ષિત ચેકઆઉટ ઉપલબ્ધ થશે.
        </p>

        <div className="modal-summary">
          <div>
            <span>ઉત્પાદન</span>
            <strong>{SITE_CONFIG.productName} (184 પાનાની PDF + 10 બોનસ)</strong>
          </div>
          <div>
            <span>કિંમત</span>
            <strong>
              {SITE_CONFIG.CURRENCY_SYMBOL}
              {SITE_CONFIG.PRODUCT_PRICE}
            </strong>
          </div>
        </div>

        <p className="modal-note">
          નોંધ: કોઈ ખોટી કે તૂટેલી લિંક પર રીડાયરેક્ટ કરવામાં આવતું નથી. ચેકઆઉટ URL{' '}
          <code>src/config.js</code> માં ઉમેરતા જ તમામ બટનો કાર્યરત થઈ જશે.
        </p>

        <button type="button" className="cta-btn cta-btn--maroon cta-btn--md cta-btn--full" onClick={onClose}>
          સમજી ગયું, પાછા જાઓ
        </button>
      </div>
    </div>
  );
}

export function ImageLightboxModal({ image, onClose }) {
  useEscapeClose(Boolean(image), onClose);
  if (!image) return null;

  return (
    <div
      className="modal-backdrop modal-backdrop--dark"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="lightbox-close" onClick={onClose} aria-label="ઝૂમ બંધ કરો">
          ×
        </button>
        <img src={image.src} alt={image.alt} className="lightbox-img" />
        {image.caption && <p className="lightbox-caption">{image.caption}</p>}
      </div>
    </div>
  );
}

const POLICY_CONTENT = {
  privacy: {
    title: 'ગોપનીયતા નીતિ (Privacy Policy)',
    paragraphs: [
      'RK DIGITAL STORE (jyotish.rkdigital.store) તમારા વ્યક્તિગત ડેટાની ગોપનીયતાનું સન્માન કરે છે. આ લેન્ડિંગ પેજ હાલમાં માહિતી અને પ્રોડક્ટ પ્રીવ્યૂ માટે છે.',
      'ઓનલાઇન પેમેન્ટ અને ડિલિવરી પ્રક્રિયા શરૂ થયા બાદ, માત્ર ઓર્ડર પૂર્ણ કરવા અને ડિજિટલ PDF ડિલિવરી માટે જરૂરી વિગતો (જેમ કે નામ અને ઈમેઈલ/મોબાઇલ નંબર) સુરક્ષિત પેમેન્ટ ગેટવે દ્વારા એકત્રિત કરવામાં આવશે.',
      'જો વેબસાઇટ પર Meta Pixel સક્રિય કરવામાં આવે, તો તે જાહેરાત પ્રદર્શન અને પેજ વિઝિટ માપવા માટે કૂકીઝ/ઈવેન્ટ્સ (જેમ કે PageView, InitiateCheckout) નો ઉપયોગ કરી શકે છે.',
      'અમે તમારી વ્યક્તિગત માહિતી કોઈપણ અનધિકૃત તૃતીય પક્ષને વેચતા નથી.',
    ],
  },
  terms: {
    title: 'નિયમો અને શરતો (Terms & Conditions)',
    paragraphs: [
      '‘જ્યોતિષ જ્ઞાન’ એ RK DIGITAL STORE દ્વારા રજૂ કરાયેલ ડિજિટલ PDF ઈ-બુક (184 પાના, 40 પ્રકરણો, 8 ભાગ અને 10 બોનસ સંસાધનો) છે.',
      'આ ઈ-બુક માત્ર વ્યક્તિગત શૈક્ષણિક અભ્યાસ માટે છે. RK DIGITAL STORE ની પૂર્વ પરવાનગી વિના આ PDF ની નકલ કરવી, પુનઃવિતરણ કરવું કે વ્યાવસાયિક વેચાણ કરવું પ્રતિબંધિત છે.',
      'આ એક ડિજિટલ પ્રોડક્ટ છે; કોઈ ભૌતિક/પ્રિન્ટેડ પુસ્તક મોકલવામાં આવતું નથી. કિંમત ₹199 (INR) છે.',
      'પેમેન્ટ ગેટવે અને ચોક્કસ ડિલિવરી/સપોર્ટ શરતો SuperProfile ચેકઆઉટ પેજ લાઈવ થતાં સ્પષ્ટપણે અપડેટ કરવામાં આવશે.',
    ],
  },
  disclaimer: {
    title: 'અસ્વીકરણ (Disclaimer)',
    paragraphs: [
      '‘જ્યોતિષ જ્ઞાન’ ઈ-બુક માત્ર પરાશરી વૈદિક જ્યોતિષના શૈક્ષણિક અને અભ્યાસના હેતુ માટે તૈયાર કરવામાં આવી છે.',
      'આ ઈ-બુકમાં આપવામાં આવેલા ત્રણ પ્રેક્ટિકલ કુંડળી કેસ સ્ટડી અભ્યાસ માટેના કાલ્પનિક ઉદાહરણો છે.',
      'જ્યોતિષ શાસ્ત્રના આધારે કોઈપણ પ્રકારના ભવિષ્યના ચોક્કસ પરિણામો, લાભ કે જીવન-પરિવર્તનની ખાતરી આપવામાં આવતી નથી.',
      'આ સામગ્રી કોઈપણ તબીબી, કાનૂની, નાણાકીય અથવા વ્યાવસાયિક સલાહનો વિકલ્પ નથી. મહત્વના નિર્ણયો માટે હંમેશા સંબંધિત પ્રમાણિત નિષ્ણાતની સલાહ લો.',
    ],
  },
  contact: {
    title: 'સંપર્ક કરો (Contact)',
    paragraphs: [
      'RK DIGITAL STORE — ‘જ્યોતિષ જ્ઞાન’ સબડોમેન: jyotish.rkdigital.store',
      SITE_CONFIG.CONTACT_EMAIL
        ? `ઈમેઈલ સપોર્ટ: ${SITE_CONFIG.CONTACT_EMAIL}`
        : 'સંપર્ક ઈમેઈલ / WhatsApp લિંક હાલમાં પ્લેસહોલ્ડર છે. લોન્ચ પહેલાં src/config.js માં તમારા ચકાસાયેલ સંપર્કની વિગતો ઉમેરવાની રહેશે.',
      'નોંધ: આ પેજ સ્વતંત્ર છે અને મુખ્ય વેબસાઇટ rkdigital.store થી અલગ રીતે સંચાલિત થાય છે.',
    ],
  },
};

export function PolicyModal({ policyKey, onClose }) {
  useEscapeClose(Boolean(policyKey), onClose);
  if (!policyKey || !POLICY_CONTENT[policyKey]) return null;
  const content = POLICY_CONTENT[policyKey];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="બંધ કરો">
          ×
        </button>
        <h3 id="policy-modal-title" className="modal-title">
          {content.title}
        </h3>
        <div className="policy-body">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <button type="button" className="cta-btn cta-btn--maroon cta-btn--sm cta-btn--full" onClick={onClose}>
          બંધ કરો
        </button>
      </div>
    </div>
  );
}
