import { useState } from "react";
import "../stylesheets/adminForms.css";

const AdminAddStore = () => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    email: "",
    ownerId: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="admin-form-container">
      <h1>Add Store</h1>

      <div className="admin-form-card">
        <label>Store Name</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Store Email (Optional)</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Address</label>
        <input name="address" value={form.address} onChange={handleChange} />

        <label>Store Owner (User ID)</label>
        <input
          name="ownerId"
          placeholder="Enter owner user ID"
          value={form.ownerId}
          onChange={handleChange}
        />

        <button className="btn primary">Add Store</button>
      </div>
    </div>
  );
};

export default AdminAddStore;
