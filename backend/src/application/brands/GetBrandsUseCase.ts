import { IBrandRepository } from '@domain/repositories/IBrandRepository';

export class GetBrandsUseCase {
  constructor(private readonly brandRepo: IBrandRepository) {}

  async execute(onlyActive?: boolean) {
    const brands = await this.brandRepo.findAll(onlyActive);
    return brands;
  }
}
