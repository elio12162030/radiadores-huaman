import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { parsePagination } from '@shared/utils/pagination';
import { UserRole } from '@prisma/client';

export class PromotionController {
  listActive = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.getActivePromotionsUseCase.execute();
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  listAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit } = parsePagination(req.query);
      const result = await container.promotionRepo.findAll(page, limit);
      res.status(200).json({
        success: true,
        data: result.data.map(p => ({
          id: p.id,
          productId: p.productId,
          discountedPrice: Number(p.discountedPrice),
          startDate: p.startDate,
          endDate: p.endDate,
          isActive: p.isActive,
          product: {
            sku: p.product.sku,
            name: p.product.name,
            price: Number(p.product.price)
          }
        })),
        meta: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit),
          hasNext: page * limit < result.total,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.createPromotionUseCase.execute(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.updatePromotionUseCase.execute(req.params.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.deletePromotionUseCase.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
