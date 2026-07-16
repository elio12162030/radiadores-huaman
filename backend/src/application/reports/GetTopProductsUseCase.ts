import { OrderStatus } from '@prisma/client';
import { prisma } from '@infrastructure/database/prisma.client';

export class GetTopProductsUseCase {
  async execute(limit: number = 10) {
    const result = await prisma.orderItem.groupBy({
      by: ['productId', 'productName'],
      where: {
        order: {
          status: { in: [OrderStatus.DELIVERED, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPED] }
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
      take: limit
    });

    return result.map(p => ({
      productId: p.productId,
      productName: p.productName,
      unitsSold: p._sum.quantity || 0
    }));
  }
}
