import { IOrderRepository, OrderFilters } from '@domain/repositories/IOrderRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';

export class GetAllOrdersUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(filters: OrderFilters, page: number, limit: number): Promise<PaginatedResult<any>> {
    const result = await this.orderRepo.findAll(filters, page, limit);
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
        user: {
          name: o.user.name,
          lastName: o.user.lastName,
          email: o.user.email,
        },
      })),
      meta,
    };
  }
}
