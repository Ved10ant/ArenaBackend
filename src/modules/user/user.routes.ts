import { Router } from 'express';
import * as userController from './user.controller';
import { validate } from '../../middlewares/validate.middleware';
import { registerSchema, loginSchema } from './user.schema';
import { protect } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/register', validate(registerSchema), userController.register);
router.post('/login', validate(loginSchema), userController.login);
router.get('/profile', protect, userController.getProfile);

export default router;
