import { SecurityServiceImpl } from './SecurityServiceImpl';
import { userRepository } from '../../user/repositories';
import { config } from '../../../config';

export const securityService = new SecurityServiceImpl({
  userRepository,
  secretKey: config.signature.secretKey,
});
