import { useMemo, useState } from "react";
import {
    Inbox,
    Pencil,
    Search,
    SlidersHorizontal,
    Trash2,
    X
} from "lucide-react";

import {
    CATEGORIES,
    formatDate,
    PRIORITIES,
    STATUSES
} from "../utils/ticketUtils";

const controlStyle = {
    width: "100%",
    minHeight: 42,
    padding: "0 12px",
    color: "var(--text)",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 9,
    outlineColor: "var(--primary)"
};

const actionButtonStyle = {
    display: "inline-grid",
    placeItems: "center",
    width: 34,
    height: 34,
    color: "var(--muted)",
    background: "transparent",
    border: "1px solid var(--border)",
    borderRadius: 8
};

const getBadgeClass = (value) =>
    `badge ${value.toLowerCase().replaceAll(" ", "-")}`;

function TicketEditDialog({ ticket, onClose, onSave }) {
    const [form, setForm] = useState({
        title: ticket.title || "",
        description: ticket.description || "",
        reportedBy: ticket.reportedBy || "",
        category: ticket.category || CATEGORIES[0],
        priority: ticket.priority || "Medium",
        status: ticket.status || "Open"
    });
    const [saving, setSaving] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);

        try {
            const success = await onSave(ticket._id, form);
            if (success) onClose();
        } finally {
            setSaving(false);
        }
    };

    const fieldStyle = {
        display: "grid",
        gap: 7,
        color: "var(--muted)",
        fontSize: 12,
        fontWeight: 600
    };

    return (
        <div
            role="presentation"
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 200,
                display: "grid",
                placeItems: "center",
                padding: 16,
                background: "rgba(2, 6, 23, 0.62)"
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-ticket-title"
                className="panel"
                style={{
                    width: "min(100%, 620px)",
                    maxHeight: "90vh",
                    overflowY: "auto"
                }}
            >
                <div className="panel-heading" style={{ marginBottom: 22 }}>
                    <div>
                        <h3 id="edit-ticket-title">Edit ticket</h3>
                        <p className="panel-subtitle" style={{ marginBottom: 0 }}>
                            Update the ticket details and status.
                        </p>
                    </div>
                    <button
                        type="button"
                        className="icon-button"
                        aria-label="Close edit ticket"
                        onClick={onClose}
                        disabled={saving}
                    >
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
                    <label style={fieldStyle}>
                        Title
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            minLength={5}
                            maxLength={100}
                            required
                            style={controlStyle}
                        />
                    </label>

                    <label style={fieldStyle}>
                        Reporter
                        <input
                            name="reportedBy"
                            value={form.reportedBy}
                            onChange={handleChange}
                            maxLength={100}
                            required
                            style={controlStyle}
                        />
                    </label>

                    <label style={fieldStyle}>
                        Description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            minLength={10}
                            maxLength={1000}
                            rows={4}
                            required
                            style={{ ...controlStyle, padding: 12, resize: "vertical" }}
                        />
                    </label>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                            gap: 12
                        }}
                    >
                        {[
                            ["category", "Category", CATEGORIES],
                            ["priority", "Priority", PRIORITIES],
                            ["status", "Status", STATUSES]
                        ].map(([name, label, options]) => (
                            <label key={name} style={fieldStyle}>
                                {label}
                                <select
                                    name={name}
                                    value={form[name]}
                                    onChange={handleChange}
                                    required
                                    style={controlStyle}
                                >
                                    {options.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        ))}
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 10,
                            marginTop: 4
                        }}
                    >
                        <button
                            type="button"
                            className="icon-button"
                            onClick={onClose}
                            disabled={saving}
                            style={{ width: "auto", padding: "0 14px" }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save changes"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default function Tickets({
    tickets = [],
    editTicket,
    removeTicket
}) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");
    const [editingTicket, setEditingTicket] = useState(null);
    const [updatingTicketId, setUpdatingTicketId] = useState(null);

    const filteredTickets = useMemo(() => {
        const query = search.trim().toLowerCase();

        return tickets.filter((ticket) => {
            const matchesSearch = !query || [
                ticket.title,
                ticket.description,
                ticket.reportedBy
            ].some((value) => String(value || "").toLowerCase().includes(query));

            return matchesSearch &&
                (!statusFilter || ticket.status === statusFilter) &&
                (!priorityFilter || ticket.priority === priorityFilter) &&
                (!categoryFilter || ticket.category === categoryFilter);
        });
    }, [tickets, search, statusFilter, priorityFilter, categoryFilter]);

    const handleStatusChange = async (ticket, status) => {
        if (status === ticket.status) return;

        setUpdatingTicketId(ticket._id);
        try {
            await editTicket(ticket._id, { status });
        } finally {
            setUpdatingTicketId(null);
        }
    };

    const handleDelete = async (ticket) => {
        const confirmed = window.confirm(
            `Delete "${ticket.title}"? This action cannot be undone.`
        );
        if (confirmed) await removeTicket(ticket._id);
    };

    return (
        <div className="dashboard">
            <section className="panel">
                <div className="panel-heading" style={{ marginBottom: 20 }}>
                    <div>
                        <h3>All tickets</h3>
                        <p className="panel-subtitle" style={{ marginBottom: 0 }}>
                            Search, filter, and manage support requests.
                        </p>
                    </div>
                    <span style={{ color: "var(--muted)", fontSize: 12 }}>
                        {filteredTickets.length} of {tickets.length} tickets
                    </span>
                </div>

                <div
                    aria-label="Ticket filters"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                        gap: 12,
                        marginBottom: 20
                    }}
                >
                    <label style={{ position: "relative" }}>
                        <Search
                            size={17}
                            aria-hidden="true"
                            style={{
                                position: "absolute",
                                left: 12,
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--muted)"
                            }}
                        />
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search title, description, reporter"
                            aria-label="Search tickets"
                            style={{ ...controlStyle, paddingLeft: 38 }}
                        />
                    </label>

                    {[
                        ["Status", statusFilter, setStatusFilter, STATUSES],
                        ["Priority", priorityFilter, setPriorityFilter, PRIORITIES],
                        ["Category", categoryFilter, setCategoryFilter, CATEGORIES]
                    ].map(([label, value, setValue, options]) => (
                        <select
                            key={label}
                            value={value}
                            onChange={(event) => setValue(event.target.value)}
                            aria-label={`Filter by ${label.toLowerCase()}`}
                            style={controlStyle}
                        >
                            <option value="">All {label.toLowerCase()}s</option>
                            {options.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    ))}
                </div>

                {filteredTickets.length === 0 ? (
                    <div className="empty-state">
                        {tickets.length === 0
                            ? <Inbox size={38} aria-hidden="true" />
                            : <SlidersHorizontal size={34} aria-hidden="true" />}
                        <h3>
                            {tickets.length === 0
                                ? "No tickets yet"
                                : "No tickets match these filters"}
                        </h3>
                        <p>
                            {tickets.length === 0
                                ? "Support requests will appear here once they are created."
                                : "Try changing your search or clearing one or more filters."}
                        </p>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="ticket-table">
                            <thead>
                                <tr>
                                    <th>Ticket</th>
                                    <th>Reporter</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTickets.map((ticket) => (
                                    <tr key={ticket._id}>
                                        <td style={{ whiteSpace: "normal", minWidth: 190 }}>
                                            <strong>{ticket.title}</strong>
                                            <small>
                                                #{String(ticket._id || "").slice(-6).toUpperCase()}
                                            </small>
                                        </td>
                                        <td>{ticket.reportedBy}</td>
                                        <td>{ticket.category}</td>
                                        <td>
                                            <span className={getBadgeClass(ticket.priority)}>
                                                {ticket.priority}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: "grid", gap: 6 }}>
                                                <span className={getBadgeClass(ticket.status)}>
                                                    {ticket.status}
                                                </span>
                                                <select
                                                    aria-label={`Update status for ${ticket.title}`}
                                                    value={ticket.status}
                                                    onChange={(event) =>
                                                        handleStatusChange(ticket, event.target.value)
                                                    }
                                                    disabled={
                                                        updatingTicketId === ticket._id ||
                                                        !editTicket
                                                    }
                                                    style={{
                                                        ...controlStyle,
                                                        minHeight: 34,
                                                        padding: "0 8px",
                                                        fontSize: 11
                                                    }}
                                                >
                                                    {STATUSES.map((status) => (
                                                        <option key={status} value={status}>
                                                            {status}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </td>
                                        <td>{ticket.createdAt ? formatDate(ticket.createdAt) : "—"}</td>
                                        <td>
                                            <div style={{ display: "flex", gap: 7 }}>
                                                <button
                                                    type="button"
                                                    aria-label={`Edit ${ticket.title}`}
                                                    title="Edit ticket"
                                                    onClick={() => setEditingTicket(ticket)}
                                                    disabled={!editTicket}
                                                    style={actionButtonStyle}
                                                >
                                                    <Pencil size={15} />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label={`Delete ${ticket.title}`}
                                                    title="Delete ticket"
                                                    onClick={() => handleDelete(ticket)}
                                                    disabled={!removeTicket}
                                                    style={{
                                                        ...actionButtonStyle,
                                                        color: "#ef4444"
                                                    }}
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {editingTicket && (
                <TicketEditDialog
                    ticket={editingTicket}
                    onClose={() => setEditingTicket(null)}
                    onSave={editTicket}
                />
            )}
        </div>
    );
}
