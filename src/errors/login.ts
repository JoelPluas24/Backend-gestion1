import { HttpStatus } from '../enums/httpStatus';
import { User } from '../modules/user/domain/User';
import { Response } from 'express';

export const ApiResponseLogin = async (
  data: { token: string; user: User },
  res: Response,
): Promise<void> => {
  res
    .status(HttpStatus.OK)
    .cookie('accessToken', data.token, {
      httpOnly: true,
      secure: false, // config.env === 'prod', // TODO: Change to true when in production
      maxAge: 1000 * 60 * 60 * 24 * 30,
      //sameSite: 'lax',
      //priority: 'high',
    })
    .json({
      ...data.user.getApiData(),
    });
};

export const ApiResponseLogout = async (res: Response): Promise<void> => {
  res.status(HttpStatus.OK).clearCookie('accessToken').json({
    message: 'Logout',
  });
};
