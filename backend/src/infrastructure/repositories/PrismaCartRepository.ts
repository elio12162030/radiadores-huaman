import { Cart, CartItem, Prisma } from '@prisma/client';
import { ICartRepository, CartWithItems } from '@domain/repositories/ICartRepository';
import { prisma } from '../database/prisma.client';

export class PrismaCartRepository implements ICartRepository {
  private getIncludeRelations() {
    return {
      items: {
        include: {
          product: {
            select: {
              id: true,
              sku: true,
              name: true,
              price: true,
              stock: true,
              isActive: true,
              images: {
                where: { isMain: true },
                select: { url: true, isMain: true },
              },
              promotion: {
                select: { discountedPrice: true, startDate: true, endDate: true, isActive: true },
              },
            },
          },
        },
      },
    };
  }

  async findByUserId(userId: string): Promise<CartWithItems | null> {
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: this.getIncludeRelations(),
    });
    return cart as CartWithItems | null;
  }

  async getOrCreate(userId: string): Promise<Cart> {
    const existing = await prisma.cart.findUnique({
      where: { userId },
    });
    if (existing) return existing;

    return prisma.cart.create({
      data: { userId },
    });
  }

  async addItem(cartId: string, productId: string, quantity: number, unitPrice: number): Promise<CartItem> {
    return prisma.cartItem.create({
      data: {
        cartId,
        productId,
        quantity,
        unitPrice,
      },
    });
  }

  async updateItemQuantity(cartId: string, productId: string, quantity: number): Promise<CartItem> {
    return prisma.cartItem.update({
      where: {
        cartId_productId: { cartId, productId },
      },
      data: { quantity },
    });
  }

  async removeItem(cartId: string, productId: string): Promise<void> {
    await prisma.cartItem.delete({
      where: {
        cartId_productId: { cartId, productId },
      },
    });
  }

  async clear(cartId: string, tx?: Prisma.TransactionClient): Promise<void> {
    const client = tx || prisma;
    await client.cartItem.deleteMany({
      where: { cartId },
    });
  }

  async findItem(cartId: string, productId: string): Promise<CartItem | null> {
    return prisma.cartItem.findUnique({
      where: {
        cartId_productId: { cartId, productId },
      },
    });
  }
}
