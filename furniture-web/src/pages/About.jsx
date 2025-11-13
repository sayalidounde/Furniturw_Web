import React from "react";
import "../App.css";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          <img src="/images/about-furniture.jpg" alt="Furniture showroom" />
        </div>

        <div className="about-content">
          <h3>About Our Store</h3>
          <p>
            Welcome to <strong>CozyHome</strong> — where timeless design meets
            modern comfort. We are passionate about creating furniture that
            turns your house into a beautiful, cozy home. Every piece is crafted
            with precision, quality materials, and love for design.
          </p>
          <p>
            Whether you are looking for elegant sofas, luxurious dining sets, or
            minimalistic decor, we have something for every style and budget.
            Our mission is to combine aesthetics with functionality — because
            your space deserves nothing less.
          </p>
          <p>
            Visit our showroom or shop online for the latest trends in
            handcrafted wooden furniture. Experience comfort, durability, and
            beauty — all in one place.
          </p>
        </div>
      </div>
    </section>
  );
}
