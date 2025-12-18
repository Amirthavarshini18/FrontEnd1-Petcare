// src/components/Hero.js
import React from "react";
import "./Hero.css"; // create Hero.css for styling

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Premium Pet Care Products</h1>
        <p>Natural, safe, and tailored for your furry friends.</p>
        <button className="cta-btn">Shop Now</button>
      </div>
    </section>
  );
};

export default Hero;
