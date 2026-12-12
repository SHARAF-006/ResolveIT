import {
    Headset,
    LayoutDashboard,
    Ticket,
    Inbox,
    Clock3,
    CheckCircle2,
    Kanban,
    Moon,
    Sun
} from "lucide-react";

const navigation = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "All Tickets", icon: Ticket },
    { label: "Open", icon: Inbox },
    { label: "In Progress", icon: Clock3 },
    { label: "Resolved", icon: CheckCircle2 },
    { label: "Kanban Board", icon: Kanban }
];

export default function Sidebar({
    activePage,
    setActivePage,
    darkMode,
    setDarkMode
}) {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <Headset size={24} />
                </div>
                <div>
                    <h2>ResolveIT<span>.</span></h2>
                    <p>IT Service Management</p>
                </div>
            </div>

            <p className="nav-heading">WORKSPACE</p>

            <nav className="navigation">
                {navigation.map(({ label, icon: Icon }) => (
                    <button
                        key={label}
                        className={`nav-item ${
                            activePage === label ? "active" : ""
                        }`}
                        onClick={() => setActivePage(label)}
                    >
                        <Icon size={19} />
                        <span>{label}</span>
                    </button>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <button
                    className="nav-item"
                    onClick={() => setDarkMode(!darkMode)}
                >
                    {darkMode ? <Sun size={19} /> : <Moon size={19} />}
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>

                <div className="profile">
                    <div className="avatar">S</div>
                    <div>
                        <strong>Sharaf</strong>
                        <p>Workspace</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}