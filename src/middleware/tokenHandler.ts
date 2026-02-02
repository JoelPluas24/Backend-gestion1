import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { forbidden } from '@hapi/boom';
import z from 'zod';
import { ApiResponseError } from '../errors/errors';
import { config } from '../config';

export const tokenHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token =
      req.cookies.accessToken ||
      req.headers.authorization?.replace('Bearer ', '');

    (req as any).session = { user: null };

    if (!token) {
      throw forbidden('Unauthorized');
    }

    const data = jwt.verify(token, config.signature.secretKey);

    (req as any).session.user = data;
  } catch (e: any) {
    return ApiResponseError(e, res);
  }

  next();
};

const payloadSchema = z.object({
  payload: z.object({
    email: z.string(),
    password: z.string(),
  }),
  signature: z.string(),
});
