import { ICartRepository } from '@domain/repositories/ICartRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';

export class MergeCartUseCase {
  constructor(
    private readonly cartRepo: ICartRepository,
    private readonly productRepo: IProductRepository
  ) {}

  async execute(userId: string, guestItems: Array<{ productId: string; quantity: number }>) {
    const cart = await this.cartRepo.getOrCreate(userId);

    for (const guestItem of guestItems) {
      const product = await this.productRepo.findById(guestItem.productId);
      if (!product || !product.isActive || Number(product.price) <= 0) {
        continue; // skip inactive or invalid products
      }

      // Check if product is already in database cart
      const existingItem = await this.cartRepo.findItem(cart.id, guestItem.productId);
      const currentQty = existingItem ? existingItem.quantity : 0;
      
      // Calculate new merged quantity, capped by product stock
      let mergedQty = currentQty + guestItem.quantity;
      if (mergedQty > product.stock) {
        mergedQty = product.stock;
      }

      if (mergedQty <= 0) continue;

      // Get current active price
      let activePrice = Number(product.price);
      const promo = product.promotion;
      const now = new Date();
      if (promo && promo.isActive && promo.startDate <= now && promo.endDate >= now) {
        activePrice = Number(promo.discountedPrice);
      }

      if (existingItem) {
        await this.cartRepo.updateItemQuantity(cart.id, guestItem.productId, mergedQty);
      } else {
        await this.cartRepo.addItem(cart.id, guestItem.productId, mergedQty, activePrice);
      }
    }

    return this.cartRepo.findByUserId(userId);
  }
}
