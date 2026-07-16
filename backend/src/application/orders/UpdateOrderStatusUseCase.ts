import { IOrderRepository } from '@domain/repositories/IOrderRepository';
import { BusinessRuleError, NotFoundError } from '@shared/errors';
import { OrderStatus, InventoryMovementType } from '@prisma/client';
import { prisma } from '@infrastructure/database/prisma.client';

export class UpdateOrderStatusUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(id: string, newStatus: OrderStatus, changedBy: string) {
    const order = await this.orderRepo.findById(id);
    if (!order) {
      throw new NotFoundError('Pedido');
    }

    const currentStatus = order.status;

    // Validate state transitions
    const validTransitions: Record<OrderStatus, OrderStatus[]> = {
      [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
      [OrderStatus.CONFIRMED]: [OrderStatus.PROCESSING, OrderStatus.CANCELLED],
      [OrderStatus.PROCESSING]: [OrderStatus.SHIPPED],
      [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED],
      [OrderStatus.DELIVERED]: [],
      [OrderStatus.CANCELLED]: [],
    };

    const allowed = validTransitions[currentStatus];
    if (!allowed.includes(newStatus)) {
      throw new BusinessRuleError(`Transición de estado inválida: de ${currentStatus} a ${newStatus}.`);
    }

    if (newStatus === OrderStatus.CANCELLED) {
      await prisma.$transaction(async (tx) => {
        await tx.order.update({
          where: { id },
          data: { status: OrderStatus.CANCELLED },
        });

        await tx.orderStatusHistory.create({
          data: {
            orderId: id,
            status: OrderStatus.CANCELLED,
            changedBy,
          },
        });

        for (const item of order.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: {
              stock: { increment: item.quantity },
            },
          });

          await tx.inventoryMovement.create({
            data: {
              productId: item.productId,
              userId: changedBy,
              type: InventoryMovementType.IN,
              quantity: item.quantity,
              reason: `Devolución por cancelación de pedido #${order.orderNumber} (Admin)`,
              orderId: order.id,
            },
          });
        }
      });
    } else {
      await this.orderRepo.updateStatus(id, newStatus, changedBy);
    }

    return this.orderRepo.findById(id);
  }
}
