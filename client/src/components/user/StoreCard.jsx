import React from "react";

const StoreCard = ({ store, onRateClick }) => {
  return (
    <div className="store-card">
      
      {/* IMAGE SECTION */}
      <div className="store-card-header">
        <img 
          src={store.image}
          alt={store.name}
          className="store-card-image"
        />
      </div>

      {/* CONTENT SECTION */}
      <div className="store-card-content">
        <h3 className="store-card-title">{store.name}</h3>
        <p className="store-card-address">{store.address}</p>
      </div>

      {/* FOOTER */}
      <div className="store-card-footer">
        <div className="rating-section">
          <span className="rating-stars">⭐</span>
          <span className="rating-text">
            {store.avgRating ? store.avgRating.toFixed(1) : "0.0"}
          </span>
        </div>

        <button className="btn-outline small" onClick={onRateClick}>
          {store.userRating ? "Edit Rating" : "Rate"}
        </button>
      </div>
    </div>
  );
};

export default StoreCard;
