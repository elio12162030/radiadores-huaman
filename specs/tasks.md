# Task Breakdown & Sprint Planning
# Radiadores Huaman - Plataforma de Venta en Linea

## Estado actualizado del ciclo SDD

**Fecha de actualizacion:** 14 de julio de 2026  
**Estado general:** Aprobado para demo local, pendiente de cierre formal en produccion.

| Fase | Estado | Evidencia |
|---|---|---|
| Analisis | DONE | `specs/requirements.md` |
| Diseno | DONE | `specs/design.md` |
| Programacion | DONE LOCAL | `frontend/`, `backend/` |
| Pruebas unitarias | DONE | `backend/test/*.test.js`, 17 pruebas pasando |
| Pruebas E2E | IN PROGRESS | Suite base agregada/pendiente de ejecucion con servidores locales |
| Despliegue | READY FOR VALIDATION | `render.yaml`, `docs/deployment.md`, `docs/production-checklist.md` |
| Validacion produccion | BLOCKED | Requiere credenciales reales y URLs publicas |

## Pendientes para cierre formal

| ID | Tarea | Estado | Nota |
|---|---|---|---|
| CLOSE-001 | Limpiar codificacion de documentos | IN PROGRESS | Normalizar archivos Markdown a ASCII legible |
| CLOSE-002 | Ejecutar pruebas E2E | IN PROGRESS | Requiere frontend y backend levantados |
| CLOSE-003 | Validar Cloudinary real | BLOCKED | Requiere credenciales reales |
| CLOSE-004 | Validar SMTP real | BLOCKED | Requiere credenciales reales |
| CLOSE-005 | Validar WhatsApp real | BLOCKED | Requiere numero real del negocio |
| CLOSE-006 | Validar deploy Render/Vercel/Neon | BLOCKED | Requiere URLs publicas y variables de entorno |

---
# Radiadores Huaman  Plataforma de Venta en Linea

**Version:** 1.0.0  
**Fecha:** 10 de julio de 2026  
**Estado:** Borrador  Pendiente de aprobacion  
**Metodologia:** Scrum + SDD  
**Duracion de Sprint:** 2 semanas  
**Velocidad estimada:** 2025 Story Points por sprint  

---

## Convenciones

| Campo | Descripcion |
|---|---|
| **ID** | Formato `T-SS-NNN` donde SS = nmero de sprint, NNN = nmero de tarea |
| **Prioridad** |  Crtica /  Alta /  Media /  Baja |
| **Estado** | `TODO` / `IN PROGRESS` / `DONE` / `BLOCKED` |
| **Tiempo** | Estimado en horas (h) |
| **SP** | Story Points |

---

## Resumen de Sprints

| Sprint | Nombre | Objetivo | SP | Duracion |
|---|---|---|---|---|
| 1 | Configuracion del Proyecto | Infraestructura y bases del proyecto | 21 | 2 semanas |
| 2 | Autenticacion | Sistema completo de auth con JWT | 23 | 2 semanas |
| 3 | Usuarios | Gestion de perfiles y usuarios admin | 13 | 2 semanas |
| 4 | Productos | CRUD completo con imagenes y filtros | 25 | 2 semanas |
| 5 | Categorias | Gestion de categorias del catalogo | 11 | 2 semanas |
| 6 | Marcas | Gestion de marcas y modelos de vehculos | 13 | 2 semanas |
| 7 | Inventario | Control de stock y movimientos | 15 | 2 semanas |
| 8 | Carrito | Carrito de compras persistente | 17 | 2 semanas |
| 9 | Pedidos | Flujo completo de pedidos | 25 | 2 semanas |
| 10 | Cotizaciones | Sistema de cotizaciones | 19 | 2 semanas |
| 11 | Dashboard | Panel de control con KPIs | 21 | 2 semanas |
| 12 | Reportes | Reportes y exportaciones | 15 | 2 semanas |
| 13 | Pruebas | Testing integral del sistema | 20 | 2 semanas |
| 14 | Despliegue | Deploy a produccion | 13 | 2 semanas |

**Total Story Points:** 231  
**Duracion total estimada:** 28 semanas (7 meses)

---

---

## SPRINT 1  Configuracion del Proyecto

**Objetivo:** Establecer la infraestructura completa del proyecto: repositorio, estructura de carpetas, configuracion del stack tecnolgico, base de datos inicial y herramientas de desarrollo.

**Historias del Sprint:** Base tcnica para todos los sprints siguientes.

**Entregables:**
- Repositorio Git configurado con estructura monorepo.
- Frontend React + Vite + TypeScript corriendo en local.
- Backend Node.js + Express + TypeScript corriendo en local.
- Base de datos PostgreSQL conectada con Prisma y schema inicial.
- Variables de entorno documentadas.
- Linter y formateador configurados.

**Riesgos:**
- Incompatibilidades de versiones entre dependencias.
- Configuracion incorrecta de Prisma con Neon PostgreSQL.

---

### T-01-001

| Campo | Detalle |
|---|---|
| **ID** | T-01-001 |
| **Nombre** | Inicializar repositorio Git y estructura de carpetas |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 1 |
| **Tiempo estimado** | 2h |
| **Dependencias** | Ninguna |
| **Archivos involucrados** | `/.gitignore`, `/README.md`, `/.github/` |

**Descripcion:**  
Crear el repositorio en GitHub, configurar el `.gitignore` para Node.js, React y variables de entorno. Crear la estructura de carpetas raz: `/frontend`, `/backend`, `/specs`, `/database`, `/docs`.

**Criterios de aceptacin:**
- [ ] Repositorio creado en GitHub con rama `main` y `develop`.
- [ ] `.gitignore` excluye `node_modules`, `.env`, `dist`, `build`.
- [ ] Carpetas raz creadas: `frontend/`, `backend/`, `specs/`, `database/`, `docs/`.
- [ ] README.md con descripcin del proyecto y estructura.
- [ ] Branch protection en `main` configurado.

**Resultado esperado:** Repositorio listo para trabajar en equipo con estructura base.

---

### T-01-002

| Campo | Detalle |
|---|---|
| **ID** | T-01-002 |
| **Nombre** | Inicializar proyecto Frontend (React + Vite + TypeScript) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-01-001 |
| **Archivos involucrados** | `frontend/package.json`, `frontend/vite.config.ts`, `frontend/tsconfig.json`, `frontend/tailwind.config.ts` |

**Descripcion:**  
Crear el proyecto React con Vite y TypeScript. Instalar y configurar: Tailwind CSS, React Router, Axios, React Hook Form, Zod, TanStack Query. Configurar alias de rutas (`@/`). Configurar ESLint + Prettier.

**Criterios de aceptacin:**
- [ ] `npm run dev` levanta el servidor de desarrollo en `localhost:5173` sin errores.
- [ ] `npm run build` genera la carpeta `dist` sin errores.
- [ ] TypeScript en modo `strict: true` sin errores de compilacin.
- [ ] Tailwind CSS funciona: clase `text-blue-500` aplica color correctamente.
- [ ] React Router configurado con rutas bsicas (`/`, `/catalog`, `/auth/login`).
- [ ] TanStack Query `QueryClientProvider` configurado en `main.tsx`.
- [ ] Alias `@/` resuelve a `src/`.
- [ ] ESLint pasa sin errores en todos los archivos iniciales.
- [ ] `.env.example` con `VITE_API_URL` documentado.

**Resultado esperado:** Frontend funcional en local con el stack completo instalado y configurado.

---

### T-01-003

| Campo | Detalle |
|---|---|
| **ID** | T-01-003 |
| **Nombre** | Inicializar proyecto Backend (Node.js + Express + TypeScript) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-01-001 |
| **Archivos involucrados** | `backend/package.json`, `backend/tsconfig.json`, `backend/src/app.ts`, `backend/server.ts` |

**Descripcion:**  
Crear el proyecto Node.js + Express con TypeScript. Instalar dependencias: `express`, `cors`, `helmet`, `morgan`, `express-rate-limit`, `zod`, `jsonwebtoken`, `bcryptjs`, `nodemailer`, `multer`, `cloudinary`. Instalar dev deps: `tsx`, `@types/*`, `eslint`, `prettier`. Configurar `tsconfig.json` con `strict: true` y path aliases.

**Criterios de aceptacin:**
- [ ] `npm run dev` levanta el servidor en `localhost:3001` con hot reload (tsx watch).
- [ ] `GET /api/v1/health` retorna `{ success: true, message: "API running" }` con 200.
- [ ] TypeScript `strict: true` sin errores.
- [ ] Helmet, CORS y Morgan configurados en `app.ts`.
- [ ] Estructura de carpetas creada: `src/domain/`, `src/application/`, `src/infrastructure/`, `src/interface/`, `src/config/`, `src/shared/`.
- [ ] `.env.example` con todas las variables documentadas.
- [ ] ESLint pasa sin errores.

**Resultado esperado:** Backend Express funcional en local con el stack configurado y health check disponible.

---

### T-01-004

| Campo | Detalle |
|---|---|
| **ID** | T-01-004 |
| **Nombre** | Configurar Prisma ORM y conexin a PostgreSQL (Neon) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/prisma/schema.prisma`, `backend/src/infrastructure/database/prisma.client.ts` |

**Descripcion:**  
Instalar Prisma ORM. Crear el `schema.prisma` completo con todos los modelos definidos en `design.md`. Configurar `DATABASE_URL` apuntando a Neon PostgreSQL. Ejecutar la primera migracin. Crear el singleton de `PrismaClient`.

**Criterios de aceptacin:**
- [ ] `npx prisma migrate dev --name init` ejecuta sin errores.
- [ ] Todas las tablas definidas en `design.md` existen en la base de datos.
- [ ] Todos los ndices estn creados.
- [ ] `npx prisma studio` abre correctamente y muestra todas las tablas.
- [ ] `PrismaClient` singleton creado en `src/infrastructure/database/prisma.client.ts`.
- [ ] `npx prisma generate` ejecuta sin errores y genera el cliente tipado.
- [ ] La conexin a Neon funciona desde el backend local.

**Resultado esperado:** Base de datos completamente estructurada y accesible desde el backend.

---

### T-01-005

| Campo | Detalle |
|---|---|
| **ID** | T-01-005 |
| **Nombre** | Crear seeds de datos iniciales |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/prisma/seed.ts` |

**Descripcion:**  
Crear el script de seed con datos iniciales: usuario SUPER_ADMIN, 5 categorias, 5 marcas con 3 modelos cada una, y 10 productos de prueba con imagenes de Cloudinary (URLs de placeholder).

**Criterios de aceptacin:**
- [ ] `npx prisma db seed` ejecuta sin errores.
- [ ] Usuario admin creado: email `admin@radiadores-huaman.com`, password `Admin1234`, rol `SUPER_ADMIN`.
- [ ] 5 categorias creadas con slugs nicos.
- [ ] 5 marcas creadas (Toyota, Nissan, Hyundai, Chevrolet, Ford).
- [ ] Al menos 3 modelos por marca.
- [ ] 10 productos de prueba con stock, precio y categora asignados.
- [ ] El seed es idempotente (se puede ejecutar mltiples veces sin duplicar datos usando `upsert`).

**Resultado esperado:** Base de datos con datos de prueba realistas para desarrollo y testing.

---

### T-01-006

| Campo | Detalle |
|---|---|
| **ID** | T-01-006 |
| **Nombre** | Configurar manejo centralizado de errores y logging |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/shared/errors/AppError.ts`, `backend/src/interface/middleware/errorHandler.middleware.ts`, `backend/src/shared/utils/logger.ts` |

**Descripcion:**  
Implementar la jerarqua de errores del dominio (`AppError`, `NotFoundError`, `ValidationError`, `AuthError`, `ForbiddenError`, `ConflictError`, `BusinessRuleError`). Implementar el middleware global de manejo de errores. Configurar logger estructurado con `pino` o `winston`.

**Criterios de aceptacin:**
- [ ] Todas las clases de error definidas con `statusCode` y `code` correctos.
- [ ] Middleware global captura cualquier error y retorna JSON estndar.
- [ ] Errores `AppError` retornan su `statusCode` y `message`.
- [ ] Errores no controlados retornan 500 con mensaje genrico (sin stack trace en produccion).
- [ ] Logger escribe en consola en desarrollo y en JSON estructurado en produccion.
- [ ] El logger nunca expone passwords ni tokens.

**Resultado esperado:** Sistema de errores robusto y consistente en toda la API.

---

### T-01-007

| Campo | Detalle |
|---|---|
| **ID** | T-01-007 |
| **Nombre** | Configurar estructura de respuesta estndar de la API |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/shared/utils/apiResponse.ts`, `backend/src/shared/types/api.types.ts` |

**Descripcion:**  
Crear helpers para generar respuestas JSON estandarizadas (`successResponse`, `paginatedResponse`, `errorResponse`). Definir los tipos TypeScript de `ApiResponse<T>` y `PaginatedResponse<T>`.

**Criterios de aceptacin:**
- [ ] Funcin `successResponse(data, statusCode?)` genera `{ success: true, data }`.
- [ ] Funcin `paginatedResponse(data, meta)` genera `{ success: true, data, meta }`.
- [ ] Tipo `PaginationMeta` incluye: `page`, `limit`, `total`, `totalPages`, `hasNext`, `hasPrev`.
- [ ] Todos los controllers del proyecto usan estos helpers (verificar en sprint de revisin).

**Resultado esperado:** Contratos de API consistentes en todos los endpoints.

---

### T-01-008

| Campo | Detalle |
|---|---|
| **ID** | T-01-008 |
| **Nombre** | Configurar variables de entorno y validacin de configuracion |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/config/env.ts` |

**Descripcion:**  
Crear un mdulo de configuracion que lea las variables de entorno y las valide al iniciar el servidor. Si falta una variable requerida, el proceso debe terminar con error descriptivo.

**Criterios de aceptacin:**
- [ ] Todas las variables requeridas estn definidas con sus tipos.
- [ ] Si falta `DATABASE_URL`, el servidor no inicia y muestra error claro.
- [ ] Si falta `JWT_SECRET`, el servidor no inicia.
- [ ] Las variables de entorno se leen desde un mdulo centralizado (no `process.env` directo en el cdigo).
- [ ] `.env.example` est actualizado con todas las variables.

**Resultado esperado:** El sistema falla rpido y con mensajes claros si hay configuracion incorrecta.

---

### T-01-009

| Campo | Detalle |
|---|---|
| **ID** | T-01-009 |
| **Nombre** | Configurar Rate Limiting y middlewares de seguridad globales |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 1 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/interface/middleware/rateLimiter.middleware.ts`, `backend/src/app.ts` |

