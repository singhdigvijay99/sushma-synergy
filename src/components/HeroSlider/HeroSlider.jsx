import "./HeroSlider.css";
import { motion } from "framer-motion";

const WHATSAPP = "https://wa.me/916397581978?text=Hi%2C%20I'd%20like%20to%20discuss%20a%20business%20requirement.";

const stats = [
  { n: "4+",   l: "Years in Business" },
  { n: "50+",  l: "Projects Delivered" },
  { n: "4",    l: "Expert Divisions" },
  { n: "100%", l: "Client Commitment" },
];

function Icon({ id, size = 20 }) {
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`/icons.svg#${id}`} />
    </svg>
  );
}

export default function HeroSlider() {
  return (
    <section className="hero-section">
      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <span className="hero-badge">BUSINESS PROBLEM SOLVING COMPANY</span>

        <h1 className="hero-title">
          Turning Business Requirements
          <span> into Practical Solutions</span>
        </h1>

        <p className="hero-desc">
          SushMa Synergy helps organizations address technology, industrial,
          workforce and fashion-related requirements through practical solutions,
          coordinated execution and ongoing support.
        </p>

        <div className="hero-actions">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hero-btn primary">
            <Icon id="icon-whatsapp" size={18} />
            WhatsApp to Discuss
          </a>
          <a href="#divisions" className="hero-btn secondary">
            Explore Our Divisions
            <Icon id="icon-arrow-right" size={16} />
          </a>
        </div>

        <div className="hero-trust">
          <span><Icon id="icon-check" size={14} /> No Obligation</span>
          <span><Icon id="icon-check" size={14} /> Fast Response</span>
          <span><Icon id="icon-check" size={14} /> 4+ Years Experience</span>
        </div>
      </motion.div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        {stats.map((s, i) => (
          <div className="hero-stat" key={i}>
            <strong>{s.n}</strong>
            <span>{s.l}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="floating-circle circle-1"
        animate={{ y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      />
      <motion.div
        className="floating-circle circle-2"
        animate={{ y: [0, -22, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
    </section>
  );
}