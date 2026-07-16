import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres').max(100),
  lastName: z.string().trim().min(2, 'El apellido debe tener al menos 2 caracteres').max(100),
  email: z.string().trim().toLowerCase().email('Formato de correo electronico invalido').max(255),
  phone: z.string().trim().max(20).optional(),
  password: z.string()
    .trim()
    .min(6, 'La contrasena debe tener al menos 6 caracteres')
    .max(255),
  confirmPassword: z.string().trim(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contrasenas no coinciden',
  path: ['confirmPassword'],
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Formato de correo electronico invalido'),
  password: z.string().min(1, 'La contrasena es requerida'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email('Formato de correo electronico invalido'),
});

export const resetPasswordSchema = z.object({
  token: z.string().uuid('Token de recuperacion invalido'),
  password: z.string()
    .trim()
    .min(6, 'La contrasena debe tener al menos 6 caracteres')
    .max(255),
  confirmPassword: z.string().trim(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contrasenas no coinciden',
  path: ['confirmPassword'],
});
