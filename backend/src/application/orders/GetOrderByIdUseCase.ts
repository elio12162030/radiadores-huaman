import { IOrderRepository } from '@domain/repositories/IOrderRepository';
import { NotFoundError, ForbiddenError } from '@shared/errors';
import { UserRole } from '@prisma/client';

export class GetOrderByIdUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(id: string, requestUser: { id: string; role: UserRole }) {
    const order = await this.orderRepo.findById(id);
    if (!order) {
      throw new NotFoundError('Pedido');
    }

    // Authorization: User can only access their own orders unless they are admin/super_admin
    const isAdmin = requestUser.role === UserRole.ADMIN || requestUser.role === UserRole.SUPER_ADMIN;
    if (order.userId !== requestUser.id && !isAdmin) {
      throw new ForbiddenError('No tienes permisos para visualizar este pedido.');
    }

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      userId: order.userId,
      status: order.status,
      paymentMethod: order.paymentMethod,
      totalAmount: Number(order.totalAmount),
      shippingAddress: order.shippingAddress,
      notes: order.notes,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      user: order.user,
      items: order.items.map(item => ({
        id: item.id,
        productId: item.productId,
        productName: item.productName,
        sku: item.product.sku,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
        subtotal: Number(item.subtotal),
        imageUrl: item.product.images.find(img => img.isMain)?.url || null,
      })),
      statusHistory: order.statusHistory,
    };
  }
}
