
const RatingTable = ({ ratings, onSort, sortField, sortDirection }) => {

    const arrow = (field) => {
        if (sortField !== field) return "";
        return sortDirection === "asc" ? "▲" : "▼";
    };

    return (
        <table className="rating-table">
            <thead>
                <tr>
                    <th onClick={() => onSort("userName")}>
                        User Name {arrow("userName")}
                    </th>
                    <th onClick={() => onSort("rating")}>
                        Rating {arrow("rating")}
                    </th>
                    <th onClick={() => onSort("date")}>
                        Date {arrow("date")}
                    </th>
                </tr>
            </thead>

            <tbody>
                {ratings.map((r) => (
                    <tr key={r.id}>
                        <td>{r.userName}</td>
                        <td>{r.rating}</td>
                        <td>{r.date}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default RatingTable;
