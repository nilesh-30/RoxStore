import RatingTable from "../components/owner/RatingTable";
import "../stylesheets/owner/OwnerDashboard.css";

const OwnerDashboard = () => {
  // Static sample store data
  const store = {
    name: "Alpha Supermart",
    avgRating: 4.3,
  };

  // Static rating list
  const ratings = [
    { id: 1, userName: "John Doe", rating: 5, date: "2025-02-12" },
    { id: 2, userName: "Amit Sharma", rating: 4, date: "2025-02-10" },
    { id: 3, userName: "Sofia Khan", rating: 4, date: "2025-02-05" },
    { id: 4, userName: "Michael Lee", rating: 3, date: "2025-02-03" }
  ];

  return (
    <div className="owner-dashboard">
      <header className="owner-header">
        <h1>{store.name} (Store Owner Panel)</h1>
        <p className="subtext">Manage ratings and view store performance</p>
      </header>

      {/* Average Rating Summary */}
      <section className="rating-summary">
        <div className="rating-card">
          <h2>Average Rating</h2>
          <p className="rating-score">{store.avgRating.toFixed(1)}</p>
        </div>
      </section>

      {/* Ratings Table */}
      <section>
        <h2 className="section-title">Users Who Rated Your Store</h2>
        <RatingTable ratings={ratings} />
      </section>
    </div>
  );
};

export default OwnerDashboard;
