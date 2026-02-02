import { User } from '../../user/domain/User';
import { Token } from '../domain/Token';

export interface SecurityServiceI {
  login(user: User): Promise<Token>;
  logout(user: Token): Promise<Token>;
}
