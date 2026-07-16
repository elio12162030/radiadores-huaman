import { Promotion } from '@prisma/client';
import { IPromotionRepository, CreatePromotionData, PromotionWithProduct } from '@domain/repositories/IPromotionRepository';
import { prisma } from '../database/prisma.client';

export class PrismaPromotionRepository implements IPromotionRepository {
  private getIncludeRelations() {
    return {
      product: {
        select: { id: true, sku: true, name: true, price: true },
      },
    };
  }

  async findById(id: string): Promise<PromotionWithProduct | null> {
    const promotion = await prisma.promotion.findUnique({
      where: { id },
      include: this.getIncludeRelations(),
    });
    return promotion as PromotionWithProduct | null;
  }

  async findByProductId(productId: string): Promise<Promotion | null> {
    return prisma.promotion.findUnique({
      where: { productId },
    });
  }

  async findActive(): Promise<PromotionWithProduct[]> {
    const now = new Date();
    const promotions = await prisma.promotion.findMany({
      where: {
        isActive: true,
        startDate: { lte: now },
        endDate: { gte: now },
      },
      include: this.getIncludeRelations(),
    });
    return promotions as PromotionWithProduct[];
  }

  async findAll(page: number, limit: number): Promise<{ data: PromotionWithProduct[]; total: number }> {
    const [data, total] = await Promise.all([
      prisma.promotion.findMany({
        include: this.getIncludeRelations(),
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.promotion.count(),
    ]);

    return { data: data as PromotionWithProduct[], total };
  }

  async create(data: CreatePromotionData): Promise<Promotion> {
    return prisma.promotion.create({
      data: {
        productId: data.productId,
        discountedPrice: data.discountedPrice,
        startDate: data.startDate,
        endDate: data.endDate,
        isActive: true,
      },
    });
  }

  async update(id: string, data: Partial<CreatePromotionData & { isActive: boolean }>): Promise<Promotion> {
    return prisma.promotion.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.promotion.delete({
      where: { id },
    });
  }
}
