import { useQuery } from '@tanstack/react-query';
import { useTicketClient } from './useTicketClient';
import type { ITicketItem } from '../../../models/type/TicketType';

export const useTicketQuery = () => {
  const { getTickets } = useTicketClient();

  return useQuery<ITicketItem[]>({
    queryKey: ['tickets'],
    queryFn: getTickets,
    refetchInterval: 5000, // Polling every 5 seconds
  });
};
