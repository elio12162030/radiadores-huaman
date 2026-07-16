import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { UserRole } from '@prisma/client';

export class BrandController {
  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let onlyActive = true;
      if (req.user && (req.user.role === UserRole.ADMIN || req.user.role === UserRole.SUPER_ADMIN)) {
        onlyActive = req.query.onlyActive === 'true';
      }

      const result = await container.getBrandsUseCase.execute(onlyActive);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.createBrandUseCase.execute(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.updateBrandUseCase.execute(req.params.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.deleteBrandUseCase.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  listModels = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.getBrandsUseCase.execute();
      const brand = result.find(b => b.id === req.params.id);
      res.status(200).json({ success: true, data: brand ? brand.vehicleModels : [] });
    } catch (error) {
      next(error);
    }
  };

  createModel = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.createVehicleModelUseCase.execute({
        name: req.body.name,
        year: req.body.year,
        brandId: req.params.id,
      });
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  deleteModel = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.deleteVehicleModelUseCase.execute(req.params.modelId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
