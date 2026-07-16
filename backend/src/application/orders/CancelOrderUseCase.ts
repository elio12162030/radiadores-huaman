import { IOrderRepository } from '@domain/repositories/IOrderRepository';
import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';
import { BusinessRuleError, NotFoundError, ForbiddenError } from '@shared/errors';
import { OrderStatus, UserRole, InventoryMovementType } from '@prisma/client';
import { prisma } from '@infrastructure/database/prisma.client';

export class CancelOrderUseCase {
  constructor(
    private readonly orderRepo: IOrderRepository,
    private readonly inventoryRepo: IInventoryRepository
  ) {}

  async execute(id: string, requestUser: { id: string; role: UserRole }) {
    const order = await this.orderRepo.findById(id);
    if (!order) {
      throw new NotFoundError('Pedido');
    }

    const isAdmin = requestUser.role === UserRole.ADMIN || requestUser.role === UserRole.SUPER_ADMIN;

    // Customers can only cancel their own orders
    if (!isAdmin && order.userId !== requestUser.id) {
      throw new ForbiddenError('No tienes permisos para cancelar este pedido.');
    }

    // Customer can only cancel PENDING orders. Admin can cancel PENDING or CONFIRMED orders.
    const isPending = order.status === OrderStatus.PENDING;
    const isConfirmed = order.status === OrderStatus.CONFIRMED;

    if (!isPending && (!isAdmin || !isConfirmed)) {
      throw new BusinessRuleError(`No se puede cancelar un pedido en estado ${order.status}.`);
    }

    await prisma.$transaction(async (tx) => {
      // 1. Update order status to CANCELLED and log history
      await tx.order.update({
        where: { id },
        data: { status: OrderStatus.CANCELLED },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId: id,
          status: OrderStatus.CANCELLED,
          changedBy: requestUser.role,
        },
      });

      // 2. Restock products
      for (const item of order.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              increment: item.quantity,
            },
          },
        });

        // Log movement
        await tx.inventoryMovement.create({
          data: {
            productId: item.productId,
            userId: requestUser.id,
            type: InventoryMovementType.IN,
            quantity: item.quantity,
            reason: `Devolución por cancelación - Pedido #${order.orderNumber}`,
            orderId: order.id,
          },
        });
      }
    });

    return this.orderRepo.findById(id);
  }
}
