import React, { useState } from "react";
import "./RecruitmentDivision.css";
import { useScrollReveal } from "../utils/useScrollReveal";
import ApplyForm from "../components/ApplyForm/ApplyForm";
import StickyCTA from "../components/StickyCTA/StickyCTA";

/* SVG Icons (Same as before) */
const IconFactory = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20v-4H2v4z"/><path d="M2 16V8l6 4V8l6 4V4h8v12"/></svg>);
const IconClipboard = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>);
const IconRocket = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>);
const IconTarget = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>);
const IconUsers = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>);
const IconGear = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>);
const IconBolt = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>);
const IconRobot = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="16" r="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 2v1"/><path d="M8 16h.01"/><path d="M16 16h.01"/></svg>);
const IconMoney = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>);
const IconLock = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>);
const IconTrend = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>);

const RecruitmentDivision = () => {
  const [showApplyForm, setShowApplyForm] = useState(false);
  useScrollReveal();

  return (
    <div className="recruitment-page">

      {/* 1. HERO (BLACK) */}
      <section className="recruitment-hero reveal section-dark">
        <div className="hero-content">
          <h1>Smart Hiring <span>Solutions</span></h1>
          <p>We connect businesses with the right talent through AI-driven recruitment, fast screening, and strategic hiring processes.</p>
          <div className="hero-buttons">
            <button className="primary-btn">Hire Talent</button>
            <button className="secondary-btnit" onClick={() => setShowApplyForm(true)}>Apply for Job</button>
          </div>
        </div>
      </section>

      {/* 2. JOB LIST (BLACK) */}
      <section className="job-section reveal section-dark">
        <h2>Open Positions</h2>
        <p className="subtext">Explore current opportunities and join fast-growing teams.</p>
        <div className="job-grid">
          <div className="job-card dark-card">
            <h3>Frontend Developer</h3>
            <p>React.js | Remote | 1-3 Years</p>
            <button onClick={() => setShowApplyForm(true)}>Apply Now</button>
          </div>
          <div className="job-card dark-card">
            <h3>Graphic Designer</h3>
            <p>Branding | Remote | 0-2 Years</p>
            <button onClick={() => setShowApplyForm(true)}>Apply Now</button>
          </div>
          <div className="job-card dark-card">
            <h3>HR Executive</h3>
            <p>Recruitment | On-site | Fresher</p>
            <button onClick={() => setShowApplyForm(true)}>Apply Now</button>
          </div>
        </div>
      </section>

      {/* 3. SERVICES (WHITE) */}
      <section className="recruitment-services reveal section-light">
        <h2 className="section-title">Our Recruitment Services</h2>
        <p className="section-subtext">Complete workforce and hiring solutions tailored for industrial and business requirements.</p>
        <div className="services-grid">
          <div className="service-card light-card">
            <div className="service-icon"><IconFactory /></div>
            <h3>Industrial Manpower Supply</h3>
            <p>Skilled, semi-skilled, and unskilled workforce for manufacturing and industrial operations.</p>
          </div>
          <div className="service-card light-card">
            <div className="service-icon"><IconClipboard /></div>
            <h3>Contract Staffing</h3>
            <p>Flexible staffing solutions for short-term, long-term, and project-based workforce requirements.</p>
          </div>
          <div className="service-card light-card">
            <div className="service-icon"><IconRocket /></div>
            <h3>Bulk Hiring Solutions</h3>
            <p>Efficient recruitment support for large-scale hiring drives and rapid workforce deployment.</p>
          </div>
          <div className="service-card light-card">
            <div className="service-icon"><IconTarget /></div>
            <h3>Permanent Recruitment</h3>
            <p>End-to-end hiring support for permanent roles across technical and non-technical domains.</p>
          </div>
          <div className="service-card light-card">
            <div className="service-icon"><IconUsers /></div>
            <h3>Workforce Coordination</h3>
            <p>Support for attendance coordination, onboarding, shift handling, and workforce management.</p>
          </div>
          <div className="service-card light-card">
            <div className="service-icon"><IconGear /></div>
            <h3>Industry-Specific Hiring</h3>
            <p>Customized recruitment solutions for automobile, manufacturing, FMCG, warehousing, and engineering sectors.</p>
          </div>
        </div>
      </section>

      {/* 4. PROCESS (BLACK) */}
      <section className="recruitment-process reveal section-dark">
        <h2 className="section-title">Our Hiring Process</h2>
        <p className="section-subtext">A refined, intelligent workflow designed to deliver the best talent efficiently.</p>
        <div className="process-timeline">
          <div className="process-step dark-card">
            <div className="step-number">01</div>
            <div className="step-content">
              <h3>Requirement Analysis</h3>
              <p>We deeply understand client expectations, company culture, and role requirements.</p>
            </div>
          </div>
          <div className="process-step dark-card">
            <div className="step-number">02</div>
            <div className="step-content">
              <h3>Talent Sourcing</h3>
              <p>Using AI tools and expert sourcing strategies, we identify top candidates.</p>
            </div>
          </div>
          <div className="process-step dark-card">
            <div className="step-number">03</div>
            <div className="step-content">
              <h3>Screening & Evaluation</h3>
              <p>We filter candidates through skill assessment, background checks, and interviews.</p>
            </div>
          </div>
          <div className="process-step dark-card">
            <div className="step-number">04</div>
            <div className="step-content">
              <h3>Final Selection</h3>
              <p>Shortlisted candidates are presented with full insights for confident hiring decisions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (WHITE) */}
      <section className="recruitment-why reveal section-light">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtext">We deliver strategic hiring solutions with precision, speed, and intelligence.</p>
        <div className="why-grid">
          <div className="why-card light-card">
            <div className="why-icon"><IconBolt /></div>
            <h3>Fast Hiring</h3>
            <p>Accelerated recruitment process with ready-to-deploy candidates.</p>
          </div>
          <div className="why-card light-card">
            <div className="why-icon"><IconTarget /></div>
            <h3>Precision Talent Match</h3>
            <p>We align skills, culture, and business goals for perfect hiring fit.</p>
          </div>
          <div className="why-card light-card">
            <div className="why-icon"><IconRobot /></div>
            <h3>AI-Driven Screening</h3>
            <p>Advanced filtering ensures only top-quality candidates reach you.</p>
          </div>
          <div className="why-card light-card">
            <div className="why-icon"><IconMoney /></div>
            <h3>Cost Efficient</h3>
            <p>Optimized hiring strategies that reduce time and recruitment costs.</p>
          </div>
          <div className="why-card light-card">
            <div className="why-icon"><IconLock /></div>
            <h3>Trusted Process</h3>
            <p>Confidential, secure, and professionally managed hiring pipeline.</p>
          </div>
          <div className="why-card light-card">
            <div className="why-icon"><IconTrend /></div>
            <h3>Scalable Hiring</h3>
            <p>From startups to enterprises, we scale hiring as your business grows.</p>
          </div>
        </div>
      </section>

      {/* 6. CTA (BLACK) */}
      <section className="recruitment-cta reveal section-dark">
        <div className="cta-box dark-card">
          <h2>Looking to Hire or Get Hired?</h2>
          <p>Let’s connect and build the perfect team or career for you.</p>
          <div className="cta-buttons">
            <button className="primary-btn">Start Hiring</button>
            <button className="secondary-btnit" onClick={() => setShowApplyForm(true)}>Upload Resume</button>
          </div>
        </div>
      </section>

      {showApplyForm && <ApplyForm onClose={() => setShowApplyForm(false)} />}
      <StickyCTA onApplyClick={() => setShowApplyForm(true)} />
    </div>
  );
};

export default RecruitmentDivision;