import { IBrandRepository } from '@domain/repositories/IBrandRepository';
import { ConflictError, NotFoundError } from '@shared/errors';

export class UpdateBrandUseCase {
  constructor(private readonly brandRepo: IBrandRepository) {}

  async execute(id: string, dto: { name?: string; logoUrl?: string; isActive?: boolean }) {
    const brand = await this.brandRepo.findById(id);
    if (!brand) {
      throw new NotFoundError('Marca');
    }

    if (dto.name && dto.name !== brand.name) {
      const existing = await this.brandRepo.findByName(dto.name);
      if (existing) {
        throw new ConflictError('Una marca con este nombre ya existe.');
      }
    }

    const updated = await this.brandRepo.update(id, dto);
    return updated;
  }
}
