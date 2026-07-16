import { IPromotionRepository, CreatePromotionData } from '@domain/repositories/IPromotionRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { NotFoundError, BusinessRuleError } from '@shared/errors';

export class UpdatePromotionUseCase {
  constructor(
    private readonly promotionRepo: IPromotionRepository,
    private readonly productRepo: IProductRepository
  ) {}

  async execute(id: string, dto: Partial<CreatePromotionData & { isActive: boolean }>) {
    const promotion = await this.promotionRepo.findById(id);
    if (!promotion) {
      throw new NotFoundError('Promoción');
    }

    const productPrice = Number(promotion.product.price);

    if (dto.discountedPrice !== undefined) {
      if (dto.discountedPrice >= productPrice) {
        throw new BusinessRuleError('El precio con descuento debe ser menor al precio original del producto.');
      }

      const maxDiscountAllowed = productPrice * 0.2;
      if (dto.discountedPrice < maxDiscountAllowed) {
        throw new BusinessRuleError('El descuento máximo permitido es del 80%. El precio con descuento no puede ser tan bajo.');
      }
    }

    const updated = await this.promotionRepo.update(id, dto);
    return updated;
  }
}
