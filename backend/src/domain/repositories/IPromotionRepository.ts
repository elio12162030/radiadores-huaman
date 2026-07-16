import { Promotion } from '@prisma/client';

export interface CreatePromotionData {
  productId: string;
  discountedPrice: number;
  startDate: Date;
  endDate: Date;
}

export interface PromotionWithProduct extends Promotion {
  product: { id: string; sku: string; name: string; price: import('@prisma/client').Prisma.Decimal };
}

export interface IPromotionRepository {
  findById(id: string): Promise<PromotionWithProduct | null>;
  findByProductId(productId: string): Promise<Promotion | null>;
  findActive(): Promise<PromotionWithProduct[]>;
  findAll(page: number, limit: number): Promise<{ data: PromotionWithProduct[]; total: number }>;
  create(data: CreatePromotionData): Promise<Promotion>;
  update(id: string, data: Partial<CreatePromotionData & { isActive: boolean }>): Promise<Promotion>;
  delete(id: string): Promise<void>;
}
