import React from "react";
import HeroImage from '../../Images/Hero.png';
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <h1 className="hero-title">
        One Platform for All Your Printing, Packaging & Design Needs
      </h1>
      <p className="hero-subtitle">
        "Trusted printing and packaging vendors, talented designers, and premium services — all in one platform for modern businesses."
      </p>

      <div className="hero-search-container">
        <select className="hero-category-select">
          <option>All Categories</option>
          <option>Printing</option>
          <option>Packaging</option>
          <option>Design</option>
        </select>
        <input
          type="text"
          placeholder="Search..."
          className="hero-search-input"
        />
        <button className="hero-search-button" aria-label="Search">
          🔍
        </button>
      </div>

      <div className="hero-image-wrapper">
        <img src={HeroImage} alt="Printing Illustration" className="hero-image" />
      </div>

      <button className="hero-whatsapp-button">WhatsApp Support</button>
    </section>
  );
};

export default Hero;
