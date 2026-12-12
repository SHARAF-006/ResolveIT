import {
    Ticket,
    Inbox,
    Clock3,
    CheckCircle2
} from "lucide-react";

import StatCard from "../components/StatCard";
import AnalyticsCharts from "../components/AnalyticsCharts";
import { getTicketStats, formatDate } from "../utils/ticketUtils";

export default function Dashboard({ tickets, onViewAll }) {
    const stats = getTicketStats(tickets);

    const recentTickets = [...tickets]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    return (
        <div className="dashboard">
            <div className="welcome-banner">
                <span>RESOLVEIT WORKSPACE</span>
                <h2>Stay ahead of every IT issue.</h2>
                <p>
                    Track support requests, monitor progress
                    and keep your workspace running smoothly.
                </p>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="Total Tickets"
                    value={stats.total}
                    icon={Ticket}
                    color="indigo"
                    description="All reported issues"
                />

                <StatCard
                    title="Open Tickets"
                    value={stats.open}
                    icon={Inbox}
                    color="orange"
                    description="Awaiting attention"
                />

                <StatCard
                    title="In Progress"
                    value={stats.inProgress}
                    icon={Clock3}
                    color="blue"
                    description="Currently being handled"
                />

                <StatCard
                    title="Resolved"
                    value={stats.resolved}
                    icon={CheckCircle2}
                    color="green"
                    description="Successfully completed"
                />
            </div>

            <AnalyticsCharts tickets={tickets} />

            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <h3>Recent Tickets</h3>
                        <p className="panel-subtitle">
                            Latest support requests
                        </p>
                    </div>

                    <button className="text-button"
                        onClick={onViewAll}>
                        View all tickets →
                    </button>
                </div>

                {recentTickets.length === 0 ? (
                    <div className="empty-state">
                        <Inbox size={38} />
                        <h3>No tickets yet</h3>
                        <p>Create your first support ticket.</p>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="ticket-table">
                            <thead>
                                <tr>
                                    <th>Ticket</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentTickets.map(ticket => (
                                    <tr key={ticket._id}>
                                        <td>
                                            <strong>{ticket.title}</strong>
                                            <small>
                                                #{ticket._id.slice(-6).toUpperCase()}
                                            </small>
                                        </td>
                                        <td>{ticket.category}</td>
                                        <td>
                                            <span className={
                                                `badge ${ticket.priority.toLowerCase()}`
                                            }>
                                                {ticket.priority}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={
                                                `badge ${ticket.status.toLowerCase().replaceAll(" ", "-")}`
                                            }>
                                                {ticket.status}
                                            </span>
                                        </td>
                                        <td>{formatDate(ticket.createdAt)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}