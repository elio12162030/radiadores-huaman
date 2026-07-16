import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { requireAuth, optionalAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/category.schemas';

const router = Router();
const controller = new CategoryController();

router.get('/', optionalAuth, controller.list);

// Admin routes
router.use(requireAuth, requireAdmin);

router.post('/', validateBody(schemas.createCategorySchema), controller.create);
router.put('/:id', validateBody(schemas.updateCategorySchema), controller.update);
router.delete('/:id', controller.delete);

export default router;
