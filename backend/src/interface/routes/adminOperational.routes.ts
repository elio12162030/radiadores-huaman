import { Router } from 'express';
import { AdminOperationalController } from '../controllers/adminOperational.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';

const router = Router();
const controller = new AdminOperationalController();

router.use(requireAuth, requireAdmin);

router.get('/notifications', controller.listNotifications);
router.get('/audit-logs', controller.listAuditLogs);
router.get('/settings', controller.listSettings);

export default router;
