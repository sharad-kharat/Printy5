import React, { useState } from 'react';

// --- Search Dropdown Component ---
const SearchDropdown = () => {
    // Data tailored for printing services, similar structure to previous version
    const categories = [
        { title: "Cards", items: ["Business Cards", "Postcards", "Thank You Cards"] },
        { title: "Marketing", items: ["Brochures", "Flyers", "Posters"] },
        { title: "Apparel", items: ["T-shirts", "Hoodies", "Tote Bags"] },
        { title: "Office", items: ["Letterheads", "Notepads", "Envelopes"] }
    ];

    return (
        <div className="search-dropdown shadow rounded-bottom bg-white p-4">
            <div className="row">
                {categories.map((category, index) => (
                    // Using Col md={3} to fit 4 columns in the dropdown area
                    <div key={index} className="col-md-3"> 
                        <h6 className="fw-bold text-dark">{category.title}</h6>
                        <ul className="list-unstyled">
                            {category.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="small mb-1"><a href="#" className="text-secondary text-decoration-none">{item}</a></li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Helper Component: Product Card Renderer (UPDATED to 60/40 Layout) ---
const ProductCard = ({ title, category, price, titleColor, bgColor, imageUrl }) => (
    <div className="col-lg-3 col-md-6 col-sm-12">
        <div
            className="card product-card-60-40 h-100 shadow-sm"
        >
            {/* 60% Image Area */}
            <div className="card-image-area" style={{ backgroundColor: bgColor }}>
                {/* Dummy Image */}
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className="img-fluid card-img-top" 
                    style={{ 
                        objectFit: 'cover', 
                        height: '100%', 
                        width: '100%',
                        borderTopLeftRadius: '10px',
                        borderTopRightRadius: '10px'
                    }}
                />
            </div>
            
            {/* 40% Details Area (White background maintained by default) */}
            <div className="card-details-area text-center p-3">
                {/* Title is displayed over the image in the new design, but we use it here for clarity */}
                <h6 className="card-title-bottom fw-bold text-uppercase mt-1" style={{ color: titleColor }}>
                    {category}
                </h6>
                <p className="card-text text-muted mb-0">Starting at ₹{price}</p>
            </div>
        </div>
    </div>
);


// --- Main Component ---
const PrintingService = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  return (
    <>
      {/* Inject Bootstrap CDN Styles and Custom Styles */}
      <style>
        {`
          @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css');
          
          :root {
            --brand-primary: #1C75BB; /* Blue */
            --brand-accent: #FF9933; /* Orange */
          }
          
          /* Custom styles for professional card height and rounded corners */
          .card {
            border-radius: 10px !important;
            transition: transform 0.2s, box-shadow 0.2s;
            cursor: pointer;
            min-height: 300px; /* Reduced height for better desktop viewing */
            border: none !important;
            display: flex; /* Enable Flex for 60/40 control */
            flex-direction: column;
            overflow: hidden; /* Ensure rounded corners clip content */
          }
          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15) !important;
          }

          /* --- 60/40 Layout Styling --- */
          .product-card-60-40 .card-image-area {
              height: 60%;
              flex-shrink: 0;
              position: relative;
          }
          .product-card-60-40 .card-details-area {
              height: 40%;
              flex-grow: 1;
              background-color: white; /* Ensure clean white detail area */
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
          }
          .card-title-bottom {
              font-size: 1rem; /* Smaller font for category header */
          }
          /* --- Search Specific Styles --- */
          .search-container-bs {
            margin: 0 auto;
            position: relative;
            z-index: 20;
          }
          .search-input-bs:focus {
            outline: none;
            border-color: var(--brand-primary);
            box-shadow: 0 0 0 3px rgba(28, 117, 187, 0.3);
          }
          .search-dropdown {
            position: absolute;
            top: 100%; 
            left: 0;
            right: 0;
            z-index: 10;
          }
        `}
      </style>
      
      <div className="container py-5">
        {/* Title Section (Hero) */}
        <div className="text-center mb-5">
          <h2 className="fw-bold display-4">Custom Printing Services</h2>
          <p className="text-muted fs-5 mb-4">
            Bring your brand to life with high-quality printed products. Easy to design, order, and love.
          </p>
          
          {/* --- Search Bar Integration (80% Width) --- */}
          <div className="search-container-bs mx-auto" style={{ width: '80%' }}>
            <input
                className="form-control form-control-lg search-input-bs shadow-sm border"
                placeholder="Search for Business Cards, Posters, T-shirts..."
                onFocus={() => setDropdownVisible(true)}
                onBlur={() => setTimeout(() => setDropdownVisible(false), 200)}
            />
            {isDropdownVisible && <SearchDropdown />}
          </div>
        </div>

        {/* ======================================================= */}
        {/* 1. BUSINESS CARDS SECTION (4 Cards) */}
        {/* ======================================================= */}
        <h3 className="mb-4 pt-3 border-bottom pb-2 text-dark">Business Cards</h3>

        <div className="row g-4 justify-content-center mb-5">
            <ProductCard 
                title="Standard Cards" 
                category="Standard Cards" 
                price="199" 
                titleColor="#8a2be2" 
                bgColor="#f3e8ff" 
                imageUrl="https://placehold.co/600x400/8a2be2/FFFFFF?text=Standard+Cards&font=sans"
            />
            <ProductCard 
                title="Premium Cards" 
                category="Premium Cards" 
                price="399" 
                titleColor="#6a5acd" 
                bgColor="#e6e6fa" 
                imageUrl="https://placehold.co/600x400/6a5acd/FFFFFF?text=Premium+Finish&font=sans"
            />
            <ProductCard 
                title="Matte Cards" 
                category="Matte Cards" 
                price="299" 
                titleColor="#008b8b" 
                bgColor="#e0f7fa" 
                imageUrl="https://placehold.co/600x400/008b8b/FFFFFF?text=Matte+Finish&font=sans"
            />
            <ProductCard 
                title="Glossy Cards" 
                category="Glossy Cards" 
                price="299" 
                titleColor="#a52a2a" 
                bgColor="#fffacd" 
                imageUrl="https://placehold.co/600x400/a52a2a/FFFFFF?text=Glossy+Cards&font=sans"
            />
        </div>

        {/* ======================================================= */}
        {/* 2. MARKETING MATERIALS SECTION (4 Cards) */}
        {/* ======================================================= */}
        <h3 className="mb-4 pt-3 border-bottom pb-2 text-dark">Marketing Materials</h3>

        <div className="row g-4 justify-content-center mb-5">
            <ProductCard 
                title="Flyers" 
                category="Flyers" 
                price="599" 
                titleColor="#1C75BB" /* Brand Primary Blue */
                bgColor="#e6f2ff" 
                imageUrl="https://placehold.co/600x400/1C75BB/FFFFFF?text=Flyers&font=sans"
            />
            <ProductCard 
                title="Brochures" 
                category="Brochures" 
                price="399" 
                titleColor="#8a2be2" 
                bgColor="#e6e6fa" 
                imageUrl="https://placehold.co/600x400/8a2be2/FFFFFF?text=Brochures&font=sans"
            />
            <ProductCard 
                title="Postcards" 
                category="Postcards" 
                price="499" 
                titleColor="#444444" 
                bgColor="#ededed" 
                imageUrl="https://placehold.co/600x400/444444/FFFFFF?text=Postcards&font=sans"
            />
            <ProductCard 
                title="Menus" 
                category="Menus" 
                price="799" 
                titleColor="#900C3F" 
                bgColor="#fff0f5" 
                imageUrl="https://placehold.co/600x400/900C3F/FFFFFF?text=Menus&font=sans"
            />
        </div>


        {/* ======================================================= */}
        {/* 3. APPAREL SECTION (2 Cards) */}
        {/* ======================================================= */}
        <h3 className="mb-4 pt-3 border-bottom pb-2 text-dark">Apparel</h3>

        <div className="row g-4 justify-content-start">
            {/* Hoodies Card */}
            <ProductCard 
                title="Hoodies" 
                category="Hoodies" 
                price="999" 
                titleColor="#444444" 
                bgColor="#ededed" 
                imageUrl="https://placehold.co/600x400/444444/FFFFFF?text=Hoodies&font=sans"
            />
            {/* Caps Card */}
            <ProductCard 
                title="Caps" 
                category="Caps" 
                price="299" 
                titleColor="#008000" 
                bgColor="#e8fff0" 
                imageUrl="https://placehold.co/600x400/008000/FFFFFF?text=Caps&font=sans"
            />
        </div>
      </div>
    </>
  );
};

export default PrintingService;