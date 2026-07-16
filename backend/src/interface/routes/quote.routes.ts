import { Router } from 'express';
import { QuoteController } from '../controllers/quote.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody } from '../middleware/validate.middleware';
import * as schemas from '../validators/quote.schemas';

const router = Router();
const controller = new QuoteController();

router.use(requireAuth);

// Customer routes
router.get('/my', controller.listMyQuotes);
router.post('/', validateBody(schemas.createQuoteSchema), controller.create);

// Admin routes
router.get('/', requireAdmin, controller.listAllQuotes);
router.get('/:id', controller.getById);
router.post('/:id/respond', requireAdmin, validateBody(schemas.respondQuoteSchema), controller.respond);
router.patch('/:id/approve', requireAdmin, controller.approve);
router.patch('/:id/reject', requireAdmin, controller.reject);

export default router;
