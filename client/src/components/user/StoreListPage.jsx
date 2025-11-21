import { useState } from "react";
import StoreCard from "./StoreCard";
import StoreRatingModal from "./SubmitRatingModal";
import EditRatingModal from "./EditRatingModal";

const StoreListPage = () => {
  const [stores, setStores] = useState([
    {
      id: 1,
      name: "Alpha Supermart",
      address: "Main Street 123",
      avgRating: 4.2,
      userRating: 4,
      image: "https://via.placeholder.com/300x180?text=Store+1"
    },
    {
      id: 2,
      name: "Bravo Electronics",
      address: "Tech Park Road",
      avgRating: 3.8,
      userRating: null,
      image: "https://via.placeholder.com/300x180?text=Store+2"
    },
    {
      id: 3,
      name: "Charlie Books",
      address: "Library Lane",
      avgRating: 4.9,
      userRating: 5,
      image: "https://via.placeholder.com/300x180?text=Store+3"
    },
  ]);

  const [selectedStore, setSelectedStore] = useState(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleRateClick = (store) => {
    setSelectedStore(store);
    if (store.userRating) {
      setIsEditModalOpen(true);
    } else {
      setIsSubmitModalOpen(true);
    }
  };

  const handleCloseModals = () => {
    setSelectedStore(null);
    setIsSubmitModalOpen(false);
    setIsEditModalOpen(false);
  };

  const handleSubmitRating = (rating) => {
    setStores((prev) =>
      prev.map((s) =>
        s.id === selectedStore.id
          ? { ...s, userRating: rating }
          : s
      )
    );
    handleCloseModals();
  };

  return (
    <div className="store-list-container">
      <h1>Stores</h1>

      <div className="store-grid">
        {stores.map((store) => (
          <StoreCard
            key={store.id}
            store={store}
            onRateClick={() => handleRateClick(store)}
          />
        ))}
      </div>

      <StoreRatingModal
        isOpen={isSubmitModalOpen}
        store={selectedStore}
        onClose={handleCloseModals}
        onSubmit={handleSubmitRating}
      />

      <EditRatingModal
        isOpen={isEditModalOpen}
        store={selectedStore}
        onClose={handleCloseModals}
        onSubmit={handleSubmitRating}
      />
    </div>
  );
};

export default StoreListPage;
