import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { parsePagination } from '@shared/utils/pagination';
import { AuthError } from '@shared/errors';

export class UserController {
  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit } = parsePagination(req.query);
      const role = req.query.role as any;
      const result = await container.getUsersUseCase.execute({ page, limit, role });
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.getUserByIdUseCase.execute(req.params.id);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.updateProfileUseCase.execute(req.user.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  changePassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      await container.changePasswordUseCase.execute(req.user.id, {
        ...req.body,
        currentRefreshToken: req.cookies?.refreshToken || req.body.refreshToken,
      });
      res.status(200).json({
        success: true,
        message: 'Contraseña cambiada con éxito. Por seguridad, todas las sesiones activas han sido cerradas.',
      });
    } catch (error) {
      next(error);
    }
  };

  createAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.createAdminUseCase.execute(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  toggleStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const isActive = req.body.isActive === true;
      const result = await container.toggleUserStatusUseCase.execute(req.params.id, req.user.id, isActive);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
