import React from 'react'
import "./Product.css";
const Product = () => {
      const products = [
    { title: "Business Cards", desc: "your first imprassion matters print custom visiting card with primimum materials,sharp color and elegant finishes,singal-sided,doubal sided,mattle,glossy or textured -we ve got it", img: "/images/cards.png" },
    { title: "Brochures", desc: "your first imprassion matters print custom visiting card with primimum materials,sharp color and elegant finishes,singal-sided,doubal sided,mattle,glossy or textured -we ve got it", img: "/images/brochure.png" },
    { title: "Flyers", desc: "your first imprassion matters print custom visiting card with primimum materials,sharp color and elegant finishes,singal-sided,doubal sided,mattle,glossy or textured -we ve got it", img: "/images/flyer.png" },
    { title: "T-Shirts", desc: "your first imprassion matters print custom visiting card with primimum materials,sharp color and elegant finishes,singal-sided,doubal sided,mattle,glossy or textured -we ve got it", img: "/images/tshirt.png" },
  ];
  return (
    <>
      <section className="hero-products">
      <h2> Our  
         <span className="highlight">  Hero Product</span>
      </h2>
      <div className="product-grid">
        {products.map((product, i) => (
          <div className="product-card" key={i}>
            <img src={product.img} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.desc}</p>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Product