**Descripcion:**  
Configurar Helmet.js con los headers de seguridad definidos en `design.md`. Configurar CORS con lista blanca. Implementar rate limiter para endpoints de autenticacion (10 req/min por IP).

**Criterios de aceptacin:**
- [ ] `GET /api/v1/health` retorna los headers: `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`.
- [ ] CORS rechaza orgenes no permitidos con error 403.
- [ ] El rate limiter en rutas `/auth/*` retorna 429 despus de 10 solicitudes en 1 minuto desde la misma IP.
- [ ] El rate limiter general del API permite 100 req/min por IP.

**Resultado esperado:** API protegida con headers de seguridad y rate limiting operativos.

---

### T-01-010

| Campo | Detalle |
|---|---|
| **ID** | T-01-010 |
| **Nombre** | Obtener y verificar credenciales de todos los servicios externos |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 1 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-001 |
| **Archivos involucrados** | `backend/.env`, `frontend/.env`, `.env.example` (ambos proyectos) |

**Descripcion:**  
Antes de comenzar cualquier sprint que dependa de servicios externos, obtener y verificar el funcionamiento de todas las credenciales necesarias: Cloudinary, SMTP, Neon PostgreSQL y nmero de WhatsApp Business. Registrar los valores en los archivos `.env` locales (nunca en el repositorio).

**Criterios de aceptacin:**
- [ ] Cuenta Cloudinary creada; `CLOUD_NAME`, `API_KEY` y `API_SECRET` obtenidos. Verificar subiendo una imagen de prueba.
- [ ] Proveedor SMTP configurado (Gmail App Password o SendGrid); enviar un email de prueba exitoso.
- [ ] Proyecto Neon creado; `DATABASE_URL` directa y URL con connection pooler obtenidas y documentadas.
- [ ] Nmero de WhatsApp Business confirmado con el cliente.
- [ ] Todos los valores registrados en `.env` local (no commiteados).
- [ ] `.env.example` actualizado con los nombres de todas las variables requeridas.

**Resultado esperado:** Cero bloqueos por credenciales faltantes durante los sprints 214.

---

**Resumen Sprint 1:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-01-001 | Inicializar repositorio | 1 | 2h |
| T-01-002 | Frontend (React+Vite+TS) | 3 | 4h |
| T-01-003 | Backend (Express+TS) | 3 | 5h |
| T-01-004 | Prisma + PostgreSQL | 3 | 4h |
| T-01-005 | Seeds de datos | 3 | 3h |
| T-01-006 | Error handling + logging | 3 | 4h |
| T-01-007 | API response estndar | 2 | 2h |
| T-01-008 | Config y env vars | 2 | 2h |
| T-01-009 | Rate limiting + seguridad | 1 | 2h |
| T-01-010 | Credenciales servicios externos | 1 | 2h |
| **TOTAL** | | **22 SP** | **30h** |

---

---

## SPRINT 2  Autenticacion

**Objetivo:** Implementar el sistema completo de autenticacion: registro, login, logout, refresh token, recuperacin de contrasena. Proteccin de rutas con JWT.

**Historias del Sprint:** HU-001, HU-002, HU-003, HU-004

**Entregables:**
- Endpoints `/auth/*` completos y funcionales.
- Middleware de autenticacion JWT operativo.
- Middleware de autorizacin por roles operativo.
- Pantallas de login, registro y recuperacin de contrasena en el frontend.

**Riesgos:**
- Incorrecta implementacin del refresh token rotation puede causar prdida de sesion.
- Almacenamiento inseguro del token en el frontend.

**Dependencias:** Sprint 1 completado.

---

### T-02-001

| Campo | Detalle |
|---|---|
| **ID** | T-02-001 |
| **Nombre** | Implementar servicio JWT (JwtService) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/infrastructure/services/JwtService.ts` |

**Descripcion:**  
Implementar el servicio de manejo de tokens JWT: generar access token (15 min), generar refresh token (UUID v4, almacenado en BD), verificar y decodificar access token.

**Criterios de aceptacin:**
- [ ] `generateAccessToken(userId, role)` genera un JWT firmado con HS256.
- [ ] Access token expira en 15 minutos.
- [ ] `verifyAccessToken(token)` retorna el payload o lanza `AuthError` si es invlido/expirado.
- [ ] `generateRefreshToken()` genera un UUID v4 nico.
- [ ] El JWT secret viene de la configuracion centralizada (no hardcodeado).

---

### T-02-002

| Campo | Detalle |
|---|---|
| **ID** | T-02-002 |
| **Nombre** | Implementar servicio de criptografa (CryptoService) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 1 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/infrastructure/services/CryptoService.ts` |

**Descripcion:**  
Implementar el servicio de hashing de contrasenas con bcrypt (factor de costo 12) y verificacin de contrasenas.

**Criterios de aceptacin:**
- [ ] `hashPassword(plain)` retorna un hash bcrypt con cost factor 12.
- [ ] `comparePassword(plain, hash)` retorna `true` si coinciden.
- [ ] El mismo password siempre produce hashes diferentes (salt random).
- [ ] El factor de costo es configurable por variable de entorno.

---

### T-02-003

| Campo | Detalle |
|---|---|
| **ID** | T-02-003 |
| **Nombre** | Implementar repositorio de usuarios (PrismaUserRepository) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/IUserRepository.ts`, `backend/src/infrastructure/repositories/PrismaUserRepository.ts` |

**Descripcion:**  
Definir la interfaz `IUserRepository` e implementarla con Prisma. Mtodos: `findById`, `findByEmail`, `create`, `update`, `findAll`, `updateLastLogin`.

**Criterios de aceptacin:**
- [ ] Interfaz `IUserRepository` definida en la capa de dominio.
- [ ] `findByEmail` retorna `null` si el usuario no existe.
- [ ] `create` persiste el usuario en la BD con todos los campos.
- [ ] `update` modifica solo los campos proporcionados (partial update).
- [ ] El repositorio nunca retorna el campo `password` en los mtodos de listado.

---

### T-02-004

| Campo | Detalle |
|---|---|
| **ID** | T-02-004 |
| **Nombre** | Implementar caso de uso: RegisterCustomerUseCase |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-02-002, T-02-003 |
| **Archivos involucrados** | `backend/src/application/auth/RegisterCustomerUseCase.ts` |

**Descripcion:**  
Implementar el caso de uso de registro: validar email nico, hashear contrasena, crear usuario con rol CUSTOMER, generar tokens y retornar DTO de respuesta.

**Criterios de aceptacin:**
- [ ] Lanza `ConflictError` si el email ya existe.
- [ ] La contrasena se almacena hasheada, nunca en texto plano.
- [ ] El usuario se crea con rol `CUSTOMER` por defecto.
- [ ] Retorna un `AuthResponseDto` con `accessToken` y datos del usuario (sin password).
- [ ] El refresh token se crea en la tabla `refresh_tokens`.

---

### T-02-005

| Campo | Detalle |
|---|---|
| **ID** | T-02-005 |
| **Nombre** | Implementar caso de uso: LoginUseCase |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-02-001, T-02-002, T-02-003 |
| **Archivos involucrados** | `backend/src/application/auth/LoginUseCase.ts` |

**Descripcion:**  
Implementar el caso de uso de login: verificar email, comparar contrasena, verificar cuenta activa, generar tokens, registrar last login.

**Criterios de aceptacin:**
- [ ] Lanza `AuthError` genrico si email no existe o contrasena incorrecta (misma respuesta por seguridad).
- [ ] Lanza `ForbiddenError` si el usuario est inactivo.
- [ ] Genera access token y refresh token.
- [ ] Actualiza `lastLoginAt` del usuario.
- [ ] Retorna `AuthResponseDto` con access token y datos del usuario.

---

### T-02-006

| Campo | Detalle |
|---|---|
| **ID** | T-02-006 |
| **Nombre** | Implementar caso de uso: RefreshTokenUseCase y LogoutUseCase |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-02-001, T-02-003 |
| **Archivos involucrados** | `backend/src/application/auth/RefreshTokenUseCase.ts`, `backend/src/application/auth/LogoutUseCase.ts` |

**Descripcion:**  
RefreshToken: valida el refresh token en BD, genera nuevo access token, rota el refresh token (invalida el viejo, crea uno nuevo). Logout: revoca el refresh token en BD.

**Criterios de aceptacin:**
- [ ] `RefreshTokenUseCase` lanza `AuthError` si el token no existe, est revocado o expirado.
- [ ] Al renovar, el refresh token viejo se marca como `isRevoked = true`.
- [ ] Un refresh token usado no puede usarse nuevamente.
- [ ] `LogoutUseCase` marca el refresh token como revocado correctamente.

---

### T-02-007

| Campo | Detalle |
|---|---|
| **ID** | T-02-007 |
| **Nombre** | Implementar recuperacin de contrasena (ForgotPassword + ResetPassword) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-02-003 |
| **Archivos involucrados** | `backend/src/application/auth/ForgotPasswordUseCase.ts`, `backend/src/application/auth/ResetPasswordUseCase.ts`, `backend/src/infrastructure/services/EmailService.ts` |

**Descripcion:**  
ForgotPassword: genera un token UUID de recuperacin con expiracin de 1 hora, lo almacena en `password_resets`, enva email con el enlace. ResetPassword: valida el token, actualiza la contrasena, marca el token como usado.

**Criterios de aceptacin:**
- [ ] Si el email no existe, retorna 200 con el mismo mensaje que si existe (seguridad).
- [ ] El token de recuperacin expira en 1 hora.
- [ ] El email enviado contiene el enlace correcto al frontend (`FRONTEND_URL/auth/reset-password?token=xxx`).
- [ ] El token solo puede usarse una vez (`usedAt` se establece).
- [ ] Al resetear, todas las sesiones activas del usuario se revocan (refresh tokens).

---

### T-02-008

| Campo | Detalle |
|---|---|
| **ID** | T-02-008 |
| **Nombre** | Implementar controlador y rutas de autenticacion |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-02-004, T-02-005, T-02-006, T-02-007 |
| **Archivos involucrados** | `backend/src/interface/controllers/auth.controller.ts`, `backend/src/interface/routes/auth.routes.ts`, `backend/src/interface/validators/auth.schemas.ts` |

**Descripcion:**  
Implementar el `AuthController` con los handlers: `register`, `login`, `logout`, `refresh`, `forgotPassword`, `resetPassword`, `getMe`. Definir rutas y schemas de validacin Zod.

**Criterios de aceptacin:**
- [ ] `POST /api/v1/auth/register`  201 con tokens al registrarse correctamente.
- [ ] `POST /api/v1/auth/login`  200 con tokens al autenticarse.
- [ ] `POST /api/v1/auth/logout`  200, requiere access token vlido.
- [ ] `POST /api/v1/auth/refresh`  200 con nuevos tokens usando refresh token vlido.
- [ ] `POST /api/v1/auth/forgot-password`  200 siempre (no revela si el email existe).
- [ ] `POST /api/v1/auth/reset-password`  200, token de un solo uso.
- [ ] `GET /api/v1/auth/me`  200 con datos del usuario autenticado.
- [ ] Todos los endpoints validan su input con Zod (400 si invlido).

---

### T-02-009

| Campo | Detalle |
|---|---|
| **ID** | T-02-009 |
| **Nombre** | Implementar middleware de autenticacion y autorizacin |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-02-001 |
| **Archivos involucrados** | `backend/src/interface/middleware/auth.middleware.ts`, `backend/src/interface/middleware/role.middleware.ts` |

**Descripcion:**  
Middleware `authenticate`: extrae y verifica el JWT del header `Authorization: Bearer <token>`. Middleware `authorize(roles)`: verifica que el usuario tenga el rol requerido.

**Criterios de aceptacin:**
- [ ] `authenticate` retorna 401 si no hay header de autorizacin.
- [ ] `authenticate` retorna 401 si el token es invlido o expirado.
- [ ] `authenticate` inyecta `req.user = { id, role }` si el token es vlido.
- [ ] `authorize(['ADMIN', 'SUPER_ADMIN'])` retorna 403 si el usuario es CUSTOMER.
- [ ] Los middlewares son composables: `router.get('/path', authenticate, authorize(['ADMIN']), controller)`.

---

### T-02-010

| Campo | Detalle |
|---|---|
| **ID** | T-02-010 |
| **Nombre** | Implementar pginas de autenticacion en el Frontend |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-02-008, T-01-002 |
| **Archivos involucrados** | `frontend/src/pages/auth/Login.tsx`, `frontend/src/pages/auth/Register.tsx`, `frontend/src/pages/auth/ForgotPassword.tsx`, `frontend/src/pages/auth/ResetPassword.tsx`, `frontend/src/store/AuthContext.tsx`, `frontend/src/services/auth.service.ts`, `frontend/src/hooks/useAuth.ts` |

**Descripcion:**  
Implementar las 4 pginas de autenticacion con React Hook Form + Zod. Implementar `AuthContext` para gestionar el estado global de autenticacion. Implementar `useAuth` hook. Implementar `PrivateRoute` y `AdminRoute` guards.

**Criterios de aceptacin:**
- [ ] Formulario de Login valida email y contrasena con Zod antes de enviar.
- [ ] Formulario de Registro valida todos los campos incluyendo confirmacin de contrasena.
- [ ] Los errores de la API se muestran en los formularios de forma descriptiva.
- [ ] Al hacer login exitoso, el access token se guarda en memoria (no localStorage).
- [ ] El refresh token se maneja automticamente con el interceptor de Axios.
- [ ] Al expirar el access token, el interceptor renueva automticamente con el refresh token.
- [ ] `PrivateRoute` redirige a `/auth/login` si no hay sesion activa.
- [ ] `AdminRoute` redirige a `/` si el usuario no es ADMIN/SUPER_ADMIN.
- [ ] El estado de loading se muestra durante las llamadas a la API.

---

**Resumen Sprint 2:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-02-001 | JwtService | 2 | 3h |
| T-02-002 | CryptoService | 1 | 2h |
| T-02-003 | PrismaUserRepository | 2 | 3h |
| T-02-004 | RegisterCustomerUseCase | 2 | 3h |
| T-02-005 | LoginUseCase | 2 | 3h |
| T-02-006 | RefreshToken + Logout | 2 | 3h |
| T-02-007 | ForgotPassword + ResetPassword | 3 | 4h |
| T-02-008 | Auth Controller + Rutas | 2 | 3h |
| T-02-009 | Auth + Role Middlewares | 2 | 3h |
| T-02-010 | Frontend Auth Pages | 5 | 8h |
| **TOTAL** | | **23 SP** | **35h** |

---

---

## SPRINT 3  Usuarios

**Objetivo:** Implementar la gestion de perfiles de clientes y la administracin de usuarios desde el panel admin.

**Historias del Sprint:** HU-005, HU-006

**Entregables:** Endpoints de usuarios, pginas de perfil del cliente, listado de clientes en admin.

**Dependencias:** Sprint 2 completado.

---

### T-03-001

| Campo | Detalle |
|---|---|
| **ID** | T-03-001 |
| **Nombre** | Implementar endpoints de gestion de usuarios |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-02-003, T-02-009 |
| **Archivos involucrados** | `backend/src/interface/controllers/user.controller.ts`, `backend/src/interface/routes/user.routes.ts`, `backend/src/application/users/` |

**Descripcion:**  
Implementar endpoints: `GET /users` (admin), `GET /users/:id` (admin), `PUT /users/profile` (customer), `PUT /users/profile/password` (customer), `POST /users/admins` (super_admin), `PATCH /users/:id/status` (super_admin).

**Criterios de aceptacin:**
- [ ] `PUT /users/profile` actualiza nombre, apellido y telefono del usuario autenticado.
- [ ] `PUT /users/profile/password` verifica la contrasena actual antes de cambiar.
- [ ] `GET /users` retorna lista paginada de usuarios (admin only).
- [ ] `POST /users/admins` crea usuario con rol ADMIN (super_admin only).
- [ ] `PATCH /users/:id/status` activa/desactiva usuarios (super_admin only).
- [ ] Un admin no puede cambiar el estado de otro admin ni del super_admin.
- [ ] Al cambiar la contrasena (`PUT /users/profile/password`), se revocan todos los refresh tokens del usuario excepto el de la sesion activa.

---

### T-03-002

| Campo | Detalle |
|---|---|
| **ID** | T-03-002 |
| **Nombre** | Implementar pgina de perfil del cliente (Frontend) |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-03-001, T-02-010 |
| **Archivos involucrados** | `frontend/src/pages/account/Profile.tsx`, `frontend/src/services/user.service.ts` |

**Descripcion:**  
Pgina de perfil del cliente con formulario para editar datos personales y seccin separada para cambiar contrasena. Validacin con React Hook Form + Zod.

**Criterios de aceptacin:**
- [ ] Formulario pre-poblado con los datos actuales del usuario.
- [ ] Solo se envan al backend los campos que cambiaron.
- [ ] El cambio de contrasena requiere ingresar la contrasena actual.
- [ ] Toast de xito/error al guardar cambios.
- [ ] La pgina est protegida por `PrivateRoute`.

---

### T-03-003

| Campo | Detalle |
|---|---|
| **ID** | T-03-003 |
| **Nombre** | Implementar gestion de usuarios en panel Admin (Frontend) |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-03-001 |
| **Archivos involucrados** | `frontend/src/pages/admin/users/UserList.tsx` |

**Descripcion:**  
Pgina de listado de usuarios en el panel admin. Tabla con nombre, email, rol, estado y fecha de registro. Acciones: ver detalle, activar/desactivar. Formulario para crear nuevos administradores (solo super_admin).

**Criterios de aceptacin:**
- [ ] Tabla de usuarios con paginacin funcional.
- [ ] Columna de estado con badge visual (Activo/Inactivo).
- [ ] Botn "Activar/Desactivar" con confirmacin modal.
- [ ] Botn "Nuevo Admin" visible solo para SUPER_ADMIN.
- [ ] La pgina est protegida por `AdminRoute`.

---

### T-03-004

| Campo | Detalle |
|---|---|
| **ID** | T-03-004 |
| **Nombre** | Implementar layout del panel administrativo |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-01-002, T-02-010 |
| **Archivos involucrados** | `frontend/src/components/layouts/AdminLayout.tsx`, `frontend/src/components/layouts/AdminSidebar.tsx`, `frontend/src/components/layouts/Navbar.tsx` |

**Descripcion:**  
Implementar el layout completo del panel administrativo: sidebar con navegacin por mdulos, header con nombre del usuario y botn de logout, rea de contenido principal. Diseo responsive con sidebar colapsable en mvil.

**Criterios de aceptacin:**
- [ ] Sidebar muestra todos los mdulos del admin segn diseo.
- [ ] El mdulo activo se resalta visualmente.
- [ ] El sidebar es colapsable en pantallas < 1024px.
- [ ] El header muestra el nombre del usuario autenticado.
- [ ] El botn logout funciona y redirige a `/auth/login`.
- [ ] El layout es consistente en todas las pginas admin.

---

**Resumen Sprint 3:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-03-001 | Endpoints usuarios | 3 | 4h |
| T-03-002 | Perfil del cliente (FE) | 3 | 4h |
| T-03-003 | Gestion usuarios admin (FE) | 3 | 4h |
| T-03-004 | Layout panel admin | 4 | 6h |
| **TOTAL** | | **13 SP** | **18h** |

---

## SPRINT 4  Productos

**Objetivo:** Implementar el catalogo completo de productos: CRUD administrativo con imagenes en Cloudinary, listado pblico con bsqueda y filtros, y pgina de detalle.

**Historias del Sprint:** HU-007, HU-008, HU-009, HU-010, HU-011, HU-012, HU-013, HU-025, HU-026, HU-027

**Entregables:** API de productos completa, catalogo pblico con filtros, panel admin de productos.

**Dependencias:** Sprints 1-3 completados. Sprints 5 y 6 deben estar al menos iniciados (necesita categorias y marcas).

---

### T-04-001

| Campo | Detalle |
|---|---|
| **ID** | T-04-001 |
| **Nombre** | Implementar repositorio de productos (PrismaProductRepository) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/IProductRepository.ts`, `backend/src/infrastructure/repositories/PrismaProductRepository.ts` |

