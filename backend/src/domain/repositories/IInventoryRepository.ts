import { InventoryMovement, InventoryMovementType, Prisma } from '@prisma/client';

export interface CreateMovementData {
  productId: string;
  userId: string;
  type: InventoryMovementType;
  quantity: number;
  reason: string;
  orderId?: string;
}

export interface InventoryMovementWithRelations extends InventoryMovement {
  product: { id: string; sku: string; name: string };
  user: { id: string; name: string; lastName: string };
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  stock: number;
  minStock: number;
  isActive: boolean;
  category: { name: string };
}

export interface IInventoryRepository {
  getInventoryList(page: number, limit: number): Promise<{ data: InventoryItem[]; total: number }>;
  getCriticalStock(): Promise<InventoryItem[]>;
  getMovements(
    filters: { productId?: string; type?: InventoryMovementType },
    page: number,
    limit: number,
  ): Promise<{ data: InventoryMovementWithRelations[]; total: number }>;
  createMovement(data: CreateMovementData, tx?: Prisma.TransactionClient): Promise<InventoryMovement>;
  adjustStock(productId: string, quantityDelta: number, tx?: Prisma.TransactionClient): Promise<void>;
}
