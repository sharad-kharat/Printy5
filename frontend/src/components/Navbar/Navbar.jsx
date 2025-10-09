import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../Images/Printy5_Logo.jpg";
import { IoIosArrowDown } from "react-icons/io";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img src={Logo} alt="logo" />
        </Link>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler ms-auto"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/aboutus">About Us</Link>
            </li>

            {/* Services Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link"
                href="#"
                id="servicesDropdown"
                
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
  <span className="dropdown-text">Services</span>
                <span className="dropdown-arrow ms-1"><IoIosArrowDown /></span>
              </a>
              <ul className="dropdown-menu" aria-labelledby="servicesDropdown">
                <li>
                  <Link className="dropdown-item" to="/design-service">
                    Design Service
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/printing-service">
                    Printing Service
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <button className="login-btn">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
