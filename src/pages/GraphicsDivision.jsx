import React from "react";
import "./GraphicsDivision.css";
import AIParticles from "../components/BackgroundParticles/AIParticles";
import work1 from "../assets/graphics/work1.jpg";
import work2 from "../assets/graphics/work2.jpg";
import work3 from "../assets/graphics/work3.jpg";
import work4 from "../assets/graphics/work4.jpg";

const IconPalette = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);
const IconBolt = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IconTrend = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
  </svg>
);
const IconHandshake = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 17a3 3 0 0 1-6 0V9a3 3 0 0 1 6 0v8Z"/><path d="M19 17a3 3 0 0 1-6 0V9a3 3 0 0 1 6 0v8Z"/>
    <path d="M2 13h2"/><path d="M20 13h2"/>
  </svg>
);

const GraphicsDivision = () => {
  return (
    <div className="graphics-page">

      {/* 1. HERO */}
      <section className="graphics-hero section-dark">
        <AIParticles />
        <div className="graphics-hero-content">
          <h1>Crafting <span>Visual Experiences</span> That Define Brands</h1>
          <p>We design stunning visuals, brand identities, and creative assets that elevate your business presence and leave a lasting impression.</p>
          <div className="graphics-hero-buttons">
            <button className="primary-btn">View Portfolio</button>
            <button className="secondary-btnit">Start Project</button>
          </div>
        </div>
      </section>

      {/* 2. SERVICES — class: service-title / service-desc */}
      <section className="graphics-services section-dark">
        <h2>Our Design Services</h2>
        <div className="graphics-services-grid">
          <div className="glass-card dark-card">
            <div className="service-title">Brand Identity</div>
            <div className="service-desc">Logos, color systems, and brand guidelines.</div>
          </div>
          <div className="glass-card dark-card">
            <div className="service-title">Social Media Design</div>
            <div className="service-desc">High-impact creatives for digital platforms.</div>
          </div>
          <div className="glass-card dark-card">
            <div className="service-title">UI/UX Design</div>
            <div className="service-desc">Modern and user-friendly interface designs.</div>
          </div>
          <div className="glass-card dark-card">
            <div className="service-title">Marketing Creatives</div>
            <div className="service-desc">Ad banners, posters, and promotional materials.</div>
          </div>
        </div>
      </section>

      {/* 3. PORTFOLIO */}
      <section className="graphics-portfolio section-light">
        <h2>Our Work</h2>
        <div className="graphics-portfolio-grid">
          <div className="portfolio-item"><img src={work1} alt="Project 1"/><div className="portfolio-overlay"><div className="cd-title">Brand Identity</div></div></div>
          <div className="portfolio-item"><img src={work2} alt="Project 2"/><div className="portfolio-overlay"><div className="cd-title">Social Media Design</div></div></div>
          <div className="portfolio-item"><img src={work3} alt="Project 3"/><div className="portfolio-overlay"><div className="cd-title">UI/UX Design</div></div></div>
          <div className="portfolio-item"><img src={work4} alt="Project 4"/><div className="portfolio-overlay"><div className="cd-title">Marketing Creative</div></div></div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US — class: why-title / why-desc */}
      <section className="graphics-why section-dark">
        <h2>Why Choose SushMa Synergy</h2>
        <p className="graphics-why-subtext">We don't just design — we create brand experiences that drive impact, engagement, and growth.</p>
        <div className="graphics-why-grid">
          <div className="glass-card dark-card why-card">
            <div className="why-icon"><IconPalette /></div>
            <div className="why-title">Creative Excellence</div>
            <div className="why-desc">Unique, visually stunning designs crafted to make your brand stand out.</div>
          </div>
          <div className="glass-card dark-card why-card">
            <div className="why-icon"><IconBolt /></div>
            <div className="why-title">Fast Delivery</div>
            <div className="why-desc">Quick turnaround times without compromising on quality or creativity.</div>
          </div>
          <div className="glass-card dark-card why-card">
            <div className="why-icon"><IconTrend /></div>
            <div className="why-title">Business Focus</div>
            <div className="why-desc">Designs aligned with your goals — not just aesthetics, but results.</div>
          </div>
          <div className="glass-card dark-card why-card">
            <div className="why-icon"><IconHandshake /></div>
            <div className="why-title">Client-Centric Approach</div>
            <div className="why-desc">We collaborate closely with you to bring your exact vision to life.</div>
          </div>
        </div>
      </section>

      {/* 5. PROCESS — class: step-num / step-title / step-desc */}
      <section className="graphics-process section-light">
        <h2>Our Design Process</h2>
        <p className="graphics-process-subtext">A structured and creative workflow that ensures high-quality design delivery with precision and consistency.</p>
        <div className="graphics-process-steps">
          <div className="glass-card light-card step-card">
            <div className="step-num">01</div>
            <div className="step-title">Research & Discovery</div>
            <div className="step-desc">Understanding your brand, audience, and business goals before starting design.</div>
          </div>
          <div className="glass-card light-card step-card">
            <div className="step-num">02</div>
            <div className="step-title">Concept Development</div>
            <div className="step-desc">Creating design directions, ideas, and visual concepts tailored to your needs.</div>
          </div>
          <div className="glass-card light-card step-card">
            <div className="step-num">03</div>
            <div className="step-title">Design Execution</div>
            <div className="step-desc">Transforming concepts into high-quality, polished visuals.</div>
          </div>
          <div className="glass-card light-card step-card">
            <div className="step-num">04</div>
            <div className="step-title">Feedback & Revisions</div>
            <div className="step-desc">Refining designs based on your feedback for perfection.</div>
          </div>
          <div className="glass-card light-card step-card">
            <div className="step-num">05</div>
            <div className="step-title">Final Delivery</div>
            <div className="step-desc">Delivering optimized, ready-to-use creative assets.</div>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="graphics-cta section-dark">
        <div className="graphics-cta-container">
          <h2>Let's Build Something <span>Extraordinary</span></h2>
          <p>Your brand deserves more than average design. Let's create visuals that capture attention, build trust, and drive results.</p>
          <div className="graphics-cta-buttons">
            <button className="primary-btn">Start Your Project</button>
            <button className="secondary-btnit">View Portfolio</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default GraphicsDivision;