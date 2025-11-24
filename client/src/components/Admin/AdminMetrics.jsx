const AdminMetrics = ({ metrics }) => {
    return (
        <div className="metrics-grid">
            <div className="metric-card">
                <h3>Total Users</h3>
                <p className="metric-value">{metrics.totalUsers}</p>
            </div>

            <div className="metric-card">
                <h3>Total Stores</h3>
                <p className="metric-value">{metrics.totalStores}</p>
            </div>

            <div className="metric-card">
                <h3>Total Ratings</h3>
                <p className="metric-value">{metrics.totalRatings}</p>
            </div>
        </div>
    );
};

export default AdminMetrics;
