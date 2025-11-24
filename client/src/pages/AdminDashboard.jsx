import { useState } from "react";
import AdminMetrics from "../components/Admin/AdminMetrics";
import AdminUsersTable from "../components/Admin/AdminUsersTable";
import AdminStoresTable from "../components/Admin/AdminStoresTable";
import AdminAddUserPage from "../pages/AdminAddUser";
import AdminAddStorePage from "../pages/AdminAddStore";
import Modal from "../components/Modal";
import { sortData } from "../utils/sortUtils";

import "../stylesheets/Admin/AdminDashboard.css";
import "../stylesheets/Modal.css";

const AdminDashboard = () => {
    const [showAddUser, setShowAddUser] = useState(false);
    const [showAddStore, setShowAddStore] = useState(false);

    const [userSearch, setUserSearch] = useState("");
    const [storeSearch, setStoreSearch] = useState("");

    // SORT STATES
    const [userSortField, setUserSortField] = useState(null);
    const [userSortDirection, setUserSortDirection] = useState("asc");

    const [storeSortField, setStoreSortField] = useState(null);
    const [storeSortDirection, setStoreSortDirection] = useState("asc");

    const users = [
        { id: 1, name: "John Doe", email: "john@mail.com", role: "NORMAL", address: "Pune" },
        { id: 2, name: "Amit Sharma", email: "amit@mail.com", role: "OWNER", address: "Mumbai" },
        { id: 3, name: "Admin User", email: "admin@mail.com", role: "ADMIN", address: "Delhi" },
    ];

    const stores = [
        { id: 1, name: "Alpha Supermart", email: "alpha@store.com", address: "Kothrud", avgRating: 4.3 },
        { id: 2, name: "Bravo Electronics", email: "bravo@store.com", address: "Baner", avgRating: 3.8 },
        { id: 3, name: "Charlie Books", email: "charlie@store.com", address: "Hinjewadi", avgRating: 4.9 },
    ];

    const metrics = { totalUsers: 18, totalStores: 7, totalRatings: 52 };

    // FILTER USERS
    const filteredUsers = users.filter((u) => {
        const search = userSearch.toLowerCase();
        return (
            u.name.toLowerCase().includes(search) ||
            u.email.toLowerCase().includes(search) ||
            u.address.toLowerCase().includes(search)
        );
    });

    // APPLY SORTING TO USERS
    const sortedUsers = sortData(filteredUsers, userSortField, userSortDirection);

    // FILTER STORES
    const filteredStores = stores.filter((s) => {
        const search = storeSearch.toLowerCase();
        return (
            s.name.toLowerCase().includes(search) ||
            s.email.toLowerCase().includes(search) ||
            s.address.toLowerCase().includes(search)
        );
    });

    // APPLY SORTING TO STORES
    const sortedStores = sortData(filteredStores, storeSortField, storeSortDirection);

    // HANDLE USER SORT CLICK
    const handleUserSort = (field) => {
        if (userSortField === field) {
            setUserSortDirection(userSortDirection === "asc" ? "desc" : "asc");
        } else {
            setUserSortField(field);
            setUserSortDirection("asc");
        }
    };

    // HANDLE STORE SORT CLICK
    const handleStoreSort = (field) => {
        if (storeSortField === field) {
            setStoreSortDirection(storeSortDirection === "asc" ? "desc" : "asc");
        } else {
            setStoreSortField(field);
            setStoreSortDirection("asc");
        }
    };

    return (
        <div className="admin-dashboard">
            <header>
                <h1>System Administrator Dashboard</h1>
                <p className="subtitle">Manage users, stores & platform insights</p>
            </header>

            <AdminMetrics metrics={metrics} />

            {/* ACTION BUTTONS */}
            <div className="admin-actions">
                <button className="btn primary" onClick={() => setShowAddUser(true)}>Add User</button>
                <button className="btn primary" onClick={() => setShowAddStore(true)}>Add Store</button>
            </div>

            {/* USERS TABLE */}
            <section>
                <h2 className="section-title">Users</h2>

                <input
                    className="input"
                    placeholder="Search users..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                />

                <AdminUsersTable
                    users={sortedUsers}
                    onSort={handleUserSort}
                    sortField={userSortField}
                    sortDirection={userSortDirection}
                />
            </section>

            {/* STORES TABLE */}
            <section>
                <h2 className="section-title">Stores</h2>

                <input
                    className="input"
                    placeholder="Search stores..."
                    value={storeSearch}
                    onChange={(e) => setStoreSearch(e.target.value)}
                />

                <AdminStoresTable
                    stores={sortedStores}
                    onSort={handleStoreSort}
                    sortField={storeSortField}
                    sortDirection={storeSortDirection}
                />
            </section>

            {/* MODALS */}
            <Modal isOpen={showAddUser} onClose={() => setShowAddUser(false)}>
                <AdminAddUserPage />
            </Modal>

            <Modal isOpen={showAddStore} onClose={() => setShowAddStore(false)}>
                <AdminAddStorePage />
            </Modal>
        </div>
    );
};

export default AdminDashboard;
