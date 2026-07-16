import { IPromotionRepository } from '@domain/repositories/IPromotionRepository';

export class GetActivePromotionsUseCase {
  constructor(private readonly promotionRepo: IPromotionRepository) {}

  async execute() {
    const list = await this.promotionRepo.findActive();
    return list.map(p => ({
      id: p.id,
      productId: p.productId,
      discountedPrice: Number(p.discountedPrice),
      startDate: p.startDate,
      endDate: p.endDate,
      isActive: p.isActive,
      product: {
        sku: p.product.sku,
        name: p.product.name,
        price: Number(p.product.price),
      },
    }));
  }
}
