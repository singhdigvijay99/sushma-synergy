import "./Contact.css";

const PHONE      = "+91 6397581978";
const PHONE_HREF = "tel:+916397581978";
const WHATSAPP   = "https://wa.me/916397581978";
const ADDRESS    = "SIDCUL Industrial Area, Haridwar, Uttarakhand — 249403";

/* SVG icon helper using global icons.svg sprite */
function Icon({ id, size = 20 }) {
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`/icons.svg#${id}`} />
    </svg>
  );
}

export default function Contact() {
  return (
    <div className="cp-page">

      {/* HERO */}
      <section className="cp-hero">
        <span className="cp-hero-tag">GET IN TOUCH</span>
        <h1>Let's Build Something <span>Together</span></h1>
        <p>Reach out directly — we're one call away from getting started.</p>
      </section>

      {/* MAIN */}
      <section className="cp-body">

        {/* LEFT – CONTACT DETAILS */}
        <div className="cp-details">

          <div className="cp-card cp-card--phone">
            <div className="cp-card-icon">
              <Icon id="icon-phone" size={24} />
            </div>
            <div>
              <p className="cp-card-label">Call Us Directly</p>
              <a href={PHONE_HREF} className="cp-card-value">{PHONE}</a>
              <p className="cp-card-hint">Mon – Sat · 9 AM – 7 PM IST</p>
            </div>
          </div>

          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="cp-whatsapp-cta">
            <Icon id="icon-whatsapp" size={24} />
            Chat on WhatsApp
          </a>

          <div className="cp-card cp-card--address">
            <div className="cp-card-icon">
              <Icon id="icon-location" size={24} />
            </div>
            <div>
              <p className="cp-card-label">Our Location</p>
              <p className="cp-card-value cp-card-value--addr">{ADDRESS}</p>
            </div>
          </div>

          <div className="cp-card cp-card--email">
            <div className="cp-card-icon">
              <Icon id="icon-email" size={24} />
            </div>
            <div>
              <p className="cp-card-label">Email</p>
              <a href="mailto:priya.sushma.synergy@gmail.com" className="cp-card-value cp-card-value--sm">
                priya.sushma.synergy@gmail.com
              </a>
            </div>
          </div>

          {/* QUICK CALL BUTTON */}
          <a href={PHONE_HREF} className="cp-call-now-btn">
            <Icon id="icon-phone" size={20} />
            &nbsp;Call Now — {PHONE}
          </a>

        </div>

        {/* RIGHT – MAP */}
        <div className="cp-map-wrap">
          <iframe
            title="SushMa Synergy Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3457.6!2d78.1322!3d29.9457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390948a0a7a7a7a7%3A0x1234567890abcdef!2sSIDCUL%20Industrial%20Area%2C%20Haridwar%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1699999999999"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="cp-map-label">
            <Icon id="icon-location" size={16} />
            <span>SIDCUL Industrial Area, Haridwar</span>
          </div>
        </div>

      </section>

      {/* BOTTOM CTA STRIP */}
      <section className="cp-bottom-strip">
        <h2>Ready to Discuss Your Requirement?</h2>
        <p>Call us or drop a message on WhatsApp — we respond fast.</p>
        <div className="cp-strip-actions">
          <a href={PHONE_HREF} className="cp-strip-btn cp-strip-btn--primary">
            <Icon id="icon-phone" size={18} />
            Call {PHONE}
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="cp-strip-btn cp-strip-btn--secondary">
            <Icon id="icon-whatsapp" size={18} />
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}