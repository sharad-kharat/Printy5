import React, { useEffect, useRef, useState } from "react";
import { FaSearch, FaEdit, FaTruck } from "react-icons/fa";
import "./HowItWorks.css";

export default function HowItWorks() {
  const steps = [
    { title: "Choose Service",discrpction:"Browse our comprehensive catalog of printingpackaging, and design services tailored to yourneeds", icon: <FaSearch /> },
    { title: "Customize Order",discrpction:"Browse our comprehensive catalog of printingpackaging, and design services tailored to yourneeds", icon: <FaEdit /> },
    { title: "Get it Delivered",discrpction:"Browse our comprehensive catalog of printingpackaging, and design services tailored to yourneeds", icon: <FaTruck /> },
  ];

  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // animate full line when section visible
          setProgress(100);
        } else {
          // reset when not visible
          setProgress(0);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <section className="how-it-works" ref={containerRef}>
      <h2>
        How It <span className="highlight">Works</span>
      </h2>
      <p className="subtitle">Get started with Printy in three simple steps</p>

      <div className="timeline">
        {/* background line */}
        <div className="timeline-line">
          <div
            className="timeline-progress"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="steps">
          {steps.map((step, i) => (
            <div key={i} className="step">
              <div className="icon-circle">{step.icon}</div>
              <h3>{step.title}</h3>
              <h3>{step.discrpction}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
