import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔹 Dummy login logic (temporary, no backend)
    if (email === "user@gmail.com" && password === "1234") {
      localStorage.setItem("role", "user");
      navigate("/"); // go to Home Page
    } 
    else if (email === "designer@gmail.com" && password === "1234") {
      localStorage.setItem("role", "designer");
      navigate("/designerdashboard"); // go to Designer Dashboard
    } 
    else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div style={{ marginTop: "100px", textAlign: "center" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
