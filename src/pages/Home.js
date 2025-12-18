import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Home.css";

const categories = [
  { 
    id: 1, 
    title: "Pet Food & Nutrition", 
    description: "Premium quality food and treats for your beloved pets",
    image: "/Images/Images/FeedingSchedule.png", 
    path: "/products" 
  },
  { 
    id: 2, 
    title: "Health & Wellness", 
    description: "Essential supplements and health products for pet care",
    image: "/Images/Images/HealthTracking.png", 
    path: "/products" 
  },
  { 
    id: 3, 
    title: "Pet Accessories", 
    description: "Collars, toys and daily care items for your pets",
    image: "/Images/Images/beagle.png", 
    path: "/products" 
  },
];

const Home = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="heroSection"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/Images/Images/Header.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "80vh",
        }}
      >
        <div className="heroContent">
          <h1>Furry Care - Premium Pet Store</h1>
          <p>Everything your pets need for a healthy and happy life.</p>
          <Link to="/products">
            <button className="heroBtn">Shop Now</button>
          </Link>
        </div>
      </section>

      {/* ABOUT BRAND */}
      <section className="aboutBrand">
        <h2>Why Choose Our Pet Store</h2>
        <p>
          We provide premium quality pet products including nutritious food, health supplements, 
          and essential accessories. Your pet's health and happiness is our priority.
        </p>
      </section>

      {/* CATEGORY CARDS WITH TEXT */}
      <section className="cardContainer">
        <h2 style={{textAlign: 'center', marginBottom: '30px', fontSize: '2rem'}}>Shop by Category</h2>
        <div className="cardsGrid">
          {categories.map((cat) => (
            <Link key={cat.id} to={cat.path} className="categoryCardLink">
              <div className="categoryCard">
                <img src={cat.image} alt={cat.title} />
                <div className="cardContent">
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;