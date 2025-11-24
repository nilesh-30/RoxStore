import { useState } from "react";
import RatingTable from "../components/owner/RatingTable";
import "../stylesheets/owner/OwnerDashboard.css";

const OwnerDashboard = () => {

    const store = {
        name: "Alpha Supermart",
        avgRating: 4.3,
    };

    const initialRatings = [
        { id: 1, userName: "John Doe", rating: 5, date: "2025-02-12" },
        { id: 2, userName: "Amit Sharma", rating: 4, date: "2025-02-10" },
        { id: 3, userName: "Sofia Khan", rating: 4, date: "2025-02-05" },
        { id: 4, userName: "Michael Lee", rating: 3, date: "2025-02-03" }
    ];

    // sorting states
    const [ratings, setRatings] = useState(initialRatings);
    const [sortField, setSortField] = useState(null);
    const [sortDirection, setSortDirection] = useState("asc");

    const handleSort = (field) => {
        let direction = sortDirection;

        if (sortField === field) {
            direction = direction === "asc" ? "desc" : "asc";
        } else {
            direction = "asc";
        }

        setSortField(field);
        setSortDirection(direction);

        const sorted = [...ratings].sort((a, b) => {
            let valA = a[field];
            let valB = b[field];

            if (field === "date") {
                valA = new Date(valA);
                valB = new Date(valB);
            }

            if (typeof valA === "number") {
                return direction === "asc" ? valA - valB : valB - valA;
            }

            return direction === "asc"
                ? valA.toString().localeCompare(valB.toString())
                : valB.toString().localeCompare(valA.toString());
        });

        setRatings(sorted);
    };

    return (
        <div className="owner-dashboard">
            <header className="owner-header">
                <h1>{store.name}</h1>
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

                <RatingTable
                    ratings={ratings}
                    onSort={handleSort}
                    sortField={sortField}
                    sortDirection={sortDirection}
                />
            </section>
        </div>
    );
};

export default OwnerDashboard;
