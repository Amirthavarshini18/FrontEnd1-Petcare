// src/components/Categories.js
import React from "react";
import "./Categories.css";

const categories = [
  { id: 1, title: "Dog Food", image: "/Images/dog-food.jpg" },
  { id: 2, title: "Cat Toys", image: "/Images/cat-toys.jpg" },
  { id: 3, title: "Pet Accessories", image: "/Images/accessories.jpg" },
];

const Categories = () => {
  return (
    <section className="categories-section">
      <h2>Shop by Category</h2>
      <div className="categories-container">
        {categories.map((cat) => (
          <div key={cat.id} className="category-card">
            <img src={cat.image} alt={cat.title} />
            <h3>{cat.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
