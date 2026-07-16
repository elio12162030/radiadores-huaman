import { ICartRepository } from '@domain/repositories/ICartRepository';
import { NotFoundError } from '@shared/errors';

export class ClearCartUseCase {
  constructor(private readonly cartRepo: ICartRepository) {}

  async execute(userId: string): Promise<void> {
    const cart = await this.cartRepo.findByUserId(userId);
    if (!cart) {
      throw new NotFoundError('Carrito');
    }

    await this.cartRepo.clear(cart.id);
  }
}
