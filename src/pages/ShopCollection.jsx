import React, { useState, useEffect, useRef } from "react";
import "./ShopCollection.css";

// ── Products Data ──────────────────────────────────────────────────────────────
const allProducts = [
  { id: 1, category: "Sarees",         name: "Royal Silk Saree",    price: "6,499",  img: "https://i.pinimg.com/736x/db/f2/b5/dbf2b547461599825ba82cafd48165ec.jpg" },
  { id: 2, category: "Lehengas",       name: "Bridal Lehenga",      price: "18,999", img: "https://i.pinimg.com/736x/82/a9/6e/82a96e016f1c7ee1030eeb7cab034160.jpg" },
  { id: 3, category: "Gowns",          name: "Evening Gown",        price: "12,499", img: "https://i.pinimg.com/736x/70/11/18/701118dae0518f13b926e40798bca608.jpg" },
  { id: 4, category: "Custom Designs", name: "Bespoke Couture",     price: "25,000", img: "https://i.pinimg.com/736x/ac/31/be/ac31be39be1f2244c571980ba7729163.jpg" },
  { id: 5, category: "Tops",           name: "Designer Silk Top",   price: "3,499",  img: "https://i.pinimg.com/736x/92/77/1c/92771c742187803379ee6dd60806cef9.jpg" },
  { id: 6, category: "Kurtis",         name: "Embroidered Kurti",   price: "2,899",  img: "https://i.pinimg.com/474x/c9/06/70/c906704ebcd6078cdcd682056b370dce.jpg" },
  { id: 7, category: "Sarees",         name: "Georgette Saree",     price: "4,999",  img: "https://i.pinimg.com/474x/05/8e/e1/058ee14286755cc7969d111d7dc6588b.jpg" },
  { id: 8, category: "Lehengas",       name: "Festive Lehenga",     price: "14,999", img: "https://i.pinimg.com/736x/d7/aa/42/d7aa4296a3b5355a6a1e2093e491b098.jpg" },
  { id: 9, category: "Gowns",          name: "Red Carpet Gown",     price: "19,999", img: "https://i.pinimg.com/736x/f6/24/77/f62477496ea99a7cdd1c073d5ca3a134.jpg" },
  { id: 10, category: "Tops",          name: "Embroidered Blouse",  price: "2,499",  img: "https://i.pinimg.com/736x/fd/25/f0/fd25f032a225421cb81abdb0a4dc7976.jpg" },
  { id: 11, category: "Kurtis",        name: "Printed Anarkali",    price: "3,299",  img: "https://i.pinimg.com/736x/50/5a/5a/505a5ac1ae29199627583f0fd39aa20b.jpg" },
  { id: 12, category: "Custom Designs",name: "Couture Lehenga Set", price: "32,000", img: "https://i.pinimg.com/736x/e4/a0/06/e4a0065b9f660f02ff2753d34a7853f0.jpg" },
];

const categories = ["All", "Sarees", "Lehengas", "Gowns", "Custom Designs", "Tops", "Kurtis"];

export default function ShopCollection() {
  const [activeTab, setActiveTab] = useState("All");
  const gridRef = useRef(null);

  // ── Re-run scroll reveal whenever activeTab changes ────────────────────────
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".product-card");
    // slight delay so DOM has painted
    const timer = setTimeout(() => {
      cards.forEach((card) => card.classList.add("active"));
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const filteredProducts =
    activeTab === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === activeTab);

  return (
    <div className="shop-page">

      {/* 1. HERO / HEADER */}
      <div className="shop-header section-dark">
        <h1>SHOP COLLECTION</h1>
        <p>Find perfect for every occasion</p>

        <div className="shop-header-actions">
          <button
            className="primary-btn"
            onClick={() =>
              document.querySelector(".shop-filters")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Collection
          </button>

          <a
            href="https://wa.me/916397581978?text=Hi%2C%20I%20want%20to%20discuss%20a%20custom%20design."
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn secondary-btnit"
          >
            Custom Order
          </a>
        </div>
      </div>

      {/* 2. FILTERS & PRODUCTS */}
      <section className="shop-products-section section-light">
        <div className="shop-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeTab === cat ? "active" : ""}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ref on grid so we can target cards after filter change */}
        <div className="shop-grid" ref={gridRef}>
          {filteredProducts.map((product) => (
            <div className="product-card light-card" key={product.id}>
              <div className="product-img-wrap">
                <img src={product.img} alt={product.name} loading="lazy" />
                <button className="add-to-cart" title="Add to Cart">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
                <div className="rating">
                  <span>★★★★★</span> (130)
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BIG BANNER */}
      <section className="shop-banner-section section-dark">
        <div className="shop-banner">
          <div className="banner-content">
            <span className="banner-tag">21SS COLLECTION</span>
            <h2>BIG UNION</h2>
            <p>21SS CAPSULE COLLECTION <br /> EXCLUSIVE RELEASE — UP TO 50% OFF</p>
            <button className="primary-btn">SHOP NOW</button>
          </div>
        </div>
      </section>

    </div>
  );
}