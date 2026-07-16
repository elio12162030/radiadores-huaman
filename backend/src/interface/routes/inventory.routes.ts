import { Router } from 'express';
import { InventoryController } from '../controllers/inventory.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/inventory.schemas';

const router = Router();
const controller = new InventoryController();

router.use(requireAuth, requireAdmin);

router.get('/', controller.list);
router.get('/alerts', controller.listAlerts);
router.get('/movements', controller.listMovements);
router.get('/movements/:productId', (req, res, next) => {
  req.query.productId = req.params.productId;
  controller.listMovements(req, res, next);
});
router.post('/adjust', validateBody(schemas.adjustStockSchema), controller.adjustStock);

export default router;
