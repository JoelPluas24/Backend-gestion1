import { User } from '../domain/User';

export interface UserServiceI {
  create(request: User): Promise<User>;
}
