import { SecurityController } from './SecurityController';
import { securityService } from '../services';

export const securityController = new SecurityController({
  securityService,
});
