# Guia de despliegue

Esta guia prepara el despliegue de Radiadores Huaman con:

- Backend API: Render
- Frontend React: Vercel
- Base de datos: Neon PostgreSQL o PostgreSQL administrado
- Imagenes: Cloudinary
- Correos: SMTP o SendGrid

## 1. Preparar servicios externos

1. Crear una base de datos PostgreSQL en Neon.
2. Copiar la cadena `DATABASE_URL` con SSL habilitado.
3. Crear cuenta Cloudinary y obtener:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
4. Configurar SMTP. Para Gmail usar App Password, no la clave normal.
5. Definir el numero WhatsApp en formato internacional, por ejemplo `51949211150`.

## 2. Desplegar backend en Render

1. Subir el repositorio a GitHub.
2. En Render, elegir **New > Blueprint** y seleccionar el repositorio.
3. Render detectara `render.yaml`.
4. Completar variables marcadas como `sync: false`:
   - `API_URL`: URL final del backend, por ejemplo `https://radiadores-huaman-api.onrender.com`
   - `FRONTEND_URL`: URL final de Vercel
   - `DATABASE_URL`
   - Cloudinary
   - SMTP
   - `EMAIL_FROM`
   - `WHATSAPP_NUMBER`
5. Render ejecutara:

```bash
npm ci
npx prisma generate
npm run build
npx prisma migrate deploy
```

6. Confirmar health check:

```text
https://TU-BACKEND.onrender.com/api/v1/health
```

## 3. Desplegar frontend en Vercel

1. En Vercel, importar el mismo repositorio.
2. Configurar:
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Variables:

```env
VITE_API_URL=https://TU-BACKEND.onrender.com/api/v1
VITE_WHATSAPP_NUMBER=51949211150
```

4. Desplegar y probar rutas:
   - `/`
   - `/productos`
   - `/login`
   - `/admin/dashboard`

## 4. Validacion posterior

Ejecutar estas pruebas manuales:

1. Registrar cliente.
2. Iniciar sesion como cliente.
3. Ver catalogo y detalle de producto.
4. Agregar producto al carrito.
5. Crear pedido con metodo de pago.
6. Iniciar sesion como `SUPER_ADMIN`.
7. Crear producto con imagen.
8. Cambiar estado de un pedido.
9. Validar que Cloudinary muestre imagenes desde CDN.
10. Validar que los emails transaccionales salgan por SMTP.

## 5. Credenciales demo

Solo para demo local o pruebas controladas:

```text
SUPER_ADMIN: superadmin@radiadores-huaman.com / Admin1234!
ADMIN:       admin@radiadores-huaman.com / Admin1234!
CLIENTE:     cliente@example.com / Admin1234!
```

En produccion cambia estas credenciales despues del primer acceso.
