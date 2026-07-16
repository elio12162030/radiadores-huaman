import { Order, OrderStatus, OrderItem, Prisma } from '@prisma/client';
import { IOrderRepository, CreateOrderData, OrderFilters, OrderWithRelations } from '@domain/repositories/IOrderRepository';
import { prisma } from '../database/prisma.client';

export class PrismaOrderRepository implements IOrderRepository {
  private getIncludeRelations() {
    return {
      user: {
        select: { id: true, name: true, lastName: true, email: true, phone: true },
      },
      items: {
        include: {
          product: {
            select: {
              id: true,
              sku: true,
              name: true,
              images: {
                where: { isMain: true },
                select: { url: true, isMain: true },
              },
            },
          },
        },
      },
      statusHistory: {
        orderBy: { createdAt: 'desc' as const },
      },
    };
  }

  async findById(id: string): Promise<OrderWithRelations | null> {
    const order = await prisma.order.findUnique({
      where: { id },
      include: this.getIncludeRelations(),
    });
    return order as OrderWithRelations | null;
  }

  async findByUserId(userId: string, page: number, limit: number): Promise<{ data: OrderWithRelations[]; total: number }> {
    const [data, total] = await Promise.all([
      prisma.order.findMany({
        where: { userId },
        include: this.getIncludeRelations(),
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.count({ where: { userId } }),
    ]);
    return { data: data as OrderWithRelations[], total };
  }

  async findAll(filters: OrderFilters, page: number, limit: number): Promise<{ data: OrderWithRelations[]; total: number }> {
    const where: Prisma.OrderWhereInput = {};

    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.userId) {
      where.userId = filters.userId;
    }
    if (filters.dateFrom || filters.dateTo) {
      where.createdAt = {};
      if (filters.dateFrom) {
        where.createdAt.gte = filters.dateFrom;
      }
      if (filters.dateTo) {
        where.createdAt.lte = filters.dateTo;
      }
    }

    const [data, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: this.getIncludeRelations(),
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.count({ where }),
    ]);

    return { data: data as OrderWithRelations[], total };
  }

  async create(data: CreateOrderData, tx?: Prisma.TransactionClient): Promise<Order> {
    const client = tx || prisma;
    return client.order.create({
      data: {
        orderNumber: data.orderNumber,
        userId: data.userId,
        totalAmount: data.totalAmount,
        shippingAddress: data.shippingAddress,
        paymentMethod: data.paymentMethod,
        notes: data.notes,
        items: {
          create: data.items.map(item => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.subtotal,
          })),
        },
        statusHistory: {
          create: {
            status: OrderStatus.PENDING,
            changedBy: 'SYSTEM',
          },
        },
      },
    });
  }

  async updateStatus(id: string, status: OrderStatus, changedBy: string): Promise<Order> {
    return prisma.$transaction(async (tx) => {
      const order = await tx.order.update({
        where: { id },
        data: { status },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId: id,
          status,
          changedBy,
        },
      });

      return order;
    });
  }

  async getNextOrderSequence(): Promise<number> {
    const currentYear = new Date().getFullYear();
    const count = await prisma.order.count({
      where: {
        orderNumber: {
          startsWith: `RH-${currentYear}-`,
        },
      },
    });
    return count + 1;
  }

  async countByStatus(status: OrderStatus): Promise<number> {
    return prisma.order.count({
      where: { status },
    });
  }

  async getSalesSum(dateFrom: Date, dateTo: Date, statuses: OrderStatus[]): Promise<number> {
    const result = await prisma.order.aggregate({
      where: {
        status: { in: statuses },
        createdAt: {
          gte: dateFrom,
          lte: dateTo,
        },
      },
      _sum: {
        totalAmount: true,
      },
    });
    return result._sum.totalAmount ? Number(result._sum.totalAmount) : 0;
  }

  async getSalesByPeriod(
    dateFrom: Date,
    dateTo: Date,
    groupBy: 'hour' | 'day' | 'month',
  ): Promise<Array<{ period: string; total: number; count: number }>> {
    let truncateFormat = 'day';
    if (groupBy === 'hour') truncateFormat = 'hour';
    if (groupBy === 'month') truncateFormat = 'month';

    const statuses = [OrderStatus.DELIVERED, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED];

    // Using Prisma raw query to group by date intervals
    const result = await prisma.$queryRawUnsafe<any[]>(
      `
      SELECT 
        TO_CHAR(DATE_TRUNC($1, created_at), $2) as period,
        SUM(total_amount) as total,
        COUNT(id) as count
      FROM orders
      WHERE status IN (${statuses.map(s => `'${s}'`).join(',')})
        AND created_at >= $3
        AND created_at <= $4
      GROUP BY DATE_TRUNC($1, created_at)
      ORDER BY DATE_TRUNC($1, created_at) ASC
      `,
      truncateFormat,
      groupBy === 'hour' ? 'YYYY-MM-DD HH24:00' : groupBy === 'month' ? 'YYYY-MM' : 'YYYY-MM-DD',
      dateFrom,
      dateTo,
    );

    return result.map(r => ({
      period: r.period,
      total: Number(r.total || 0),
      count: Number(r.count || 0),
    }));
  }

  async findForExport(filters: OrderFilters): Promise<OrderWithRelations[]> {
    const where: Prisma.OrderWhereInput = {};

    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.userId) {
      where.userId = filters.userId;
    }
    if (filters.dateFrom || filters.dateTo) {
      where.createdAt = {};
      if (filters.dateFrom) {
        where.createdAt.gte = filters.dateFrom;
      }
      if (filters.dateTo) {
        where.createdAt.lte = filters.dateTo;
      }
    }

    const data = await prisma.order.findMany({
      where,
      include: this.getIncludeRelations(),
      orderBy: { createdAt: 'desc' },
    });

    return data as OrderWithRelations[];
  }
}
