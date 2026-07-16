import { IProductRepository, ProductFilters } from '@domain/repositories/IProductRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';

export class GetProductCatalogUseCase {
  constructor(private readonly productRepo: IProductRepository) {}

  async execute(filters: ProductFilters, page: number, limit: number): Promise<PaginatedResult<any>> {
    // Standard catalog filters only show active products by default for guest/customers
    const result = await this.productRepo.findAll(filters, page, limit);

    const meta = buildPaginationMeta(result.total, { page, limit });

    return {
      data: result.data.map(p => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        description: p.description,
        price: Number(p.price),
        stock: p.stock,
        minStock: p.minStock,
        isActive: p.isActive,
        weight: p.weight ? Number(p.weight) : null,
        dimensions: p.dimensions,
        category: p.category,
        brand: p.brand,
        images: p.images,
        compatibilities: p.compatibilities,
        promotion: p.promotion ? {
          id: p.promotion.id,
          discountedPrice: Number(p.promotion.discountedPrice),
          startDate: p.promotion.startDate,
          endDate: p.promotion.endDate,
          isActive: p.promotion.isActive
        } : null
      })),
      meta,
    };
  }
}
