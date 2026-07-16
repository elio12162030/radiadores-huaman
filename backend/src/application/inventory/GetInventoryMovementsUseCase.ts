import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';
import { InventoryMovementType } from '@prisma/client';

export class GetInventoryMovementsUseCase {
  constructor(private readonly inventoryRepo: IInventoryRepository) {}

  async execute(
    filters: { productId?: string; type?: InventoryMovementType },
    page: number,
    limit: number,
  ): Promise<PaginatedResult<any>> {
    const result = await this.inventoryRepo.getMovements(filters, page, limit);
    const meta = buildPaginationMeta(result.total, { page, limit });

    return {
      data: result.data.map(m => ({
        id: m.id,
        productId: m.productId,
        productSku: m.product.sku,
        productName: m.product.name,
        type: m.type,
        quantity: m.quantity,
        reason: m.reason,
        createdAt: m.createdAt,
        user: {
          name: m.user.name,
          lastName: m.user.lastName,
        },
      })),
      meta,
    };
  }
}
