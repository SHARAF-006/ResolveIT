const allowedFields = [
    "title",
    "description",
    "reportedBy",
    "category",
    "priority",
    "status"
];

const validateTicket = (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({
            success: false,
            message: "A valid JSON object is required"
        });
    }

    const fields = Object.keys(body);

    if (fields.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Ticket data is required"
        });
    }

    for (const field of fields) {
        if (!allowedFields.includes(field)) {
            return res.status(400).json({
                success: false,
                message: `Invalid field: ${field}`
            });
        }

        if (typeof body[field] !== "string" || !body[field].trim()) {
            return res.status(400).json({
                success: false,
                message: `${field} must be a non-empty string`
            });
        }

        body[field] = body[field].trim();
    }

    next();
};

module.exports = validateTicket;