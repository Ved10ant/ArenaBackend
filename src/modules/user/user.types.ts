import { z } from 'zod';
import { registerSchema, loginSchema } from './user.schema';

export type RegisterInput = z.infer<typeof registerSchema>['body'];
export type LoginInput = z.infer<typeof loginSchema>['body'];
