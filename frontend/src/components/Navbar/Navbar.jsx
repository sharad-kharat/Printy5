import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../Images/Printy5_Logo.jpg";
import { IoIosArrowDown } from "react-icons/io";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [registerOpen, setRegisterOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileOpen(false);
        setServiceOpen(false);
        setRegisterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="printy-navbar navbar navbar-expand-lg fixed-top" ref={navRef}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Link className="printy-navbar-brand" to="/">
          <img src={Logo} alt="logo" />
        </Link>

        {/* Desktop Nav */}
        <ul className="navbar-nav d-none d-lg-flex">
          <li className="nav-item">
            <Link className="printy-nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="printy-nav-link" to="/aboutus">About Us</Link>
          </li>

          {/* Services Dropdown */}
        <li
  className="nav-item dropdown"
  onMouseEnter={() => setServiceOpen(true)}
  onMouseLeave={() => setServiceOpen(false)}
>
  <Link
    to="#"
    className="printy-nav-link d-flex align-items-center dropdown-link"
    onClick={(e) => { e.preventDefault(); setServiceOpen(!serviceOpen); }}
  >
    Services
    <IoIosArrowDown className={`dropdown-arrow ${serviceOpen ? "rotate" : ""}`} />
  </Link>

  {serviceOpen && (
    <ul className="printy-dropdown-menu show">
      <li><Link className="dropdown-item" to="/designservice">Design Service</Link></li>
      <li><Link className="dropdown-item" to="/printingservice">Printing Service</Link></li>
    </ul>
  )}
</li>


          <li className="nav-item">
            <Link className="printy-nav-link" to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Login & Register Desktop */}
        <div className="d-none d-lg-flex align-items-center">
          <button className="printy-login-btn me-2" onClick={() => navigate("/login")}>
            Log in
          </button>

          <div className="printy-register-dropdown">
            <button className="printy-register-btn d-flex align-items-center" onClick={() => setRegisterOpen(!registerOpen)}>
              Register
              <IoIosArrowDown className={`dropdown-arrow ${registerOpen ? "rotate" : ""}`} />
            </button>
            {registerOpen && (
              <ul className="printy-dropdown-menu right show">
                <li>
                  <button className="dropdown-item" onClick={() => navigate("/registerasuser")}>As User</button>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => navigate("/registerasdesiner")}>As Designer</button>
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button className="navbar-toggler d-lg-none" type="button" onClick={() => setMobileOpen(!mobileOpen)}>
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Mobile Sidebar */}
        <div className={`mobile-sidebar ${mobileOpen ? "open" : ""}`}>
          <ul className="mobile-nav-links">
            <li><Link to="/" onClick={() => setMobileOpen(false)}>Home</Link></li>
            <li><Link to="/aboutus" onClick={() => setMobileOpen(false)}>About Us</Link></li>

            <li>
              <button className="dropdown-btn" onClick={() => setServiceOpen(!serviceOpen)}>
                Services <IoIosArrowDown className={serviceOpen ? "rotate" : ""} />
              </button>
              {serviceOpen && (
                <ul className="mobile-dropdown">
                  <li><Link to="/designservice" onClick={() => setMobileOpen(false)}>Design Service</Link></li>
                  <li><Link to="/printingservice" onClick={() => setMobileOpen(false)}>Printing Service</Link></li>
                </ul>
              )}
            </li>

            <li><Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link></li>

            <li><button className="printy-login-btn" onClick={() => { navigate("/login"); setMobileOpen(false); }}>Log in</button></li>

            <li>
              <button className="printy-register-btn" onClick={() => setRegisterOpen(!registerOpen)}>
                Register <IoIosArrowDown className={registerOpen ? "rotate" : ""} />
              </button>
              {registerOpen && (
                <ul className="mobile-dropdown right">
                  <li><button onClick={() => { navigate("/registerasuser"); setMobileOpen(false); }}>As User</button></li>
                  <li><button onClick={() => { navigate("/registerasdesiner"); setMobileOpen(false); }}>As Designer</button></li>
                </ul>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
