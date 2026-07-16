import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { parsePagination } from '@shared/utils/pagination';
import { ValidationError, NotFoundError, BusinessRuleError } from '@shared/errors';
import { UserRole } from '@prisma/client';

export class ProductController {
  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit } = parsePagination(req.query);
      
      // Determine isActive filter depending on requester permissions
      let isActive: boolean | undefined = true;
      if (req.user && (req.user.role === UserRole.ADMIN || req.user.role === UserRole.SUPER_ADMIN)) {
        isActive = req.query.isActive !== undefined ? req.query.isActive === 'true' : undefined;
      }

      const filters = {
        search: req.query.search as string,
        categoryId: req.query.categoryId as string,
        brandId: req.query.brandId as string,
        vehicleModelId: req.query.vehicleModelId as string,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        inStock: req.query.inStock === 'true',
        isActive,
        sortBy: req.query.sortBy as any,
        order: req.query.order as any,
      };

      const result = await container.getProductCatalogUseCase.execute(filters, page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.getProductByIdUseCase.execute(req.params.id);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getBySku = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const product = await container.productRepo.findBySku(req.params.sku);
      if (!product) {
        throw new NotFoundError('Producto');
      }
      res.status(200).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  };


  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.createProductUseCase.execute(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.updateProductUseCase.execute(req.params.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  toggleStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const isActive = req.body.isActive === true;
      const result = await container.toggleProductStatusUseCase.execute(req.params.id, isActive);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.deleteProductUseCase.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  uploadImages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0) {
        throw new ValidationError('Debe subir al menos una imagen.');
      }

      const productId = req.params.id;
      const product = await container.productRepo.findById(productId);
      if (!product) {
        throw new NotFoundError('Producto');
      }

      const currentImagesCount = await container.productImageRepo.countByProductId(productId);
      if (currentImagesCount + files.length > 10) {
        throw new BusinessRuleError('Un producto no puede tener más de 10 imágenes.');
      }

      const uploadedImages = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const uploadResult = await container.cloudinaryService.uploadImage(file.buffer, 'products', file.mimetype);
        
        const isMain = currentImagesCount === 0 && i === 0;
        const order = currentImagesCount + i;

        const imgRecord = await container.productImageRepo.create({
          productId,
          url: uploadResult.url,
          publicId: uploadResult.publicId,
          order,
          isMain,
        });

        uploadedImages.push(imgRecord);
      }

      res.status(201).json({
        success: true,
        message: 'Imágenes subidas con éxito.',
        data: uploadedImages,
      });
    } catch (error) {
      next(error);
    }
  };

  deleteImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { imageId } = req.params;
      const img = await container.productImageRepo.delete(imageId);
      await container.cloudinaryService.deleteImage(img.publicId);
      res.status(200).json({
        success: true,
        message: 'Imagen eliminada con éxito.',
      });
    } catch (error) {
      next(error);
    }
  };

  reorderImages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { imageIds } = req.body;
      if (!Array.isArray(imageIds)) {
        throw new ValidationError('Debe proporcionar un arreglo de IDs de imágenes.');
      }
      await container.productImageRepo.reorder(req.params.id, imageIds);
      res.status(200).json({
        success: true,
        message: 'Imágenes reordenadas con éxito.',
      });
    } catch (error) {
      next(error);
    }
  };
}
