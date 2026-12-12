import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from "recharts";

import { getTicketStats } from "../utils/ticketUtils";

export default function AnalyticsCharts({ tickets }) {
    const stats = getTicketStats(tickets);

    const activity = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (6 - i));

        return {
            day: date.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            tickets: tickets.filter(ticket =>
                new Date(ticket.createdAt).toDateString() ===
                date.toDateString()
            ).length
        };
    });

    const distribution = [
        { name: "Open", value: stats.open, color: "#f59e0b" },
        { name: "In Progress", value: stats.inProgress, color: "#3b82f6" },
        { name: "Resolved", value: stats.resolved, color: "#10b981" }
    ];

    return (
        <div className="analytics-grid">
            <section className="panel">
                <h3>Ticket Activity</h3>
                <p className="panel-subtitle">
                    Tickets created in the last 7 days
                </p>

                <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={activity}>
                        <defs>
                            <linearGradient id="activityGradient"
                                x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%"
                                    stopColor="#6366f1"
                                    stopOpacity={0.35} />
                                <stop offset="95%"
                                    stopColor="#6366f1"
                                    stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="var(--border)"
                        />

                        <XAxis dataKey="day" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="tickets"
                            stroke="#6366f1"
                            strokeWidth={3}
                            fill="url(#activityGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </section>

            <section className="panel">
                <h3>Resolution Rate</h3>
                <p className="panel-subtitle">
                    Current ticket distribution
                </p>

                <div className="donut-container">
                    <ResponsiveContainer width="100%" height={210}>
                        <PieChart>
                            <Pie
                                data={stats.total ? distribution : [
                                    { name: "No tickets", value: 1,
                                      color: "#94a3b8" }
                                ]}
                                dataKey="value"
                                innerRadius={65}
                                outerRadius={85}
                                paddingAngle={3}
                                stroke="none"
                            >
                                {(stats.total ? distribution : [
                                    { color: "#94a3b8" }
                                ]).map((item, index) => (
                                    <Cell key={index} fill={item.color} />
                                ))}
                            </Pie>
                            {stats.total > 0 && <Tooltip />}
                        </PieChart>
                    </ResponsiveContainer>

                    <div className="donut-center">
                        <strong>{stats.resolutionRate}%</strong>
                        <span>Resolved</span>
                    </div>
                </div>

                <div className="chart-legend">
                    {distribution.map(item => (
                        <div key={item.name}>
                            <span style={{
                                background: item.color
                            }} />
                            {item.name}: {item.value}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}