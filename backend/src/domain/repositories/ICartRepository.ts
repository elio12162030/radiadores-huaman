import { Cart, CartItem, Prisma } from '@prisma/client';

export interface CartWithItems extends Cart {
  items: Array<CartItem & {
    product: {
      id: string;
      sku: string;
      name: string;
      price: Prisma.Decimal;
      stock: number;
      isActive: boolean;
      images: Array<{ url: string; isMain: boolean }>;
      promotion: { discountedPrice: Prisma.Decimal; startDate: Date; endDate: Date; isActive: boolean } | null;
    };
  }>;
}

export interface ICartRepository {
  findByUserId(userId: string): Promise<CartWithItems | null>;
  getOrCreate(userId: string): Promise<Cart>;
  addItem(cartId: string, productId: string, quantity: number, unitPrice: number): Promise<CartItem>;
  updateItemQuantity(cartId: string, productId: string, quantity: number): Promise<CartItem>;
  removeItem(cartId: string, productId: string): Promise<void>;
  clear(cartId: string, tx?: Prisma.TransactionClient): Promise<void>;
  findItem(cartId: string, productId: string): Promise<CartItem | null>;
}
