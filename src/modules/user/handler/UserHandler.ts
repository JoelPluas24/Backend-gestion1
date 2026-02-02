import { Router } from 'express';
import { userController } from '../controllers/index';
const router = Router();

router.post('/', (req, res, next) => {
  userController.create(req, res).catch(next);
});

export default router;
