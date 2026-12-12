import { useState } from "react";
import {
    CheckCircle2,
    Clock3,
    Inbox,
    Kanban
} from "lucide-react";

import { formatDate, PRIORITIES, STATUSES } from "../utils/ticketUtils";

const columns = [
    { status: "Open", icon: Inbox },
    { status: "In Progress", icon: Clock3 },
    { status: "Resolved", icon: CheckCircle2 }
];

const priorityClass = (priority) =>
    `badge ${PRIORITIES.includes(priority) ? priority.toLowerCase() : "low"}`;

export default function KanbanBoard({ tickets = [], editTicket }) {
    const [draggedTicketId, setDraggedTicketId] = useState(null);
    const [updatingTicketId, setUpdatingTicketId] = useState(null);

    const updateStatus = async (ticket, status) => {
        if (
            !STATUSES.includes(status) ||
            status === ticket.status ||
            updatingTicketId
        ) {
            return;
        }

        setUpdatingTicketId(ticket._id);
        try {
            await editTicket(ticket._id, { status });
        } finally {
            setUpdatingTicketId(null);
            setDraggedTicketId(null);
        }
    };

    const handleDragStart = (event, ticket) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", ticket._id);
        setDraggedTicketId(ticket._id);
    };

    const handleDrop = (event, status) => {
        event.preventDefault();
        const ticketId = event.dataTransfer.getData("text/plain");
        const ticket = tickets.find((item) => item._id === ticketId);

        if (ticket) updateStatus(ticket, status);
        else setDraggedTicketId(null);
    };

    return (
        <section className="kanban-board" aria-label="Ticket Kanban board">
            {columns.map(({ status, icon: Icon }) => {
                const columnTickets = tickets.filter(
                    (ticket) => ticket.status === status
                );

                return (
                    <section
                        key={status}
                        className={`kanban-column kanban-${status.toLowerCase().replaceAll(" ", "-")}`}
                        aria-labelledby={`kanban-heading-${status.replaceAll(" ", "-")}`}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => handleDrop(event, status)}
                    >
                        <div className="kanban-column-heading">
                            <div>
                                <span className="kanban-column-icon">
                                    <Icon size={17} aria-hidden="true" />
                                </span>
                                <h2 id={`kanban-heading-${status.replaceAll(" ", "-")}`}>
                                    {status}
                                </h2>
                            </div>
                            <span
                                className="kanban-count"
                                aria-label={`${columnTickets.length} tickets`}
                            >
                                {columnTickets.length}
                            </span>
                        </div>

                        {columnTickets.length === 0 ? (
                            <div className="kanban-empty">
                                <Kanban size={22} aria-hidden="true" />
                                <p>No {status.toLowerCase()} tickets</p>
                            </div>
                        ) : (
                            <div className="kanban-card-list">
                                {columnTickets.map((ticket) => (
                                    <article
                                        key={ticket._id}
                                        className={`kanban-card ${
                                            draggedTicketId === ticket._id
                                                ? "is-dragging"
                                                : ""
                                        }`}
                                        draggable={!updatingTicketId}
                                        onDragStart={(event) =>
                                            handleDragStart(event, ticket)
                                        }
                                        onDragEnd={() => setDraggedTicketId(null)}
                                        aria-label={`Ticket: ${ticket.title}`}
                                    >
                                        <div className="kanban-card-top">
                                            <span className={priorityClass(ticket.priority)}>
                                                {ticket.priority}
                                            </span>
                                            <span className="kanban-category">
                                                {ticket.category}
                                            </span>
                                        </div>

                                        <h3>{ticket.title}</h3>
                                        <p className="kanban-description">
                                            {ticket.description}
                                        </p>

                                        <div className="kanban-card-meta">
                                            <span>
                                                <strong>Reported by</strong>
                                                {ticket.reportedBy}
                                            </span>
                                            <time dateTime={ticket.createdAt}>
                                                {ticket.createdAt
                                                    ? formatDate(ticket.createdAt)
                                                    : "Date unavailable"}
                                            </time>
                                        </div>

                                        <label className="kanban-status-control">
                                            <span>Change status</span>
                                            <select
                                                value={ticket.status}
                                                onChange={(event) =>
                                                    updateStatus(ticket, event.target.value)
                                                }
                                                disabled={
                                                    !editTicket ||
                                                    Boolean(updatingTicketId)
                                                }
                                                aria-label={`Change status for ${ticket.title}`}
                                            >
                                                {STATUSES.map((option) => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                );
            })}
        </section>
    );
}
