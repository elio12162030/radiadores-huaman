import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { AuthError } from '@shared/errors';

export class AuthController {
  private setRefreshTokenCookie(res: Response, token: string) {
    res.cookie('refreshToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
  }

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.registerCustomerUseCase.execute(req.body);
      this.setRefreshTokenCookie(res, result.refreshToken);
      res.status(201).json({
        success: true,
        data: {
          user: result.user,
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.loginUseCase.execute(req.body);
      this.setRefreshTokenCookie(res, result.refreshToken);
      res.status(200).json({
        success: true,
        data: {
          user: result.user,
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const token = req.cookies?.refreshToken || req.body.refreshToken;
      if (token) {
        await container.logoutUseCase.execute(token);
      }
      res.clearCookie('refreshToken');
      res.status(200).json({
        success: true,
        message: 'Sesión cerrada con éxito.',
      });
    } catch (error) {
      next(error);
    }
  };

  refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const token = req.cookies?.refreshToken || req.body.refreshToken;
      if (!token) {
        throw new AuthError('Token de actualización ausente.');
      }

      const result = await container.refreshTokenUseCase.execute(token);
      this.setRefreshTokenCookie(res, result.refreshToken);
      res.status(200).json({
        success: true,
        data: {
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.forgotPasswordUseCase.execute(req.body);
      res.status(200).json({
        success: true,
        message: 'Si el correo electrónico ingresado está registrado, se enviará un enlace de recuperación.',
      });
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await container.resetPasswordUseCase.execute(req.body);
      res.status(200).json({
        success: true,
        message: 'Contraseña restablecida con éxito.',
      });
    } catch (error) {
      next(error);
    }
  };

  me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        throw new AuthError('No autenticado.');
      }
      const user = await container.getUserByIdUseCase.execute(req.user.id);
      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };
}
