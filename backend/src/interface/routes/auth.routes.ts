import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validateBody } from '../middleware/validate.middleware';
import { requireAuth } from '../middleware/auth.middleware';
import { authRateLimiter } from '../middleware/rateLimiter.middleware';
import * as schemas from '../validators/auth.schemas';

const router = Router();
const controller = new AuthController();

router.use(authRateLimiter);

router.post('/register', validateBody(schemas.registerSchema), controller.register);
router.post('/login', validateBody(schemas.loginSchema), controller.login);
router.post('/logout', requireAuth, controller.logout);
router.post('/refresh', controller.refresh);
router.post('/forgot-password', validateBody(schemas.forgotPasswordSchema), controller.forgotPassword);
router.post('/reset-password', validateBody(schemas.resetPasswordSchema), controller.resetPassword);

router.get('/me', requireAuth, controller.me);

export default router;
