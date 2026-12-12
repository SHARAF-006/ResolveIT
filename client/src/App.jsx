import { useState } from "react";
import { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import useTickets from "./hooks/useTickets";
import "./App.css";

export default function App() {
    const [activePage, setActivePage] = useState("Overview");
    const [darkMode, setDarkMode] = useState(false);

    const {
        tickets,
        loading,
        error,
        fetchTickets
    } = useTickets();

    return (
        <div className={`app-layout ${darkMode ? "dark" : ""}`}>
            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <main className="main-content">
                <Header
                    activePage={activePage}
                    onRefresh={fetchTickets}
                    onCreateTicket={() =>
                        setActivePage("All Tickets")
                    }
                />

                {loading ? (
                    <div className="loading-state">
                        <div className="spinner" />
                        <p>Loading your workspace...</p>
                    </div>
                ) : error ? (
                    <div className="error-state">
                        <h3>Unable to load tickets</h3>
                        <p>{error}</p>
                        <button
                            className="primary-button"
                            onClick={fetchTickets}
                        >
                            Try Again
                        </button>
                    </div>
                ) : activePage === "Overview" ? (
                    <Dashboard
                        tickets={tickets}
                        onViewAll={() =>
                            setActivePage("All Tickets")
                        }
                    />
                ) : (
                    <section className="panel empty-state">
                        <h3>{activePage}</h3>
                        <p>Ticket management interface coming next.</p>
                    </section>
                )}
            </main>

            <Toaster position="top-right" />
        </div>
    );
}