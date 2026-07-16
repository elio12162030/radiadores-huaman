import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(100).optional(),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres').max(100).optional(),
  phone: z.string().max(20).optional().nullable(),
});

export const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, 'La contraseña antigua es requerida'),
  newPassword: z.string()
    .min(8, 'La nueva contraseña debe tener al menos 8 caracteres')
    .max(255)
    .regex(/[A-Z]/, 'La nueva contraseña debe contener al menos una letra mayúscula')
    .regex(/[a-z]/, 'La nueva contraseña debe contener al menos una letra minúscula')
    .regex(/[0-9]/, 'La nueva contraseña debe contener al menos un número'),
  refreshToken: z.string().optional(),
});

export const createAdminSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(100),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres').max(100),
  email: z.string().email('Formato de correo electrónico inválido').max(255),
  phone: z.string().max(20).optional(),
  password: z.string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(255)
    .regex(/[A-Z]/, 'La contraseña debe contener al menos una letra mayúscula')
    .regex(/[a-z]/, 'La contraseña debe contener al menos una letra minúscula')
    .regex(/[0-9]/, 'La contraseña debe contener al menos un número'),
});
