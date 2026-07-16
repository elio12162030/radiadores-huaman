import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';

export class DeleteVehicleModelUseCase {
  constructor(private readonly brandRepo: IBrandRepository) {}

  async execute(id: string): Promise<void> {
    const model = await this.brandRepo.findModelById(id);
    if (!model) {
      throw new NotFoundError('Modelo de vehículo');
    }

    const hasCompatibilities = await this.brandRepo.modelHasCompatibilities(id);
    if (hasCompatibilities) {
      throw new BusinessRuleError('No se puede eliminar un modelo de vehículo con compatibilidades asociadas a productos.');
    }

    await this.brandRepo.deleteModel(id);
  }
}
