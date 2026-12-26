import "./FashionDivision.css";
import { useScrollReveal } from "../utils/useScrollReveal";

import sareeImg  from "../assets/fashion/saree1.jpg";
import saree2Img from "../assets/fashion/saree2.jpg";
import lehengaImg from "../assets/fashion/lehenga1.jpg";
import gownImg    from "../assets/fashion/gown1.jpg";
import customImg  from "../assets/fashion/custom.jpg";

const WHATSAPP = "https://wa.me/916397581978";
const PHONE    = "tel:+916397581978";

/* SVG Icons */
const IconWhatsApp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.56 4.14 1.535 5.875L.057 23.428a.75.75 0 0 0 .921.921l5.625-1.472A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 0 1-5.023-1.378l-.358-.214-3.724.974.994-3.63-.234-.375A9.826 9.826 0 0 1 2.182 12C2.182 6.566 6.565 2.182 12 2.182S21.818 6.566 21.818 12 17.435 21.818 12 21.818z"/></svg>
);

const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);

const IconScissors = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>
);
const IconStar = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const IconBolt = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
const IconHeart = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
);

const categories = [
  {
    name: "Sarees",
    tag: "Traditional Luxury",
    desc: "Elegant traditional drapes reimagined with modern luxury craftsmanship. Each piece is a work of art.",
    img: sareeImg,
    cta: "Enquire about Sarees",
    msg: "Hi, I'm interested in your Saree collection. Can you share details?",
  },
  {
    name: "Lehengas",
    tag: "Bridal & Festive",
    desc: "Premium bridal and festive lehenga collections crafted for life's most memorable moments.",
    img: lehengaImg,
    cta: "Enquire about Lehengas",
    msg: "Hi, I'm interested in your Lehenga collection. Can you share details?",
  },
  {
    name: "Gowns",
    tag: "Modern Couture",
    desc: "Stylish western and evening gowns designed for the modern woman — effortless elegance for every occasion.",
    img: gownImg,
    cta: "Enquire about Gowns",
    msg: "Hi, I'm interested in your Gown collection. Can you share details?",
  },
  {
    name: "Custom Designs",
    tag: "Made for You",
    desc: "Tailor-made outfits crafted exclusively to your measurements, vision and style preferences.",
    img: customImg,
    cta: "Get Custom Design",
    msg: "Hi, I want to get a custom outfit designed. Can we discuss the details?",
  },
];

const gallery = [
  { img: sareeImg,  label: "Royal Silk Saree",    sub: "Handcrafted elegance" },
  { img: lehengaImg,label: "Bridal Lehenga",      sub: "Luxury wedding collection" },
  { img: gownImg,   label: "Evening Gown",        sub: "Modern & sophisticated" },
  { img: customImg, label: "Custom Creation",     sub: "Exclusively yours" },
  { img: saree2Img, label: "Silk Drape",          sub: "Traditional artistry" },
];

