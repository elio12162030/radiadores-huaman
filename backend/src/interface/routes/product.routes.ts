import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';
import { requireAuth, optionalAuth } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/role.middleware';
import { validateBody, validateQuery } from '../middleware/validate.middleware';
import { upload } from '../middleware/upload.middleware';
import * as schemas from '../validators/product.schemas';
import { prisma } from '@infrastructure/database/prisma.client';
import { NotFoundError } from '@shared/errors';

const router = Router();
const controller = new ProductController();

// Public routes
router.get('/', optionalAuth, validateQuery(schemas.productFiltersSchema), controller.list);
router.get('/sku/:sku', controller.getBySku);
router.get('/:id', controller.getById);

// Admin routes
router.use(requireAuth, requireAdmin);

router.post('/', validateBody(schemas.createProductSchema), controller.create);
router.put('/:id', validateBody(schemas.updateProductSchema), controller.update);
router.patch('/:id/status', controller.toggleStatus);
router.delete('/:id', controller.delete);

// Image management routes
router.post('/:id/images', upload.array('images', 10), controller.uploadImages);
router.delete('/:id/images/:imageId', controller.deleteImage);
router.put('/:id/images/reorder', controller.reorderImages);

// Compatibility endpoints (directly handled via Prisma inside routes for modular simplicity)
router.post('/:id/compatibility', async (req, res, next) => {
  try {
    const { brandId, vehicleModelId } = req.body;
    const productId = req.params.id;

    const assoc = await prisma.compatibility.create({
      data: {
        productId,
        brandId,
        vehicleModelId: vehicleModelId || null,
      },
    });

    res.status(201).json({ success: true, data: assoc });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id/compatibility/:compId', async (req, res, next) => {
  try {
    const { compId } = req.params;
    await prisma.compatibility.delete({
      where: { id: compId },
    });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
