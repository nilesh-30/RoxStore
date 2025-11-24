import { useState } from "react";
import {
    validateName,
    validateEmail,
    validatePassword,
    validateRole
} from "../utils/validation";
import "../stylesheets/adminForms.css";

const AdminAddUserPage = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        password: "",
        role: "NORMAL",
    });

    const [errors, setErrors] = useState({});

    // Real-time validation for each field
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({ ...form, [name]: value });

        let error = "";

        if (name === "name") error = validateName(value);
        if (name === "email") error = validateEmail(value);
        if (name === "password") error = validatePassword(value);
        if (name === "role") error = validateRole(value);

        setErrors((prev) => ({ ...prev, [name]: error }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Final validation check
        const newErrors = {
            name: validateName(form.name),
            email: validateEmail(form.email),
            password: validatePassword(form.password),
            role: validateRole(form.role)
        };

        setErrors(newErrors);

        if (Object.values(newErrors).some((e) => e)) return;

        alert("User Created (Validated!)");
    };

    return (
        <div className="admin-form-container">
            <h1>Add New User</h1>

            <form className="admin-form-card" onSubmit={handleSubmit}>

                {/* Name */}
                <label>Name</label>
                <input
                    name="name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={handleChange}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}

                {/* Email */}
                <label>Email</label>
                <input
                    name="email"
                    placeholder="example@mail.com"
                    value={form.email}
                    onChange={handleChange}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}

                {/* Address */}
                <label>Address</label>
                <textarea
                    name="address"
                    placeholder="User address"
                    value={form.address}
                    onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                    }
                    rows="4"
                ></textarea>

                {/* Password */}
                <label>Password</label>
                <input
                    name="password"
                    type="password"
                    placeholder="Strong password"
                    value={form.password}
                    onChange={handleChange}
                />
                {errors.password && <p className="error-text">{errors.password}</p>}

                {/* Role */}
                <label>User Role</label>
                <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                >
                    <option value="NORMAL">Normal User</option>
                    <option value="OWNER">Store Owner</option>
                    <option value="ADMIN">Admin User</option>
                </select>
                {errors.role && <p className="error-text">{errors.role}</p>}

                <button className="btn primary" type="submit">
                    Create User
                </button>

            </form>
        </div>
    );
};

export default AdminAddUserPage;
