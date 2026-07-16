import { IProductRepository } from '@domain/repositories/IProductRepository';
import { NotFoundError } from '@shared/errors';

export class GetProductByIdUseCase {
  constructor(private readonly productRepo: IProductRepository) {}

  async execute(id: string) {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    return {
      id: product.id,
      sku: product.sku,
      name: product.name,
      description: product.description,
      price: Number(product.price),
      stock: product.stock,
      minStock: product.minStock,
      isActive: product.isActive,
      weight: product.weight ? Number(product.weight) : null,
      dimensions: product.dimensions,
      category: product.category,
      brand: product.brand,
      images: product.images,
      compatibilities: product.compatibilities,
      promotion: product.promotion ? {
        id: product.promotion.id,
        discountedPrice: Number(product.promotion.discountedPrice),
        startDate: product.promotion.startDate,
        endDate: product.promotion.endDate,
        isActive: product.promotion.isActive
      } : null
    };
  }
}
