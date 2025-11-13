import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Cart({ cart, onRemove }) {
  const navigate = useNavigate();

  return (
    <section className="cart-section">
      <h3>Your Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item, idx) => (
            <li key={idx} className="cart-item">
              <img src={item.img} alt={item.name} className="cart-item-image" />
              <div>
                <h4>{item.name}</h4>
                <p className="price">{item.price}</p>
              </div>
              <div className="cart-buttons">
                <button className="btn" onClick={() => navigate(`/product/${item.name}`)}>
                  Buy Now
                </button>
                {onRemove && (
                  <button className="btn remove" onClick={() => onRemove(idx)}>
                    Remove
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
