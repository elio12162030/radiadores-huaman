import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';
import { InventoryMovementType } from '@prisma/client';
import { prisma } from '@infrastructure/database/prisma.client';

export class AdjustStockUseCase {
  constructor(
    private readonly inventoryRepo: IInventoryRepository,
    private readonly productRepo: IProductRepository
  ) {}

  async execute(adminId: string, dto: { productId: string; type: InventoryMovementType; quantity: number; reason: string }) {
    const product = await this.productRepo.findById(dto.productId);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    // Determine quantity delta: positive for IN, negative for OUT
    // If ADJUSTMENT is selected, we assume it's positive or negative based on context.
    // In our validator, quantity is restricted to positive. So for OUT, delta is negative.
    // Let's check design document conventions.
    let delta = dto.quantity;
    if (dto.type === InventoryMovementType.OUT) {
      delta = -dto.quantity;
    }

    const nextStock = product.stock + delta;
    if (nextStock < 0) {
      throw new BusinessRuleError(`El stock final no puede ser menor a 0. Stock actual: ${product.stock}, Ajuste solicitado: ${delta}.`);
    }

    await prisma.$transaction(async (tx) => {
      // Apply delta update to stock
      await this.inventoryRepo.adjustStock(dto.productId, delta, tx);

      // Create Movement record
      await this.inventoryRepo.createMovement({
        productId: dto.productId,
        userId: adminId,
        type: dto.type,
        quantity: delta,
        reason: dto.reason,
      }, tx);
    });

    return this.productRepo.findById(dto.productId);
  }
}
