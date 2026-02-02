import { type Repository } from 'typeorm';
import { User } from '../domain/User';
import { UserRepositoryI } from './UserRepositoryI';
import { Boom } from '@hapi/boom';

export interface UserRepositoryProps {
  userRepository: Repository<User>;
}

export class UserRepositoryImpl implements UserRepositoryI {
  constructor(private props: UserRepositoryProps) {}

  async findByEmail(request: User): Promise<User> {
    try {
      const response = await this.props.userRepository.findOneBy({
        email: request.email,
      });

      if (!response) {
        throw new Boom('Invalid credentials', { statusCode: 401 });
      }

      return response;
    } catch (error) {
      throw error;
    }
  }

  async create(request: User): Promise<User> {
    try {
      const response = await this.props.userRepository.save(request);
      return response;
    } catch (error) {
      throw error;
    }
  }
}
