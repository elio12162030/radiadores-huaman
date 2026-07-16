import { z } from 'zod';

const promotionFieldsSchema = z.object({
  productId: z.string().uuid('ID de producto invalido'),
  discountedPrice: z.number().positive('El precio con descuento debe ser un valor positivo'),
  startDate: z.string().transform((value) => new Date(value)),
  endDate: z.string().transform((value) => new Date(value)),
});

export const createPromotionSchema = promotionFieldsSchema.refine((data) => data.endDate > data.startDate, {
  message: 'La fecha de fin debe ser posterior a la fecha de inicio',
  path: ['endDate'],
});

export const updatePromotionSchema = promotionFieldsSchema.partial().extend({
  isActive: z.boolean().optional(),
}).superRefine((data, ctx) => {
  if (data.startDate && data.endDate && data.endDate <= data.startDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'La fecha de fin debe ser posterior a la fecha de inicio',
      path: ['endDate'],
    });
  }
});
