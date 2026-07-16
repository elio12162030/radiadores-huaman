import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin, requireSuperAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/user.schemas';

const router = Router();
const controller = new UserController();

router.use(requireAuth);

router.get('/', requireAdmin, controller.list);
router.put('/profile', validateBody(schemas.updateProfileSchema), controller.updateProfile);
router.put('/profile/password', validateBody(schemas.changePasswordSchema), controller.changePassword);
router.post('/admins', requireSuperAdmin, validateBody(schemas.createAdminSchema), controller.createAdmin);
router.get('/:id', requireAdmin, controller.getById);
router.patch('/:id/status', requireSuperAdmin, controller.toggleStatus);

export default router;
