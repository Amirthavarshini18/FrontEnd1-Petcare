import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="siteHeader">
      <div className="logo">
        <img src={logo} alt="Furry Care Logo" className="logoImg" />
        Furry Care
      </div>
      <nav className="navLinks">
        <NavLink to="/home" className="navItem">Home</NavLink>
        <NavLink to="/products" className="navItem">Shop</NavLink>
        <NavLink to="/my-pets" className="navItem">My Pets</NavLink>
        <NavLink to="/add-pet" className="navItem">Add Pet</NavLink>
        <NavLink to="/contact" className="navItem">Contact</NavLink>
        <button onClick={handleLogout} className="navItem logoutBtn">Logout</button>
      </nav>
    </header>
  );
};

export default Header;
