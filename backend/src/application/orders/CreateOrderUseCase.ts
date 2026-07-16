import { IOrderRepository } from '@domain/repositories/IOrderRepository';
import { ICartRepository } from '@domain/repositories/ICartRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { IInventoryRepository } from '@domain/repositories/IInventoryRepository';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { EmailService } from '@infrastructure/services/EmailService';
import { BusinessRuleError, ValidationError, NotFoundError } from '@shared/errors';
import { generateOrderNumber } from '@shared/utils/orderNumber';
import { prisma } from '@infrastructure/database/prisma.client';
import { InventoryMovementType } from '@prisma/client';
import type { PaymentMethodValue } from '@domain/repositories/IOrderRepository';

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepo: IOrderRepository,
    private readonly cartRepo: ICartRepository,
    private readonly productRepo: IProductRepository,
    private readonly inventoryRepo: IInventoryRepository,
    private readonly userRepo: IUserRepository,
    private readonly emailService: EmailService
  ) {}

  async execute(userId: string, dto: { shippingAddress: string; paymentMethod?: PaymentMethodValue; notes?: string }) {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new NotFoundError('Usuario');
    }

    const cart = await this.cartRepo.findByUserId(userId);
    if (!cart || cart.items.length === 0) {
      throw new ValidationError('El carrito está vacío. Agregue productos antes de realizar un pedido.');
    }

    // Sequence generation happens inside transaction or before it. Let's fetch next sequence.
    const seq = await this.orderRepo.getNextOrderSequence();
    const orderNumber = generateOrderNumber(seq);

    const orderResult = await prisma.$transaction(async (tx) => {
      let totalAmount = 0;
      const orderItemsData: any[] = [];
      const stockUpdates: Array<{ productId: string; quantity: number }> = [];

      for (const item of cart.items) {
        // Re-fetch product to verify current stock inside transaction scope
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product || !product.isActive) {
          throw new BusinessRuleError(`El producto ${item.product.name} ya no está disponible.`);
        }

        if (product.stock < item.quantity) {
          throw new BusinessRuleError(`Stock insuficiente para ${product.name}. Stock disponible: ${product.stock}.`);
        }

        const subtotal = Number(item.unitPrice) * item.quantity;
        totalAmount += subtotal;

        orderItemsData.push({
          productId: item.productId,
          productName: product.name,
          quantity: item.quantity,
          unitPrice: Number(item.unitPrice),
          subtotal,
        });

        stockUpdates.push({
          productId: item.productId,
          quantity: item.quantity,
        });
      }

      // Create Order
      const order = await this.orderRepo.create({
        orderNumber,
        userId,
        totalAmount,
        shippingAddress: dto.shippingAddress,
        paymentMethod: dto.paymentMethod || 'CASH',
        notes: dto.notes,
        items: orderItemsData,
      }, tx);

      // Apply inventory updates
      for (const update of stockUpdates) {
        await tx.product.update({
          where: { id: update.productId },
          data: {
            stock: {
              decrement: update.quantity,
            },
          },
        });

        // Register inventory movement
        await tx.inventoryMovement.create({
          data: {
            productId: update.productId,
            userId,
            type: InventoryMovementType.OUT,
            quantity: -update.quantity,
            reason: `Venta - Pedido #${orderNumber}`,
            orderId: order.id,
          },
        });
      }

      // Clear Cart
      await this.cartRepo.clear(cart.id, tx);

      return order;
    });

    // Send emails asynchronously (do not block client response)
    const itemsHtml = cart.items.map(item => `
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd;">${item.product.name}</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${item.quantity}</td>
        <td style="padding: 8px; border: 1px solid #ddd;">S/ ${Number(item.unitPrice).toFixed(2)}</td>
        <td style="padding: 8px; border: 1px solid #ddd;">S/ ${(Number(item.unitPrice) * item.quantity).toFixed(2)}</td>
      </tr>
    `).join('');

    this.emailService.sendOrderConfirmationEmail(
      user.email,
      orderNumber,
      Number(orderResult.totalAmount),
      orderResult.shippingAddress,
      itemsHtml
    ).catch(err => console.error('Error sending order confirmation email:', err));

    this.emailService.sendAdminOrderAlertEmail(
      orderNumber,
      Number(orderResult.totalAmount),
      `${user.name} ${user.lastName}`
    ).catch(err => console.error('Error sending admin order alert email:', err));

    return orderResult;
  }
}
