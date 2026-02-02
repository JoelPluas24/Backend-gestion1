import { type Application } from 'express';
import SecurityHandler from './security/handler/SecurityHandler';
import { tokenHandler } from '../middleware/tokenHandler';
import UserHandler from './user/handler/UserHandler';

export const handler = (app: Application) => {
  app.use('/security', SecurityHandler);
  app.use(tokenHandler);
  app.use('/users', UserHandler);
};
