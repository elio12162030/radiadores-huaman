import { z } from 'zod';
import { OrderStatus } from '@prisma/client';

export const paymentMethods = ['CASH', 'TRANSFER', 'CARD', 'YAPE', 'PLIN'] as const;
export type PaymentMethodValue = (typeof paymentMethods)[number];

export const createOrderSchema = z.object({
  shippingAddress: z.string().trim().min(5, 'La direccion de envio debe tener al menos 5 caracteres'),
  paymentMethod: z.enum(paymentMethods, {
    errorMap: () => ({ message: 'Metodo de pago invalido' }),
  }).default('CASH'),
  notes: z.string().trim().max(500).optional(),
});

export const updateOrderStatusSchema = z.object({
  status: z.nativeEnum(OrderStatus, {
    errorMap: () => ({ message: 'Estado de pedido invalido' }),
  }),
});

export const orderFiltersSchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.nativeEnum(OrderStatus).optional(),
  userId: z.string().uuid().optional(),
  dateFrom: z.string().optional().transform((value) => (value ? new Date(value) : undefined)),
  dateTo: z.string().optional().transform((value) => (value ? new Date(value) : undefined)),
});
