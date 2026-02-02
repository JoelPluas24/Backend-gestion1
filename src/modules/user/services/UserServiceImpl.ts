import { UserRepositoryI } from '../repositories/UserRepositoryI';
import { UserServiceI } from './UserServiceI';
import { User } from '../domain/User';
import * as bcrypt from 'bcrypt';

export interface UserServiceProps {
  userRepository: UserRepositoryI;
}

export class UserServiceImpl implements UserServiceI {
  constructor(private props: UserServiceProps) {}

  private async encryptPassword(password: string) {
    return await bcrypt.hash(password, 10);
  }

  async create(request: User): Promise<User> {
    const encryptPassword = await this.encryptPassword(request.password);
    const newUser = new User({ ...request, password: encryptPassword });
    return await this.props.userRepository.create(newUser);
  }
}
