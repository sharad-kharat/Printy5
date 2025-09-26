import React from "react";

import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo & Description */}
        <div className="footer-col">
          <h2 className="logo">Printy5</h2>
          <p>
            Your trusted partner for premium custom printing and packaging
            solutions. Quality, innovation, and excellence in every project.
          </p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li><a href="#">Custom Boxes</a></li>
            <li><a href="#">Product Packaging</a></li>
            <li><a href="#">Marketing Materials</a></li>
            <li><a href="#">Corporate Printing</a></li>
            <li><a href="#">Special Finishes</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h3>Contact Info</h3>
          <p><b>Phone:</b> +1 234 567 890</p>
          <p><b>Email:</b> printy5@gmail.com</p>
          <p><b>Address:</b> Khandwa, Pinroad street, Pune</p>
        </div>

      </div>
      <div className="footer-bottom">
        <p>© 2025 Printy5. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
