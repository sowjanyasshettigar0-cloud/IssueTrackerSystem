import React, { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Dashboard() {
    const [counts, setCounts] = useState({
        total: 0,
        open: 0,
        inProgress: 0,
        closed: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const data = await apiRequest("/issues/dashboard");
            setCounts(data);
        } catch (error) {
            alert(error.message);
        }
    };

    const cards = [
        { title: "Total Issues", count: counts.total, color: "blue" },
        { title: "Open Issues", count: counts.open, color: "orange" },
        { title: "In Progress", count: counts.inProgress, color: "purple" },
        { title: "Closed Issues", count: counts.closed, color: "green" }
    ];

    return (
        <div className="dashboard">

            <h1>Dashboard</h1>
            <p>Here's an overview of your issues.</p>

            <div className="stats-grid">

                {cards.map((card, index) => (
                    <div className="stat-card" key={index}>
                        <h3>{card.title}</h3>
                        <h1 className={card.color}>
                            {card.count}
                        </h1>
                    </div>
                ))}

            </div>

        </div>
    );
}

export default Dashboard;