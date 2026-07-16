import { Router } from 'express';
import { CartController } from '../controllers/cart.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/cart.schemas';

const router = Router();
const controller = new CartController();

router.use(requireAuth);

router.get('/', controller.get);
router.post('/items', validateBody(schemas.addToCartSchema), controller.addItem);
router.put('/items/:productId', validateBody(schemas.updateCartItemSchema), controller.updateItem);
router.delete('/items/:productId', controller.removeItem);
router.delete('/', controller.clear);
router.post('/merge', controller.merge);

export default router;
