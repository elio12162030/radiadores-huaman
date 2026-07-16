import { Request, Response, NextFunction } from 'express';
import { AuthError } from '@shared/errors';
import { JwtService } from '@infrastructure/services/JwtService';

const jwtService = new JwtService();

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AuthError('Token de autenticación ausente o inválido.');
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwtService.verifyToken(token);
    req.user = {
      id: decoded.sub,
      role: decoded.role as any,
    };
    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      throw new AuthError('El token de acceso ha expirado.');
    }
    throw new AuthError('Token de acceso inválido.');
  }
}

export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwtService.verifyToken(token);
    req.user = {
      id: decoded.sub,
      role: decoded.role as any,
    };
  } catch (error) {
    // Ignore invalid token on optional endpoints
  }
  next();
}

