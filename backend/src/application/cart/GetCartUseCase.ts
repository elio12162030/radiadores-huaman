import { ICartRepository } from '@domain/repositories/ICartRepository';

export class GetCartUseCase {
  constructor(private readonly cartRepo: ICartRepository) {}

  async execute(userId: string) {
    let cart = await this.cartRepo.findByUserId(userId);
    if (!cart) {
      await this.cartRepo.getOrCreate(userId);
      cart = await this.cartRepo.findByUserId(userId);
    }

    const items = cart?.items.map(item => {
      const productPrice = Number(item.product.price);
      let activePrice = productPrice;
      const promo = item.product.promotion;
      const now = new Date();

      if (promo && promo.isActive && promo.startDate <= now && promo.endDate >= now) {
        activePrice = Number(promo.discountedPrice);
      }

      return {
        id: item.id,
        productId: item.productId,
        sku: item.product.sku,
        name: item.product.name,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice), // Price locked when added
        currentPrice: activePrice,         // Database current catalog price (including promos)
        stock: item.product.stock,
        isActive: item.product.isActive,
        imageUrl: item.product.images.find(img => img.isMain)?.url || null,
        subtotal: Number(item.unitPrice) * item.quantity,
      };
    }) || [];

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);

    return {
      id: cart?.id,
      userId: cart?.userId,
      items,
      total,
    };
  }
}
