import { InventoryMovement, InventoryMovementType, Prisma } from '@prisma/client';
import { IInventoryRepository, CreateMovementData, InventoryMovementWithRelations, InventoryItem } from '@domain/repositories/IInventoryRepository';
import { prisma } from '../database/prisma.client';

export class PrismaInventoryRepository implements IInventoryRepository {
  async getInventoryList(page: number, limit: number): Promise<{ data: InventoryItem[]; total: number }> {
    const [data, total] = await Promise.all([
      prisma.product.findMany({
        select: {
          id: true,
          sku: true,
          name: true,
          stock: true,
          minStock: true,
          isActive: true,
          category: { select: { name: true } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      prisma.product.count(),
    ]);

    return { data, total };
  }

  async getCriticalStock(): Promise<InventoryItem[]> {
    // Find all products where stock <= minStock
    const data = await prisma.product.findMany({
      where: {
        stock: {
          lte: prisma.product.fields.minStock,
        },
      },
      select: {
        id: true,
        sku: true,
        name: true,
        stock: true,
        minStock: true,
        isActive: true,
        category: { select: { name: true } },
      },
      orderBy: { stock: 'asc' },
    });

    return data;
  }

  async getMovements(
    filters: { productId?: string; type?: InventoryMovementType },
    page: number,
    limit: number,
  ): Promise<{ data: InventoryMovementWithRelations[]; total: number }> {
    const where: Prisma.InventoryMovementWhereInput = {};

    if (filters.productId) {
      where.productId = filters.productId;
    }
    if (filters.type) {
      where.type = filters.type;
    }

    const [data, total] = await Promise.all([
      prisma.inventoryMovement.findMany({
        where,
        include: {
          product: { select: { id: true, sku: true, name: true } },
          user: { select: { id: true, name: true, lastName: true } },
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.inventoryMovement.count({ where }),
    ]);

    return { data: data as InventoryMovementWithRelations[], total };
  }

  async createMovement(data: CreateMovementData, tx?: Prisma.TransactionClient): Promise<InventoryMovement> {
    const client = tx || prisma;
    return client.inventoryMovement.create({
      data: {
        productId: data.productId,
        userId: data.userId,
        type: data.type,
        quantity: data.quantity,
        reason: data.reason,
        orderId: data.orderId,
      },
    });
  }

  async adjustStock(productId: string, quantityDelta: number, tx?: Prisma.TransactionClient): Promise<void> {
    const client = tx || prisma;
    await client.product.update({
      where: { id: productId },
      data: {
        stock: {
          increment: quantityDelta,
        },
      },
    });
  }
}
