import { ICategoryRepository } from '@domain/repositories/ICategoryRepository';
import { generateSlug } from '@shared/utils/slug';
import { ConflictError, NotFoundError } from '@shared/errors';

export class UpdateCategoryUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(id: string, dto: { name?: string; description?: string; isActive?: boolean }) {
    const category = await this.categoryRepo.findById(id);
    if (!category) {
      throw new NotFoundError('Categoría');
    }

    const updateData: any = { ...dto };

    if (dto.name && dto.name !== category.name) {
      const existing = await this.categoryRepo.findByName(dto.name);
      if (existing) {
        throw new ConflictError('Una categoría con este nombre ya existe.');
      }
      updateData.slug = generateSlug(dto.name);
      const existingSlug = await this.categoryRepo.findBySlug(updateData.slug);
      if (existingSlug && existingSlug.id !== id) {
        throw new ConflictError('El slug autogenerado para esta categoría ya existe.');
      }
    }

    const updated = await this.categoryRepo.update(id, updateData);
    return updated;
  }
}
