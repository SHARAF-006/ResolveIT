import { useState } from "react";
import { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TicketForm from "./components/TicketForm";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import KanbanBoard from "./pages/KanbanBoard";
import useTickets from "./hooks/useTickets";
import "./App.css";

export default function App() {
    const [activePage, setActivePage] = useState("Overview");
    const [darkMode, setDarkMode] = useState(false);
    const [showCreateForm, setShowCreateForm] = useState(false);

    const {
        tickets,
        loading,
        error,
        fetchTickets,
        addTicket,
        editTicket,
        removeTicket
    } = useTickets();

    const statusByPage = {
        Open: "Open",
        "In Progress": "In Progress",
        Resolved: "Resolved"
    };
    const statusFilter = statusByPage[activePage];
    const visibleTickets = statusFilter
        ? tickets.filter(ticket => ticket.status === statusFilter)
        : tickets;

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
                    onCreateTicket={() => {
                        setActivePage("All Tickets")
                        setShowCreateForm(true);
                    }}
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
                ) : activePage === "All Tickets" || statusFilter ? (
                    <Tickets
                        tickets={visibleTickets}
                        editTicket={editTicket}
                        removeTicket={removeTicket}
                    />
                ) : activePage === "Kanban Board" ? (
                    <KanbanBoard
                        tickets={tickets}
                        editTicket={editTicket}
                    />
                ) : (
                    <section className="panel empty-state">
                        <h3>{activePage}</h3>
                        <p>Ticket management interface coming next.</p>
                    </section>
                )}
            </main>

            {showCreateForm && (
                <TicketForm
                    onClose={() => setShowCreateForm(false)}
                    onSubmit={addTicket}
                />
            )}

            <Toaster position="top-right" />
        </div>
    );
}