import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { ConflictError, NotFoundError } from '@shared/errors';

export class CreateVehicleModelUseCase {
  constructor(private readonly brandRepo: IBrandRepository) {}

  async execute(dto: { name: string; year?: string; brandId: string }) {
    const brand = await this.brandRepo.findById(dto.brandId);
    if (!brand) {
      throw new NotFoundError('Marca');
    }

    // Check if this model name already exists under this brand to enforce unique constraint
    const existingModels = await this.brandRepo.findModelsByBrandId(dto.brandId);
    const exists = existingModels.some(
      (m) => m.name.toLowerCase() === dto.name.toLowerCase()
    );

    if (exists) {
      throw new ConflictError('Ya existe un modelo con este nombre para la marca seleccionada.');
    }

    const model = await this.brandRepo.createModel(dto);
    return model;
  }
}
