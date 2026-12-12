const Ticket = require("../models/Ticket");

// Create a ticket
exports.createTicket = async (req, res, next) => {
    try {
        const ticket = await Ticket.create(req.body);

        res.status(201).json({
            success: true,
            data: ticket
        });
    } catch (error) {
        next(error);
    }
};

// Get all tickets
exports.getTickets = async (req, res, next) => {
    try {
        const tickets = await Ticket.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tickets.length,
            data: tickets
        });
    } catch (error) {
        next(error);
    }
};

// Get a single ticket
exports.getTicket = async (req, res, next) => {
    try {
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            data: ticket
        });
    } catch (error) {
        next(error);
    }
};

// Update a ticket
exports.updateTicket = async (req, res, next) => {
    try {
        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            data: ticket
        });
    } catch (error) {
        next(error);
    }
};

// Delete a ticket
exports.deleteTicket = async (req, res, next) => {
    try {
        const ticket = await Ticket.findByIdAndDelete(
            req.params.id
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};