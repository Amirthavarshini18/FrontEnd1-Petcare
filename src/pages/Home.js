import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Home.css";

const categories = [
  { 
    id: 1, 
    title: "Pet Store", 
    description: "Premium quality food, treats and accessories for your pets",
    image: "/Images/Images/FeedingSchedule.png", 
    path: "/products" 
  },
  { 
    id: 2, 
    title: "Pet Care Dashboard", 
    description: "Manage your pets' health records and feeding schedules",
    image: "/Images/Images/HealthTracking.png", 
    path: "/my-pets" 
  },
  { 
    id: 3, 
    title: "Add New Pet", 
    description: "Register a new pet to start tracking their care",
    image: "/Images/Images/Contact.png", 
    path: "/add-pet" 
  },
];

const Home = () => {
  return (
    <div>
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
          <h1>Furry Care - Pet Store & Care Scheduler</h1>
          <p>Shop premium pet products and manage your pets' health & feeding schedules in one place.</p>
          <Link to="/products">
            <button className="heroBtn">Shop Now</button>
          </Link>
        </div>
      </section>

      <section className="aboutBrand">
        <h2>Complete Pet Care Solution</h2>
        <p>
          Shop for premium pet products and manage your pets' complete care schedule. 
          Track feeding times, health records, appointments, and more - all in one platform.
        </p>
      </section>

      <section className="cardContainer">
        <h2 style={{textAlign: 'center', marginBottom: '30px', fontSize: '2rem'}}>Get Started</h2>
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