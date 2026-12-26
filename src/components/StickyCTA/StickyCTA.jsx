import "./StickyCTA.css";

const WHATSAPP = "https://wa.me/916397581978?text=Hi%2C%20I'd%20like%20to%20know%20more%20about%20your%20services.";
const PHONE    = "tel:+916397581978";

export default function StickyCTA() {
  return (
    <div className="sticky-cta-wrap">
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="sticky-cta sticky-cta--wa" title="Chat on WhatsApp">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <use href="/icons.svg#icon-whatsapp" />
        </svg>
      </a>
      <a href={PHONE} className="sticky-cta sticky-cta--phone" title="Call Us">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <use href="/icons.svg#icon-phone" />
        </svg>
      </a>
    </div>
  );
}