**Descripcion:**  
Implementar el repositorio con mtodos: `findAll(filters, pagination)`, `findById`, `findBySku`, `create`, `update`, `delete`, `updateStock`. El mtodo `findAll` debe soportar filtros por categora, marca, modelo, bsqueda full-text, rango de precio, y disponibilidad.

**Criterios de aceptacin:**
- [ ] `findAll` soporta todos los filtros definidos en `design.md`.
- [ ] La bsqueda full-text funciona sobre `name`, `sku` y `description`.
- [ ] La paginacin retorna correctamente `total`, `page`, `limit`, `totalPages`.
- [ ] `findById` incluye imagenes, compatibilidades y promocin vigente.
- [ ] `updateStock` usa una operacin atmica (`increment`/`decrement` de Prisma).

---

### T-04-002

| Campo | Detalle |
|---|---|
| **ID** | T-04-002 |
| **Nombre** | Implementar Cloudinary Service para gestion de imagenes |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/src/infrastructure/services/CloudinaryService.ts`, `backend/src/interface/middleware/upload.middleware.ts` |

**Descripcion:**  
Implementar el servicio de Cloudinary para subir y eliminar imagenes. Configurar Multer como middleware de carga con lmite de 5MB y tipos permitidos (jpeg, jpg, png, webp).

**Criterios de aceptacin:**
- [ ] `uploadImage(file, folder)` sube la imagen a Cloudinary y retorna `{ url, publicId }`.
- [ ] `deleteImage(publicId)` elimina la imagen de Cloudinary.
- [ ] El middleware de upload rechaza archivos > 5MB con error 400.
- [ ] El middleware rechaza tipos que no sean imagen.
- [ ] Las imagenes se almacenan en la carpeta `radiadores-huaman/products/` en Cloudinary.

---

### T-04-003

| Campo | Detalle |
|---|---|
| **ID** | T-04-003 |
| **Nombre** | Implementar casos de uso CRUD de productos |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-04-001 |
| **Archivos involucrados** | `backend/src/application/products/CreateProductUseCase.ts`, `backend/src/application/products/UpdateProductUseCase.ts`, `backend/src/application/products/DeleteProductUseCase.ts` |

**Descripcion:**  
Implementar: `GetProductCatalogUseCase`, `GetProductByIdUseCase`, `CreateProductUseCase`, `UpdateProductUseCase`, `DeleteProductUseCase`, `ToggleProductStatusUseCase`.

**Criterios de aceptacin:**
- [ ] `CreateProductUseCase` valida SKU nico (lanza `ConflictError` si existe).
- [ ] `CreateProductUseCase` valida que `categoryId` y `brandId` existan.
- [ ] `DeleteProductUseCase` lanza `BusinessRuleError` si el producto tiene pedidos.
- [ ] `GetProductCatalogUseCase` solo retorna productos `isActive = true` para usuarios no admin.
- [ ] El precio de promocin se aplica si hay una promocin vigente al momento de la consulta.

---

### T-04-004

| Campo | Detalle |
|---|---|
| **ID** | T-04-004 |
| **Nombre** | Implementar caso de uso de gestion de imagenes de producto |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-04-002, T-04-001 |
| **Archivos involucrados** | `backend/src/application/products/ManageProductImagesUseCase.ts` |

**Descripcion:**  
Casos de uso para: subir imagen a producto (sube a Cloudinary + crea `ProductImage`), eliminar imagen (borra de Cloudinary + BD), reordenar imagenes, establecer imagen principal.

**Criterios de aceptacin:**
- [ ] Al subir una imagen, si es la primera, se marca automticamente como `isMain = true`.
- [ ] Solo puede haber una imagen con `isMain = true` por producto.
- [ ] Al eliminar la imagen principal, la siguiente en orden se convierte en principal.
- [ ] `reorderImages` actualiza los campos `order` de todas las imagenes del producto.
- [ ] Si falla la subida a Cloudinary, no se guarda nada en la BD (atomicidad).

---

### T-04-005

| Campo | Detalle |
|---|---|
| **ID** | T-04-005 |
| **Nombre** | Implementar controlador y rutas de productos |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-04-003, T-04-004 |
| **Archivos involucrados** | `backend/src/interface/controllers/product.controller.ts`, `backend/src/interface/routes/product.routes.ts`, `backend/src/interface/validators/product.schemas.ts` |

**Descripcion:**  
Implementar todos los endpoints de productos definidos en `design.md`. Validacin Zod para crear y editar. Middleware de upload en endpoints de imagenes.

**Criterios de aceptacin:**
- [ ] `GET /products` retorna productos paginados con todos los filtros funcionales.
- [ ] `GET /products/:id` retorna producto con imagenes y compatibilidades.
- [ ] `POST /products` requiere ADMIN+.
- [ ] `POST /products/:id/images` sube imagen y retorna URL de Cloudinary.
- [ ] Todos los endpoints retornan el formato estndar de respuesta.

---

### T-04-006

| Campo | Detalle |
|---|---|
| **ID** | T-04-006 |
| **Nombre** | Implementar catalogo pblico con filtros en el Frontend |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 10h |
| **Dependencias** | T-04-005, T-01-002 |
| **Archivos involucrados** | `frontend/src/pages/public/Catalog.tsx`, `frontend/src/components/common/ProductCard.tsx`, `frontend/src/components/common/FilterPanel.tsx`, `frontend/src/services/product.service.ts` |

**Descripcion:**  
Pgina de catalogo con grid de productos, panel de filtros (categora, marca, modelo, disponibilidad), barra de bsqueda con debounce y paginacin. Los filtros se sincronizan con la URL (query params).

**Criterios de aceptacin:**
- [ ] La URL refleja los filtros activos (ej: `/catalog?categoryId=xxx&brandId=yyy`).
- [ ] El buscador usa debounce de 300ms antes de hacer la peticin.
- [ ] Los filtros de marca y modelo estn enlazados (modelo filtra por marca seleccionada).
- [ ] Indicador de carga mientras se obtienen los productos.
- [ ] Estado vaco con mensaje descriptivo cuando no hay resultados.
- [ ] Paginacin funcional con navegacin por pginas.
- [ ] Diseo responsive: 1 columna mvil, 2 tablet, 3 desktop.

---

### T-04-007

| Campo | Detalle |
|---|---|
| **ID** | T-04-007 |
| **Nombre** | Implementar pgina de detalle de producto (Frontend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-04-005 |
| **Archivos involucrados** | `frontend/src/pages/public/ProductDetail.tsx`, `frontend/src/components/common/ImageGallery.tsx` |

**Descripcion:**  
Pgina de detalle con galera de imagenes (imagen principal + thumbnails), precio (con descuento si aplica), indicador de stock, selector de cantidad, botn agregar al carrito, botn WhatsApp y seccin de compatibilidad.

**Criterios de aceptacin:**
- [ ] Galera muestra la imagen principal y permite navegar con los thumbnails.
- [ ] El precio de promocin se muestra con el precio original tachado.
- [ ] El indicador de stock usa los colores semnticos correctos (verde/amarillo/rojo).
- [ ] El selector de cantidad tiene lmite mximo igual al stock disponible.
- [ ] El botn "Agregar al carrito" est deshabilitado si el stock es 0.
- [ ] El enlace de WhatsApp incluye el nombre y SKU del producto en el mensaje.
- [ ] La seccin de compatibilidad lista las marcas y modelos compatibles.
- [ ] Breadcrumb de navegacin funcional.

---

### T-04-008

| Campo | Detalle |
|---|---|
| **ID** | T-04-008 |
| **Nombre** | Implementar formulario de producto en panel Admin (Frontend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-04-005, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/products/ProductList.tsx`, `frontend/src/pages/admin/products/ProductForm.tsx`, `frontend/src/pages/admin/products/ProductImages.tsx` |

