import { Brand, VehicleModel } from '@prisma/client';
import { IBrandRepository, BrandWithModels } from '@domain/repositories/IBrandRepository';
import { prisma } from '../database/prisma.client';

export class PrismaBrandRepository implements IBrandRepository {
  async findById(id: string): Promise<BrandWithModels | null> {
    const brand = await prisma.brand.findUnique({
      where: { id },
      include: {
        vehicleModels: {
          orderBy: { name: 'asc' },
        },
        _count: {
          select: { products: true, compatibilities: true },
        },
      },
    });
    return brand as BrandWithModels | null;
  }

  async findByName(name: string): Promise<Brand | null> {
    return prisma.brand.findUnique({
      where: { name },
    });
  }

  async findAll(onlyActive?: boolean): Promise<BrandWithModels[]> {
    const brands = await prisma.brand.findMany({
      where: onlyActive ? { isActive: true } : {},
      include: {
        vehicleModels: {
          orderBy: { name: 'asc' },
        },
        _count: {
          select: { products: true, compatibilities: true },
        },
      },
      orderBy: { name: 'asc' },
    });
    return brands as BrandWithModels[];
  }

  async create(data: { name: string; logoUrl?: string }): Promise<Brand> {
    return prisma.brand.create({
      data: {
        name: data.name,
        logoUrl: data.logoUrl,
      },
    });
  }

  async update(id: string, data: { name?: string; logoUrl?: string; isActive?: boolean }): Promise<Brand> {
    return prisma.brand.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.brand.delete({
      where: { id },
    });
  }

  async hasProducts(id: string): Promise<boolean> {
    const count = await prisma.product.count({
      where: { brandId: id },
    });
    return count > 0;
  }

  async hasModels(id: string): Promise<boolean> {
    const count = await prisma.vehicleModel.count({
      where: { brandId: id },
    });
    return count > 0;
  }

  // Vehicle models
  async findModelById(id: string): Promise<VehicleModel | null> {
    return prisma.vehicleModel.findUnique({
      where: { id },
    });
  }

  async findModelsByBrandId(brandId: string): Promise<VehicleModel[]> {
    return prisma.vehicleModel.findMany({
      where: { brandId },
      orderBy: { name: 'asc' },
    });
  }

  async createModel(data: { name: string; year?: string; brandId: string }): Promise<VehicleModel> {
    return prisma.vehicleModel.create({
      data,
    });
  }

  async deleteModel(id: string): Promise<void> {
    await prisma.vehicleModel.delete({
      where: { id },
    });
  }

  async modelHasCompatibilities(id: string): Promise<boolean> {
    const count = await prisma.compatibility.count({
      where: { vehicleModelId: id },
    });
    return count > 0;
  }
}
