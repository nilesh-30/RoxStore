const RatingTable = ({ ratings }) => {
  return (
    <table className="rating-table">
      <thead>
        <tr>
          <th>User Name</th>
          <th>Rating</th>
          <th>Date</th>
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
