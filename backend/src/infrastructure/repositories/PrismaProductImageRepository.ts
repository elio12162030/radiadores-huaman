import { ProductImage } from '@prisma/client';
import { IProductImageRepository } from '@domain/repositories/IProductImageRepository';
import { prisma } from '../database/prisma.client';

export class PrismaProductImageRepository implements IProductImageRepository {
  async findByProductId(productId: string): Promise<ProductImage[]> {
    return prisma.productImage.findMany({
      where: { productId },
      orderBy: { order: 'asc' },
    });
  }

  async create(data: { productId: string; url: string; publicId: string; order: number; isMain: boolean }): Promise<ProductImage> {
    return prisma.productImage.create({
      data,
    });
  }

  async delete(id: string): Promise<ProductImage> {
    return prisma.productImage.delete({
      where: { id },
    });
  }

  async setMainImage(productId: string, imageId: string): Promise<void> {
    await prisma.$transaction([
      prisma.productImage.updateMany({
        where: { productId, isMain: true },
        data: { isMain: false },
      }),
      prisma.productImage.update({
        where: { id: imageId },
        data: { isMain: true },
      }),
    ]);
  }

  async reorder(productId: string, imageIds: string[]): Promise<void> {
    await prisma.$transaction(
      imageIds.map((id, index) =>
        prisma.productImage.update({
          where: { id, productId },
          data: { order: index },
        }),
      ),
    );
  }

  async countByProductId(productId: string): Promise<number> {
    return prisma.productImage.count({
      where: { productId },
    });
  }
}
