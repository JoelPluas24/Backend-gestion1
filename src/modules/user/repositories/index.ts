import { AppDataSource } from '../../../database/index';
import { User } from '../domain/User';
import { UserRepositoryImpl } from './UserRepositoryImpl';

export const userRepository = new UserRepositoryImpl({
  userRepository: AppDataSource.getRepository(User),
});
