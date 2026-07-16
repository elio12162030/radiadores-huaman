import { ICategoryRepository } from '@domain/repositories/ICategoryRepository';

export class GetCategoriesUseCase {
  constructor(private readonly categoryRepo: ICategoryRepository) {}

  async execute(onlyActive?: boolean) {
    const categories = await this.categoryRepo.findAll(onlyActive);
    return categories;
  }
}