export default function FashionDivision() {
  useScrollReveal();

  const wa = (msg) => `${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  return (
    <div className="fashion-page">

      {/* ===== 1. HERO (DARK) ===== */}
      <section className="fashion-hero reveal section-dark">
        <div className="fashion-hero-content">
          <span className="fashion-hero-tag">FASHION DIVISION</span>
          <h1>Wear Your <span>Story</span></h1>
          <p>
            Luxury fashion crafted with precision, elegance and timeless design —
            from bridal lehengas to custom couture, we design identity, not just outfits.
          </p>
          <div className="fashion-hero-actions">
            <a href={wa("Hi, I'd like to explore your fashion collections.")} target="_blank" rel="noopener noreferrer" className="fashion-btn fashion-btn--primary">
              <IconWhatsApp /> WhatsApp to Enquire
            </a>
            <a href="#collections" className="fashion-btn secondary-btnit fashion-btn--secondary">
              View Collections
            </a>
          </div>
        </div>
        <div className="fashion-hero-badge-strip">
          <span>✦ Sarees</span>
          <span>✦ Lehengas</span>
          <span>✦ Gowns</span>
          <span>✦ Custom Designs</span>
        </div>
      </section>

      {/* ===== 2. COLLECTIONS (LIGHT) ===== */}
      {/* ===== 2. COLLECTIONS (LIGHT) ===== */}
<section id="collections" className="fashion-collections section-light">
  <div className="fashion-section-head reveal">
    <span className="section-tag">OUR COLLECTIONS</span>
    <h2>Crafted for <span>Every Occasion</span></h2>
    <p>Premium categories designed for elegance, tradition and modern style.</p>
  </div>

  <div className="fashion-collection-grid">
    {categories.map((cat, i) => (
      <div className="fashion-col-card reveal light-card" key={i}>
        <div className="fashion-col-img-wrap">
          <img src={cat.img} alt={cat.name} />
          <span className="fashion-col-tag">{cat.tag}</span>
        </div>
        
        <div className="fashion-col-body">
          <h3>{cat.name}</h3>
          <p>{cat.desc}</p>
          
          {/* Actions Container */}
          <div className="fashion-col-actions">
            <a href={wa(cat.msg)} target="_blank" rel="noopener noreferrer" className="fashion-wa-btn">
              <IconWhatsApp /> Book Now
            </a>
            <a href={PHONE} className="fashion-call-btn">
              <IconPhone /> Call
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* ===== 3. GALLERY (DARK) ===== */}
      {/* ===== 3. GALLERY (DARK) ===== */}
<section className="fashion-gallery section-dark">
  <div className="fashion-section-head reveal">
    <span className="section-tag">SIGNATURE PIECES</span>
    <h2>Our <span>Creations</span></h2>
  </div>

  <div className="fashion-gallery-grid">
    {gallery.map((item, i) => (
      <a 
        href={wa(`Hi, I love the "${item.label}". Can I get more details?`)} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fashion-gallery-card reveal" 
        key={i}
      >
        <img src={item.img} alt={item.label} />
        
        <div className="fashion-gallery-overlay">
          <div className="gallery-overlay-content">
            <h4>{item.label}</h4>
            <p>{item.sub}</p>
          </div>
          <span className="fashion-gallery-cta">
            Enquire <span>→</span>
          </span>
        </div>
      </a>
    ))}
  </div>
</section>

      {/* ===== 4. WHY US (LIGHT) ===== */}
      <section className="fashion-why reveal section-light">
        <div className="fashion-section-head">
          <span className="section-tag">WHY CHOOSE US</span>
          <h2>Fashion Crafted with <span>Purpose</span></h2>
        </div>
        <div className="fashion-why-grid">
          {[
            { icon: <IconScissors />, t: "Custom Tailoring", d: "Every piece designed to your exact measurements and style." },
            { icon: <IconStar />, t: "Premium Fabrics", d: "We source only the finest materials — silk, chiffon, brocade & more." },
            { icon: <IconBolt />, t: "Quick Turnaround", d: "Efficient delivery timelines without compromising on quality." },
            { icon: <IconHeart />, t: "Personal Consultation", d: "One-on-one style consultation to understand your vision." },
          ].map((w, i) => (
            <div className="fashion-why-card light-card" key={i}>
              <div className="fashion-why-icon">{w.icon}</div>
              <h4>{w.t}</h4>
              <p>{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 5. CTA (DARK) ===== */}
      <section className="fashion-cta reveal section-dark">
        <h2>Ready to Design Your <span>Perfect Outfit?</span></h2>
        <p>Contact us on WhatsApp or give us a call — we'll handle the rest.</p>
        <div className="fashion-cta-actions">
          <a href={wa("Hi, I want to discuss a custom outfit design.")} target="_blank" rel="noopener noreferrer" className="fashion-btn fashion-btn--primary">
            <IconWhatsApp /> WhatsApp Now
          </a>
          <a href={PHONE} className="fashion-btn secondary-btnit fashion-btn--secondary">
            <IconPhone /> +91 6397581978
          </a>
        </div>
      </section>

    </div>
  );
}