**Descripcion:**  
Listado de productos en admin con bsqueda y filtros. Formulario de creacin/edicin con todos los campos. Gestion de imagenes con drag-and-drop para reordenar y botn de eliminar. Gestion de compatibilidades.

**Criterios de aceptacin:**
- [ ] Lista de productos con columnas: imagen, nombre, SKU, categora, precio, stock, estado.
- [ ] Botones de editar, activar/desactivar y eliminar por producto.
- [ ] El formulario de creacin/edicin valida todos los campos.
- [ ] La subida de imagenes muestra progreso de carga.
- [ ] Las imagenes se pueden reordenar y se puede marcar la principal.
- [ ] El formulario maneja el estado de loading y error.

---

**Resumen Sprint 4:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-04-001 | PrismaProductRepository | 3 | 5h |
| T-04-002 | CloudinaryService + Upload | 2 | 3h |
| T-04-003 | CRUD Use Cases productos | 3 | 5h |
| T-04-004 | Gestion imagenes | 2 | 4h |
| T-04-005 | Controller + Rutas productos | 2 | 3h |
| T-04-006 | Catalogo pblico (FE) | 5 | 10h |
| T-04-007 | Detalle producto (FE) | 4 | 6h |
| T-04-008 | Admin products (FE) | 4 | 8h |
| **TOTAL** | | **25 SP** | **44h** |

---

---

## SPRINT 5  Categorias

**Objetivo:** Implementar la gestion completa de categorias del catalogo.

**Historias del Sprint:** HU-028

**Entregables:** API de categorias, gestion admin de categorias.

**Dependencias:** Sprint 1 completado.

---

### T-05-001

