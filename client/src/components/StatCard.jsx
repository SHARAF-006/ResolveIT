export default function StatCard({
    title,
    value,
    icon: Icon,
    color,
    description
}) {
    return (
        <article className={`stat-card ${color}`}>
            <div className="stat-top">
                <span>{title}</span>

                <div className="stat-icon">
                    <Icon size={22} />
                </div>
            </div>

            <h2>{value}</h2>
            <p>{description}</p>
        </article>
    );
}