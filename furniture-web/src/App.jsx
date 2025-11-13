import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Cart from "./pages/Cart";
import AuthPage from "./pages/Authpage";
import ProductDetail from "./pages/ProductDetail"; // ✅ Add this import
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

export default function App() {
  // 🛒 Shared cart state for Products, Cart, and ProductDetail pages
  const [cart, setCart] = useState([]);

  // Remove product from cart
  function handleRemoveFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }

  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Public Route */}
        <Route path="/signup" element={<AuthPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              {/* ✅ Pass cart and setter to Products */}
              <Products cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              {/* ✅ Pass cart and remove handler to Cart */}
              <Cart cart={cart} onRemove={handleRemoveFromCart} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/product/:name"
          element={
            <ProtectedRoute>
              {/* ✅ Product detail route */}
              <ProductDetail cart={cart} />
            </ProtectedRoute>
          }
        />
      </Routes>

      <Footer />
    </Router>
  );
}
