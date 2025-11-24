import { useState } from "react";
import StoreCard from "../components/user/StoreCard";
import StoreRatingModal from "../components/user/SubmitRatingModal";
import EditRatingModal from "../components/user/EditRatingModal";

import "../stylesheets/users/storeListPage.css";

const StoreListPage = () => {
    const [stores, setStores] = useState([
        {
            id: 1,
            name: "Alpha Supermart",
            address: "Main Street 123",
            avgRating: 4.2,
            userRating: 4,
            image: "https://images.unsplash.com/photo-1709884735017-114f4a31f944?q=80&w=1229&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 2,
            name: "Bravo Electronics",
            address: "Tech Park Road",
            avgRating: 3.8,
            userRating: null,
            image: "https://images.unsplash.com/photo-1709884735017-114f4a31f944?q=80&w=1229&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
            id: 3,
            name: "Charlie Books",
            address: "Library Lane",
            avgRating: 4.9,
            userRating: 5,
            image: "https://images.unsplash.com/photo-1709884735017-114f4a31f944?q=80&w=1229&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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

            <div className="store-container">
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
