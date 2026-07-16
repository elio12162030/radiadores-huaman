import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';

export class DeleteBrandUseCase {
  constructor(private readonly brandRepo: IBrandRepository) {}

  async execute(id: string): Promise<void> {
    const brand = await this.brandRepo.findById(id);
    if (!brand) {
      throw new NotFoundError('Marca');
    }

    const hasProducts = await this.brandRepo.hasProducts(id);
    if (hasProducts) {
      throw new BusinessRuleError('No se puede eliminar una marca con productos asociados.');
    }

    const hasModels = await this.brandRepo.hasModels(id);
    if (hasModels) {
      throw new BusinessRuleError('No se puede eliminar una marca con modelos de vehículos asociados.');
    }

    await this.brandRepo.delete(id);
  }
}
