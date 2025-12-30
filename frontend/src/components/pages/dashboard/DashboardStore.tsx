import { createStore } from 'zustand';
import { ITicketItem } from '../../../models/type/TicketType';

export interface IDashboardStore {
  tickets: ITicketItem[];
  setTickets: (tickets: ITicketItem[]) => void;
  filteredTickets: ITicketItem[];
  setFilteredTickets: (tickets: ITicketItem[]) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
}

export type DashboardStore = ReturnType<typeof createDashboardStore>;

export const createDashboardStore = () => {
  return createStore<IDashboardStore>()((set) => ({
    tickets: [],
    setTickets: (tickets) => set({ tickets }),
    filteredTickets: [],
    setFilteredTickets: (filteredTickets) => set({ filteredTickets }),
    isLoading: false,
    setIsLoading: (isLoading) => set({ isLoading }),
  }));
};
