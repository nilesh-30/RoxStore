import { useState } from "react";
import { Link } from "react-router-dom";
import "../stylesheets/auth/auth.css";
import { validateEmail } from "../utils/validation";

const LoginPage = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();

        let newErrors = {};

        newErrors.email = validateEmail(form.email);
        if (!form.password) newErrors.password = "Password is required.";

        setErrors(newErrors);

        if (Object.values(newErrors).some((err) => err)) return;

        alert("Login Successful Validation!");
    };

    return (
        <div className="auth-container">
            <h1>Login</h1>

            <form className="auth-card" onSubmit={handleSubmit}>

                <label>Email</label>
                <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}

                <label>Password</label>
                <input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                {errors.password && <p className="error-text">{errors.password}</p>}

                <button className="btn primary">Login</button>
            </form>
            <Link to="/signup" className="switch-link">Don't have an account? Sign up</Link>
        </div>
    );
};

export default LoginPage;

