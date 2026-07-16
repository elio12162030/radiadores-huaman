import { ICategoryRepository } from '@domain/repositories/ICategoryRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';

export class DeleteCategoryUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(id: string): Promise<void> {
    const category = await this.categoryRepo.findById(id);
    if (!category) {
      throw new NotFoundError('Categoría');
    }

    const hasProducts = await this.categoryRepo.hasProducts(id);
    if (hasProducts) {
      throw new BusinessRuleError('Esta categoría tiene productos. Reasigna o elimina los productos primero.');
    }

    await this.categoryRepo.delete(id);
  }
}
