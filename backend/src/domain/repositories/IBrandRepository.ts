import { Brand, VehicleModel } from '@prisma/client';

export interface BrandWithModels extends Brand {
  vehicleModels: VehicleModel[];
  _count?: { products: number; compatibilities: number };
}

export interface IBrandRepository {
  findById(id: string): Promise<BrandWithModels | null>;
  findByName(name: string): Promise<Brand | null>;
  findAll(onlyActive?: boolean): Promise<BrandWithModels[]>;
  create(data: { name: string; logoUrl?: string }): Promise<Brand>;
  update(id: string, data: { name?: string; logoUrl?: string; isActive?: boolean }): Promise<Brand>;
  delete(id: string): Promise<void>;
  hasProducts(id: string): Promise<boolean>;
  hasModels(id: string): Promise<boolean>;

  // Vehicle models
  findModelById(id: string): Promise<VehicleModel | null>;
  findModelsByBrandId(brandId: string): Promise<VehicleModel[]>;
  createModel(data: { name: string; year?: string; brandId: string }): Promise<VehicleModel>;
  deleteModel(id: string): Promise<void>;
  modelHasCompatibilities(id: string): Promise<boolean>;
}
