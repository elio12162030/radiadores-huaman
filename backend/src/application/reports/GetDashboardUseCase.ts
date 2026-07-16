import { IOrderRepository } from '@domain/repositories/IOrderRepository';
import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';
import { OrderStatus } from '@prisma/client';
import { prisma } from '@infrastructure/database/prisma.client';

export class GetDashboardUseCase {
  constructor(
    private readonly orderRepo: IOrderRepository,
    private readonly inventoryRepo: IInventoryRepository
  ) {}

  async execute() {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    const [
      salesToday,
      pendingOrdersCount,
      criticalStockCount,
      salesMonth,
      latestOrders,
      criticalProducts,
      topProducts
    ] = await Promise.all([
      this.orderRepo.getSalesSum(startOfDay, endOfDay, [OrderStatus.DELIVERED]),
      this.orderRepo.countByStatus(OrderStatus.PENDING),
      prisma.product.count({
        where: {
          stock: { lte: prisma.product.fields.minStock }
        }
      }),
      this.orderRepo.getSalesSum(startOfMonth, endOfMonth, [OrderStatus.DELIVERED]),
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          orderNumber: true,
          totalAmount: true,
          status: true,
          createdAt: true,
          user: {
            select: { name: true, lastName: true }
          }
        }
      }),
      prisma.product.findMany({
        where: {
          stock: { lte: prisma.product.fields.minStock }
        },
        take: 5,
        select: {
          id: true,
          sku: true,
          name: true,
          stock: true,
          minStock: true
        },
        orderBy: { stock: 'asc' }
      }),
      prisma.orderItem.groupBy({
        by: ['productId', 'productName'],
        where: {
          order: {
            status: { in: [OrderStatus.DELIVERED, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED] },
            createdAt: { gte: startOfMonth, lte: endOfMonth }
          }
        },
        _sum: {
          quantity: true
        },
        orderBy: {
          _sum: {
            quantity: 'desc'
          }
        },
        take: 5
      })
    ]);

    return {
      kpis: {
        salesToday,
        pendingOrders: pendingOrdersCount,
        criticalStock: criticalStockCount,
        salesMonth,
      },
      latestOrders: latestOrders.map(o => ({
        id: o.id,
        orderNumber: o.orderNumber,
        totalAmount: Number(o.totalAmount),
        status: o.status,
        createdAt: o.createdAt,
        customerName: `${o.user.name} ${o.user.lastName}`
      })),
      criticalProducts,
      topProducts: topProducts.map(p => ({
        productId: p.productId,
        productName: p.productName,
        unitsSold: p._sum.quantity || 0
      }))
    };
  }
}
