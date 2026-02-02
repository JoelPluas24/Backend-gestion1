import { Response } from 'express';
import { HttpStatus } from '../enums/httpStatus';

export const ApiResponseOk = async (
  data: any,
  res: Response,
): Promise<void> => {
  res.status(HttpStatus.OK).json(data);
};
