import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import * as ticketService from "../services/ticketService";
import { getErrorMessage } from "../utils/ticketUtils";

export default function useTickets() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTickets = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await ticketService.getTickets();
            setTickets(data);
            setError(null);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let isCurrent = true;

        ticketService.getTickets()
            .then(data => {
                if (isCurrent) setTickets(data);
            })
            .catch(err => {
                if (isCurrent) setError(getErrorMessage(err));
            })
            .finally(() => {
                if (isCurrent) setLoading(false);
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    const addTicket = async (data) => {
        try {
            const ticket = await ticketService.createTicket(data);

            setTickets(prev => [ticket, ...prev]);

            toast.success("Ticket created successfully");
            return true;
        } catch (err) {
            toast.error(getErrorMessage(err));
            return false;
        }
    };

    const editTicket = async (id, data) => {
        try {
            const updated = await ticketService.updateTicket(id, data);

            setTickets(prev =>
                prev.map(ticket =>
                    ticket._id === id ? updated : ticket
                )
            );

            toast.success("Ticket updated successfully");
            return true;
        } catch (err) {
            toast.error(getErrorMessage(err));
            return false;
        }
    };

    const removeTicket = async (id) => {
        try {
            await ticketService.deleteTicket(id);

            setTickets(prev =>
                prev.filter(ticket => ticket._id !== id)
            );

            toast.success("Ticket deleted successfully");
            return true;
        } catch (err) {
            toast.error(getErrorMessage(err));
            return false;
        }
    };

    return {
        tickets,
        loading,
        error,
        fetchTickets,
        addTicket,
        editTicket,
        removeTicket
    };
}