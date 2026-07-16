import { IProductRepository, CreateProductData } from '@domain/repositories/IProductRepository';
import { ICategoryRepository } from '@domain/repositories/ICategoryRepository';
import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { ConflictError, NotFoundError } from '@shared/errors';

export class CreateProductUseCase {
  constructor(
    private readonly productRepo: IProductRepository,
    private readonly categoryRepo: ICategoryRepository,
    private readonly brandRepo: IBrandRepository
  ) {}

  async execute(dto: CreateProductData) {
    // 1. Check if SKU exists
    const existingProduct = await this.productRepo.findBySku(dto.sku);
    if (existingProduct) {
      throw new ConflictError('El SKU ingresado ya está asignado a otro producto.');
    }

    // 2. Validate Category exists
    const category = await this.categoryRepo.findById(dto.categoryId);
    if (!category) {
      throw new NotFoundError('Categoría');
    }

    // 3. Validate Brand exists if provided
    if (dto.brandId) {
      const brand = await this.brandRepo.findById(dto.brandId);
      if (!brand) {
        throw new NotFoundError('Marca');
      }
    }

    const product = await this.productRepo.create(dto);
    return product;
  }
}
