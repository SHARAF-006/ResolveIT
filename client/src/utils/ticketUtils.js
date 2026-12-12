export const CATEGORIES = [
    "Hardware",
    "Software",
    "Network",
    "Security",
    "Other"
];

export const PRIORITIES = [
    "Low",
    "Medium",
    "High",
    "Critical"
];

export const STATUSES = [
    "Open",
    "In Progress",
    "Resolved"
];

export const getErrorMessage = (error) => {
    if (error.code === "ECONNABORTED") {
        return "Request timed out. Please try again.";
    }

    if (!error.response) {
        return "Unable to connect to the server.";
    }

    return error.response.data?.message ||
        "Something went wrong. Please try again.";
};

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
};

export const getTicketStats = (tickets) => {
    const total = tickets.length;

    const open = tickets.filter(
        t => t.status === "Open"
    ).length;

    const inProgress = tickets.filter(
        t => t.status === "In Progress"
    ).length;

    const resolved = tickets.filter(
        t => t.status === "Resolved"
    ).length;

    return {
        total,
        open,
        inProgress,
        resolved,
        resolutionRate: total
            ? Math.round((resolved / total) * 100)
            : 0
    };
};