| Campo | Detalle |
|---|---|
| **ID** | T-05-001 |
| **Nombre** | Implementar API completa de categorias (Backend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/ICategoryRepository.ts`, `backend/src/infrastructure/repositories/PrismaCategoryRepository.ts`, `backend/src/application/categories/`, `backend/src/interface/controllers/category.controller.ts`, `backend/src/interface/routes/category.routes.ts` |

**Descripcion:**  
Implementar CRUD completo de categorias con regla de negocio: no se puede eliminar una categora con productos asociados.

**Criterios de aceptacin:**
- [ ] `GET /categories` retorna todas las categorias activas (pblico).
- [ ] `POST /categories` crea categora con slug auto-generado desde el nombre.
- [ ] `PUT /categories/:id` actualiza nombre, descripcin, estado.
- [ ] `DELETE /categories/:id` lanza `BusinessRuleError` si tiene productos.
- [ ] El slug es nico y se genera automticamente (ej: "Radiadores de Agua"  "radiadores-de-agua").
- [ ] Validacin Zod: nombre requerido, mnimo 3 caracteres.

---

### T-05-002

| Campo | Detalle |
|---|---|
| **ID** | T-05-002 |
| **Nombre** | Implementar gestion de categorias en panel Admin (Frontend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-05-001, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/categories/CategoryList.tsx` |

**Descripcion:**  
Pgina de gestion de categorias en el admin: tabla con nombre, slug, productos asociados y estado. Modal para crear/editar. Confirmacin antes de eliminar.

**Criterios de aceptacin:**
- [ ] Tabla con paginacin y bsqueda por nombre.
- [ ] Modal de crear/editar con validacin en tiempo real.
- [ ] Botn eliminar muestra `ConfirmDialog` antes de proceder.
- [ ] Si la eliminacin falla (tiene productos), se muestra el error descriptivo.
- [ ] Toast de xito al crear/editar/eliminar.

---

### T-05-003

| Campo | Detalle |
|---|---|
| **ID** | T-05-003 |
| **Nombre** | Integrar filtro de categorias en el catalogo pblico |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-05-001, T-04-006 |
| **Archivos involucrados** | `frontend/src/pages/public/Catalog.tsx`, `frontend/src/components/common/FilterPanel.tsx` |

**Descripcion:**  
Integrar las categorias disponibles en el panel de filtros del catalogo. Al seleccionar una categora, el catalogo filtra correctamente.

**Criterios de aceptacin:**
- [ ] Las categorias del filtro se cargan dinmicamente desde la API.
- [ ] Solo se muestran categorias con `isActive = true`.
- [ ] Al seleccionar categora, la URL se actualiza con `?categoryId=xxx`.
- [ ] El filtro es compatible con otros filtros simultneos.

---

### T-05-004

| Campo | Detalle |
|---|---|
| **ID** | T-05-004 |
| **Nombre** | Mostrar categorias destacadas en la pgina de Inicio |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-05-001, T-01-002 |
| **Archivos involucrados** | `frontend/src/pages/public/Home.tsx` |

**Descripcion:**  
Implementar la pgina de inicio con seccin de categorias destacadas y productos destacados (los 8 ms recientes o de mayor stock).

**Criterios de aceptacin:**
- [ ] La pgina de inicio muestra las primeras 6 categorias activas como tarjetas.
- [ ] Al hacer clic en una categora, redirige al catalogo con el filtro aplicado.
- [ ] Seccin de productos destacados con grid de 4 productos.
- [ ] El botn de WhatsApp flotante es visible en toda la pgina.
- [ ] La pgina carga en < 3 segundos.

---

**Resumen Sprint 5:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-05-001 | API Categorias (BE) | 3 | 4h |
| T-05-002 | Admin Categorias (FE) | 3 | 4h |
| T-05-003 | Filtro categorias en catalogo | 2 | 2h |
| T-05-004 | Pgina de Inicio | 3 | 3h |
| **TOTAL** | | **11 SP** | **13h** |

---

## SPRINT 6  Marcas

**Objetivo:** Implementar la gestion de marcas de vehculos y modelos asociados.

**Historias del Sprint:** HU-029

**Entregables:** API de marcas y modelos, gestion admin, filtros en catalogo.

**Dependencias:** Sprint 1 completado.

---

### T-06-001

| Campo | Detalle |
|---|---|
| **ID** | T-06-001 |
| **Nombre** | Implementar API completa de marcas y modelos (Backend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/IBrandRepository.ts`, `backend/src/infrastructure/repositories/PrismaBrandRepository.ts`, `backend/src/application/brands/`, `backend/src/interface/controllers/brand.controller.ts`, `backend/src/interface/routes/brand.routes.ts` |

**Descripcion:**  
Implementar CRUD de marcas con sus modelos de vehculos. Los modelos son entidades anidadas de la marca.

**Criterios de aceptacin:**
- [ ] `GET /brands` retorna marcas activas con conteo de modelos (pblico).
- [ ] `GET /brands/:id/models` retorna los modelos de una marca (pblico).
- [ ] `POST /brands` crea marca (admin).
- [ ] `POST /brands/:id/models` agrega modelo a una marca.
- [ ] `DELETE /brands/:id` lanza error si tiene modelos o productos asociados.
- [ ] `DELETE /brands/:id/models/:modelId` elimina modelo si no tiene compatibilidades.

---

### T-06-002

| Campo | Detalle |
|---|---|
| **ID** | T-06-002 |
| **Nombre** | Implementar gestion de marcas y modelos en panel Admin (Frontend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-06-001, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/brands/BrandList.tsx` |

**Descripcion:**  
Pgina de gestion de marcas en admin: tabla de marcas con sus modelos expandibles. CRUD de marcas y modelos.

**Criterios de aceptacin:**
- [ ] Tabla de marcas con nombre, logo y conteo de modelos.
- [ ] Fila expandible que muestra los modelos de cada marca.
- [ ] Modal para crear/editar marca.
- [ ] Modal para agregar modelo a una marca.
- [ ] Botones eliminar con confirmacin.

---

### T-06-003

| Campo | Detalle |
|---|---|
| **ID** | T-06-003 |
| **Nombre** | Integrar filtros de marca y modelo en el catalogo |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-06-001, T-04-006 |
| **Archivos involucrados** | `frontend/src/components/common/FilterPanel.tsx` |

**Descripcion:**  
Aadir filtros de marca y modelo al panel de filtros del catalogo. Los modelos deben filtrarse dinmicamente segn la marca seleccionada.

**Criterios de aceptacin:**
- [ ] Al seleccionar una marca, el selector de modelo carga los modelos de esa marca.
- [ ] Si se cambia la marca, el modelo seleccionado se limpia.
- [ ] Los filtros marca + modelo son combinables con el filtro de categora.
- [ ] Los filtros se sincronizan con los query params de la URL.

---

### T-06-004

| Campo | Detalle |
|---|---|
| **ID** | T-06-004 |
| **Nombre** | Implementar gestion de compatibilidades de producto |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-06-001, T-04-005 |
| **Archivos involucrados** | `backend/src/application/products/ManageCompatibilitiesUseCase.ts` (ya referenciado en rutas), `frontend/src/pages/admin/products/ProductForm.tsx` |

**Descripcion:**  
Implementar la gestion de compatibilidades en el formulario de producto del admin. Permite asociar un producto con mltiples marcas y modelos.

**Criterios de aceptacin:**
- [ ] En el formulario de producto, seccin "Compatibilidades" permite agregar/eliminar entradas.
- [ ] Cada entrada de compatibilidad selecciona marca y opcionalmente modelo.
- [ ] Las compatibilidades se guardan correctamente en la tabla `compatibilities`.
- [ ] En la pgina de detalle del producto, se listan las compatibilidades.

---

**Resumen Sprint 6:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-06-001 | API Marcas y Modelos (BE) | 3 | 5h |
| T-06-002 | Admin Marcas (FE) | 4 | 6h |
| T-06-003 | Filtros marca/modelo en catalogo | 3 | 3h |
| T-06-004 | Compatibilidades producto | 3 | 4h |
| **TOTAL** | | **13 SP** | **18h** |

---

---

## SPRINT 7  Inventario

**Objetivo:** Implementar el mdulo de control de inventario: visualizacin de stock, ajustes manuales con auditora, alertas de stock crtico.

**Historias del Sprint:** HU-030, HU-031

**Entregables:** API de inventario, panel admin de inventario con historial.

**Dependencias:** Sprint 4 completado (productos).

---

### T-07-001

| Campo | Detalle |
|---|---|
| **ID** | T-07-001 |
| **Nombre** | Implementar repositorio de inventario (PrismaInventoryRepository) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/IInventoryRepository.ts`, `backend/src/infrastructure/repositories/PrismaInventoryRepository.ts` |

**Descripcion:**  
Implementar el repositorio de inventario: `getInventoryList`, `getMovementsByProduct`, `getAllMovements`, `createMovement`, `getCriticalStockProducts`.

**Criterios de aceptacin:**
- [ ] `getInventoryList` retorna todos los productos con su stock actual, `minStock` y flag `isCritical`.
- [ ] `getCriticalStockProducts` retorna productos donde `stock <= minStock`.
- [ ] `getAllMovements` soporta paginacin y filtro por `productId`.
- [ ] `createMovement` inserta en `inventory_movements` y no actualiza el stock directamente (eso lo hace el use case con transaccin).

---

### T-07-002

| Campo | Detalle |
|---|---|
| **ID** | T-07-002 |
| **Nombre** | Implementar casos de uso de inventario |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-07-001 |
| **Archivos involucrados** | `backend/src/application/inventory/GetInventoryUseCase.ts`, `backend/src/application/inventory/AdjustStockUseCase.ts` |

**Descripcion:**  
`AdjustStockUseCase`: recibe `productId`, `quantity`, `type` (IN/OUT/ADJUSTMENT), `reason`. Actualiza el stock del producto y registra el movimiento en una transaccin atmica. Valida que el stock no quede negativo.

**Criterios de aceptacin:**
- [ ] El ajuste de stock y el registro del movimiento ocurren en la misma transaccin de Prisma.
- [ ] Si el ajuste resulta en stock negativo, lanza `BusinessRuleError`.
- [ ] El movimiento registra: quien lo hizo (`userId`), cundo, tipo, cantidad y motivo.
- [ ] El motivo es obligatorio para ajustes manuales.
- [ ] `GetInventoryUseCase` retorna los productos ordenados por `isCritical desc, name asc`.

---

### T-07-003

| Campo | Detalle |
|---|---|
| **ID** | T-07-003 |
| **Nombre** | Implementar API de inventario (Controller + Rutas) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-07-002 |
| **Archivos involucrados** | `backend/src/interface/controllers/inventory.controller.ts`, `backend/src/interface/routes/inventory.routes.ts` |

**Descripcion:**  
Implementar los endpoints de inventario definidos en `design.md`. Todos requieren autenticacion de ADMIN+.

**Criterios de aceptacin:**
- [ ] `GET /inventory` retorna lista paginada con niveles de stock y alertas.
- [ ] `GET /inventory/alerts` retorna solo productos con stock crtico.
- [ ] `GET /inventory/movements` retorna historial paginado.
- [ ] `POST /inventory/adjust` aplica el ajuste y retorna el producto actualizado.
- [ ] Todos los endpoints requieren rol ADMIN o SUPER_ADMIN.

---

### T-07-004

| Campo | Detalle |
|---|---|
| **ID** | T-07-004 |
| **Nombre** | Implementar panel de inventario en Admin (Frontend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-07-003, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/inventory/InventoryList.tsx`, `frontend/src/pages/admin/inventory/InventoryMovements.tsx` |

**Descripcion:**  
Dos pginas en admin: (1) Lista de inventario con indicadores visuales de stock crtico y formulario de ajuste modal. (2) Historial de movimientos con filtros.

**Criterios de aceptacin:**
- [ ] Tabla de inventario con columnas: producto, SKU, stock actual, stock mnimo, estado.
- [ ] Filas con stock crtico se resaltan visualmente (fondo rojo/naranja).
- [ ] Botn "Ajustar Stock" abre modal con campos: tipo (Entrada/Salida/Ajuste), cantidad, motivo.
- [ ] El modal valida que la cantidad sea positiva y el motivo no est vaco.
- [ ] Historial de movimientos con columnas: fecha, producto, tipo, cantidad, motivo, usuario.
- [ ] Filtro de historial por producto y tipo de movimiento.

---

### T-07-005

| Campo | Detalle |
|---|---|
| **ID** | T-07-005 |
| **Nombre** | Integrar descuento automtico de stock en flujo de pedidos |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-07-002 |
| **Archivos involucrados** | `backend/src/application/orders/CreateOrderUseCase.ts` (referenciado en sprint 9) |

**Descripcion:**  
Preparar la lgica de descuento/reposicin de stock para ser consumida por el mdulo de pedidos. El `AdjustStockUseCase` debe ser invocado dentro de la transaccin de creacin/cancelacin de pedido.

**Criterios de aceptacin:**
- [ ] El `AdjustStockUseCase` es exportado e inyectable en otros use cases.
- [ ] La transaccin de Prisma soporta descuento de stock + creacin de pedido en una sola operacin.
- [ ] El movimiento de inventario referencia el `orderId` cuando proviene de un pedido.

---

**Resumen Sprint 7:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-07-001 | PrismaInventoryRepository | 2 | 3h |
| T-07-002 | Inventory Use Cases | 3 | 4h |
| T-07-003 | Inventory API (BE) | 2 | 3h |
| T-07-004 | Admin Inventario (FE) | 5 | 8h |
| T-07-005 | Integracin con pedidos | 3 | 3h |
| **TOTAL** | | **15 SP** | **21h** |

---

## SPRINT 8  Carrito

**Objetivo:** Implementar el carrito de compras persistente con gestion completa de tems.

**Historias del Sprint:** HU-015, HU-016, HU-017, HU-018

**Entregables:** API de carrito, componentes de carrito en el frontend, CartDrawer lateral.

**Dependencias:** Sprints 2, 4 completados.

---

### T-08-001

| Campo | Detalle |
|---|---|
| **ID** | T-08-001 |
| **Nombre** | Implementar repositorio de carrito (PrismaCartRepository) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/ICartRepository.ts`, `backend/src/infrastructure/repositories/PrismaCartRepository.ts` |

**Descripcion:**  
Repositorio del carrito: `findByUserId` (con items y datos del producto), `upsert` (crear o retornar el carrito del usuario), `addItem`, `updateItemQuantity`, `removeItem`, `clear`.

**Criterios de aceptacin:**
- [ ] `findByUserId` incluye los productos de cada tem (nombre, imagen, precio, stock actual).
- [ ] `addItem` usa `upsert` para no duplicar tems del mismo producto.
- [ ] `clear` elimina todos los tems pero no el carrito.
- [ ] El carrito se crea automticamente al agregar el primer tem.

---

### T-08-002

| Campo | Detalle |
|---|---|
| **ID** | T-08-002 |
| **Nombre** | Implementar casos de uso del carrito |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-08-001, T-04-001 |
| **Archivos involucrados** | `backend/src/application/cart/AddToCartUseCase.ts`, `backend/src/application/cart/UpdateCartItemUseCase.ts`, `backend/src/application/cart/RemoveFromCartUseCase.ts`, `backend/src/application/cart/GetCartUseCase.ts` |

**Descripcion:**  
Implementar los casos de uso del carrito con validacin de stock en tiempo real.

**Criterios de aceptacin:**
- [ ] `AddToCartUseCase` valida que la cantidad no supere el stock disponible del producto.
- [ ] `AddToCartUseCase` si el producto ya existe en el carrito, suma la cantidad (validando stock total).
- [ ] `UpdateCartItemUseCase` valida stock antes de actualizar.
- [ ] `GetCartUseCase` calcula el total del carrito sumando `quantity * unitPrice` de cada tem.
- [ ] El `unitPrice` del tem se guarda al momento de agregar (precio congelado).

---

### T-08-003

| Campo | Detalle |
|---|---|
| **ID** | T-08-003 |
| **Nombre** | Implementar API del carrito (Controller + Rutas) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-08-002 |
| **Archivos involucrados** | `backend/src/interface/controllers/cart.controller.ts`, `backend/src/interface/routes/cart.routes.ts` |

**Descripcion:**  
Implementar los endpoints del carrito. Todos requieren autenticacion.

**Criterios de aceptacin:**
- [ ] `GET /cart` retorna el carrito con tems, precios y total.
- [ ] `POST /cart/items` agrega tem, retorna carrito actualizado.
- [ ] `PUT /cart/items/:productId` actualiza cantidad, valida stock.
- [ ] `DELETE /cart/items/:productId` elimina el tem.
- [ ] `DELETE /cart` vaca el carrito.
- [ ] Todos requieren token JWT vlido (rol CUSTOMER o superior).

---

### T-08-004

| Campo | Detalle |
|---|---|
| **ID** | T-08-004 |
| **Nombre** | Implementar carrito en el Frontend (CartContext + CartDrawer + CartPage) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 10h |
| **Dependencias** | T-08-003, T-01-002 |
| **Archivos involucrados** | `frontend/src/store/CartContext.tsx`, `frontend/src/components/layouts/CartDrawer.tsx`, `frontend/src/pages/cart/Cart.tsx`, `frontend/src/services/cart.service.ts` |

**Descripcion:**  
Implementar el estado global del carrito con `CartContext`. Drawer lateral con el resumen del carrito accesible desde cualquier pgina. Pgina completa del carrito con gestion de cantidades.

**Criterios de aceptacin:**
- [ ] El cono del carrito en el navbar muestra el nmero de tems.
- [ ] Al agregar un producto, el `CartDrawer` se abre automticamente.
- [ ] El `CartDrawer` muestra tems, cantidades, subtotales y total.
- [ ] En la pgina `/cart`, se puede modificar cantidades y eliminar tems.
- [ ] La modificacin de cantidad tiene botones +/- y valida que no supere el stock.
- [ ] Botn "Vaciar carrito" con confirmacin.
- [ ] Botn "Proceder al pedido" redirige a `/checkout` (que se implementa en sprint 9).
- [ ] Si el usuario no est autenticado, el botn "Proceder" redirige a login.
- [ ] El estado del carrito se sincroniza con el servidor al hacer login.
- [ ] Al hacer login, los tems del carrito de sesion (localStorage) se fusionan con el carrito persistente del usuario: si el mismo producto existe en ambos, se suman las cantidades (respetando el stock disponible).

---

### T-08-005

| Campo | Detalle |
|---|---|
| **ID** | T-08-005 |
| **Nombre** | Implementar botn de WhatsApp flotante y por producto |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-002 |
| **Archivos involucrados** | `frontend/src/components/common/WhatsAppButton.tsx`, `frontend/src/components/layouts/PublicLayout.tsx` |

**Descripcion:**  
Implementar el botn flotante de WhatsApp que aparece en todas las pginas pblicas. Implementar tambin el botn contextual en la pgina de detalle del producto.

**Criterios de aceptacin:**
- [ ] Botn flotante visible en todo el sitio pblico (posicin fixed bottom-right).
- [ ] El nmero de WhatsApp se lee de la variable de entorno `VITE_WHATSAPP_NUMBER`.
- [ ] El mensaje del botn flotante es genrico: "Hola, necesito informacin sobre sus productos".
- [ ] El mensaje del botn en detalle de producto incluye: nombre del producto y SKU.
- [ ] El botn abre WhatsApp en nueva pestaa.

---

**Resumen Sprint 8:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-08-001 | PrismaCartRepository | 2 | 3h |
| T-08-002 | Cart Use Cases | 3 | 4h |
| T-08-003 | Cart API (BE) | 2 | 3h |
| T-08-004 | Cart Frontend | 5 | 10h |
| T-08-005 | WhatsApp Button | 2 | 2h |
| **TOTAL** | | **17 SP** | **22h** |

---

---

## SPRINT 9  Pedidos

**Objetivo:** Implementar el flujo completo de pedidos: checkout, historial del cliente, gestion admin de pedidos con cambio de estado.

**Historias del Sprint:** HU-019, HU-020, HU-021, HU-022, HU-032

**Entregables:** API de pedidos completa, flujo de checkout, historial de pedidos, panel admin de pedidos.

**Dependencias:** Sprints 7 (inventario) y 8 (carrito) completados.

---

### T-09-001

| Campo | Detalle |
|---|---|
| **ID** | T-09-001 |
| **Nombre** | Implementar repositorio de pedidos (PrismaOrderRepository) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/src/domain/repositories/IOrderRepository.ts`, `backend/src/infrastructure/repositories/PrismaOrderRepository.ts` |

**Descripcion:**  
Repositorio de pedidos con: `create`, `findById`, `findByUserId`, `findAll` (admin con filtros), `updateStatus`, `generateOrderNumber`.

**Criterios de aceptacin:**
- [ ] `generateOrderNumber` genera nmero secuencial con formato `RH-YYYY-NNNN` (ej: RH-2026-0001).
- [ ] El nmero es nico; si hay colisin (raro), reintenta.
- [ ] `findAll` soporta filtros: `status`, `userId`, `dateFrom`, `dateTo` con paginacin.
- [ ] `findById` incluye: tems con datos del producto, datos del usuario, historial de estados.
- [ ] `create` usa una transaccin Prisma que incluye creacin de tems y descuento de stock.

---

### T-09-002

| Campo | Detalle |
|---|---|
| **ID** | T-09-002 |
| **Nombre** | Implementar CreateOrderUseCase (con transaccin atmica) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-09-001, T-08-001, T-07-002 |
| **Archivos involucrados** | `backend/src/application/orders/CreateOrderUseCase.ts` |

**Descripcion:**  
Caso de uso ms crtico del sistema. En una sola transaccin de Prisma: (1) obtener el carrito con tems, (2) validar stock de cada tem, (3) crear el pedido con nmero nico, (4) crear los `order_items` con precios congelados, (5) decrementar stock de cada producto, (6) registrar movimientos de inventario, (7) vaciar el carrito.

**Criterios de aceptacin:**
- [ ] Si cualquier validacin de stock falla, toda la transaccin se revierte.
- [ ] El stock se descuenta atomicamente (usando `$transaction` de Prisma).
- [ ] Cada descuento de stock genera un `InventoryMovement` de tipo `OUT` con referencia al `orderId`.
- [ ] El carrito queda vaco despus del pedido exitoso.
- [ ] El sistema enva email de confirmacin al cliente con nmero de pedido, tems y total (usando `EmailService`).
- [ ] El nmero de pedido se genera antes de la transaccin y se reintenta si hay colisin.
- [ ] Se valida que el carrito tenga al menos un tem.
- [ ] Se valida que se haya proporcionado una direccin de envo.

---

### T-09-003

| Campo | Detalle |
|---|---|
| **ID** | T-09-003 |
| **Nombre** | Implementar UpdateOrderStatusUseCase y CancelOrderUseCase |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-09-001, T-07-002 |
| **Archivos involucrados** | `backend/src/application/orders/UpdateOrderStatusUseCase.ts`, `backend/src/application/orders/CancelOrderUseCase.ts` |

**Descripcion:**  
`UpdateOrderStatusUseCase`: el admin cambia el estado siguiendo la mquina de estados vlida. `CancelOrderUseCase`: cliente o admin cancela un pedido en PENDING/CONFIRMED, reponiendo el stock automticamente.

**Criterios de aceptacin:**
- [ ] Solo se permiten transiciones de estado vlidas (PENDINGCONFIRMED, CONFIRMEDPROCESSING, etc.).
- [ ] Intentar una transicin invlida lanza `BusinessRuleError` con los estados permitidos.
- [ ] Al cancelar, el stock se repone en una transaccin y se registra movimiento de tipo `IN`.
- [ ] Un pedido en SHIPPED o DELIVERED no puede cancelarse.
- [ ] El cliente solo puede cancelar sus propios pedidos.

---

### T-09-004

| Campo | Detalle |
|---|---|
| **ID** | T-09-004 |
| **Nombre** | Implementar API de pedidos (Controller + Rutas) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-09-002, T-09-003 |
| **Archivos involucrados** | `backend/src/interface/controllers/order.controller.ts`, `backend/src/interface/routes/order.routes.ts`, `backend/src/interface/validators/order.schemas.ts` |

**Descripcion:**  
Implementar todos los endpoints de pedidos con la separacin correcta entre rutas del cliente (`/my`) y del admin.

**Criterios de aceptacin:**
- [ ] `POST /orders` crea el pedido (requiere `shippingAddress`).
- [ ] `GET /orders/my` retorna solo los pedidos del usuario autenticado.
- [ ] `PATCH /orders/my/:id/cancel` solo cancela si el pedido pertenece al usuario.
- [ ] `GET /orders` requiere ADMIN+ y retorna todos los pedidos con filtros.
- [ ] `PATCH /orders/:id/status` requiere ADMIN+ y valida la transicin.

---

### T-09-005

| Campo | Detalle |
|---|---|
| **ID** | T-09-005 |
| **Nombre** | Implementar flujo de Checkout en el Frontend |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-09-004, T-08-004 |
| **Archivos involucrados** | `frontend/src/pages/cart/Checkout.tsx` (o integrado en Cart.tsx), `frontend/src/services/order.service.ts` |

**Descripcion:**  
Flujo de checkout: formulario de direccin de envo, resumen del pedido, confirmacin. Pgina de confirmacin exitosa con nmero de pedido.

**Criterios de aceptacin:**
- [ ] Flujo en mximo 2 pasos: (1) Carrito  (2) Direccin + Confirmacin.
- [ ] El campo de direccin de envo es requerido.
- [ ] Se muestra el resumen completo: tems, cantidades, precios y total.
- [ ] Al confirmar, se muestra indicador de carga.
- [ ] En caso de xito, redirige a `/account/orders/:id` con mensaje de xito.
- [ ] En caso de error de stock, se muestra el mensaje del servidor y el carrito se actualiza.

---

### T-09-006

| Campo | Detalle |
|---|---|
| **ID** | T-09-006 |
| **Nombre** | Implementar historial y detalle de pedidos del cliente (Frontend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-09-004 |
| **Archivos involucrados** | `frontend/src/pages/account/Orders.tsx`, `frontend/src/pages/account/OrderDetail.tsx` |

**Descripcion:**  
Pgina de historial de pedidos del cliente con listado y badges de estado. Pgina de detalle con todos los tems y opcin de cancelar.

**Criterios de aceptacin:**
- [ ] Lista de pedidos con: nmero, fecha, total, estado (badge con color).
- [ ] Detalle muestra: tems con imagen y precio, direccin de envo, notas, estado.
- [ ] Botn "Cancelar pedido" visible solo si el estado es PENDING.
- [ ] El botn de cancelar muestra `ConfirmDialog` antes de proceder.
- [ ] El estado del pedido usa colores semnticos (amarillo=pendiente, verde=entregado, rojo=cancelado).

---

### T-09-007

| Campo | Detalle |
|---|---|
| **ID** | T-09-007 |
| **Nombre** | Implementar gestion de pedidos en panel Admin (Frontend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-09-004, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/orders/OrderList.tsx`, `frontend/src/pages/admin/orders/OrderDetail.tsx` |

**Descripcion:**  
Pgina de gestion de pedidos en admin: tabla con todos los pedidos, filtros por estado y fecha. Pgina de detalle con informacin completa del cliente y botones de cambio de estado.

**Criterios de aceptacin:**
- [ ] Tabla con columnas: nmero de pedido, cliente, total, estado, fecha.
- [ ] Filtros funcionales por estado y rango de fechas.
- [ ] Badge de estado con colores semnticos.
- [ ] En el detalle, el selector de estado solo muestra las transiciones vlidas.
- [ ] Confirmacin antes de cambiar estado.
- [ ] Historial de cambios de estado visible en el detalle.

---

**Resumen Sprint 9:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-09-001 | PrismaOrderRepository | 3 | 4h |
| T-09-002 | CreateOrderUseCase | 5 | 6h |
| T-09-003 | UpdateStatus + Cancel | 3 | 4h |
| T-09-004 | Orders API (BE) | 2 | 3h |
| T-09-005 | Checkout (FE) | 5 | 8h |
| T-09-006 | Historial pedidos cliente (FE) | 3 | 5h |
| T-09-007 | Admin pedidos (FE) | 4 | 6h |
| **TOTAL** | | **25 SP** | **36h** |

---

## SPRINT 10  Cotizaciones

**Objetivo:** Implementar el sistema de cotizaciones: solicitud del cliente, respuesta del administrador.

**Historias del Sprint:** HU-023, HU-024, HU-033

**Entregables:** API de cotizaciones, flujo cliente y admin.

**Dependencias:** Sprints 2, 4 completados.

---

### T-10-001

| Campo | Detalle |
|---|---|
| **ID** | T-10-001 |
| **Nombre** | Implementar API completa de cotizaciones (Backend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-01-004, T-02-009 |
| **Archivos involucrados** | `backend/src/domain/repositories/IQuoteRepository.ts`, `backend/src/infrastructure/repositories/PrismaQuoteRepository.ts`, `backend/src/application/quotes/`, `backend/src/interface/controllers/quote.controller.ts`, `backend/src/interface/routes/quote.routes.ts` |

**Descripcion:**  
Implementar repositorio, use cases y endpoints de cotizaciones. Use cases: `CreateQuoteUseCase`, `GetQuotesByUserUseCase`, `GetAllQuotesUseCase`, `RespondQuoteUseCase`, `ApproveQuoteUseCase`, `RejectQuoteUseCase`.

**Criterios de aceptacin:**
- [ ] `POST /quotes` crea cotizacin con tems (productId opcional, productName requerido).
- [ ] `GET /quotes/my` retorna cotizaciones del usuario autenticado.
- [ ] `GET /quotes` (admin) retorna todas las cotizaciones con filtros por estado.
- [ ] `PATCH /quotes/:id/respond` registra el precio y notas de respuesta, cambia estado a REVIEWED.
- [ ] `PATCH /quotes/:id/approve` cambia estado a APPROVED, establece `expiresAt = now + 7 das`.
- [ ] `PATCH /quotes/:id/reject` cambia estado a REJECTED con motivo.
- [ ] El `respondedById` y `respondedAt` se registran correctamente.

---

### T-10-002

| Campo | Detalle |
|---|---|
| **ID** | T-10-002 |
| **Nombre** | Implementar flujo de cotizaciones en el Frontend del cliente |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-10-001 |
| **Archivos involucrados** | `frontend/src/pages/account/Quotes.tsx`, `frontend/src/pages/account/QuoteDetail.tsx` |

**Descripcion:**  
Formulario de solicitud de cotizacin accesible desde la pgina de detalle del producto y desde el men de cuenta. Historial de cotizaciones con estado y respuesta.

**Criterios de aceptacin:**
- [ ] Formulario de cotizacin con campos: lista de tems (producto + cantidad), mensaje.
- [ ] Desde la pgina de producto, el botn "Cotizar" pre-llena el producto.
- [ ] Historial muestra: fecha, estado con badge, precio de respuesta (si existe).
- [ ] El detalle de cotizacin muestra la respuesta completa del admin.
- [ ] La fecha de expiracin se muestra si la cotizacin est APPROVED.

---

### T-10-003

| Campo | Detalle |
|---|---|
| **ID** | T-10-003 |
| **Nombre** | Implementar gestion de cotizaciones en panel Admin (Frontend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-10-001, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/quotes/QuoteList.tsx`, `frontend/src/pages/admin/quotes/QuoteDetail.tsx` |

**Descripcion:**  
Listado de cotizaciones pendientes en admin. Formulario de respuesta con precio y notas. Botones de aprobar/rechazar.

**Criterios de aceptacin:**
- [ ] Tabla de cotizaciones con: cliente, fecha, estado, acciones.
- [ ] Cotizaciones PENDING se resaltan visualmente.
- [ ] En el detalle, formulario de respuesta con campo de precio y notas.
- [ ] Botones "Aprobar" y "Rechazar" con confirmacin.
- [ ] Al aprobar, se muestra la fecha de expiracin calculada.

---

### T-10-004

| Campo | Detalle |
|---|---|
| **ID** | T-10-004 |
| **Nombre** | Implementar gestion de promociones (Backend + Frontend Admin) |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-04-003 |
| **Archivos involucrados** | `backend/src/application/promotions/`, `backend/src/interface/routes/promotion.routes.ts`, `frontend/src/pages/admin/promotions/PromotionList.tsx` |

**Descripcion:**  
CRUD de promociones: crear una promocin para un producto con precio especial y fechas de vigencia. La API de productos ya aplica el precio de promocin si est vigente.

**Criterios de aceptacin:**
- [ ] `POST /promotions` crea promocin validando que `discountedPrice < price`.
- [ ] `GET /promotions` retorna promociones vigentes (pblico).
- [ ] El precio de promocin se aplica automticamente en el catalogo si la promocin est activa y dentro del rango de fechas.
- [ ] En el admin, tabla de promociones con estado (activa/expirada/prxima).
- [ ] Formulario de crear/editar con campos: producto, precio con descuento, fecha inicio, fecha fin.

---

### T-10-005

| Campo | Detalle |
|---|---|
| **ID** | T-10-005 |
| **Nombre** | Implementar layout pblico con Navbar y Footer |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-01-002 |
| **Archivos involucrados** | `frontend/src/components/layouts/PublicLayout.tsx`, `frontend/src/components/layouts/Navbar.tsx`, `frontend/src/components/layouts/Footer.tsx` |

**Descripcion:**  
Implementar el layout completo para las pginas pblicas: Navbar con logo, men de categorias, buscador rpido, cono de carrito con contador y men de usuario. Footer con informacin de contacto y redes. Botn flotante de WhatsApp.

**Criterios de aceptacin:**
- [ ] Navbar responsive con men hamburguesa en mvil.
- [ ] El buscador del navbar redirige al catalogo con el trmino de bsqueda.
- [ ] El contador del carrito se actualiza en tiempo real.
- [ ] Si el usuario est autenticado, muestra su nombre y men de cuenta; si no, botones login/registro.
- [ ] Footer con informacin de contacto y links a categorias.

---

**Resumen Sprint 10:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-10-001 | API Cotizaciones (BE) | 5 | 8h |
| T-10-002 | Cotizaciones cliente (FE) | 4 | 6h |
| T-10-003 | Admin cotizaciones (FE) | 4 | 6h |
| T-10-004 | Promociones (BE + FE) | 3 | 5h |
| T-10-005 | Layout pblico | 3 | 4h |
| **TOTAL** | | **19 SP** | **29h** |

---

---

## SPRINT 11  Dashboard

**Objetivo:** Implementar el panel de control administrativo con KPIs, grficos de ventas y alertas de inventario.

**Historias del Sprint:** HU-035, HU-036

**Entregables:** API de reportes/dashboard, pgina de dashboard completa con grficos.

**Dependencias:** Sprints 4-10 completados (necesita datos de todos los mdulos).

---

### T-11-001

| Campo | Detalle |
|---|---|
| **ID** | T-11-001 |
| **Nombre** | Implementar API de Dashboard (KPIs) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-09-001, T-07-001 |
| **Archivos involucrados** | `backend/src/application/reports/GetDashboardKPIsUseCase.ts`, `backend/src/interface/controllers/report.controller.ts`, `backend/src/interface/routes/report.routes.ts` |

**Descripcion:**  
Implementar el endpoint `GET /reports/dashboard` que retorna en una sola llamada: ventas del da, ventas del mes, pedidos por estado, productos con stock crtico, y comparativa con el perodo anterior.

**Criterios de aceptacin:**
- [ ] `totalSalesToday`: suma de `totalAmount` de pedidos con estado DELIVERED del da actual.
- [ ] `totalSalesMonth`: suma del mes actual.
- [ ] `pendingOrders`: count de pedidos en PENDING.
- [ ] `criticalStockProducts`: lista de productos con `stock <= minStock`.
- [ ] `newCustomersThisMonth`: count de usuarios con rol CUSTOMER creados este mes.
- [ ] El endpoint responde en < 500ms (optimizar con queries eficientes).

---

### T-11-002

| Campo | Detalle |
|---|---|
| **ID** | T-11-002 |
| **Nombre** | Implementar API de ventas por perodo |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-09-001 |
| **Archivos involucrados** | `backend/src/application/reports/GetSalesReportUseCase.ts` |

**Descripcion:**  
Endpoint `GET /reports/sales` que retorna ventas agrupadas por perodo (da, semana, mes). Los datos se utilizarn para los grficos del dashboard.

**Criterios de aceptacin:**
- [ ] Soporta `?period=day` (ltimas 24 horas por hora), `?period=week` (ltimos 7 das), `?period=month` (ltimos 30 das), `?period=year` (ltimos 12 meses).
- [ ] Retorna un array de `{ label: string, total: number, count: number }`.
- [ ] Solo cuenta pedidos en estado DELIVERED o CONFIRMED.
- [ ] Soporta filtros `dateFrom` y `dateTo` para perodos personalizados.

---

### T-11-003

| Campo | Detalle |
|---|---|
| **ID** | T-11-003 |
| **Nombre** | Implementar API de top productos vendidos |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-09-001 |
| **Archivos involucrados** | `backend/src/application/reports/GetTopProductsUseCase.ts` |

**Descripcion:**  
Endpoint `GET /reports/top-products` que retorna los 10 productos ms vendidos por cantidad de unidades.

**Criterios de aceptacin:**
- [ ] Retorna los 10 productos con ms unidades vendidas (sum de `quantity` en `order_items`).
- [ ] Solo considera pedidos en estado DELIVERED.
- [ ] Retorna: `productId`, `productName`, `sku`, `totalUnits`, `totalRevenue`.
- [ ] Soporta filtro de perodo (`dateFrom`, `dateTo`).

---

### T-11-004

| Campo | Detalle |
|---|---|
| **ID** | T-11-004 |
| **Nombre** | Implementar pgina de Dashboard en el Frontend Admin |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 10h |
| **Dependencias** | T-11-001, T-11-002, T-11-003, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/Dashboard.tsx` |

**Descripcion:**  
Pgina de dashboard con tarjetas de KPIs, grfico de ventas por perodo (usando Recharts o Chart.js), lista de stock crtico y ltimos pedidos. Selector de perodo para el grfico.

**Criterios de aceptacin:**
- [ ] 4 tarjetas KPI: Ventas del da, Pedidos pendientes, Stock crtico, Ingresos del mes.
- [ ] Grfico de linea/barras de ventas con selector de perodo (Da/Semana/Mes/Ao).
- [ ] Lista de los 5 ltimos pedidos con estado y total.
- [ ] Lista de productos con stock crtico con indicador de urgencia.
- [ ] Los datos se refrescan al cambiar el perodo del grfico.
- [ ] Skeleton loaders mientras se cargan los datos.
- [ ] Diseo responsive.

---

### T-11-005

| Campo | Detalle |
|---|---|
| **ID** | T-11-005 |
| **Nombre** | Implementar componentes UI reutilizables (librera de componentes) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-01-002 |
| **Archivos involucrados** | `frontend/src/components/ui/` |

**Descripcion:**  
Implementar los componentes UI base que sern usados en toda la aplicacin: `Button`, `Input`, `Select`, `Textarea`, `Badge`, `Spinner`, `Modal`, `Toast`, `Table`, `Pagination`, `ConfirmDialog`, `EmptyState`, `FormField`.

**Criterios de aceptacin:**
- [ ] Todos los componentes usan las clases de Tailwind definidas en la paleta de colores del design.md.
- [ ] `Button` tiene variantes: `primary`, `secondary`, `outline`, `danger` y estados `loading`, `disabled`.
- [ ] `Badge` tiene variantes de color: `success`, `warning`, `error`, `info`, `default`.
- [ ] `Modal` es accesible: trampa de foco, cerrar con Escape, overlay clickeable.
- [ ] `Toast` soporta variantes y auto-desaparece despus de 4 segundos.
- [ ] `Table` es responsive (scroll horizontal en mvil).
- [ ] Todos los componentes tienen props con tipos TypeScript explcitos.

---

### T-11-006

| Campo | Detalle |
|---|---|
| **ID** | T-11-006 |
| **Nombre** | Implementar utilidades de formateo (precios, fechas, estados) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-002 |
| **Archivos involucrados** | `frontend/src/utils/formatters.ts`, `frontend/src/utils/constants.ts` |

**Descripcion:**  
Implementar funciones de formateo reutilizables: precios en soles peruanos (S/ 120.00), fechas en formato peruano (10/07/2026), traduccin de estados de pedido/cotizacin al espaol, mapeo de estados a colores de badge.

**Criterios de aceptacin:**
- [ ] `formatPrice(amount)` retorna `"S/ 120.00"` con separador de miles.
- [ ] `formatDate(date)` retorna `"10/07/2026 14:30"`.
- [ ] `formatRelativeDate(date)` retorna `"Hace 2 das"`.
- [ ] `getOrderStatusLabel(status)` retorna etiqueta en espaol (PENDING  "Pendiente").
- [ ] `getOrderStatusColor(status)` retorna el color de badge correspondiente.
- [ ] Constantes de la app centralizadas (WHATSAPP_NUMBER, ORDER_STATUSES, etc.).

---

**Resumen Sprint 11:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-11-001 | API Dashboard KPIs | 4 | 6h |
| T-11-002 | API ventas por perodo | 3 | 4h |
| T-11-003 | API top productos | 2 | 2h |
| T-11-004 | Dashboard (FE) | 5 | 10h |
| T-11-005 | Componentes UI | 5 | 8h |
| T-11-006 | Utilidades formateo | 2 | 2h |
| **TOTAL** | | **21 SP** | **32h** |

---

## SPRINT 12  Reportes

**Objetivo:** Implementar el mdulo de reportes con exportacin en CSV y visualizaciones adicionales.

**Historias del Sprint:** HU-036, HU-037

**Entregables:** Pgina de reportes con filtros, exportacin CSV de pedidos.

**Dependencias:** Sprint 11 completado.

---

### T-12-001

| Campo | Detalle |
|---|---|
| **ID** | T-12-001 |
| **Nombre** | Implementar exportacin de pedidos en CSV (Backend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-09-001 |
| **Archivos involucrados** | `backend/src/application/reports/ExportOrdersUseCase.ts` |

**Descripcion:**  
Endpoint `GET /reports/orders/export` que genera y descarga un archivo CSV con los pedidos filtrados por rango de fechas y/o estado.

**Criterios de aceptacin:**
- [ ] El endpoint retorna un CSV con headers: `Nmero`, `Cliente`, `Email`, `Total`, `Estado`, `Fecha`, `Direccin`.
- [ ] El Content-Type es `text/csv` y el header `Content-Disposition` fuerza la descarga.
- [ ] Los filtros de fecha y estado funcionan igual que en el listado de pedidos.
- [ ] Los valores numricos usan coma decimal (formato peruano).
- [ ] El CSV soporta caracteres especiales (tildes, ) con encoding UTF-8 BOM.

---

### T-12-002

| Campo | Detalle |
|---|---|
| **ID** | T-12-002 |
| **Nombre** | Implementar pgina de Reportes en panel Admin (Frontend) |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 5 |
| **Tiempo estimado** | 8h |
| **Dependencias** | T-12-001, T-11-002, T-11-003, T-03-004 |
| **Archivos involucrados** | `frontend/src/pages/admin/reports/Reports.tsx` |

**Descripcion:**  
Pgina de reportes con: selector de perodo y filtros, grfico detallado de ventas, tabla de top productos vendidos, resumen de ingresos, y botn de exportacin CSV.

**Criterios de aceptacin:**
- [ ] Selector de rango de fechas con DatePicker.
- [ ] Grfico de ventas por perodo seleccionado.
- [ ] Tabla de top 10 productos con unidades vendidas e ingresos.
- [ ] Tarjetas de resumen: total de pedidos, total de ingresos, ticket promedio.
- [ ] Botn "Exportar CSV" descarga el archivo directamente.
- [ ] El botn de exportar muestra spinner durante la descarga.
- [ ] Todos los datos respetan el rango de fechas seleccionado.

---

### T-12-003

| Campo | Detalle |
|---|---|
| **ID** | T-12-003 |
| **Nombre** | Implementar reporte de clientes y estadsticas generales |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-03-001, T-09-001 |
| **Archivos involucrados** | `backend/src/application/reports/GetCustomerStatsUseCase.ts`, `frontend/src/pages/admin/reports/Reports.tsx` |

**Descripcion:**  
Agregar al reporte: total de clientes registrados, nuevos clientes del perodo, clientes ms activos (por nmero de pedidos), y valor promedio del pedido.

**Criterios de aceptacin:**
- [ ] API retorna: `totalCustomers`, `newCustomersInPeriod`, `avgOrderValue`.
- [ ] Top 5 clientes por nmero de pedidos en el perodo.
- [ ] En el frontend, seccin "Clientes" en la pgina de reportes con estos datos.

---

### T-12-004

| Campo | Detalle |
|---|---|
| **ID** | T-12-004 |
| **Nombre** | Implementar paginacin y componentes de tabla avanzados |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-11-005 |
| **Archivos involucrados** | `frontend/src/components/common/Pagination.tsx`, `frontend/src/components/common/DataTable.tsx` |

**Descripcion:**  
Mejorar el componente de tabla con sorting por columnas y asegurar que la paginacin sea consistente en todas las pginas del sistema. Actualizar todas las tablas que ya existen para usar el componente unificado.

**Criterios de aceptacin:**
- [ ] `DataTable` soporta sorting por columna al hacer clic en el header.
- [ ] `Pagination` muestra nmeros de pgina con botones prev/next.
- [ ] El componente `Pagination` acepta props: `page`, `totalPages`, `onPageChange`.
- [ ] Todos los listados del sistema (productos, pedidos, usuarios, etc.) usan el mismo componente.

---

### T-12-005

| Campo | Detalle |
|---|---|
| **ID** | T-12-005 |
| **Nombre** | Implementar reporte de inventario |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-07-003 |
| **Archivos involucrados** | `frontend/src/pages/admin/reports/Reports.tsx` |

**Descripcion:**  
Agregar seccin de inventario en el reporte: productos sin stock, productos con stock crtico y productos ms vendidos con stock actual restante.

**Criterios de aceptacin:**
- [ ] Tabla de productos con stock 0 o crtico en la seccin de inventario.
- [ ] Indicador de tendencia (stock vs ltimas ventas del perodo).
- [ ] Exportacin de reporte de inventario en CSV separado.

---

**Resumen Sprint 12:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-12-001 | Export CSV pedidos (BE) | 3 | 4h |
| T-12-002 | Pgina Reportes (FE) | 5 | 8h |
| T-12-003 | Estadsticas clientes | 3 | 4h |
| T-12-004 | DataTable + Pagination | 2 | 3h |
| T-12-005 | Reporte inventario | 2 | 3h |
| **TOTAL** | | **15 SP** | **22h** |

---

---

## SPRINT 13  Pruebas

**Objetivo:** Realizar pruebas integrales del sistema: unit tests de use cases crticos, integration tests de la API, y testing manual end-to-end de los flujos principales.

**Entregables:** Suite de tests implementada, reporte de bugs resueltos, sistema listo para produccion.

**Dependencias:** Sprints 1-12 completados.

---

### T-13-001

| Campo | Detalle |
|---|---|
| **ID** | T-13-001 |
| **Nombre** | Configurar entorno de testing (Backend) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-003 |
| **Archivos involucrados** | `backend/vitest.config.ts`, `backend/src/__tests__/setup.ts` |

**Descripcion:**  
Configurar Vitest para el backend. Configurar la base de datos de test (Neon database separada o SQLite en memoria para tests). Implementar helpers de test: `createTestUser`, `createTestProduct`, etc.

**Criterios de aceptacin:**
- [ ] `npm run test` ejecuta todos los tests sin errores.
- [ ] La base de datos de tests es aislada de la de desarrollo.
- [ ] Helpers de fixtures disponibles para los tests.
- [ ] Los tests se limpian (cleanup) despus de cada ejecucin.

---

### T-13-002

| Campo | Detalle |
|---|---|
| **ID** | T-13-002 |
| **Nombre** | Unit tests: Use cases de autenticacion |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-13-001 |
| **Archivos involucrados** | `backend/src/__tests__/auth/RegisterCustomerUseCase.test.ts`, `backend/src/__tests__/auth/LoginUseCase.test.ts` |

**Descripcion:**  
Tests unitarios para los use cases de autenticacion usando mocks de repositorios.

**Criterios de aceptacin:**
- [ ] Test: registro exitoso crea usuario con contrasena hasheada.
- [ ] Test: registro con email duplicado lanza `ConflictError`.
- [ ] Test: login con credenciales correctas retorna tokens.
- [ ] Test: login con email inexistente lanza `AuthError` genrico.
- [ ] Test: login con contrasena incorrecta lanza `AuthError` genrico.
- [ ] Test: refresh token expirado lanza `AuthError`.
- [ ] Test: refresh token revocado lanza `AuthError`.

---

### T-13-003

| Campo | Detalle |
|---|---|
| **ID** | T-13-003 |
| **Nombre** | Unit tests: CreateOrderUseCase (flujo crtico) |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-13-001 |
| **Archivos involucrados** | `backend/src/__tests__/orders/CreateOrderUseCase.test.ts` |

**Descripcion:**  
Tests del use case ms crtico del sistema.

**Criterios de aceptacin:**
- [ ] Test: pedido exitoso descuenta stock y vaca carrito.
- [ ] Test: stock insuficiente lanza `BusinessRuleError` y no crea el pedido.
- [ ] Test: carrito vaco lanza `BusinessRuleError`.
- [ ] Test: el nmero de pedido tiene formato `RH-YYYY-NNNN`.
- [ ] Test: los `InventoryMovements` se crean correctamente.
- [ ] Test: cancelar pedido repone el stock correctamente.

---

### T-13-004

| Campo | Detalle |
|---|---|
| **ID** | T-13-004 |
| **Nombre** | Integration tests: Endpoints de autenticacion y productos |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 4 |
| **Tiempo estimado** | 6h |
| **Dependencias** | T-13-001 |
| **Archivos involucrados** | `backend/src/__tests__/integration/auth.test.ts`, `backend/src/__tests__/integration/products.test.ts` |

**Descripcion:**  
Tests de integracin usando Supertest que prueban los endpoints reales con la base de datos de test.

**Criterios de aceptacin:**
- [ ] `POST /auth/register`  201 con datos correctos.
- [ ] `POST /auth/register`  409 con email duplicado.
- [ ] `POST /auth/login`  200 con credenciales vlidas.
- [ ] `POST /auth/login`  401 con credenciales invlidas.
- [ ] `GET /products`  200 con lista paginada.
- [ ] `GET /products` con `?search=`  resultados correctos.
- [ ] `POST /products` sin token  401.
- [ ] `POST /products` con token CUSTOMER  403.
- [ ] `POST /products` con token ADMIN  201.

---

### T-13-005

| Campo | Detalle |
|---|---|
| **ID** | T-13-005 |
| **Nombre** | Testing manual: Flujos End-to-End del cliente |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 6h |
| **Dependencias** | Todos los sprints anteriores |
| **Archivos involucrados** | `docs/testing-report.md` |

**Descripcion:**  
Ejecutar manualmente los flujos E2E crticos del sistema en Chrome, Firefox y mvil (emulado en DevTools). Documentar todos los bugs encontrados y resolverlos.

**Flujos a probar:**
1. Registro  Login  Explorar catalogo  Filtrar  Ver detalle  Agregar al carrito  Realizar pedido.
2. Recuperacin de contrasena completa.
3. Solicitar cotizacin  Ver respuesta.
4. Admin: Login  Dashboard  Crear producto  Ver pedido  Cambiar estado.
5. Admin: Ajustar inventario  Ver historial.

**Criterios de aceptacin:**
- [ ] Los 5 flujos se completan sin errores en Chrome y Firefox.
- [ ] Los flujos funcionan correctamente en pantallas de 375px (mvil) y 768px (tablet).
- [ ] Todos los errores encontrados estn documentados y resueltos.
- [ ] Reporte de testing generado en `docs/testing-report.md`.

---

### T-13-006

| Campo | Detalle |
|---|---|
| **ID** | T-13-006 |
| **Nombre** | Auditora de seguridad y performance |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 5h |
| **Dependencias** | T-13-005 |
| **Archivos involucrados** | `docs/security-audit.md` |

**Descripcion:**  
Revisar que todos los endpoints estn correctamente protegidos. Ejecutar auditora de dependencias (`npm audit`). Verificar performance con Lighthouse.

**Criterios de aceptacin:**
- [ ] Todos los endpoints privados retornan 401 sin token y 403 con rol insuficiente.
- [ ] `npm audit` no reporta vulnerabilidades de nivel crtico o alto.
- [ ] Lighthouse score en mobile  80 en las categorias Performance y Accessibility.
- [ ] No hay `console.log` con datos sensibles en produccion.
- [ ] Las variables `.env` no estn commiteadas en el repositorio.

---

### T-13-007

| Campo | Detalle |
|---|---|
| **ID** | T-13-007 |
| **Nombre** | Configurar testing Frontend con Vitest + React Testing Library |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-01-002 |
| **Archivos involucrados** | `frontend/vitest.config.ts`, `frontend/src/__tests__/` |

**Descripcion:**  
Configurar el entorno de testing del frontend. Implementar tests para los componentes y hooks crticos: `AuthContext`, `useCart`, formulario de login.

**Criterios de aceptacin:**
- [ ] `npm run test` ejecuta los tests del frontend sin errores.
- [ ] Test: el formulario de login muestra error si el email es invlido.
- [ ] Test: `AuthContext` provee el usuario autenticado correctamente.
- [ ] Test: `ProductCard` renderiza el nombre y precio del producto.

---

**Resumen Sprint 13:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-13-001 | Config testing BE | 2 | 3h |
| T-13-002 | Unit tests auth | 3 | 4h |
| T-13-003 | Unit tests CreateOrder | 3 | 5h |
| T-13-004 | Integration tests | 4 | 6h |
| T-13-005 | Testing E2E manual | 3 | 6h |
| T-13-006 | Auditora seguridad | 3 | 5h |
| T-13-007 | Config testing FE | 2 | 3h |
| **TOTAL** | | **20 SP** | **32h** |

---

## SPRINT 14  Despliegue

**Objetivo:** Desplegar el sistema completo en produccion: frontend en Vercel, backend en Render, base de datos en Neon. Configurar CI/CD y monitoreo bsico.

**Entregables:** Sistema en produccion accesible por URL pblica.

**Dependencias:** Sprint 13 completado.

---

### T-14-001

| Campo | Detalle |
|---|---|
| **ID** | T-14-001 |
| **Nombre** | Configurar base de datos de produccion en Neon |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 2h |
| **Dependencias** | T-01-004 |
| **Archivos involucrados** | `backend/prisma/schema.prisma`, `database/README.md` |

**Descripcion:**  
Crear el proyecto de base de datos en Neon PostgreSQL para produccion. Ejecutar las migraciones en produccion. Ejecutar el seed de datos iniciales (admin, categorias, marcas base).

**Criterios de aceptacin:**
- [ ] Base de datos de produccion creada en Neon con nombre `radiadores_huaman_prod`.
- [ ] `DATABASE_URL` de produccion configurada.
- [ ] `npx prisma migrate deploy` ejecutado exitosamente en produccion.
- [ ] Seed de datos iniciales ejecutado (usuario admin, categorias, marcas base).
- [ ] Conexin a la BD de produccion verificada desde el backend local.

---

### T-14-002

| Campo | Detalle |
|---|---|
| **ID** | T-14-002 |
| **Nombre** | Desplegar backend en Render |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-14-001 |
| **Archivos involucrados** | `backend/Dockerfile` (opcional), `render.yaml` |

**Descripcion:**  
Conectar el repositorio de GitHub con Render. Configurar el servicio web con las variables de entorno de produccion. Verificar que el build y el start funcionan correctamente.

**Criterios de aceptacin:**
- [ ] El backend se despliega automticamente desde la rama `main`.
- [ ] `GET https://api.radiadores-huaman.onrender.com/api/v1/health` retorna 200.
- [ ] Todas las variables de entorno de produccion configuradas en Render.
- [ ] Los logs del backend son visibles en el dashboard de Render.
- [ ] El auto-deploy funciona al hacer push a `main`.

---

### T-14-003

| Campo | Detalle |
|---|---|
| **ID** | T-14-003 |
| **Nombre** | Desplegar frontend en Vercel |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-14-002 |
| **Archivos involucrados** | `frontend/vercel.json`, `frontend/.env.production` |

**Descripcion:**  
Conectar el repositorio con Vercel. Configurar las variables de entorno del frontend en produccion (VITE_API_URL apuntando al backend en Render). Verificar el build de produccion.

**Criterios de aceptacin:**
- [ ] El frontend se despliega automticamente desde la rama `main`.
- [ ] `https://radiadores-huaman.vercel.app` carga correctamente.
- [ ] `VITE_API_URL` apunta al backend en Render.
- [ ] Las rutas del React Router funcionan correctamente (configurar rewrite a `index.html`).
- [ ] El auto-deploy funciona al hacer push a `main`.

---

### T-14-004

| Campo | Detalle |
|---|---|
| **ID** | T-14-004 |
| **Nombre** | Configurar CORS de produccion |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 1 |
| **Tiempo estimado** | 1h |
| **Dependencias** | T-14-002, T-14-003 |
| **Archivos involucrados** | `backend/src/config/cors.ts` |

**Descripcion:**  
Actualizar la configuracion de CORS en el backend para permitir solo el dominio de produccion de Vercel.

**Criterios de aceptacin:**
- [ ] CORS permite peticiones desde `https://radiadores-huaman.vercel.app`.
- [ ] CORS bloquea peticiones desde orgenes no autorizados.
- [ ] CORS permite `localhost:5173` solo en entorno de desarrollo.
- [ ] La API responde correctamente desde el frontend de produccion.

---

### T-14-005

| Campo | Detalle |
|---|---|
| **ID** | T-14-005 |
| **Nombre** | Verificacin integral del sistema en produccion |
| **Prioridad** |  Crtica |
| **Estado** | TODO |
| **SP** | 3 |
| **Tiempo estimado** | 4h |
| **Dependencias** | T-14-003, T-14-004 |
| **Archivos involucrados** | `docs/production-checklist.md` |

**Descripcion:**  
Verificar manualmente todos los flujos crticos en el entorno de produccion real.

**Checklist de produccion:**
- [ ] Registro de nuevo usuario.
- [ ] Login y logout.
- [ ] Explorar catalogo y filtrar productos.
- [ ] Agregar al carrito y realizar pedido.
- [ ] Login como admin y ver dashboard.
- [ ] Crear producto con imagen desde Cloudinary.
- [ ] Cambiar estado de un pedido.
- [ ] Botn de WhatsApp funciona.
- [ ] Las imagenes cargan desde Cloudinary CDN.
- [ ] HTTPS activo en ambos dominios.

---

### T-14-006

| Campo | Detalle |
|---|---|
| **ID** | T-14-006 |
| **Nombre** | Configurar pipeline CI/CD con GitHub Actions |
| **Prioridad** |  Media |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-14-002 |
| **Archivos involucrados** | `.github/workflows/ci.yml` |

**Descripcion:**  
Configurar GitHub Actions para ejecutar automticamente los tests y el linter en cada Pull Request antes de mergear a `main`.

**Criterios de aceptacin:**
- [ ] El workflow se ejecuta en cada PR a `main`.
- [ ] El workflow ejecuta `npm run lint` y falla el PR si hay errores.
- [ ] El workflow ejecuta `npm run test` y falla el PR si hay tests fallidos.
- [ ] El build del frontend se verifica (`npm run build`).
- [ ] Las badges de estado del CI se muestran en el README.

---

### T-14-007

| Campo | Detalle |
|---|---|
| **ID** | T-14-007 |
| **Nombre** | Documentar proceso de instalacin y despliegue |
| **Prioridad** |  Alta |
| **Estado** | TODO |
| **SP** | 2 |
| **Tiempo estimado** | 3h |
| **Dependencias** | T-14-005 |
| **Archivos involucrados** | `README.md`, `docs/deployment.md`, `docs/development.md` |

**Descripcion:**  
Documentar el proceso completo de instalacin en local, configuracion de variables de entorno, y despliegue en produccion.

**Criterios de aceptacin:**
- [ ] README.md actualizado con instrucciones claras de instalacin local.
- [ ] `docs/development.md` con gua de desarrollo: configurar BD local, seeds, variables de entorno.
- [ ] `docs/deployment.md` con gua de despliegue en Vercel + Render + Neon.
- [ ] Un desarrollador nuevo puede seguir las instrucciones y tener el proyecto corriendo en < 30 minutos.

---

**Resumen Sprint 14:**

| ID | Tarea | SP | Tiempo |
|---|---|---|---|
| T-14-001 | BD produccion Neon | 2 | 2h |
| T-14-002 | Backend en Render | 3 | 4h |
| T-14-003 | Frontend en Vercel | 2 | 3h |
| T-14-004 | CORS produccion | 1 | 1h |
| T-14-005 | Verificacin produccion | 3 | 4h |
| T-14-006 | CI/CD GitHub Actions | 2 | 3h |
| T-14-007 | Documentacin | 2 | 3h |
| **TOTAL** | | **15 SP** | **20h** |

### Tabla Maestra de Sprints

| Sprint | Nombre | SP | Horas Est. | Estado |
|---|---|---|---|---|
| Sprint 1 | Configuracion del Proyecto | 21 | 28h | DONE |
| Sprint 2 | Autenticacion | 23 | 35h | DONE |
| Sprint 3 | Usuarios | 13 | 18h | DONE |
| Sprint 4 | Productos | 25 | 44h | DONE |
| Sprint 5 | Categorias | 11 | 13h | PARTIAL |
| Sprint 6 | Marcas | 13 | 18h | PARTIAL |
| Sprint 7 | Inventario | 15 | 21h | PARTIAL |
| Sprint 8 | Carrito | 17 | 22h | DONE |
| Sprint 9 | Pedidos | 25 | 36h | DONE |
| Sprint 10 | Cotizaciones | 19 | 29h | PARTIAL |
| Sprint 11 | Dashboard | 21 | 32h | DONE |
| Sprint 12 | Reportes | 15 | 22h | DONE |
| Sprint 13 | Pruebas | 20 | 32h | IN PROGRESS |
| Sprint 14 | Despliegue | 15 | 20h | PARTIAL |
| **TOTAL** | | **233 SP** | **370h** | |

**Actualizacion de avance - 13/07/2026**

La tabla maestra refleja el estado real auditado contra el codigo fuente. Los bloques detallados anteriores conservan el backlog original SDD; cuando un sprint esta `PARTIAL`, significa que existe implementacion funcional, pero faltan pantallas completas, pruebas automatizadas amplias, validacion con servicios externos o verificacion productiva.

Cambios recientes:
- Se agregaron tablas reales de base de datos para `notifications`, `audit_logs` y `system_settings`.
- Se agregaron endpoints administrativos protegidos para notificaciones, auditoria y configuracion.
- Se conectaron las paginas administrativas nuevas a la API en lugar de usar datos fijos del frontend.
- Se agrego `GET /api/v1/reports/admin-summary` para alimentar la tabla de reportes con datos calculados desde tablas reales.
- Se agrego script `npm test` en backend con pruebas automatizadas basadas en `node:test`.

---

### Mapa de Dependencias entre Sprints

```
Sprint 1 (Configuracion)
    
    - Sprint 2 (Autenticacion)
            
            - Sprint 3 (Usuarios)
            
            - Sprint 4 (Productos)  Sprint 5 (Categorias)
                                      Sprint 6 (Marcas)
                     
                     - Sprint 7 (Inventario)
                              
                     - Sprint 8 (Carrito)
                              
                              - Sprint 9 (Pedidos)  Sprint 7
                     
                     - Sprint 10 (Cotizaciones)
            
            - Sprint 11 (Dashboard)
                                                                             
                                                                             - Sprint 12 (Reportes)
                                                                                        
                                                                                        - Sprint 13 (Pruebas)
                                                                                                    
                                                                                                    - Sprint 14 (Despliegue)
    
    - Sprint 5 (Categorias)  puede ejecutarse en paralelo con Sprint 2
    - Sprint 6 (Marcas)  puede ejecutarse en paralelo con Sprint 2
```

### Paralelizacin Posible

Con dos desarrolladores trabajando en paralelo, los siguientes sprints pueden ejecutarse simultneamente:

| Desarrollo A | Desarrollo B | Semanas |
|---|---|---|
| Sprint 1 | Sprint 1 | 1-2 |
| Sprint 2 (Backend) | Sprint 5 + Sprint 6 | 3-4 |
| Sprint 3 + Sprint 4 Backend | Sprint 4 Frontend | 5-8 |
| Sprint 7 + Sprint 8 Backend | Sprint 8 Frontend | 9-10 |
| Sprint 9 Backend | Sprint 9 Frontend | 11-12 |
| Sprint 10 + Sprint 11 Backend | Sprint 10 + Sprint 11 Frontend | 13-16 |
| Sprint 12 Backend | Sprint 12 Frontend | 17-18 |
| Sprint 13 | Sprint 13 | 19-20 |
| Sprint 14 | Sprint 14 | 21-22 |

**Duracion total con paralelizacin:** ~22 semanas (~5.5 meses)

---

### Definition of Done Global

Una tarea se considera **COMPLETADA** cuando:

- [ ] Cdigo escrito en TypeScript estricto sin errores de compilacin.
- [ ] Clean Architecture respetada (sin violaciones de dependencias entre capas).
- [ ] SOLID respetado (especialmente SRP y DIP).
- [ ] Validaciones de entrada con Zod implementadas.
- [ ] Endpoints protegidos con JWT y roles correctos.
- [ ] Respuestas en formato estndar `{ success, data, meta? }`.
- [ ] Errores manejados por el middleware centralizado.
- [ ] Componentes React responsive en los 4 breakpoints.
- [ ] Estados de loading y error implementados en el frontend.
- [ ] ESLint pasa sin errores.
- [ ] Criterios de aceptacin de la tarea verificados uno a uno.
- [ ] `tasks.md` actualizado marcando la tarea como DONE.

---

### Notas de Implementacin

1. **Orden recomendado para un solo desarrollador:**
   ```
   Sprint 1  2  3  5  6  4  7  8  9  10  11  12  13  14
   ```
    Los Sprints 5 (Categorias) y 6 (Marcas) **deben ejecutarse ANTES del Sprint 4** (Productos), ya que el mdulo de Productos tiene dependencia directa de Categorias y Marcas en el modelo de datos.

2. **Nunca avanzar al siguiente sprint sin que el anterior est 100% completo.**
3. **Los sprints de backend y frontend de cada mdulo deben completarse juntos** antes de pasar al mdulo siguiente.
4. **El Sprint 11 (Dashboard)** depende de tener datos reales de todos los mdulos anteriores. Usar el seed de pruebas para verificar los clculos.
5. **Antes de iniciar el Sprint 2**, ejecutar T-01-010 para asegurarse de tener todas las credenciales externas disponibles.

---

## Control de Versiones del Documento

| Version | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0.0 | 10/07/2026 | Equipo de Arquitectura | Version inicial completa |

---

*Este documento debe actualizarse en tiempo real durante la implementacin.*  
*Al completar cada tarea, cambiar el estado de `TODO` a `IN PROGRESS` y luego a `DONE`.*  
*Agregar notas de implementacin cuando sea relevante para el equipo.*
