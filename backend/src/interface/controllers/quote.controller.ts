import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { parsePagination } from '@shared/utils/pagination';
import { AuthError, ForbiddenError, NotFoundError } from '@shared/errors';
import { UserRole } from '@prisma/client';

export class QuoteController {
  listMyQuotes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const { page, limit } = parsePagination(req.query);
      const result = await container.getQuotesByUserUseCase.execute(req.user.id, page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.createQuoteUseCase.execute(req.user.id, req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  // Administrative actions
  listAllQuotes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { page, limit } = parsePagination(req.query);
      const status = req.query.status as any;
      const result = await container.getAllQuotesUseCase.execute({ status }, page, limit);
      res.status(200).json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const quote = await container.quoteRepo.findById(req.params.id);
      if (!quote) {
        throw new NotFoundError('Cotización');
      }

      const isAdmin = req.user.role === UserRole.ADMIN || req.user.role === UserRole.SUPER_ADMIN;
      if (quote.userId !== req.user.id && !isAdmin) {
        throw new ForbiddenError('No tienes permisos para visualizar esta cotización.');
      }

      res.status(200).json({ success: true, data: quote });
    } catch (error) {
      next(error);
    }
  };

  respond = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.respondQuoteUseCase.execute(req.params.id, req.user.id, req.body);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  approve = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const result = await container.approveQuoteUseCase.execute(req.params.id, req.user.id);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  reject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new AuthError();
      const { reason } = req.body;
      const result = await container.rejectQuoteUseCase.execute(req.params.id, req.user.id, { reason });
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };
}
