# Informe de Pruebas
# Radiadores Huaman

**Version:** 1.0.0  
**Fecha:** 12 de julio de 2026  
**Fase:** Pruebas locales de integracion y smoke testing  
**Entorno:** Desarrollo local  
**Resultado general:** APROBADO CON PENDIENTES DE DESPLIEGUE

---

## 1. Resumen Ejecutivo

Se realizaron pruebas locales sobre el sistema Radiadores Huaman para validar que el backend, frontend, base de datos PostgreSQL y los flujos principales del e-commerce funcionen correctamente en ambiente de desarrollo.

El sistema compila, levanta en local, conecta con PostgreSQL, tiene datos demo cargados y permite operar los modulos principales: autenticacion, catalogo, detalle de producto, carrito, pedidos, cotizaciones y panel administrativo.

**Veredicto:** El sistema esta listo para demostracion local y pruebas funcionales supervisadas. El despliegue ya cuenta con configuracion y documentacion base; aun queda pendiente la validacion en produccion con credenciales reales, pruebas E2E automatizadas y auditoria formal de seguridad.

---

## 2. Alcance de Pruebas

### Incluido

- Compilacion de backend TypeScript.
- Compilacion de frontend React/Vite.
- Conexion a PostgreSQL mediante Prisma.
- Aplicacion de migraciones Prisma.
- Carga de datos demo mediante seed.
- Validacion de endpoints REST principales.
- Validacion de rutas frontend principales.
- Pruebas de autenticacion con usuarios demo.
- Pruebas de flujo de carrito y pedido.
- Pruebas de panel administrativo.

### No incluido

- Pruebas E2E automatizadas con Playwright/Cypress.
- Pruebas unitarias automatizadas.
- Pruebas de carga o stress.
- Pruebas en navegadores multiples.
- Pruebas mobile reales.
- Despliegue en produccion con credenciales reales.
- Pruebas reales de Cloudinary.
- Pruebas reales de SMTP.
- Pruebas reales de WhatsApp Business.

---

## 3. Ambiente de Pruebas

| Componente | Valor |
|---|---|
| Sistema operativo | Windows |
| Frontend | React + Vite + TypeScript |
| Backend | Node.js + Express + TypeScript |
| ORM | Prisma |
| Base de datos | PostgreSQL |
| Backend local | `http://localhost:6502` |
| Frontend local | `http://localhost:7501` |
| API base | `http://localhost:6502/api/v1` |

---

## 4. Credenciales de Prueba

| Rol | Email | Password |
|---|---|---|
| Super Admin | `superadmin@radiadores-huaman.com` | `Admin1234!` |
| Admin | `admin@radiadores-huaman.com` | `Admin1234!` |
| Cliente | `cliente@example.com` | `Admin1234!` |

---

## 5. Preparacion de Datos

Se ejecuto el seed de Prisma para cargar datos iniciales.

```bash
cd backend
npm run prisma:seed
```

### Datos cargados

| Entidad | Cantidad |
|---|---:|
| Usuarios demo | 3 |
| Categorias | 5 |
| Marcas | 3 |
| Productos | 5 |
| Pedido de prueba | 1 |

### Tablas verificadas en PostgreSQL

```text
_prisma_migrations
brands
cart_items
carts
categories
compatibilities
inventory_movements
order_items
order_status_history
orders
password_resets
product_images
products
promotions
quote_items
quotes
refresh_tokens
users
vehicle_models
```

---

## 6. Pruebas Tecnicas

### PT-01: Build Backend

| Campo | Resultado |
|---|---|
| Comando | `npm run build` en `backend` |
| Resultado esperado | TypeScript compila sin errores |
| Resultado obtenido | OK |
| Estado | APROBADO |

### PT-02: Build Frontend

| Campo | Resultado |
|---|---|
| Comando | `npm run build` en `frontend` |
| Resultado esperado | TypeScript y Vite compilan sin errores |
| Resultado obtenido | OK fuera del sandbox |
| Estado | APROBADO |

**Nota:** Dentro del sandbox, Vite puede fallar con `spawn EPERM`. Al ejecutar fuera del sandbox, el build termina correctamente. Este comportamiento corresponde al entorno de ejecucion, no al codigo fuente.

### PT-03: Health Check Backend

| Campo | Resultado |
|---|---|
| Endpoint | `GET /api/v1/health` |
| Resultado esperado | HTTP 200 con `success: true` |
| Resultado obtenido | OK |
| Estado | APROBADO |

### PT-04: Frontend Disponible

| Campo | Resultado |
|---|---|
| URL | `http://localhost:7501` |
| Resultado esperado | HTTP 200 |
| Resultado obtenido | OK |
| Estado | APROBADO |

---

## 7. Pruebas Funcionales por Modulo

