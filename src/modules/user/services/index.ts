import { UserServiceImpl } from './UserServiceImpl';
import { userRepository } from '../repositories/index';

export const userService = new UserServiceImpl({
  userRepository,
});
