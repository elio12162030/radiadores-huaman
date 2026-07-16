import { ProductImage } from '@prisma/client';

export interface IProductImageRepository {
  findByProductId(productId: string): Promise<ProductImage[]>;
  create(data: { productId: string; url: string; publicId: string; order: number; isMain: boolean }): Promise<ProductImage>;
  delete(id: string): Promise<ProductImage>;
  setMainImage(productId: string, imageId: string): Promise<void>;
  reorder(productId: string, imageIds: string[]): Promise<void>;
  countByProductId(productId: string): Promise<number>;
}
