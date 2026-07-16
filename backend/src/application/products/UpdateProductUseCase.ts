import { IProductRepository, CreateProductData } from '@domain/repositories/IProductRepository';
import { ICategoryRepository } from '@domain/repositories/ICategoryRepository';
import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { ConflictError, NotFoundError } from '@shared/errors';

export class UpdateProductUseCase {
  constructor(
    private readonly productRepo: IProductRepository,
    private readonly categoryRepo: ICategoryRepository,
    private readonly brandRepo: IBrandRepository
  ) {}

  async execute(id: string, dto: Partial<CreateProductData>) {
    const product = await this.productRepo.findById(id);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    if (dto.sku && dto.sku !== product.sku) {
      const existingProduct = await this.productRepo.findBySku(dto.sku);
      if (existingProduct) {
        throw new ConflictError('El SKU ingresado ya está asignado a otro producto.');
      }
    }

    if (dto.categoryId) {
      const category = await this.categoryRepo.findById(dto.categoryId);
      if (!category) {
        throw new NotFoundError('Categoría');
      }
    }

    if (dto.brandId) {
      const brand = await this.brandRepo.findById(dto.brandId);
      if (!brand) {
        throw new NotFoundError('Marca');
      }
    }

    const updatedProduct = await this.productRepo.update(id, dto);
    return updatedProduct;
  }
}
