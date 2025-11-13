import React from "react";
import "../App.css";

export default function Contact() {
  return (
    <section className="contact">
      <h3>Get in Touch</h3>
      <p>We’d love to hear from you! Reach us for custom furniture or bulk orders.</p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4" required></textarea>
        <button className="btn">Send Message</button>
      </form>
    </section>
  );
}
