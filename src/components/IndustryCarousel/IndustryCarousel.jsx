import React, { useEffect, useRef } from "react";
import "./IndustryCarousel.css";

const industries = [
  "Automobile",
  "Manufacturing",
  "Pharmaceutical",
  "Food Processing",
  "Packaging",
  "Power & Energy",
  "E-Commerce",
  "IT & Software",
  "Textile",
  "Electronics",
];

export default function IndustryCarousel() {
  const carouselRef = useRef(null);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    let scrollAmount = 0;
    let animationFrameId;

    const autoScroll = () => {
      if (container) {
        container.scrollLeft += 1; // Speed (1px per frame)
        scrollAmount += 1;

        // Infinite Loop Logic
        if (scrollAmount >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
          scrollAmount = 0;
        }
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    animationFrameId = requestAnimationFrame(autoScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Duplicate list for seamless infinite scrolling
  const doubledIndustries = [...industries, ...industries];

  return (
    <section className="industry-section">
      <div className="industry-header">
        <span className="section-tag">INDUSTRIES</span>
        <h2 className="industry-title">Industries We Serve</h2>
        <p className="industry-subtitle">
          Business environments where our technology, industrial, manpower and
          other solutions can be applied based on specific requirements.
        </p>
      </div>

      <div className="industry-carousel" ref={carouselRef}>
        {doubledIndustries.map((industry, index) => (
          <div className="industry-card" key={index}>
            <span className="industry-dot"></span>
            {industry}
          </div>
        ))}
      </div>
    </section>
  );
}