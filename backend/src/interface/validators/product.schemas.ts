import { z } from 'zod';

export const createProductSchema = z.object({
  sku: z.string().min(3, 'El SKU debe tener al menos 3 caracteres').max(50).regex(/^[A-Z0-9-_]+$/, 'SKU solo permite letras mayúsculas, números, guiones y guiones bajos'),
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres').max(255).trim(),
  description: z.string().max(2000).optional(),
  price: z.number().positive('El precio debe ser un número positivo'),
  stock: z.number().int().min(0, 'El stock no puede ser menor a 0'),
  minStock: z.number().int().min(0, 'El stock mínimo no puede ser menor a 0').default(5),
  categoryId: z.string().uuid('Categoría inválida (debe ser UUID)'),
  brandId: z.string().uuid('Marca inválida (debe ser UUID)').optional(),
  weight: z.number().positive('El peso debe ser positivo').optional(),
  dimensions: z.string().max(100).optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const productFiltersSchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  search: z.string().optional(),
  categoryId: z.string().uuid().optional(),
  brandId: z.string().uuid().optional(),
  vehicleModelId: z.string().uuid().optional(),
  minPrice: z.string().optional().transform(v => v ? parseFloat(v) : undefined),
  maxPrice: z.string().optional().transform(v => v ? parseFloat(v) : undefined),
  inStock: z.enum(['true', 'false']).optional().transform(v => v === 'true'),
  sortBy: z.enum(['price', 'name', 'createdAt']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
});
