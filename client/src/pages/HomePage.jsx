
import "../stylesheets/homepage.css";

const HomePage = () => {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-section">
        <h1 className="hero-title">Welcome to Store Rating Platform</h1>
        <p className="hero-subtitle">
          Discover, rate, and review stores in your city. Help others make better choices!
        </p>

        <div className="hero-buttons">
          <button className="btn primary">View Stores</button>
          <button className="btn secondary">Login / Signup</button>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="features-section">
        <h2 className="section-heading">Why Use Our Platform?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>⭐ Rate Stores</h3>
            <p>Submit and update ratings for stores you visit.</p>
          </div>

          <div className="feature-card">
            <h3>📍 Find Nearby Stores</h3>
            <p>Search stores by name, location, and category.</p>
          </div>

          <div className="feature-card">
            <h3>🔐 Role Based Access</h3>
            <p>Admin, Store Owner, and User functionalities.</p>
          </div>

          <div className="feature-card">
            <h3>📊 Dashboard Insights</h3>
            <p>Store owners and admins get analytical dashboards.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <p>© 2025 Store Rating Platform — All Rights Reserved.</p>
      </footer>

    </div>
  );
};

export default HomePage;
