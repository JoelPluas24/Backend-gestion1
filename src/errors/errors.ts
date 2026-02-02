import { Response } from 'express';
import { Boom } from '@hapi/boom';
import { ZodError } from 'zod';
import { HttpStatus } from '../enums/httpStatus';
import { ERR } from '../utils/customLogs';

type CustomError = {
  status: number;
  message: string;
  name: string;
  errors: ZodError;
  issues: string;
  detail: string;
};

export const ApiResponseError = (
  e: Boom | CustomError,
  res: Response,
): void => {
  if (e instanceof Boom) {
    const { output } = e;
    console.log(ERR, output.payload.message);
    res.status(output.statusCode).json({
      errorName: output.payload.error,
      status: output.statusCode,
      message: output.payload.message,
    });
    return;
  } else {
    switch (e.name) {
      case 'QueryFailedError':
        console.log(ERR, e.message);
        res.status(HttpStatus.BAD_REQUEST).json({
          errorName: 'QueryFailedError',
          status: HttpStatus.BAD_REQUEST,
          message: e.detail || e.message,
        });
        break;
      case 'ZodError':
        console.log(ERR, e.message);
        res.status(HttpStatus.BAD_REQUEST).json({
          errorName: e.name,
          status: HttpStatus.BAD_REQUEST,
          message: e.errors,
        });
        break;
      case 'TokenExpiredError':
        console.log(ERR, e.message);
        res.status(HttpStatus.EXPIRED_TOKEN).json({
          errorName: 'TokenExpiredError',
          status: HttpStatus.EXPIRED_TOKEN,
          message: e.message,
        });
        break;
      default:
        console.log(ERR, e.message);
        res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
          errorName: 'InternalServerError',
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          message: e.message,
        });
        break;
    }
  }
};