### RF-01 / RF-02: Registro e Inicio de Sesion

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Login cliente demo | Retorna token y usuario CUSTOMER | OK | APROBADO |
| Login admin demo | Retorna token y usuario ADMIN | OK | APROBADO |
| Login super admin demo | Retorna token y usuario SUPER_ADMIN | OK | APROBADO |
| Ruta protegida sin token | Retorna 401 | OK | APROBADO |
| Pantalla registro | Carga formulario funcional | OK | APROBADO |

### RF-04 / RF-05: Catalogo y Detalle de Producto

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Listar productos | Devuelve productos activos paginados | OK, 5 productos | APROBADO |
| Busqueda en catalogo frontend | Permite filtrar por texto | OK | APROBADO |
| Filtro con stock | Permite filtrar productos con stock | OK | APROBADO |
| Detalle de producto | Carga producto por ID | OK | APROBADO |
| Precio promocional | Muestra promocion si existe | OK | APROBADO |
| Boton WhatsApp | Genera enlace con producto y SKU | OK local | APROBADO PARCIAL |

### RF-06 / RF-07: Carrito y Pedido

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Agregar producto al carrito | Producto aparece en carrito | OK | APROBADO |
| Ver carrito | Lista items y totales | OK | APROBADO |
| Actualizar cantidad | Cambia cantidad del item | OK | APROBADO |
| Eliminar item | Quita producto del carrito | OK | APROBADO |
| Crear pedido | Crea orden con numero `RH-YYYY-NNNN` | OK | APROBADO |
| Cancelar pedido cliente | No se muestra accion de cancelacion en la UI cliente; reembolso queda sujeto a revision por fallas | OK UI | APROBADO |

### RF-08: Historial de Pedidos del Cliente

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Ver mis pedidos | Lista pedidos del usuario autenticado | OK | APROBADO |
| Cancelar pedido pendiente | La UI cliente no expone boton de cancelacion; el control operativo queda en administracion | OK | APROBADO |
| Pedidos de otro usuario | No debe exponer informacion | Validado por backend | APROBADO |

### RF-09: Cotizaciones

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Ver mis cotizaciones | Lista cotizaciones del cliente | OK | APROBADO |
| Crear cotizacion | Registra solicitud con item y mensaje | OK UI implementada | APROBADO |
| Flujo admin de respuesta | Debe permitir responder/aprobar/rechazar | Backend disponible, UI admin pendiente | PENDIENTE |

### RF-10: Gestion Administrativa de Productos

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Ver productos admin | Lista productos con stock/precio/estado | OK | APROBADO |
| Buscar productos admin | Filtra por texto | OK | APROBADO |
| Filtrar por stock | Filtra criticos/sin stock/con stock | OK | APROBADO |
| Activar/desactivar producto | Cambia estado via API | OK | APROBADO |
| Crear/eliminar producto | Crear, activar/desactivar y eliminar productos desde UI admin | OK | APROBADO |
| Subida de imagenes | Local en desarrollo y Cloudinary requerido en produccion | Backend disponible, prueba real pendiente | APROBADO PARCIAL |

### RF-11: Inventario

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Stock critico dashboard | Muestra productos bajo minimo | OK | APROBADO |
| Movimiento al crear pedido | Registra salida de inventario | OK backend | APROBADO |
| Movimiento al cancelar pedido | Registra ingreso de inventario | OK backend | APROBADO |
| Pantalla admin inventario | Debe mostrar ajustes e historial | No implementada en frontend | PENDIENTE |

### RF-12: Categorias y Marcas

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Listar categorias | Devuelve categorias activas | OK, 5 categorias | APROBADO |
| Listar marcas/modelos | Devuelve marcas y modelos | OK, 3 marcas | APROBADO |
| CRUD admin categorias/marcas | Debe permitir administracion | Backend disponible parcialmente, UI pendiente | PENDIENTE |

### RF-13: Dashboard Administrativo

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Ver KPIs | Muestra ventas, pedidos, stock, ingresos | OK | APROBADO |
| Ver ultimos pedidos | Lista pedidos recientes | OK | APROBADO |
| Ver stock critico | Lista productos criticos | OK | APROBADO |
| Ver productos mas vendidos | Lista ranking mensual | OK | APROBADO |

### RF-14: Gestion Administrativa de Pedidos

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Listar pedidos admin | Lista pedidos paginados | OK | APROBADO |
| Filtrar por estado | Filtra pedidos por estado | OK | APROBADO |
| Cambiar estado | Permite transiciones validas | OK UI implementada | APROBADO |
| Exportar CSV | Debe descargar pedidos | Backend existe en reportes, UI pendiente | PENDIENTE |

### RF-15: WhatsApp

| Caso | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Enlace desde detalle | Abre WhatsApp con texto de producto | OK local | APROBADO PARCIAL |
| Numero configurable | Usa variable `VITE_WHATSAPP_NUMBER` | OK | APROBADO |
| Prueba con cuenta real | Validar numero final del negocio | No ejecutado | PENDIENTE |

