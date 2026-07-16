import { ICartRepository } from '@domain/repositories/ICartRepository';
import { NotFoundError } from '@shared/errors';

export class RemoveFromCartUseCase {
  constructor(private readonly cartRepo: ICartRepository) {}

  async execute(userId: string, productId: string) {
    const cart = await this.cartRepo.findByUserId(userId);
    if (!cart) {
      throw new NotFoundError('Carrito');
    }

    const item = await this.cartRepo.findItem(cart.id, productId);
    if (!item) {
      throw new NotFoundError('Producto en el carrito');
    }

    await this.cartRepo.removeItem(cart.id, productId);

    return this.cartRepo.findByUserId(userId);
  }
}
