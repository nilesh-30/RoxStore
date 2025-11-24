const AdminUsersTable = ({ users, onSort, sortField, sortDirection }) => {
    
    const arrow = (field) => {
        return sortField === field ? (sortDirection === "asc" ? "▲" : "▼") : "";
    };

    return (
        <table className="admin-table">
            <thead>
                <tr>
                    <th onClick={() => onSort("name")}>Name {arrow("name")}</th>
                    <th onClick={() => onSort("email")}>Email {arrow("email")}</th>
                    <th onClick={() => onSort("address")}>Address {arrow("address")}</th>
                    <th onClick={() => onSort("role")}>Role {arrow("role")}</th>
                </tr>
            </thead>

            <tbody>
                {users.map((u) => (
                    <tr key={u.id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.address}</td>
                        <td>{u.role}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default AdminUsersTable;
