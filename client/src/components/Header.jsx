import { Plus, RefreshCw } from "lucide-react";

export default function Header({
    activePage,
    onCreateTicket,
    onRefresh
}) {
    return (
        <header className="header">
            <div>
                <div className="breadcrumb">
                    Workspace / {activePage}
                </div>
                <h1>
                    {activePage === "Overview"
                        ? "Support Overview"
                        : activePage}
                </h1>
                <p>
                    Monitor, manage and resolve IT issues.
                </p>
            </div>

            <div className="header-actions">
                <button
                    className="icon-button"
                    onClick={onRefresh}
                    title="Refresh tickets"
                    aria-label="Refresh tickets"
                >
                    <RefreshCw size={19} />
                </button>

                <button
                    className="primary-button"
                    onClick={onCreateTicket}
                >
                    <Plus size={19} />
                    Create Ticket
                </button>
            </div>
        </header>
    );
}