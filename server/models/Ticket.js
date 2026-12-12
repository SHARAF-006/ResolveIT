const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength: 100
        },
        description: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 1000
        },
        reportedBy: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        category: {
            type: String,
            required: true,
            trim: true,
            enum: ["Hardware", "Software", "Network", "Security", "Other"]
        },
        priority: {
            type: String,
            required: true,
            trim: true,
            enum: ["Low", "Medium", "High", "Critical"],
            default: "Medium"
        },
        status: {
            type: String,
            required: true,
            trim: true,
            enum: ["Open", "In Progress", "Resolved"],
            default: "Open"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Ticket", ticketSchema);