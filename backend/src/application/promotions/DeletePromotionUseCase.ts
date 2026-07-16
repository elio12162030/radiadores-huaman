import { IPromotionRepository } from '@domain/repositories/IPromotionRepository';
import { NotFoundError } from '@shared/errors';

export class DeletePromotionUseCase {
  constructor(private readonly promotionRepo: IPromotionRepository) {}

  async execute(id: string): Promise<void> {
    const promotion = await this.promotionRepo.findById(id);
    if (!promotion) {
      throw new NotFoundError('Promoción');
    }

    await this.promotionRepo.delete(id);
  }
}
