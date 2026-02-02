import { Request, Response } from 'express';
import { loginSchema } from './schemas/securitySchema';
import { SecurityServiceI } from '../services/SecurityServiceI';
import { forbidden } from '@hapi/boom';
import { ApiResponseError } from '../../../errors/errors';
import { User } from '../../user/domain/User';
import { ApiResponseLogin, ApiResponseLogout } from '../../../errors/login';
import { Token } from '../domain/Token';

export interface SecurityControllerProps {
  securityService: SecurityServiceI;
}

export class SecurityController {
  constructor(private props: SecurityControllerProps) {}

  async login(req: Request, res: Response) {
    try {
      const body = req.body;

      const request = await loginSchema.parseAsync(body);
      const response = await this.props.securityService.login(
        new User(request),
      );

      return ApiResponseLogin(response, res);
    } catch (e: any) {
      return ApiResponseError(e, res);
    }
  }

  async logout(req: Request, res: Response) {
    try {
      const token = req.cookies.accessToken;

      if (!token) {
        throw forbidden('Unauthorized');
      }

      await this.props.securityService.logout(
        new Token({
          token: req.cookies.accessToken,
        }),
      );

      return ApiResponseLogout(res);
    } catch (e: any) {
      return ApiResponseError(e, res);
    }
  }
}
