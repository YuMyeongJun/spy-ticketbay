import axios from 'axios';
import { TicketItem } from '../types';

// API Base URL (Proxy usually handles this in dev, but for now hardcode or relative)
// In Vite dev server, we can configure proxy. For simplicity, we assume localhost:8080.
const API_URL = 'http://localhost:8080/api';

export const getTickets = async (): Promise<TicketItem[]> => {
    try {
        const response = await axios.get<TicketItem[]>(`${API_URL}/tickets`);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch tickets", error);
        return [];
    }
};
