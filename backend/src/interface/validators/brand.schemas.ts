import { z } from 'zod';

export const createBrandSchema = z.object({
  name: z.string().min(2, 'El nombre de la marca debe tener al menos 2 caracteres').max(100),
  logoUrl: z.string().url('El logo debe ser una URL válida').optional().or(z.literal('')),
});

export const updateBrandSchema = z.object({
  name: z.string().min(2, 'El nombre de la marca debe tener al menos 2 caracteres').max(100).optional(),
  logoUrl: z.string().url('El logo debe ser una URL válida').optional().or(z.literal('')),
  isActive: z.boolean().optional(),
});

export const createVehicleModelSchema = z.object({
  name: z.string().min(1, 'El nombre del modelo es requerido').max(100),
  year: z.string().max(20).optional(),
});
