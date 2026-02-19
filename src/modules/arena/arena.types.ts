import { z } from 'zod';
import { createArenaSchema } from './arena.schema';

export type CreateArenaInput = z.infer<typeof createArenaSchema>['body'];
