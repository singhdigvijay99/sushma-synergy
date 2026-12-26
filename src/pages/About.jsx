import "./About.css";
import { useScrollReveal } from "../utils/useScrollReveal"; // Assuming you have this

export default function About() {
  useScrollReveal();

  return (
    <div className="about-page">

      {/* 1. HERO (BLACK) */}
      <section className="about-hero reveal section-dark">
        <h1>About <span>SushMa Synergy</span></h1>
        <p>
          A multi-domain solutions company delivering intelligent systems,
          creative excellence, and business growth strategies.
        </p>
      </section>

      {/* 2. COMPANY OVERVIEW (WHITE) */}
      <section className="about-section reveal section-light">
        <div className="about-container">

          <div className="about-text">
            <h2>Who We Are</h2>
            <p>
              SushMa Synergy is a modern business solutions company built to
              deliver high-performance services across multiple industries.
            </p>
            <p>
              We combine technology, creativity, and strategic execution to
              help businesses scale efficiently and operate smarter.
            </p>
            <p>
              Our approach is focused on precision, quality, and long-term
              value creation for every client we work with.
            </p>
          </div>

          <div className="about-highlight">
            <div className="about-box light-card">
              <h3>Multi-Domain</h3>
              <p>IT, Graphics, Recruitment & Fashion</p>
            </div>
            <div className="about-box light-card">
              <h3>Client-Focused</h3>
              <p>Solutions tailored to business needs</p>
            </div>
            <div className="about-box light-card">
              <h3>Growth Driven</h3>
              <p>Built to scale with your business</p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. VISION / MISSION (BLACK) */}
      <section className="about-vision reveal section-dark">
        <div className="vision-box dark-card">
          <h2>Our Vision</h2>
          <p>
            To become a leading multi-domain solutions company delivering
            innovation, efficiency, and premium service experience globally.
          </p>
        </div>

        <div className="vision-box dark-card">
          <h2>Our Mission</h2>
          <p>
            To empower businesses with intelligent solutions, creative design,
            and skilled workforce support that drives measurable growth.
          </p>
        </div>
      </section>

      {/* 4. SERVICES SNAPSHOT (WHITE) */}
      <section className="about-services reveal section-light">
        <h2>What We Do</h2>

        <div className="services-grid">
          <div className="service-card light-card">
            <h3>IT Solutions</h3>
            <p>Automation, predictive systems, and intelligent tools.</p>
          </div>
          <div className="service-card light-card">
            <h3>Graphics & Branding</h3>
            <p>Premium creative design and brand identity solutions.</p>
          </div>
          <div className="service-card light-card">
            <h3>Recruitment</h3>
            <p>IT & Non-IT hiring solutions for companies and plants.</p>
          </div>
          <div className="service-card light-card">
            <h3>Fashion Designing</h3>
            <p>Custom clothing, couture, and styling services.</p>
          </div>
        </div>
      </section>

      {/* 5. CTA (BLACK) */}
      <section className="about-cta reveal section-dark">
        <h2>Let’s Build Something Powerful Together</h2>
        <p>
          Partner with us to transform your ideas into impactful business solutions.
        </p>
        <a href="/contact" className="about-btn">
          Get in Touch
        </a>
      </section>

    </div>
  );
}