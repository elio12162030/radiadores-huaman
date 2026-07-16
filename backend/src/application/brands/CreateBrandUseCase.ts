import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { ConflictError } from '@shared/errors';

export class CreateBrandUseCase {
  constructor(private readonly brandRepo: IBrandRepository) {}

  async execute(dto: { name: string; logoUrl?: string }) {
    const existing = await this.brandRepo.findByName(dto.name);
    if (existing) {
      throw new ConflictError('Una marca con este nombre ya existe.');
    }

    const brand = await this.brandRepo.create(dto);
    return brand;
  }
}
