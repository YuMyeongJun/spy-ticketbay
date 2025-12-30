import { z } from 'zod';

export const useTicketSchema = () => {
  const schema = z.object({
    title: z.string().min(1, "Title is required"),
    price: z.string().regex(/^\d+$/, "Price must be a number string"),
    link: z.string().url("Must be a valid URL"),
    date: z.string()
  });

  return schema;
};
