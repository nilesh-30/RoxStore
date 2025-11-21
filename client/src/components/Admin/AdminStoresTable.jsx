const AdminStoresTable = ({ stores }) => {
  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>Store Name</th>
          <th>Address</th>
          <th>Avg Rating</th>
        </tr>
      </thead>

      <tbody>
        {stores.map(store => (
          <tr key={store.id}>
            <td>{store.name}</td>
            <td>{store.address}</td>
            <td>{store.avgRating}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AdminStoresTable;
