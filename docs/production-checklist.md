# Checklist de produccion

## Codigo y build

- [ ] Backend compila con `npm run build`.
- [ ] Frontend compila con `npm run build`.
- [ ] Migraciones aplicadas con `npx prisma migrate deploy`.
- [ ] Prisma Client generado con `npx prisma generate`.

## Variables de entorno

- [ ] `NODE_ENV=production`.
- [ ] `API_URL` apunta al backend publico.
- [ ] `FRONTEND_URL` apunta al frontend publico.
- [ ] `DATABASE_URL` usa PostgreSQL con SSL.
- [ ] `JWT_SECRET` tiene al menos 32 caracteres y no es placeholder.
- [ ] Cloudinary configurado con credenciales reales.
- [ ] SMTP configurado y probado.
- [ ] `WHATSAPP_NUMBER` es el numero real del negocio.

## Seguridad minima

- [ ] CORS permite solo el dominio del frontend.
- [ ] Cookies seguras activas en produccion.
- [ ] No hay claves reales en el repositorio.
- [ ] Usuarios demo cambiaron sus contrasenas.
- [ ] Panel admin probado con `SUPER_ADMIN`.

## Pruebas funcionales

- [ ] Registro de cliente.
- [ ] Login cliente, admin y super admin.
- [ ] Catalogo y busqueda de productos.
- [ ] Creacion de producto con imagen.
- [ ] Carrito y creacion de pedido.
- [ ] Metodo de pago guardado en pedido.
- [ ] Historial de pedidos del cliente.
- [ ] Cambio de estado desde panel admin.
- [ ] Listado de usuarios y permisos.

## Servicios externos

- [ ] Cloudinary recibe imagenes y retorna URL publica.
- [ ] SMTP envia correo de recuperacion.
- [ ] SMTP envia correo de pedido.
- [ ] WhatsApp abre el numero correcto.

## Estado final

- [ ] Backend responde `/api/v1/health`.
- [ ] Frontend responde rutas internas al refrescar.
- [ ] Base de datos tiene backup o plan de recuperacion.
- [ ] Dominio y HTTPS configurados.
