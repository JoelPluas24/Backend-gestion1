import { z } from 'zod';
import { Rol } from '../../domain/User';

export const createUserSchema = z
  .object({
    name: z.string(),
    lastName: z.string(),
    rol: z.nativeEnum(Rol),
    email: z.email(),
    password: z.string(),
  })
  .strict();
