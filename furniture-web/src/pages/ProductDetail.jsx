import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../App.css";

export default function ProductDetail({ cart }) {
  const { name } = useParams();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [isAddressSubmitted, setIsAddressSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentDetails, setPaymentDetails] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [upiCode, setUpiCode] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const product = cart.find((item) => item.name === name);

  useEffect(() => {
    // generate new random UPI code each time
    if (paymentMethod === "UPI") {
      const code = "TXN" + Math.floor(100000 + Math.random() * 900000);
      setUpiCode(code);
    }
  }, [paymentMethod]);

  if (!product) {
    return (
      <div className="product-detail">
        <p>Product not found.</p>
        <button className="btn" onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleAddressSubmit = () => {
    const allFilled = Object.values(address).every((v) => v.trim() !== "");
    if (!allFilled) {
      alert("Please fill all address fields.");
      return;
    }
    setIsAddressSubmitted(true);
  };

  const handleInputChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    // ✅ Take username from full name entered in address
    const username = address.fullName?.trim();
    if (!username) {
      alert("Please enter your full name in the address before placing the order.");
      return;
    }

    // Field validations
    if (paymentMethod === "Card") {
      if (
        !paymentDetails.cardNumber ||
        !paymentDetails.cardName ||
        !paymentDetails.expiry ||
        !paymentDetails.cvv
      ) {
        alert("Please fill all credit card details before placing the order.");
        return;
      }
    }

    if (paymentMethod === "UPI" && !paymentDetails.upiId) {
      alert("Please enter your UPI ID before placing the order.");
      return;
    }

    // ✅ Include username = address.fullName
    const orderData = {
      username,
      product,
      address,
      paymentMethod,
      paymentDetails,
      upiCode,
      orderDate: new Date(),
    };

    try {
      setIsPlacingOrder(true);
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error("Failed to place order");
      }

      console.log("✅ Order saved to MongoDB with username:", username);
      setOrderPlaced(true);

      setTimeout(() => navigate("/"), 3000);
    } catch (err) {
      console.error("❌ Backend error:", err);
      alert("Error saving order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="product-detail">
      <img src={product.img} alt={product.name} />
      <h2>{product.name}</h2>
      <p className="price">{product.price}</p>
      <p>{product.description}</p>

      {/* Address Form */}
      {!isAddressSubmitted && !orderPlaced && (
        <div className="address-form">
          <h3>Enter Delivery Address</h3>
          {["fullName", "phone", "street", "city", "state", "pincode"].map(
            (field) => (
              <input
                key={field}
                type="text"
                name={field}
                placeholder={field.replace(/([A-Z])/g, " $1").toUpperCase()}
                onChange={handleAddressChange}
                required
              />
            )
          )}
          <button className="btn" onClick={handleAddressSubmit}>
            Save & Continue
          </button>
        </div>
      )}

      {/* Payment Options */}
      {isAddressSubmitted && !paymentMethod && !orderPlaced && (
        <div className="payment-options">
          <h3>Select Payment Method</h3>
          <button className="btn" onClick={() => setPaymentMethod("COD")}>
            Cash on Delivery
          </button>
          <button className="btn" onClick={() => setPaymentMethod("Card")}>
            Credit Card
          </button>
          <button className="btn" onClick={() => setPaymentMethod("UPI")}>
            UPI Payment
          </button>
        </div>
      )}

      {/* COD Section */}
      {paymentMethod === "COD" && !orderPlaced && (
        <div className="payment-section">
          <h4>Cash on Delivery Selected</h4>
          <button
            className="btn"
            onClick={handlePlaceOrder}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}

      {/* Credit Card Section */}
      {paymentMethod === "Card" && !orderPlaced && (
        <div className="payment-section">
          <h4>Enter Credit Card Details</h4>
          <input
            type="text"
            name="cardNumber"
            placeholder="Card Number"
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="cardName"
            placeholder="Name on Card"
            onChange={handleInputChange}
            required
          />
          <div className="card-row">
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              onChange={handleInputChange}
              required
            />
            <input
              type="password"
              name="cvv"
              placeholder="CVV"
              onChange={handleInputChange}
              required
            />
          </div>
          <button
            className="btn"
            onClick={handlePlaceOrder}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}

      {/* UPI Section */}
      {paymentMethod === "UPI" && !orderPlaced && (
        <div className="payment-section">
          <h4>UPI Payment</h4>
          <p>
            Pay to: <strong>shop@upi</strong>
          </p>
          <p>
            Transaction Code: <strong>{upiCode}</strong>
          </p>

          <div className="upi-qr-box">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?data=${upiCode}&size=150x150`}
              alt="Scan to pay QR"
            />
            <p>Scan this QR to pay using any UPI app</p>
          </div>

          <input
            type="text"
            name="upiId"
            placeholder="Enter your UPI ID (example@upi)"
            onChange={handleInputChange}
            required
          />
          <button
            className="btn"
            onClick={handlePlaceOrder}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}

      {/* Success Message */}
      {orderPlaced && (
        <div className="success-message">
          🎉 <h3>Order Placed Successfully!</h3>
          <p>Your order will be delivered to:</p>
          <p>
            {address.fullName}, {address.street}, {address.city},{" "}
            {address.state} - {address.pincode}
          </p>
          <p>📞 {address.phone}</p>
        </div>
      )}

      <button className="btn back-btn" onClick={() => navigate("/cart")}>
        Back to Cart
      </button>
    </div>
  );
}
