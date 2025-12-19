import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";
import PetForm from "./pages/PetForm";
import MyPets from "./pages/MyPets";
import PetDetail from "./pages/PetDetail";
import Cart from "./pages/Cart";
import HealthRecords from "./pages/HealthRecords";
import Appointments from "./pages/Appointments";
import Header from "./components/Header";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("auth") === "true"
  );

  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem("auth") === "true";
      setIsAuthenticated(authStatus);
    };
    
    // Listen for storage changes
    window.addEventListener('storage', checkAuth);
    
    // Custom event for login success
    window.addEventListener('loginSuccess', checkAuth);
    
    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('loginSuccess', checkAuth);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/home" : "/login"} />} />
        
        {/* Protected Routes */}
        <Route path="/home" element={
          isAuthenticated ? (
            <>
              <Header />
              <Home />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/products" element={
          isAuthenticated ? (
            <>
              <Header />
              <Products />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/contact" element={
          isAuthenticated ? (
            <>
              <Header />
              <Contact />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/admin" element={
          isAuthenticated ? (
            <>
              <Header />
              <AdminDashboard />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/add-pet" element={
          isAuthenticated ? (
            <>
              <Header />
              <PetForm />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/my-pets" element={
          isAuthenticated ? (
            <>
              <Header />
              <MyPets />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/pet/:id" element={
          isAuthenticated ? (
            <>
              <Header />
              <PetDetail />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/cart" element={
          isAuthenticated ? (
            <>
              <Header />
              <Cart />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/pet/:id/health" element={
          isAuthenticated ? (
            <>
              <Header />
              <HealthRecords />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
        
        <Route path="/pet/:id/appointments" element={
          isAuthenticated ? (
            <>
              <Header />
              <Appointments />
            </>
          ) : (
            <Navigate to="/login" />
          )
        } />
      </Routes>
    </BrowserRouter>
  );
}
export default App;