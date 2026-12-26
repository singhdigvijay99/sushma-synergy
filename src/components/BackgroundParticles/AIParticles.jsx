import React from "react";
import "./AIParticles.css";

const AIParticles = () => {
  const particles = Array.from({ length: 18 });

  return (
    <div className="ai-particles">
      {particles.map((_, i) => (
        <span key={i} className={`particle p${i % 6}`} />
      ))}
    </div>
  );
};

export default AIParticles;