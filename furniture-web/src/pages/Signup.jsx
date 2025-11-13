import React, { useState } from "react";
import "../App.css";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      const url = isLogin ? "/api/auth/login" : "/api/auth/register";
      const body = isLogin
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(isLogin ? "Login successful!" : "Signup successful!");
        // Save token if login successful
        if (isLogin && data.token) {
          localStorage.setItem("token", data.token);
        }
      } else {
        setMessage(data.message || "Failed.");
      }
    } catch {
      setMessage("An error occurred.");
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-toggle">
        <button onClick={() => setIsLogin(true)} className={isLogin ? "active" : ""}>Login</button>
        <button onClick={() => setIsLogin(false)} className={!isLogin ? "active" : ""}>Sign Up</button>
      </div>
      <h3>{isLogin ? "Log In" : "Sign Up"}</h3>
      <form onSubmit={handleSubmit} className="auth-form">
        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button className="btn" type="submit">{isLogin ? "Log In" : "Sign Up"}</button>
      </form>
      {message && <p className="auth-message">{message}</p>}
    </section>
  );
}
