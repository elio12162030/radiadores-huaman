import { Router } from 'express';
import { BrandController } from '../controllers/brand.controller';
import { requireAuth, optionalAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/brand.schemas';

const router = Router();
const controller = new BrandController();

router.get('/', optionalAuth, controller.list);
router.get('/:id/models', controller.listModels);

// Admin routes
router.use(requireAuth, requireAdmin);

router.post('/', validateBody(schemas.createBrandSchema), controller.create);
router.put('/:id', validateBody(schemas.updateBrandSchema), controller.update);
router.delete('/:id', controller.delete);
router.post('/:id/models', validateBody(schemas.createVehicleModelSchema), controller.createModel);
router.delete('/:id/models/:modelId', controller.deleteModel);

export default router;