---

## 8. Rutas Frontend Verificadas

| Ruta | Estado |
|---|---|
| `/productos` | HTTP 200 |
| `/productos/:id` | HTTP 200 |
| `/carrito` | HTTP 200 |
| `/registro` | HTTP 200 |
| `/perfil` | HTTP 200 |
| `/mis-pedidos` | HTTP 200 |
| `/mis-cotizaciones` | HTTP 200 |
| `/admin/dashboard` | HTTP 200 |
| `/admin/productos` | HTTP 200 |
| `/admin/pedidos` | HTTP 200 |
| `/admin/usuarios` | HTTP 200 |

---

## 9. Endpoints API Verificados

| Endpoint | Metodo | Estado |
|---|---|---|
| `/api/v1/health` | GET | OK |
| `/api/v1/auth/login` | POST | OK |
| `/api/v1/auth/me` | GET | OK |
| `/api/v1/products` | GET | OK |
| `/api/v1/products/:id` | GET | OK |
| `/api/v1/categories` | GET | OK |
| `/api/v1/brands` | GET | OK |
| `/api/v1/cart` | GET | OK |
| `/api/v1/cart/items` | POST | OK |
| `/api/v1/orders` | POST/GET | OK |
| `/api/v1/orders/my` | GET | OK |
| `/api/v1/orders/my/:id/cancel` | PATCH | OK |
| `/api/v1/reports/dashboard` | GET | OK |
| `/api/v1/users` | GET | OK |
| `/api/v1/quotes/my` | GET | OK |

---

## 10. Hallazgos

### H-01: Build de Vite falla dentro del sandbox

**Descripcion:** Al ejecutar `npm run build` dentro del sandbox, Vite puede fallar con `spawn EPERM`.

**Impacto:** Bajo para el sistema. No es error del codigo.  
**Evidencia:** El mismo comando fuera del sandbox compila correctamente.  
**Estado:** Aceptado como limitacion del entorno.

### H-02: Modulos administrativos aun incompletos

**Descripcion:** Productos, pedidos y usuarios ya tienen vista funcional. Sin embargo, aun faltan pantallas completas para inventario, categorias, marcas, promociones, reportes CSV y gestion admin de cotizaciones.

**Impacto:** Medio. Afecta cierre completo del MVP administrativo.  
**Estado:** Pendiente.

### H-03: Servicios externos no validados en entorno real

**Descripcion:** Cloudinary, SMTP y WhatsApp estan configurados conceptualmente, pero no se validaron con cuentas reales de produccion.

**Impacto:** Medio/Alto para produccion.  
**Estado:** Pendiente.

---

## 11. Checklist de Aprobacion Local

| Criterio | Estado |
|---|---|
| Backend compila | APROBADO |
| Frontend compila | APROBADO |
| API health responde | APROBADO |
| PostgreSQL conectado | APROBADO |
| Migraciones aplicadas | APROBADO |
| Seed cargado | APROBADO |
| Login cliente/admin/super admin | APROBADO |
| Catalogo funcional | APROBADO |
| Detalle de producto funcional | APROBADO |
| Carrito funcional | APROBADO |
| Pedido funcional | APROBADO |
| Dashboard admin funcional | APROBADO |
| Productos admin funcional | APROBADO |
| Pedidos admin funcional | APROBADO |
| Usuarios admin funcional | APROBADO |
| Cotizaciones cliente funcional | APROBADO |
| Despliegue produccion | PREPARADO, VALIDACION REAL PENDIENTE |
| Pruebas E2E automatizadas | PENDIENTE |
| Pruebas de seguridad | PENDIENTE |

---

## 12. Conclusiones

El sistema cumple con una fase de pruebas locales satisfactoria para demostracion y validacion funcional inicial. Los modulos principales del e-commerce ya pueden usarse en local:

- autenticacion
- catalogo
- detalle de producto
- carrito
- pedidos
- cotizaciones cliente
- dashboard admin
- productos admin
- pedidos admin
- usuarios admin

Para cerrar formalmente el ciclo SDD indicado en la planificacion, se recomienda completar:

1. Pruebas E2E automatizadas.
2. Pruebas reales de Cloudinary, SMTP y WhatsApp.
3. Validacion final de Render, Vercel y Neon con credenciales reales.
4. Documentacion de despliegue.
5. Despliegue en produccion.
6. Checklist final de aceptacion por requerimiento.

---

## 13. Veredicto Final

**Estado local:** APROBADO  
**Estado para produccion:** PREPARADO PARA DESPLIEGUE / PENDIENTE DE VALIDACION EXTERNA  
**Recomendacion:** Ejecutar la guia `docs/deployment.md`, completar `docs/production-checklist.md` y correr pruebas E2E antes de presentar el sistema como entrega final en produccion.
