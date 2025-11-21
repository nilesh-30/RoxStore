import  { useState } from "react";
import "../stylesheets/adminForms.css";

const AdminAddUser = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "NORMAL",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="admin-form-container">
      <h1>Add New User</h1>

      <div className="admin-form-card">
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Address</label>
        <input name="address" value={form.address} onChange={handleChange} />

        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={handleChange} />

        <label>Role</label>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="NORMAL">Normal User</option>
          <option value="OWNER">Store Owner</option>
          <option value="ADMIN">Admin User</option>
        </select>

        <button className="btn primary">Create User</button>
      </div>
    </div>
  );
};

export default AdminAddUser;
