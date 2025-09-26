import React from "react";
import "./Testimonials.css";

function Testimonials() {
  const reviews = [
    { name: "John Doe", text: "Great quality and fast service!" },
    { name: "Jane Smith", text: "Amazing designs and quick delivery." },
  ];

  return (
    <section className="testimonials">
      <h2>
        What Our <span className="highlight">Clients Say</span>
      </h2>
      <div className="review-grid">
        {reviews.map((review, i) => (
          <div className="review-card" key={i}>
            <p>"{review.text}"</p>
            <h4>- {review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
