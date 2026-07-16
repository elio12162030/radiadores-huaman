import { ICartRepository } from '@domain/repositories/ICartRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';

export class UpdateCartItemUseCase {
  constructor(
    private readonly cartRepo: ICartRepository,
    private readonly productRepo: IProductRepository
  ) {}

  async execute(userId: string, productId: string, quantity: number) {
    const product = await this.productRepo.findById(productId);
    if (!product) {
      throw new NotFoundError('Producto');
    }

    if (quantity > product.stock) {
      throw new BusinessRuleError(`Stock insuficiente. Solo quedan ${product.stock} unidades disponibles.`);
    }

    const cart = await this.cartRepo.findByUserId(userId);
    if (!cart) {
      throw new NotFoundError('Carrito');
    }

    const item = await this.cartRepo.findItem(cart.id, productId);
    if (!item) {
      throw new NotFoundError('Producto en el carrito');
    }

    await this.cartRepo.updateItemQuantity(cart.id, productId, quantity);

    return this.cartRepo.findByUserId(userId);
  }
}
