import React from "react";
import "./HowWeWork.css";

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We first understand your requirement, business context and expected outcome.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We identify the scope, priorities and practical solution requirements.",
  },
  {
    number: "03",
    title: "Coordinate",
    description:
      "We coordinate the relevant technical resources, products, people or capabilities.",
  },
  {
    number: "04",
    title: "Execute",
    description:
      "The agreed solution is implemented or delivered according to the defined requirement.",
  },
  {
    number: "05",
    title: "Support",
    description:
      "We remain available for support, maintenance, improvement and future requirements.",
  },
];

export default function HowWeWork() {
  return (
    <section className="how-section">
      <div className="how-container">
        
        <div className="how-heading">
          <span className="section-tag">HOW WE WORK</span>
          <h2>
            From Requirement to
            <span> Practical Execution</span>
          </h2>
          <p>
            We follow a straightforward approach focused on understanding
            the requirement first and then coordinating the right solution
            for execution.
          </p>
        </div>

        <div className="how-process">
          {processSteps.map((step, index) => (
            <React.Fragment key={step.number}>
              
              <div className="how-step">
                <div className="how-number-wrapper">
                  <div className="how-number">{step.number}</div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              {index < processSteps.length - 1 && (
                <div className="how-connector">
                  <div className="connector-shimmer"></div>
                </div>
              )}
              
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}