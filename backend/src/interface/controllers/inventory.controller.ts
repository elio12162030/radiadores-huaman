import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { parsePagination } from '@shared/utils/pagination';
import { AuthError } from '@shared/errors';

export class InventoryController {
  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit } = parsePagination(req.query);
      const result = await container.getInventoryUseCase.execute(page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };

  listAlerts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.getInventoryAlertsUseCase.execute();
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  listMovements = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit } = parsePagination(req.query);
      const filters = {
        productId: req.query.productId as string,
        type: req.query.type as any,
      };
      const result = await container.getInventoryMovementsUseCase.execute(filters, page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };

  adjustStock = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.adjustStockUseCase.execute(req.user.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
