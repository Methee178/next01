import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1),
  price: z.number().min(0),
  description: z.string().optional(),
});

export type ProductFormInputs = z.infer<typeof productSchema>;
