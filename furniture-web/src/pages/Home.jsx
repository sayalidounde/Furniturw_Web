import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Transform Your Space</h2>
          <p>Luxury furniture for every corner of your home.</p>
          <Link to="/products" className="btn">Shop Now</Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured">
        <h3>Our Bestsellers</h3>
        <div className="product-grid">
          {[
            { name: "Modern Sofa", img: "/images/sofa.jpg" },
            { name: "Wooden Dining Set", img: "/images/dining.webp" },
            { name: "Classic Armchair", img: "/images/armc.jpg" },
          ].map((item) => (
            <div key={item.name} className="card">
              <img src={item.img} alt={item.name} />
              <h4>{item.name}</h4>
              <p>High-quality, durable, and stylish.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
