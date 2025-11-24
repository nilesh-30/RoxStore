import { useState } from "react";
import "../../stylesheets/users/SubmitRatingModal.css";

const StoreRatingModal = ({ isOpen, store, onClose, onSubmit }) => {
  const [rating, setRating] = useState("");

  if (!isOpen || !store) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Rate {store.name}</h2>

        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value="">Select Rating</option>
          {[1, 2, 3, 4, 5].map((val) => (
            <option key={val} value={val}>{val}</option>
          ))}
        </select>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button
            className="btn btn-primary"
            disabled={!rating}
            onClick={() => onSubmit(rating)}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoreRatingModal;
