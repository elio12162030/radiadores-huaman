import { IProductRepository } from '@domain/repositories/IProductRepository';
import { NotFoundError } from '@shared/errors';

export class ToggleProductStatusUseCase {
  constructor(private readonly productRepo: IProductRepository) {}

  async execute(id: string, isActive: boolean) {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    const updatedProduct = await this.productRepo.update(id, { isActive } as any);
    return updatedProduct;
  }
}
