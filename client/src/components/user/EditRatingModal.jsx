import { useState } from "react";
import "../../stylesheets/users/editRatingModal.css";

const EditRatingModal = ({ isOpen, store, onClose, onSubmit }) => {
  const [rating, setRating] = useState(store?.userRating || "");

  if (!isOpen || !store) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Edit Rating for {store.name}</h2>

        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((val) => (
            <option key={val} value={val}>{val}</option>
          ))}
        </select>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSubmit(rating)}>
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditRatingModal;
