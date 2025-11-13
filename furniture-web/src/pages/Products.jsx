import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const products = [
  { name: "Sofa Set", img: "/images/sofa.jpg", price: "₹24,999", description: "Comfortable 3-seater modern sofa." },
  { name: "Dining Table", img: "/images/dinning.webp", price: "₹18,499", description: "6-seater wooden dining table." },
  { name: "Queen Bed", img: "/images/bed.jpg", price: "₹34,999", description: "Spacious queen-size bed with storage." },
  { name: "Armchair", img: "/images/armchair.jpg", price: "₹9,499", description: "Cozy single-seater fabric armchair." },
  { name: "Wardrobe", img: "/images/wardrobe.avif", price: "₹22,999", description: "Large wardrobe with mirror and shelves." },
  { name: "Coffee Table", img: "/images/table.jpg", price: "₹6,999", description: "Modern glass-top coffee table." },
];

export default function Products({ cart, setCart }) {
  const navigate = useNavigate();

  function handleAddToCart(product) {
    setCart([...cart, product]);
    navigate("/cart"); // redirect to cart page after adding
  }

  return (
    <section className="products">
      <h3>All Products</h3>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.name} className="card">
            <img src={p.img} alt={p.name} />
            <h4>{p.name}</h4>
            <p className="price">{p.price}</p>
            <button className="btn" onClick={() => handleAddToCart(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
