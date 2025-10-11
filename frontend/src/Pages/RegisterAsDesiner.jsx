import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const RegisterAsDesigner = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    skills: "",
    experience: "",
    tools: "",
    portfolio: "",
  });

  // Handle field change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear specific error when user types
  };

  // Validation logic
  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Enter a valid email";
      if (!formData.password.trim())
        newErrors.password = "Password is required";
      else if (formData.password.length < 6)
        newErrors.password = "Password must be at least 6 characters";
    } else if (step === 2) {
      if (!formData.skills.trim()) newErrors.skills = "Please mention your skills";
      if (!formData.experience.trim())
        newErrors.experience = "Please add your experience";
      if (!formData.tools.trim()) newErrors.tools = "Please list the tools you use";
    } else if (step === 3) {
      if (!formData.portfolio.trim())
        newErrors.portfolio = "Portfolio link is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Next / Prev step logic
  const nextStep = () => {
    if (validateStep()) setStep((prev) => prev + 1);
  };
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const newUser = { ...formData, role: "designer" };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    alert("🎉 Registration successful!");
    navigate("/desinerdashbord");
  };

  // Animation
  const pageVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  return (
    <div className="container py-5" style={{ maxWidth: 600 }}>
      <h2 className="text-center mb-4 fw-bold">Register as Designer</h2>

      <div className="card shadow p-4 border-0 rounded-4">
        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.4 }}
            >
              <h4>Step 1: Basic Information</h4>
              <div className="mb-3">
                <label>Name</label>
                <input
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <small className="text-danger">{errors.name}</small>}
              </div>
              <div className="mb-3">
                <label>Email</label>
                <input
                  className="form-control"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <small className="text-danger">{errors.email}</small>}
              </div>
              <div className="mb-3">
                <label>Password</label>
                <input
                  className="form-control"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password && <small className="text-danger">{errors.password}</small>}
              </div>
              <div className="d-flex justify-content-end">
                <button className="btn btn-primary" onClick={nextStep}>
                  Next →
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.4 }}
            >
              <h4>Step 2: Professional Details</h4>
              <div className="mb-3">
                <label>Skills (e.g. UI/UX, Illustration)</label>
                <input
                  className="form-control"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                />
                {errors.skills && <small className="text-danger">{errors.skills}</small>}
              </div>
              <div className="mb-3">
                <label>Experience (Years)</label>
                <input
                  className="form-control"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                />
                {errors.experience && (
                  <small className="text-danger">{errors.experience}</small>
                )}
              </div>
              <div className="mb-3">
                <label>Design Tools (e.g. Figma, Photoshop)</label>
                <input
                  className="form-control"
                  name="tools"
                  value={formData.tools}
                  onChange={handleChange}
                />
                {errors.tools && <small className="text-danger">{errors.tools}</small>}
              </div>
              <div className="d-flex justify-content-between">
                <button className="btn btn-secondary" onClick={prevStep}>
                  ← Back
                </button>
                <button className="btn btn-primary" onClick={nextStep}>
                  Next →
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageVariants}
              transition={{ duration: 0.4 }}
            >
              <h4>Step 3: Portfolio & Submit</h4>
              <div className="mb-3">
                <label>Portfolio Link (Behance, Dribbble, etc.)</label>
                <input
                  className="form-control"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                />
                {errors.portfolio && (
                  <small className="text-danger">{errors.portfolio}</small>
                )}
              </div>

              <div className="d-flex justify-content-between">
                <button className="btn btn-secondary" onClick={prevStep}>
                  ← Back
                </button>
                <button className="btn btn-success" onClick={handleSubmit}>
                  Submit ✔
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step Indicators */}
        <div className="d-flex justify-content-center mt-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`mx-1 rounded-circle ${
                n === step ? "bg-primary" : "bg-secondary"
              }`}
              style={{ width: 12, height: 12 }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegisterAsDesigner;
