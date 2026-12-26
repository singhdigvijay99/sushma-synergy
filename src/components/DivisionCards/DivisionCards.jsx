import React from "react";
import "./DivisionCards.css";
import { divisionCards } from "./cards-data";

export default function DivisionCards() {
  return (
    <section id="divisions" className="division-section">
      
      <div className="division-heading">
        <span className="section-tag">OUR DIVISIONS</span>
        <h2 className="division-title">
          Solutions Across Multiple <span>Business Requirements</span>
        </h2>
        <p className="division-subtitle">
          Our capabilities span technology, industrial requirements,
          workforce support, and fashion & uniform solutions.
        </p>
      </div>

      <div className="division-grid">
        {divisionCards.map((div) => (
          <article key={div.title} className="division-card">
            
            <div className="division-image-wrapper">
              <img
                src={div.image}
                alt={div.title}
                className="division-image"
              />
            </div>

            <div className="division-content">
              <h3>{div.title}</h3>
              <p>{div.description}</p>

              {div.link && div.link !== "#" && (
                <a href={div.link} className="learn-more-btn">
                  Explore <span>→</span>
                </a>
              )}
            </div>
            
          </article>
        ))}
      </div>

    </section>
  );
}