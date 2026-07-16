import { Request, Response, NextFunction } from 'express';
import { UserRole } from '@prisma/client';
import { ForbiddenError, AuthError } from '@shared/errors';

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AuthError('Debe iniciar sesión para realizar esta acción.');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError('No tienes los permisos necesarios para realizar esta acción.');
    }

    next();
  };
}

export const requireAdmin = requireRole(UserRole.ADMIN, UserRole.SUPER_ADMIN);
export const requireSuperAdmin = requireRole(UserRole.SUPER_ADMIN);
