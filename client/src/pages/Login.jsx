import { useState } from "react";
import "../stylesheets/auth/auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="auth-container">
      <h1>Login</h1>

      <div className="auth-card">
        <label>Email</label>
        <input
          type="email"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn primary">Login</button>
      </div>

      <p className="switch-link">Don't have an account? Sign up</p>
    </div>
  );
};

export default Login;
