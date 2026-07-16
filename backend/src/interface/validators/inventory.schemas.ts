import { z } from 'zod';
import { InventoryMovementType } from '@prisma/client';

export const adjustStockSchema = z.object({
  productId: z.string().uuid('ID de producto inválido'),
  type: z.nativeEnum(InventoryMovementType, {
    errorMap: () => ({ message: 'Tipo de ajuste de inventario inválido' }),
  }),
  quantity: z.number().int().positive('La cantidad debe ser un entero positivo'),
  reason: z.string().min(3, 'Debe especificar el motivo del ajuste (mínimo 3 caracteres)').max(500),
});
