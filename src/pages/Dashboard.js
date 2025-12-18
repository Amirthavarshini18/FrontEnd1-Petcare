import React from "react";
import "../Styles/Dashboard.css";
import logo from "../assets/logo.png";

const Dashboard = () => {
  return (
    <div className="dashboard">
      
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logoBox">
          <img src={logo} alt="logo" />
          <h2>PetCare</h2>
        </div>

        <ul className="menu">
          <li className="active">Dashboard</li>
          <li>Pets</li>
          <li>Schedules</li>
          <li>Reports</li>
          <li>Settings</li>
          <li className="logout">Logout</li>
        </ul>
      </aside>

      {/* MAIN AREA */}
      <main className="mainContent">
        
        {/* HEADER */}
        <header className="topBar">
          <h1>Dashboard</h1>
          <div className="userBox">
            <span>Hello, Amirtha 👋</span>
          </div>
        </header>

        {/* STATS CARDS */}
        <section className="stats">
          <div className="statCard">
            <h3>Total Pets</h3>
            <p>5</p>
          </div>

          <div className="statCard">
            <h3>Feeding Today</h3>
            <p>3</p>
          </div>

          <div className="statCard">
            <h3>Upcoming Tasks</h3>
            <p>7</p>
          </div>
        </section>

        {/* INFO SECTION */}
        <section className="infoBox">
          <h2>Quick Overview</h2>
          <p>
            Manage your pets, schedules, and daily activities from one place.
            Stay organized and never miss an important task.
          </p>
        </section>

      </main>
    </div>
  );
};

export default Dashboard;
