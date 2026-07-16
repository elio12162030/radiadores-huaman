import { ICategoryRepository } from '@domain/repositories/ICategoryRepository';
import { generateSlug } from '@shared/utils/slug';
import { ConflictError } from '@shared/errors';

export class CreateCategoryUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(dto: { name: string; description?: string }) {
    const existing = await this.categoryRepo.findByName(dto.name);
    if (existing) {
      throw new ConflictError('Una categoría con este nombre ya existe.');
    }

    const slug = generateSlug(dto.name);
    const existingSlug = await this.categoryRepo.findBySlug(slug);
    if (existingSlug) {
      throw new ConflictError('El slug autogenerado para esta categoría ya existe.');
    }

    const category = await this.categoryRepo.create({
      name: dto.name,
      description: dto.description,
      slug,
    });

    return category;
  }
}
