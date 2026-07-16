import { Router } from 'express';
import { OrderController } from '../controllers/order.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/order.schemas';

const router = Router();
const controller = new OrderController();

router.use(requireAuth);

// Customer routes
router.get('/my', controller.listMyOrders);
router.get('/my/:id', controller.getMyOrderDetails);
router.post('/', validateBody(schemas.createOrderSchema), controller.create);
router.patch('/my/:id/cancel', controller.cancelMyOrder);

// Admin routes
router.get('/', requireAdmin, controller.listAllOrders);
router.get('/:id', requireAdmin, controller.getOrderDetails);
router.patch('/:id/status', requireAdmin, validateBody(schemas.updateOrderStatusSchema), controller.changeStatus);

export default router;
