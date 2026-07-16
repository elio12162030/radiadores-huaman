import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';

export class GetInventoryUseCase {
  constructor(private readonly inventoryRepo: IInventoryRepository) {}

  async execute(page: number, limit: number): Promise<PaginatedResult<any>> {
    const result = await this.inventoryRepo.getInventoryList(page, limit);
    const meta = buildPaginationMeta(result.total, { page, limit });

    return {
      data: result.data.map(item => ({
        id: item.id,
        sku: item.sku,
        name: item.name,
        stock: item.stock,
        minStock: item.minStock,
        isActive: item.isActive,
        categoryName: item.category.name,
        isCritical: item.stock <= item.minStock,
      })),
      meta,
    };
  }
}
