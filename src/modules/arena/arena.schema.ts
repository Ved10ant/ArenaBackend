import { z } from 'zod';

export const createArenaSchema = z.object({
  body: z.object({
    name: z.string().min(3),
    description: z.string().optional(),
    capacity: z.number().int().positive(),
  }),
});

export const joinArenaSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
