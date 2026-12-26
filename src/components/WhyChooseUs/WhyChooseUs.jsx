import React from "react";
import "./WhyChooseUs.css";

function Icon({ id, size = 28 }) {
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false" className="why-icon-svg">
      <use href={`/icons.svg#${id}`} />
    </svg>
  );
}

export default function WhyChooseUs() {
  const features = [
    {
      title: "Multi-Domain Expertise",
      desc: "We integrate AI, Graphics, Recruitment, and Fashion under one unified ecosystem — enabling cross-functional business acceleration.",
      iconId: "icon-gear",
    },
    {
      title: "Premium Quality Standards",
      desc: "Every project passes through our structured QC pipeline ensuring precision, reliability, and luxury-grade output.",
      iconId: "icon-trophy",
    },
    {
      title: "Fast & Agile Execution",
      desc: "We deploy optimized workflows that reduce turnaround time without compromising on excellence.",
      iconId: "icon-bolt",
    },
    {
      title: "End-to-End Support",
      desc: "From strategy to deployment, we provide committed support backed by founder-level oversight.",
      iconId: "icon-handshake",
    },
    {
      title: "Future-Ready Solutions",
      desc: "All solutions are powered by modern design systems, AI pipelines, and scalable architectures.",
      iconId: "icon-rocket",
    },
    {
      title: "High Confidentiality",
      desc: "We maintain strict confidentiality for all client data, processes, and intellectual property.",
      iconId: "icon-lock",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-container">
        <div className="why-heading">
          <span className="section-tag">WHY CHOOSE US</span>
          <h2 className="why-title">
            Why Choose SushMa Synergy?
            <span>A high-performance, multi-domain partner</span>
          </h2>
          <p className="why-subtitle">
            Built for modern businesses that demand precision, speed, and excellence across every domain.
          </p>
        </div>

        <div className="why-grid">
          {features.map((item, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon-wrap">
                <Icon id={item.iconId} size={26} />
              </div>
              <h3 className="why-card-title">{item.title}</h3>
              <p className="why-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}