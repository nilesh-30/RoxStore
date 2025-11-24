import { useState } from "react";
import { Link } from "react-router-dom";
import {
    validateName,
    validateEmail,
    validatePassword,
    validateAddress
} from "../utils/validation";
import "../stylesheets/auth/auth.css";

const SignupPage = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        password: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {
            name: validateName(form.name),
            email: validateEmail(form.email),
            address: validateAddress(form.address),
            password: validatePassword(form.password),
        };

        setErrors(newErrors);

        if (Object.values(newErrors).some((err) => err)) return;

        alert("Signup Form Passed Validation!");
    };

    return (
        <div className="auth-container">
            <h1>Create Account</h1>

            <form className="auth-card" onSubmit={handleSubmit}>

                <label>Name</label>
                <input
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}

                <label>Email</label>
                <input
                    name="email"
                    placeholder="example@mail.com"
                    value={form.email}
                    onChange={handleChange}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}

                <label>Address</label>
                <textarea
                    name="address"
                    placeholder="Your address"
                    value={form.address}
                    onChange={handleChange}
                />
                {errors.address && <p className="error-text">{errors.address}</p>}

                <label>Password</label>
                <input
                    name="password"
                    type="password"
                    placeholder="Strong password"
                    value={form.password}
                    onChange={handleChange}
                />
                {errors.password && <p className="error-text">{errors.password}</p>}

                <button className="btn primary" type="submit">Sign Up</button>
            </form>

            <Link to="/login" className="switch-link">Already have an account? Login</Link>
        </div>
    );
};

export default SignupPage;
