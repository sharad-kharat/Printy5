import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterAsUser = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ name: form.name, email: form.email, password: form.password, role: "user" });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully — please login.");
    navigate("/login-user");
  };

  return (
    <div className="container py-5">
      <h2>Register as User</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
        <div className="mb-3">
          <input name="name" className="form-control" placeholder="Full name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <input name="email" type="email" className="form-control" placeholder="Email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <input name="password" type="password" className="form-control" placeholder="Password" value={form.password} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <input name="confirmPassword" type="password" className="form-control" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} required />
        </div>
        <button className="btn btn-primary" type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterAsUser;
