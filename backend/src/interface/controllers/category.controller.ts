import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { UserRole } from '@prisma/client';

export class CategoryController {
  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let onlyActive = true;
      if (req.user && (req.user.role === UserRole.ADMIN || req.user.role === UserRole.SUPER_ADMIN)) {
        onlyActive = req.query.onlyActive === 'true';
      }

      const result = await container.getCategoriesUseCase.execute(onlyActive);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.createCategoryUseCase.execute(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.updateCategoryUseCase.execute(req.params.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.deleteCategoryUseCase.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
