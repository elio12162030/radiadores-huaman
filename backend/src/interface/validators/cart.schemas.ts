import { z } from 'zod';

export const addToCartSchema = z.object({
  productId: z.string().uuid('ID de producto inválido (debe ser UUID)'),
  quantity: z.number().int().min(1, 'La cantidad mínima es 1'),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1, 'La cantidad mínima es 1'),
});
