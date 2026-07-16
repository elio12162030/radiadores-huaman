import { IProductRepository } from '@domain/repositories/IProductRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';

export class DeleteProductUseCase {
  constructor(private readonly productRepo: IProductRepository) {}

  async execute(id: string): Promise<void> {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    const hasOrders = await this.productRepo.hasOrders(id);
    if (hasOrders) {
      throw new BusinessRuleError('No se puede eliminar un producto con pedidos registrados.');
    }

    await this.productRepo.delete(id);
  }
}
