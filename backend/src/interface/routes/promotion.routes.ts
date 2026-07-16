import { Router } from 'express';
import { PromotionController } from '../controllers/promotion.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/promotion.schemas';

const router = Router();
const controller = new PromotionController();

// Public: active promotions for catalog
router.get('/active', controller.listActive);

// Admin routes
router.use(requireAuth, requireAdmin);

router.get('/', controller.listAll);
router.post('/', validateBody(schemas.createPromotionSchema), controller.create);
router.put('/:id', validateBody(schemas.updatePromotionSchema), controller.update);
router.delete('/:id', controller.delete);

export default router;
