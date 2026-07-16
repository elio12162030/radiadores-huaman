import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { AuthError, ValidationError } from '@shared/errors';

export class CartController {
  get = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.getCartUseCase.execute(req.user.id);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  addItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.addToCartUseCase.execute(req.user.id, req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  updateItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const { quantity } = req.body;
      const result = await container.updateCartItemUseCase.execute(req.user.id, req.params.productId, quantity);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  removeItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.removeFromCartUseCase.execute(req.user.id, req.params.productId);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  clear = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      await container.clearCartUseCase.execute(req.user.id);
      res.status(200).json({ success: true, message: 'Carrito vaciado con éxito.' });
    } catch (error) {
      next(error);
    }
  };

  merge = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const { items } = req.body;
      if (!Array.isArray(items)) {
        throw new ValidationError('El cuerpo de la petición debe contener un arreglo de productos.');
      }
      const result = await container.mergeCartUseCase.execute(req.user.id, items);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
