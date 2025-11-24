import { useState } from "react";
import {
    validateStoreName,
    validateAddress,
    validateEmail
} from "../utils/validation";
import "../stylesheets/adminForms.css";

const AdminAddStorePage = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        ownerId: "",
    });

    const [errors, setErrors] = useState({});

    // Real-time validation
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({ ...form, [name]: value });

        let error = "";

        if (name === "name") error = validateStoreName(value);
        if (name === "address") error = validateAddress(value);
        if (name === "email") error = value ? validateEmail(value) : "";

        setErrors((prev) => ({ ...prev, [name]: error }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Final check
        const newErrors = {
            name: validateStoreName(form.name),
            address: validateAddress(form.address),
            email: form.email ? validateEmail(form.email) : null
        };

        setErrors(newErrors);

        if (Object.values(newErrors).some((e) => e)) return;

        alert("Store Created Successfully!");
    };

    return (
        <div className="admin-form-container">
            <h1>Add Store</h1>

            <form className="admin-form-card" onSubmit={handleSubmit}>

                {/* Store Name */}
                <label>Store Name</label>
                <input
                    name="name"
                    placeholder="Enter store name"
                    value={form.name}
                    onChange={handleChange}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}

                {/* Store Email */}
                <label>Store Email</label>
                <input
                    name="email"
                    placeholder="Store email"
                    value={form.email}
                    onChange={handleChange}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}

                {/* Address */}
                <label>Address</label>
                <textarea
                    name="address"
                    placeholder="Store address"
                    value={form.address}
                    onChange={handleChange}
                    rows="4"
                ></textarea>
                {errors.address && <p className="error-text">{errors.address}</p>}

                {/* Owner ID */}
                <label>Store Owner</label>
                <input
                    name="ownerId"
                    placeholder="Enter owner user ID"
                    value={form.ownerId}
                    onChange={(e) =>
                        setForm({ ...form, ownerId: e.target.value })
                    }
                />

                <button className="btn primary" type="submit">
                    Add Store
                </button>

            </form>
        </div>
    );
};

export default AdminAddStorePage;
