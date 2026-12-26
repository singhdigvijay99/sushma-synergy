import React from "react";
import "./WhatWeSolve.css";

const requirements = [
  {
    number: "01",
    title: "Technology Requirements",
    description:
      "Websites, software, automation, IT support and technology solutions aligned with business operations.",
  },
  {
    number: "02",
    title: "Industrial Requirements",
    description:
      "Industrial and technical requirements including components, equipment, sourcing and requirement-based coordination.",
  },
  {
    number: "03",
    title: "Workforce Requirements",
    description:
      "Recruitment and manpower support for organizations requiring suitable people for operational and business needs.",
  },
  {
    number: "04",
    title: "Fashion & Uniform Requirements",
    description:
      "Custom garments, uniforms and fashion solutions developed according to organizational or individual requirements.",
  },
];

export default function WhatWeSolve() {
  return (
    <section className="solve-section">
      <div className="solve-container">
        <div className="solve-heading">
          <span className="section-tag">WHAT WE SOLVE</span>
          <h2>
            One Business. Multiple Requirements.
            <span> One Practical Approach.</span>
          </h2>
          <p>
            Businesses often need more than one type of solution. SushMa Synergy
            brings multiple capabilities together to understand requirements,
            coordinate solutions and support execution.
          </p>
        </div>

        <div className="solve-grid">
          {requirements.map((item) => (
            <article className="solve-card" key={item.number}>
              <div className="card-inner">
                <span className="solve-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}