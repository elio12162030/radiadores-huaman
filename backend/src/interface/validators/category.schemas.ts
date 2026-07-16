import { z } from 'zod';

export const createCategorySchema = z.object({
  name: z.string().min(3, 'El nombre de la categoría debe tener al menos 3 caracteres').max(100),
  description: z.string().max(500).optional(),
});

export const updateCategorySchema = z.object({
  name: z.string().min(3, 'El nombre de la categoría debe tener al menos 3 caracteres').max(100).optional(),
  description: z.string().max(500).optional(),
  isActive: z.boolean().optional(),
});
