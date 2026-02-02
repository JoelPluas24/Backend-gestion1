process.loadEnvFile();
/* if (process.env.ENV === 'dev') {
  // o cualquier bandera de desarrollo que uses
  try {
    // busca .env en el cwd
  } catch (err: any) {
    if (err.code !== 'ENOENT') throw err; // otros errores sí deben propagar
    console.warn(
      '⚠️  No se encontró .env, se continúa sin sobrecargar variables',
    );
  }
} */

import z from 'zod';
import { ERR } from '../utils/customLogs';

const envSchema = z.object({
  PORT: z.string().default('3000'),
  DB_HOST: z.string().min(1, 'DB_HOST is required'),
  DB_PORT: z.string().min(1, 'DB_PORT is required'),
  DB_USER: z.string().min(1, 'DB_USER is required'),
  DB_PASSWORD: z.string().min(1, 'DB_PASSWORD is required'),
  DB_NAME: z.string().min(1, 'DB_NAME is required'),
  SIGNATURE_SECRET_KEY: z.string().min(1, 'SIGNATURE_SECRET_KEY is required'),
});

const { success, error, data } = envSchema.safeParse(process.env);

if (!success) {
  console.log(ERR, JSON.stringify(error.format()), 'error');
  process.exit(1);
}

export const config = {
  server: {
    port: Number(data.PORT),
  },
  database: {
    username: data.DB_USER,
    password: data.DB_PASSWORD,
    database: data.DB_NAME,
    port: Number(data.DB_PORT),
    host: data.DB_HOST,
  },
  signature: {
    secretKey: data.SIGNATURE_SECRET_KEY,
  },
};
