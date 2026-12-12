import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ||
        "http://localhost:5000/api",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
});

export const getTickets = async () => {
    const response = await api.get("/tickets");
    return response.data.data;
};

export const getTicket = async (id) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data.data;
};

export const createTicket = async (ticketData) => {
    const response = await api.post("/tickets", ticketData);
    return response.data.data;
};

export const updateTicket = async (id, ticketData) => {
    const response = await api.patch(`/tickets/${id}`, ticketData);
    return response.data.data;
};

export const deleteTicket = async (id) => {
    const response = await api.delete(`/tickets/${id}`);
    return response.data;
};