import { IPromotionRepository, CreatePromotionData } from '@domain/repositories/IPromotionRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { ConflictError, NotFoundError, BusinessRuleError } from '@shared/errors';

export class CreatePromotionUseCase {
  constructor(
    private readonly promotionRepo: IPromotionRepository,
    private readonly productRepo: IProductRepository
  ) {}

  async execute(dto: CreatePromotionData) {
    const product = await this.productRepo.findById(dto.productId);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    const existing = await this.promotionRepo.findByProductId(dto.productId);
    if (existing) {
      throw new ConflictError('Ya existe una promoción registrada para este producto. Actualice o elimine la existente.');
    }

    const productPrice = Number(product.price);

    if (dto.discountedPrice >= productPrice) {
      throw new BusinessRuleError('El precio con descuento debe ser menor al precio original del producto.');
    }

    // Maximum 80% discount constraint checking
    const maxDiscountAllowed = productPrice * 0.2; // 80% off means paying 20%
    if (dto.discountedPrice < maxDiscountAllowed) {
      throw new BusinessRuleError('El descuento máximo permitido es del 80%. El precio con descuento no puede ser tan bajo.');
    }

    const promotion = await this.promotionRepo.create(dto);
    return promotion;
  }
}
