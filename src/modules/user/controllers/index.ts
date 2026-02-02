import { UserController } from './UserController';
import { userService } from '../services/index';

export const userController = new UserController({
  userService,
});
