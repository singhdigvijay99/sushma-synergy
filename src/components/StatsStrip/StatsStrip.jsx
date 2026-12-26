import React, { useEffect, useState } from "react";
import "./StatsStrip.css";

const statsData = [
  { label: "Years of Experience", value: 7 },
  { label: "Happy Clients", value: 150 },
  { label: "Projects Delivered", value: 420 },
  { label: "Industries Served", value: 12 },
];

export default function StatsStrip() {

  const [counts, setCounts] = useState(statsData.map(() => 0));

  // Counter Animation
  useEffect(() => {
    const duration = 2000;
    const interval = 20;

    statsData.forEach((stat, index) => {
      let start = 0;
      const step = stat.value / (duration / interval);

      const counter = setInterval(() => {
        start += step;
        if (start >= stat.value) {
          start = stat.value;
          clearInterval(counter);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = Math.floor(start);
          return updated;
        });
      }, interval);
    });
  }, []);

  return (
    <section className="stats-strip-wrapper">
      <div className="stats-strip">
        {statsData.map((stat, index) => (
          <div className="stat-box" key={index}>
            <h3 className="stat-value">{counts[index]}+</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}