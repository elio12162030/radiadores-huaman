import { Product, Prisma } from '@prisma/client';
import { IProductRepository, CreateProductData, ProductFilters, ProductWithRelations } from '@domain/repositories/IProductRepository';
import { prisma } from '../database/prisma.client';

export class PrismaProductRepository implements IProductRepository {
  private getIncludeRelations() {
    return {
      category: {
        select: { id: true, name: true, slug: true },
      },
      brand: {
        select: { id: true, name: true },
      },
      images: {
        select: { id: true, url: true, publicId: true, order: true, isMain: true },
        orderBy: { order: 'asc' as const },
      },
      compatibilities: {
        select: {
          id: true,
          brand: { select: { id: true, name: true } },
          vehicleModel: { select: { id: true, name: true, year: true } },
        },
      },
      promotion: {
        select: { id: true, discountedPrice: true, startDate: true, endDate: true, isActive: true },
      },
    };
  }

  async findById(id: string): Promise<ProductWithRelations | null> {
    const product = await prisma.product.findUnique({
      where: { id },
      include: this.getIncludeRelations(),
    });
    return product as ProductWithRelations | null;
  }

  async findBySku(sku: string): Promise<Product | null> {
    return prisma.product.findUnique({
      where: { sku },
    });
  }

  async findAll(filters: ProductFilters, page: number, limit: number): Promise<{ data: ProductWithRelations[]; total: number }> {
    const where: Prisma.ProductWhereInput = {};

    if (filters.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { sku: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.brandId) {
      where.brandId = filters.brandId;
    }

    if (filters.vehicleModelId) {
      where.compatibilities = {
        some: {
          vehicleModelId: filters.vehicleModelId,
        },
      };
    }

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) {
        where.price.gte = filters.minPrice;
      }
      if (filters.maxPrice !== undefined) {
        where.price.lte = filters.maxPrice;
      }
    }

    if (filters.inStock === true) {
      where.stock = { gt: 0 };
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput = {};
    if (filters.sortBy) {
      orderBy[filters.sortBy] = filters.order || 'asc';
    } else {
      orderBy.createdAt = 'desc';
    }

    const [data, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: this.getIncludeRelations(),
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data: data as ProductWithRelations[],
      total,
    };
  }

  async create(data: CreateProductData): Promise<Product> {
    return prisma.product.create({
      data: {
        sku: data.sku,
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        minStock: data.minStock ?? 5,
        categoryId: data.categoryId,
        brandId: data.brandId,
        weight: data.weight,
        dimensions: data.dimensions,
      },
    });
  }

  async update(id: string, data: Partial<CreateProductData>): Promise<Product> {
    return prisma.product.update({
      where: { id },
      data: {
        sku: data.sku,
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        minStock: data.minStock,
        categoryId: data.categoryId,
        brandId: data.brandId,
        weight: data.weight,
        dimensions: data.dimensions,
      },
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.product.delete({
      where: { id },
    });
  }

  async updateStock(id: string, quantity: number): Promise<Product> {
    return prisma.product.update({
      where: { id },
      data: {
        stock: {
          increment: quantity,
        },
      },
    });
  }

  async hasOrders(id: string): Promise<boolean> {
    const count = await prisma.orderItem.count({
      where: { productId: id },
    });
    return count > 0;
  }
}
