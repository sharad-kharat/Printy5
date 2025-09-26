import React from 'react'
import Hero from '../Sections/Hero/hero'
import Service from '../Sections/Services/Service'
import Product from '../Sections/Product/Product'
import HowItWorks from '../Sections/HowItWorks/HowItWork'
import Testimonials from '../Sections/Testimonials/Testimonials'
import Contact from '../Sections/Contact/Contact'

const Home = () => {
  return (
    <div>
      <Hero />
      <Service />
      <Product />
      <HowItWorks />
      <Testimonials />
      <Contact />
      
    </div>
  )
}

export default Home
