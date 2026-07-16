import { IOrderRepository } from '@domain/repositories/IOrderRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';

export class GetOrdersByUserUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(userId: string, page: number, limit: number): Promise<PaginatedResult<any>> {
    const result = await this.orderRepo.findByUserId(userId, page, limit);
    const meta = buildPaginationMeta(result.total, { page, limit });

    return {
      data: result.data.map(o => ({
        id: o.id,
        orderNumber: o.orderNumber,
        status: o.status,
        paymentMethod: o.paymentMethod,
        totalAmount: Number(o.totalAmount),
        shippingAddress: o.shippingAddress,
        notes: o.notes,
        createdAt: o.createdAt,
        updatedAt: o.updatedAt,
      })),
      meta,
    };
  }
}
