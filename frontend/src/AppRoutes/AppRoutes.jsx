import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from '../Pages/Home.jsx';
import AboutUs from '../Pages/AboutUs';
import Service from '../Pages/Service';
import Contact from '../Sections/Contact/Contact';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/navbar';

const AppRoutes = () => {
  return (
    <Router>
      <Navbar />
      <div style={{ paddingTop: '70px' }}>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='about-us' element={<AboutUs />} />
        <Route path='service' element={<Service />} />
        <Route path='contact' element={<Contact />} />
      </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default AppRoutes;
