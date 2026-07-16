import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';

export class GetInventoryAlertsUseCase {
  constructor(private readonly inventoryRepo: IInventoryRepository) {}

  async execute() {
    const data = await this.inventoryRepo.getCriticalStock();
    return data.map(item => ({
      id: item.id,
      sku: item.sku,
      name: item.name,
      stock: item.stock,
      minStock: item.minStock,
      isActive: item.isActive,
      categoryName: item.category.name,
      isCritical: true,
    }));
  }
}
