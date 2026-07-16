# Validacion de produccion

Este documento define el cierre formal de despliegue para Radiadores Huaman.

## Requisitos previos

- Backend desplegado y publico.
- Frontend desplegado y publico.
- Base de datos PostgreSQL productiva con migraciones aplicadas.
- Variables reales configuradas en Render/Vercel.
- Credenciales reales de Cloudinary, SMTP y WhatsApp.
- Usuario `SUPER_ADMIN` disponible y contrasena cambiada.

## Variables requeridas para validar

```powershell
$env:PROD_API_URL="https://TU-BACKEND/api/v1"
$env:PROD_FRONTEND_URL="https://TU-FRONTEND"
```

Para pruebas E2E con login admin:

```powershell
$env:E2E_BASE_URL=$env:PROD_FRONTEND_URL
$env:E2E_SKIP_WEB_SERVER="1"
$env:E2E_ADMIN_EMAIL="admin@radiadores-huaman.com"
$env:E2E_ADMIN_PASSWORD="CAMBIAR_POR_PASSWORD_REAL"
```

## Validacion tecnica

1. Ejecutar health check:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/validate-production.ps1
```

2. Ejecutar E2E contra produccion:

```powershell
cd frontend
npm run test:e2e
```

## Validacion funcional manual

- [ ] Abrir home del frontend.
- [ ] Login cliente.
- [ ] Login admin.
- [ ] Ver catalogo.
- [ ] Ver detalle de producto.
- [ ] Agregar producto al carrito.
- [ ] Crear pedido.
- [ ] Confirmar que se descuenta stock.
- [ ] Ver dashboard admin.
- [ ] Ver panel de ventas.
- [ ] Crear producto con imagen real de Cloudinary.
- [ ] Crear promocion de producto.
- [ ] Cambiar estado de pedido.
- [ ] Validar envio de correo SMTP.
- [ ] Validar enlace WhatsApp con numero real.

## Criterio de cierre

Produccion queda aprobada cuando:

- Backend responde `GET /health` o `/api/v1/health`.
- Frontend carga rutas internas al refrescar.
- E2E publico pasa.
- E2E admin pasa con credenciales reales.
- Cloudinary, SMTP y WhatsApp funcionan con cuentas reales.
- No hay credenciales demo activas en produccion.
