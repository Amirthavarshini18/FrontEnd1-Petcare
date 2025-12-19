import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./../Styles/Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (email && password) {
      localStorage.setItem("auth", "true");
      localStorage.setItem("user", JSON.stringify({ email, name: email.split('@')[0] }));
      
      window.dispatchEvent(new Event('loginSuccess'));
      
      console.log('✅ Login bypassed, navigating to home');
      alert("Login successful!");
      
      setTimeout(() => {
        navigate("/home");
      }, 100);
    } else {
      alert("Please enter email and password");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (email && password) {
      alert("Registration successful! Please login.");
      setIsRegister(false);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="loginContainer">
      <div className="loginBox">
        <h2>{isRegister ? "Register" : "Login"}</h2>

        <form onSubmit={isRegister ? handleRegister : handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isRegister && (
            <>
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </>
          )}

          <button type="submit" className="btnSubmit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p className="toggleText">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
