import { ApiResponseError } from '../../../errors/errors';
import { ApiResponseOk } from '../../../errors/response';
import { Rol, User } from '../domain/User';
import { UserServiceI } from '../services/UserServiceI';
import { Request, Response } from 'express';
import { createUserSchema } from './schemas/userSchema';
import { config } from '../../../config';
import jwt from 'jsonwebtoken';
import { forbidden } from '@hapi/boom';

export interface UserControllerProps {
  userService: UserServiceI;
}

export class UserController {
  constructor(private props: UserControllerProps) {}

  async create(req: Request, res: Response) {
    try {
      const data = jwt.verify(
        req.cookies.accessToken,
        config.signature.secretKey,
      );

      if ((data as any).rol === Rol.DECANO) {
        throw forbidden('Unauthorized');
      }

      const request = await createUserSchema.parseAsync(req.body);

      const response = await this.props.userService.create(new User(request));

      return ApiResponseOk(response.getApiData(), res);
    } catch (e: any) {
      return ApiResponseError(e, res);
    }
  }
}
