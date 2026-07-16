import { ICartRepository } from '@domain/repositories/ICartRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';

export class AddToCartUseCase {
  constructor(
    private readonly cartRepo: ICartRepository,
    private readonly productRepo: IProductRepository
  ) {}

  async execute(userId: string, dto: { productId: string; quantity: number }) {
    const product = await this.productRepo.findById(dto.productId);
    if (!product || !product.isActive || Number(product.price) <= 0) {
      throw new NotFoundError('Producto');
    }

    const cart = await this.cartRepo.getOrCreate(userId);

    const existingItem = await this.cartRepo.findItem(cart.id, dto.productId);
    const currentQtyInCart = existingItem ? existingItem.quantity : 0;
    const requestedQty = currentQtyInCart + dto.quantity;

    if (requestedQty > product.stock) {
      throw new BusinessRuleError(`Stock insuficiente. Solo quedan ${product.stock} unidades disponibles.`);
    }

    // Resolve current active price (with promos)
    let activePrice = Number(product.price);
    const promo = product.promotion;
    const now = new Date();
    if (promo && promo.isActive && promo.startDate <= now && promo.endDate >= now) {
      activePrice = Number(promo.discountedPrice);
    }

    if (existingItem) {
      await this.cartRepo.updateItemQuantity(cart.id, dto.productId, requestedQty);
    } else {
      await this.cartRepo.addItem(cart.id, dto.productId, dto.quantity, activePrice);
    }

    return this.cartRepo.findByUserId(userId);
  }
}
