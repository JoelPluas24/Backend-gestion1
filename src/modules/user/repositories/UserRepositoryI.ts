import { User } from '../domain/User';

export interface UserRepositoryI {
  findByEmail(request: User): Promise<User>;
  create(request: User): Promise<User>;
}
