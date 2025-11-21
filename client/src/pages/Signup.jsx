import { useState } from "react";
import "../stylesheets/auth/auth.css";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-container">
      <h1>Create Account</h1>

      <div className="auth-card">
        <label>Name</label>
        <input
          name="name"
          placeholder="Your full name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          name="email"
          placeholder="example@mail.com"
          value={form.email}
          onChange={handleChange}
        />

        <label>Address</label>
        <input
          name="address"
          placeholder="Your address"
          value={form.address}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          placeholder="Strong password"
          value={form.password}
          onChange={handleChange}
        />

        <button className="btn primary">Sign Up</button>
      </div>

      <p className="switch-link">Already have an account? Login</p>
    </div>
  );
};

export default Signup;
