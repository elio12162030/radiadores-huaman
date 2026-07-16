import { Router } from 'express';
import { ReportController } from '../controllers/report.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';

const router = Router();
const controller = new ReportController();

router.use(requireAuth, requireAdmin);

router.get('/dashboard', controller.getDashboard);
router.get('/admin-summary', controller.getAdminReportSummary);
router.get('/sales', controller.getSalesReport);
router.get('/products/top', controller.getTopProducts);
router.get('/orders/export', controller.exportOrdersCsv);

export default router;
