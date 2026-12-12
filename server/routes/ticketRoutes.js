const express = require("express");
const router = express.Router();

const {
    createTicket,
    getTickets,
    getTicket,
    updateTicket,
    deleteTicket
} = require("../controllers/ticketController");

const validateTicket = require("../middleware/validateTicket");

router.get("/", getTickets);
router.post("/", validateTicket, createTicket);

router.get("/:id", getTicket);
router.patch("/:id", validateTicket, updateTicket);
router.delete("/:id", deleteTicket);

module.exports = router;