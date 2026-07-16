import { Request, Response, NextFunction } from 'express';
import * as container from '../../container';
import { prisma } from '@infrastructure/database/prisma.client';
import { ValidationError } from '@shared/errors';

export class ReportController {
  getDashboard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await container.getDashboardUseCase.execute();
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getSalesReport = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const period = req.query.period as 'hour' | 'day' | 'month';
      if (!period || !['hour', 'day', 'month'].includes(period)) {
        throw new ValidationError('Periodo inválido. Debe ser hour, day o month.');
      }

      const dateFromStr = req.query.dateFrom as string;
      const dateToStr = req.query.dateTo as string;

      if (!dateFromStr || !dateToStr) {
        throw new ValidationError('Debe proporcionar dateFrom y dateTo.');
      }

      const dateFrom = new Date(dateFromStr);
      const dateTo = new Date(dateToStr);

      const result = await container.getSalesReportUseCase.execute({ period, dateFrom, dateTo });
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getTopProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;
      const result = await container.getTopProductsUseCase.execute(limit);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  };

  getAdminReportSummary = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const now = new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 7);

      const [salesMonth, ordersMonth, productCount, userCount, pendingOrders] = await Promise.all([
        prisma.order.aggregate({
          where: {
            createdAt: { gte: monthStart },
            status: { in: ['CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED'] },
          },
          _sum: { totalAmount: true },
        }),
        prisma.order.count({ where: { createdAt: { gte: monthStart } } }),
        prisma.product.count(),
        prisma.user.count({ where: { createdAt: { gte: weekStart } } }),
        prisma.order.count({ where: { status: 'PENDING' } }),
      ]);

      const reports = [
        {
          id: 'ventas-mes',
          name: 'Ventas del mes',
          area: 'Ventas',
          period: 'Mes actual',
          records: ordersMonth,
          amount: Number(salesMonth._sum.totalAmount || 0),
          status: 'Actualizado',
        },
        {
          id: 'productos-rotacion',
          name: 'Rotacion de productos',
          area: 'Inventario',
          period: 'Catalogo completo',
          records: productCount,
          amount: 0,
          status: 'Actualizado',
        },
        {
          id: 'usuarios-activos',
          name: 'Usuarios nuevos',
          area: 'Usuarios',
          period: 'Ultimos 7 dias',
          records: userCount,
          amount: 0,
          status: 'Actualizado',
        },
        {
          id: 'pedidos-pendientes',
          name: 'Pedidos pendientes',
          area: 'Pedidos',
          period: 'Actual',
          records: pendingOrders,
          amount: 0,
          status: pendingOrders > 0 ? 'Pendiente' : 'Actualizado',
        },
      ];

      res.status(200).json({ success: true, data: reports });
    } catch (error) {
      next(error);
    }
  };

  exportOrdersCsv = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const filters = {
        status: req.query.status as any,
        userId: req.query.userId as string,
        dateFrom: req.query.dateFrom ? new Date(req.query.dateFrom as string) : undefined,
        dateTo: req.query.dateTo ? new Date(req.query.dateTo as string) : undefined,
      };

      const csvContent = await container.exportOrdersCsvUseCase.execute(filters);

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename=pedidos_radiadores_huaman.csv');
      res.status(200).send(csvContent);
    } catch (error) {
      next(error);
    }
  };
}
