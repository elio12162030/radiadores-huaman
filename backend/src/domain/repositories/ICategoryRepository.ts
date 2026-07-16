import { Category } from '@prisma/client';

export interface CreateCategoryData {
  name: string;
  description?: string;
  slug: string;
}

export interface ICategoryRepository {
  findById(id: string): Promise<Category | null>;
  findBySlug(slug: string): Promise<Category | null>;
  findByName(name: string): Promise<Category | null>;
  findAll(onlyActive?: boolean): Promise<Category[]>;
  create(data: CreateCategoryData): Promise<Category>;
  update(id: string, data: Partial<CreateCategoryData>): Promise<Category>;
  delete(id: string): Promise<void>;
  hasProducts(id: string): Promise<boolean>;
}
