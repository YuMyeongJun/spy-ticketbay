import { httpClient } from '../../../modules/httpClient';
import type { ITicketItem } from '../../../models/type/TicketType';

export const useTicketClient = () => {
  const getTickets = async (): Promise<ITicketItem[]> => {
    const { data } = await httpClient.get<ITicketItem[]>('/tickets');
    return data;
  };

  return {
    getTickets,
  };
};
