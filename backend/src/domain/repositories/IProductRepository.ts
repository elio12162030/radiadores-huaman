import { Product, Prisma } from '@prisma/client';

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  brandId?: string;
  vehicleModelId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  isActive?: boolean;
  sortBy?: 'price' | 'name' | 'createdAt';
  order?: 'asc' | 'desc';
}

export interface CreateProductData {
  sku: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  minStock?: number;
  categoryId: string;
  brandId?: string;
  weight?: number;
  dimensions?: string;
}

export interface ProductWithRelations extends Product {
  category: { id: string; name: string; slug: string };
  brand: { id: string; name: string } | null;
  images: Array<{ id: string; url: string; publicId: string; order: number; isMain: boolean }>;
  compatibilities: Array<{
    id: string;
    brand: { id: string; name: string };
    vehicleModel: { id: string; name: string; year: string | null } | null;
  }>;
  promotion: {
    id: string;
    discountedPrice: Prisma.Decimal;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
  } | null;
}

export interface IProductRepository {
  findById(id: string): Promise<ProductWithRelations | null>;
  findBySku(sku: string): Promise<Product | null>;
  findAll(filters: ProductFilters, page: number, limit: number): Promise<{ data: ProductWithRelations[]; total: number }>;
  create(data: CreateProductData): Promise<Product>;
  update(id: string, data: Partial<CreateProductData>): Promise<Product>;
  delete(id: string): Promise<void>;
  updateStock(id: string, quantity: number): Promise<Product>;
  hasOrders(id: string): Promise<boolean>;
}
