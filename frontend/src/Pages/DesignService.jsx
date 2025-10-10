import React, { useState } from "react";
import { Container, Row, Col, FormControl } from "react-bootstrap";

// ✅ Individual Design Card Component
const DesignCard = ({ title, designer, subtitle, rating, reviews, price, status, imageUrl }) => {
  // Render star rating
  const renderStars = (currentRating) => {
    const totalStars = 5;
    const integerPart = Math.floor(currentRating);
    const decimalPart = currentRating - integerPart;
    const stars = [];

    for (let i = 0; i < totalStars; i++) {
      if (i < integerPart) {
        stars.push(<span key={i} className="star-icon-bs star-filled">★</span>);
      } else if (i === integerPart && decimalPart >= 0.5) {
        stars.push(<span key={i} className="star-icon-bs star-filled-half">★</span>);
      } else {
        stars.push(<span key={i} className="star-icon-bs star-empty">☆</span>);
      }
    }
    return stars;
  };

  return (
    <Col lg={4} md={6} sm={12} className="mb-4">
      <div className="card-container text-dark">
        {/* Image Area */}
        <div className="card-image-area-img">
          <img
            src={imageUrl}
            alt={title}
            className="card-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/400x210/808080/FFFFFF?text=Image+Error";
            }}
          />
        </div>

        {/* Status */}
        <span className={`card-status badge rounded-pill ${status.toLowerCase()}`}>
          {status}
        </span>

        {/* Details Area */}
        <div className="card-details-area p-4 pt-2 bg-white card-professional-shadow">
          <p className="designer-name-bs fw-bold mb-0 fs-6">{designer}</p>
          <p className="designer-subtitle-bs small opacity-75 mb-3">{subtitle}</p>

          <div className="d-flex justify-content-between align-items-end pt-1">
            <div className="card-rating-bs d-flex align-items-center small">
              <div className="d-flex me-2">{renderStars(rating)}</div>
              <span className="rating-value-bs fw-bold me-1">{rating}</span>
              <span className="reviews-bs opacity-75">({reviews})</span>
            </div>
            <div className="card-price-bs fw-bolder fs-5 text-dark">from ₹{price}</div>
          </div>
        </div>
      </div>
    </Col>
  );
};

// ✅ Search Dropdown Component
const SearchDropdown = () => {
  const categories = [
    { title: "Most Popular", items: ["Business Cards", "Banners", "Stickers & Labels", "T-shirts"] },
    { title: "Business & Office", items: ["Letterheads", "Folders", "Notepads"] },
    { title: "Marketing", items: ["Brochures", "Flyers", "Postcards"] },
    { title: "Signs & Banners", items: ["Posters", "Standees", "Yard Signs"] },
    { title: "Apparel", items: ["T-shirts", "Tote Bags", "Mugs"] },
  ];

  return (
    <div className="search-dropdown shadow rounded-bottom bg-white p-4">
      <Row className="g-3">
        {categories.map((category, index) => (
          <Col key={index} style={{ flexBasis: "20%" }} className="category-column-bs">
            <h5 className="category-title-bs fw-bold text-dark">{category.title}</h5>
            <ul className="list-unstyled">
              {category.items.map((item, itemIndex) => (
                <li key={itemIndex} className="small mb-1">
                  <a href="#" className="text-secondary text-decoration-none">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        ))}
      </Row>
    </div>
  );
};

// ✅ Main Design Service Page
const DesignService = () => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const cardsData = [
    {
      title: "Modern Logo",
      designer: "Aarav Sharma",
      subtitle: "Minimalist Logos & Branding",
      rating: 4.5,
      reviews: 128,
      price: "3,500",
      status: "Available",
      imageUrl:
        "https://images.unsplash.com/photo-1541807084509-c1bcababb443?q=80&w=400&h=240&auto=format&fit=crop",
    },
    {
      title: "Web Banner",
      designer: "Priya Patel",
      subtitle: "Vibrant Illustrations & Web Banners",
      rating: 4.8,
      reviews: 94,
      price: "4,000",
      status: "Available",
      imageUrl:
        "https://images.unsplash.com/photo-1550745165-9bc0c2fee7ef?q=80&w=400&h=240&auto=format&fit=crop",
    },
    {
      title: "Packaging",
      designer: "Rohan Mehta",
      subtitle: "Elegant Packaging Design",
      rating: 5.0,
      reviews: 210,
      price: "6,000",
      status: "Booked",
      imageUrl:
        "https://images.unsplash.com/photo-1628102491629-2c317a3b3424?q=80&w=400&h=240&auto=format&fit=crop",
    },
    {
      title: "Branding",
      designer: "Sneha Verma",
      subtitle: "Corporate Identity Specialist",
      rating: 3.5,
      reviews: 156,
      price: "5,000",
      status: "Available",
      imageUrl:
        "https://images.unsplash.com/photo-1496917756835-20cb06e75b4e?q=80&w=400&h=240&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <style>{`
        :root {
          --brand-primary: #1C75BB;
          --brand-accent: #FF9933;
          --card-bg-light: #F8F8F8;
        }

        .card-container {
          height: 300px;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
          background-color: var(--card-bg-light);
        }

        .card-image-area-img {
          height: 60%;
          width: 100%;
          overflow: hidden;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .card-details-area {
          height: 40%;
          background: #fff;
        }

        .card-professional-shadow {
          box-shadow: 0 -2px 5px rgba(0,0,0,0.05);
        }

        .card-status {
          position: absolute;
          top: 15px;
          right: 15px;
          background-color: #fff !important;
          border: 1px solid #ccc;
          font-size: 12px;
          padding: 0.4em 0.8em;
        }

        .card-status.booked { border-color: #F44336; }
        .card-status.available { border-color: #4CAF50; }

        .star-icon-bs { font-size: 1rem; line-height: 1; margin-right: 1px; }
        .star-filled, .star-filled-half { color: var(--brand-accent); }
        .star-empty { color: #ccc; }

        .form-control:focus {
          border-color: var(--brand-primary) !important;
          box-shadow: 0 0 0 0.25rem rgba(28,117,187,0.25) !important;
        }
      `}</style>

      <div className="printify-app-wrapper-bs">
        <Container className="my-5">
          {/* Hero/Search Section */}
          <div className="text-center pt-5 pb-4">
            <h1 className="fw-semibold display-5">Find the Perfect Designer</h1>
            <p className="text-muted fs-6 mb-5 mx-auto" style={{ maxWidth: "500px" }}>
              From logos to packaging, connect with creative experts who can bring your vision to life.
            </p>

            <div className="search-container-bs position-relative mx-auto" style={{ width: "80%" }}>
              <FormControl
                className="p-3 shadow-sm border"
                placeholder="Search for 'business cards', 't-shirts'..."
                onFocus={() => setDropdownVisible(true)}
                onBlur={() => setTimeout(() => setDropdownVisible(false), 200)}
              />
              {isDropdownVisible && <SearchDropdown />}
            </div>
          </div>

          {/* Design Cards */}
          <Row className="pt-4">
            {cardsData.map((card, index) => (
              <DesignCard key={index} {...card} />
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default DesignService;
