import { forbidden, unauthorized } from '@hapi/boom';
import jwt from 'jsonwebtoken';
import { UserRepositoryI } from '../../user/repositories/UserRepositoryI';
import { SecurityServiceI } from './SecurityServiceI';
import * as bcrypt from 'bcrypt';
import { User } from '../../user/domain/User';
import { Token } from '../domain/Token';

export interface SecurityControllerProps {
  userRepository: UserRepositoryI;
  secretKey: string;
}

export class SecurityServiceImpl implements SecurityServiceI {
  constructor(private props: SecurityControllerProps) {}

  private async decryptPassword(request: string, password: string) {
    const isMatch = await bcrypt.compare(password, request);
    if (!isMatch) {
      throw forbidden('Bad credentials');
    }
    return isMatch;
  }

  private async validateUser(user: User): Promise<User | undefined> {
    const userDb = await this.props.userRepository.findByEmail(user);

    await this.decryptPassword(userDb.password, user.password);
    if (userDb) {
      return userDb;
    }
    return undefined;
  }

  async login(request: User): Promise<Token> {
    const userDb = await this.validateUser(request);

    if (!userDb) {
      throw unauthorized('Unauthorized');
    }

    const token = jwt.sign(
      { id: userDb.id, email: userDb.email, rol: userDb.rol },
      this.props.secretKey,
      {
        expiresIn: '1h',
      },
    );

    return new Token({
      token,
      user: userDb,
    });
  }

  async logout(request: Token): Promise<Token> {
    return request;
  }
}
