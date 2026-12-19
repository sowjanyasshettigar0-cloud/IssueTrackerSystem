import React, { useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";

import "./App.css";

function App() {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");

        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [page, setPage] = useState("dashboard");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    if (!user) {
        return <Login onLogin={setUser} />;
    }

    return (
        <div className="app-layout">

            <aside className="sidebar">

                <h2>IssueTrack</h2>

                <p>Welcome, {user.name}</p>

                <button onClick={() => setPage("dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setPage("issues")}>
                    Issues
                </button>

                <button onClick={logout}>
                    Logout
                </button>

            </aside>

            <main className="main-content">

                {page === "dashboard" && <Dashboard />}

                {page === "issues" && <Issues user={user} />}

            </main>

        </div>
    );
}

export default App;