import { z } from 'zod';
import { QuoteStatus } from '@prisma/client';

export const createQuoteSchema = z.object({
  message: z.string().min(5, 'El mensaje debe describir su solicitud (min 5 caracteres)').max(1000),
  items: z.array(
    z.object({
      productId: z.string().uuid('ID de producto inválido').optional().nullable(),
      productName: z.string().min(2, 'Debe especificar el nombre del repuesto solicitado').max(255),
      quantity: z.number().int().min(1, 'La cantidad mínima es 1'),
    })
  ).min(1, 'Debe cotizar al menos un repuesto'),
});

export const respondQuoteSchema = z.object({
  responsePrice: z.number().positive('El precio debe ser un valor positivo').optional(),
  responseNotes: z.string().max(1000).optional(),
});
