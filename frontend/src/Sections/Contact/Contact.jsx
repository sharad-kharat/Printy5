import React from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact">
      {/* Quick Inquiry Form */}
      <h2>
        Get In<span className="highlight">Touch</span>
      </h2>
      <div className="contact-section">
      <div className="card inquiry-card" id="card-inquiry-card">
        <h3>Quick Inquiry</h3>
        <form>
          <div className="form-group">
            <input type="text" placeholder="Enter Your Name" />
            <input type="email" placeholder="Enter Your Email" />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Enter Your Phone Number" />
          </div>
          <div className="form-group">
            <textarea placeholder="Tell us What Service or Project Requirement..." />
          </div>
          <button type="submit" className="btn-submit">Submit Inquiry</button>
        </form>
      </div>

      {/* Contact Information */}
      <div className="card contact-card" id="card-contact-card">
        <h3>Contact Information</h3>
        <ul className="contact-list">
          <li>
            <FaPhoneAlt className="icon" /> <span>+91 1234567890</span>
          </li>
          <li>
            <FaEnvelope className="icon" /> <span>printy5@gmail.com</span>
          </li>
          <li>
            <FaMapMarkerAlt className="icon" /> <span>Hadapsar, Pune</span>
          </li>
        </ul>

        <div className="help-box">
          <p><strong>Need Immediate Help?</strong><br /> Get instant support through WhatsApp or schedule a call with our team.</p>
          <button className="whatsapp-btn">
            <FaWhatsapp /> WhatsApp Chat
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
