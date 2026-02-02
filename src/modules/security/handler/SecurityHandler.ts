import { Router } from 'express';
import { securityController } from '../controllers/index';
const router = Router();

router.post('/login', (req, res, next) => {
  securityController.login(req, res).catch(next);
});

router.post('/logout', (req, res, next) => {
  securityController.logout(req, res).catch(next);
});

export default router;
