// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [stores, setStores] = useState([
//     { id: 1, name: "Alpha Supermart", address: "Main Street 123", avgRating: 4.2, userRating: 4 },
//     { id: 2, name: "Bravo Electronics", address: "Tech Park Road", avgRating: 3.8, userRating: null },
//     { id: 3, name: "Charlie Books", address: "Library Lane 7", avgRating: 4.9, userRating: 5 },
//   ]);

//   const [selectedStore, setSelectedStore] = useState(null);
//   const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);

//   const handleRateClick = (store) => {
//     setSelectedStore(store);
//     if (store.userRating) {
//       setIsEditModalOpen(true);
//     } else {
//       setIsSubmitModalOpen(true);
//     }
//   };

//   const handleCloseModals = () => {
//     setIsSubmitModalOpen(false);
//     setIsEditModalOpen(false);
//     setSelectedStore(null);
//   };

//   const handleSubmitRating = (rating) => {
//     setStores((prev) =>
//       prev.map((s) =>
//         s.id === selectedStore.id ? { ...s, userRating: rating } : s
//       )
//     );
//     handleCloseModals();
//   };

//   const handleEditRating = (rating) => {
//     setStores((prev) =>
//       prev.map((s) =>
//         s.id === selectedStore.id ? { ...s, userRating: rating } : s
//       )
//     );
//     handleCloseModals();
//   };

//   return (
//     <div className="page">
//       <header className="page-header">
//         <h1>Store Rating Platform (Static UI)</h1>
//         <p>No auth, no backend – just UI.</p>
//       </header>

//       <main>
//         <div className="search-row">
//           <input
//             type="text"
//             placeholder="Search by store name..."
//             className="search-input"
//             // only visual – not wired to filter to keep UI simple
//             onChange={() => { }}
//           />
//         </div>

//         <div className="store-grid">
//           {stores.map((store) => (
//             <StoreCard
//               key={store.id}
//               store={store}
//               onRateClick={() => handleRateClick(store)}
//             />
//           ))}
//         </div>
//       </main>

//       {/* Submit Rating Modal */}
//       <SubmitRatingModal
//         isOpen={isSubmitModalOpen}
//         store={selectedStore}
//         onClose={handleCloseModals}
//         onSubmit={handleSubmitRating}
//       />

//       {/* Edit Rating Modal */}
//       <EditRatingModal
//         isOpen={isEditModalOpen}
//         store={selectedStore}
//         onClose={handleCloseModals}
//         onSubmit={handleEditRating}
//       />
//     </div>
//   );
// }

// function StoreCard({ store, onRateClick }) {
//   return (
//     <div className="store-card">
//       <h2 className="store-title">{store.name}</h2>
//       <p className="store-address">{store.address}</p>

//       <p className="store-rating">
//         <strong>Average Rating:</strong> {store.avgRating ?? "No ratings yet"}
//       </p>

//       <p className="store-user-rating">
//         <strong>Your Rating:</strong> {store.userRating ?? "Not rated"}
//       </p>

//       <button className="btn rate-btn" onClick={onRateClick}>
//         {store.userRating ? "Edit Rating" : "Rate"}
//       </button>
//     </div>
//   );
// }


// // =============================
// // SUBMIT RATING MODAL
// // =============================
// function SubmitRatingModal({ isOpen, store, onClose, onSubmit }) {
//   const [rating, setRating] = useState("");

//   if (!isOpen || !store) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-box">
//         <h2>Rate {store.name}</h2>

//         <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
//           <option value="">Select Rating</option>
//           {[1, 2, 3, 4, 5].map((val) => (
//             <option key={val} value={val}>{val}</option>
//           ))}
//         </select>

//         <div className="modal-actions">
//           <button className="btn" onClick={onClose}>Cancel</button>
//           <button
//             className="btn btn-primary"
//             onClick={() => onSubmit(rating)}
//             disabled={!rating}
//           >
//             Submit
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// // =============================
// // EDIT RATING MODAL
// // =============================
// function EditRatingModal({ isOpen, store, onClose, onSubmit }) {
//   const [rating, setRating] = useState(store?.userRating || "");

//   if (!isOpen || !store) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-box">
//         <h2>Edit Rating for {store.name}</h2>

//         <select
//           value={rating}
//           onChange={(e) => setRating(Number(e.target.value))}
//         >
//           {[1, 2, 3, 4, 5].map((val) => (
//             <option key={val} value={val}>{val}</option>
//           ))}
//         </select>

//         <div className="modal-actions">
//           <button className="btn" onClick={onClose}>Cancel</button>
//           <button
//             className="btn btn-primary"
//             onClick={() => onSubmit(rating)}
//           >
//             Update
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

// import StoreListPage from "./components/user/StoreListPage";
import "./App.css";
import HomePage from "./pages/HomePage";
// import OwnerDashboard from "./pages/OwnerDashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

const App = () => {
  return (
    <>
      <HomePage />
    </>
  )
}

export default App