import AdminMetrics from "../components/Admin/AdminMetrics";
import AdminUsersTable from "../components/Admin/AdminUsersTable";
import AdminStoresTable from "../components/Admin/AdminStoresTable";
import "../stylesheets/Admin/AdminDashboard.css";

const AdminDashboard = () => {
  // Static sample data
  const metrics = {
    totalUsers: 18,
    totalStores: 7,
    totalRatings: 52
  };

  const users = [
    { id: 1, name: "John Doe", email: "john@mail.com", role: "NORMAL", address: "Pune" },
    { id: 2, name: "Amit Sharma", email: "amit@mail.com", role: "OWNER", address: "Mumbai" },
    { id: 3, name: "Admin User", email: "admin@mail.com", role: "ADMIN", address: "Delhi" },
  ];

  const stores = [
    { id: 1, name: "Alpha Supermart", address: "Kothrud", avgRating: 4.3 },
    { id: 2, name: "Bravo Electronics", address: "Baner", avgRating: 3.8 },
    { id: 3, name: "Charlie Books", address: "Hinjewadi", avgRating: 4.9 },
  ];

  return (
    <div className="admin-dashboard">
      <header>
        <h1>System Administrator Dashboard</h1>
        <p className="subtitle">Manage users, stores & platform insights</p>
      </header>

      {/* Metrics Cards */}
      <AdminMetrics metrics={metrics} />

      {/* Actions */}
      <div className="admin-actions">
        <button className="btn primary">Add User</button>
        <button className="btn primary">Add Store</button>
      </div>

      {/* Users Section */}
      <section>
        <h2 className="section-title">Users</h2>

        <div className="filter-bar">
          <input type="text" placeholder="Search by name/email..." className="input"/>
          <select className="input">
            <option value="">Filter by Role</option>
            <option>ADMIN</option>
            <option>OWNER</option>
            <option>NORMAL</option>
          </select>
        </div>

        <AdminUsersTable users={users} />
      </section>

      {/* Stores Section */}
      <section>
        <h2 className="section-title">Stores</h2>

        <AdminStoresTable stores={stores} />
      </section>
    </div>
  );
};

export default AdminDashboard;
