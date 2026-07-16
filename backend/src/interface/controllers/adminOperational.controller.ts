import { Request, Response, NextFunction } from 'express';
import { prisma } from '@infrastructure/database/prisma.client';

export class AdminOperationalController {
  listNotifications = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const notifications = await prisma.notification.findMany({
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({ success: true, data: notifications });
    } catch (error) {
      next(error);
    }
  };

  listAuditLogs = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const auditLogs = await prisma.auditLog.findMany({
        orderBy: { createdAt: 'desc' },
      });

      res.status(200).json({ success: true, data: auditLogs });
    } catch (error) {
      next(error);
    }
  };

  listSettings = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const settings = await prisma.systemSetting.findMany({
        orderBy: [{ area: 'asc' }, { key: 'asc' }],
      });

      res.status(200).json({ success: true, data: settings });
    } catch (error) {
      next(error);
    }
  };
}
