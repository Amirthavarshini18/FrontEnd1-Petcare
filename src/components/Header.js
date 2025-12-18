import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="siteHeader">
      <div className="logo">PetCare</div>
      <nav className="navLinks">
        <NavLink to="/" end className="navItem">Home</NavLink>
        <NavLink to="/products" className="navItem">Products</NavLink>
        <NavLink to="/contact" className="navItem">Contact</NavLink>
        <NavLink to="/login" className="navItem">Login</NavLink>
        <NavLink to="/admin" className="navItem">Admin</NavLink>
      </nav>
    </header>
  );
};

export default Header;
