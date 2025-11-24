const AdminStoresTable = ({ stores, onSort, sortField, sortDirection }) => {

    const arrow = (field) => {
        return sortField === field ? (sortDirection === "asc" ? "▲" : "▼") : "";
    };

    return (
        <table className="admin-table">
            <thead>
                <tr>
                    <th onClick={() => onSort("name")}>Store Name {arrow("name")}</th>
                    <th onClick={() => onSort("email")}>Email {arrow("email")}</th>
                    <th onClick={() => onSort("address")}>Address {arrow("address")}</th>
                    <th onClick={() => onSort("avgRating")}>Avg Rating {arrow("avgRating")}</th>
                </tr>
            </thead>

            <tbody>
                {stores.map((s) => (
                    <tr key={s.id}>
                        <td>{s.name}</td>
                        <td>{s.email}</td>
                        <td>{s.address}</td>
                        <td>{s.avgRating}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default AdminStoresTable;
