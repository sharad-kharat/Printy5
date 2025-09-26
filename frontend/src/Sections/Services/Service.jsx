import React from 'react'
import "./Service.css";
const Service = () => {
      const services = [
    { title: "Printing", desc: "High quality printing service", img: "/images/printing.png" },
    { title: "Graphic Design", desc: "Creative designs for your brand", img: "/images/design.png" },
    { title: "Marketing", desc: "Grow your business with us", img: "/images/marketing.png" },
  ];

  return (
    <>
       <section className="services">
<h2>
  Our <span className="highlight">Services</span>
</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.img} alt={service.title} />
           <div className='service_card_title_disc'>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Service
