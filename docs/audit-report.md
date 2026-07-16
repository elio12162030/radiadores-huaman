# Informe de Auditora  Documentacin SDD
# Radiadores Huaman

**Version:** 1.0.0  
**Fecha:** 10 de julio de 2026  
**Fase:** 4  Revisin y Auditora  
**Documentos auditados:** `requirements.md`, `design.md`, `tasks.md`  
**Resultado:**  APROBADO CON OBSERVACIONES MENORES

---

## Resumen Ejecutivo

Los tres documentos de especificacin del proyecto Radiadores Huaman han sido sometidos a una auditora completa que evala consistencia, completitud, ambigedades, duplicados, seguridad, escalabilidad y calidad general.

**Veredicto:** La documentacin es slida, completa y est lista para iniciar la implementacin. Se identificaron **4 gaps menores**, **3 ambigedades a resolver**, **2 mejoras de seguridad** y **5 mejoras de calidad** que se detallan a continuacin. Ningn hallazgo es bloqueante para comenzar el Sprint 1.

---

## Tabla de Contenidos

1. [Verificacin de Consistencia](#1-verificacin-de-consistencia)
2. [Requerimientos Duplicados o Redundantes](#2-requerimientos-duplicados-o-redundantes)
3. [Requerimientos Ambiguos](#3-requerimientos-ambiguos)
4. [Historias de Usuario Repetidas](#4-historias-de-usuario-repetidas)
5. [Revisin de Riesgos](#5-revisin-de-riesgos)
6. [Revisin de Dependencias](#6-revisin-de-dependencias)
7. [Revisin de Arquitectura](#7-revisin-de-arquitectura)
8. [Revisin de Seguridad](#8-revisin-de-seguridad)
9. [Revisin de Escalabilidad](#9-revisin-de-escalabilidad)
10. [Revisin de Calidad General](#10-revisin-de-calidad-general)
11. [Gaps Identificados](#11-gaps-identificados)
12. [Mejoras Propuestas](#12-mejoras-propuestas)
13. [Correcciones Aplicadas](#13-correcciones-aplicadas)
14. [Veredicto Final](#14-veredicto-final)

---

## 1. Verificacin de Consistencia

Se verifica que los tres documentos sean mutuamente consistentes: que lo que se especifica en `requirements.md` est diseado en `design.md` y tenga una tarea correspondiente en `tasks.md`.

### 1.1 Matriz de Trazabilidad

| Mdulo | Req. Funcionales | Diseado en design.md | Tareas en tasks.md | Estado |
|---|---|---|---|---|
| Autenticacion | RF-001 a RF-010 |  Seccin 16 completa |  Sprint 2 (10 tareas) |  Consistente |
| Usuarios | RF-011 a RF-015 |  Endpoints en seccin 15 |  Sprint 3 (4 tareas) |  Consistente |
| Catalogo/Productos | RF-016 a RF-027 |  Seccin 15 y Prisma schema |  Sprint 4 (8 tareas) |  Consistente |
| Categorias | RF-028 a RF-030 |  Endpoints `/categories` |  Sprint 5 (4 tareas) |  Consistente |
| Marcas | RF-031 a RF-034 |  Endpoints `/brands` |  Sprint 6 (4 tareas) |  Consistente |
| Inventario | RF-035 a RF-040 |  Seccin 15 `/inventory` |  Sprint 7 (5 tareas) |  Consistente |
| Carrito | RF-041 a RF-047 |  Endpoints `/cart` |  Sprint 8 (5 tareas) |  Consistente |
| Pedidos | RF-048 a RF-057 |  Endpoints `/orders` |  Sprint 9 (7 tareas) |  Consistente |
| Cotizaciones | RF-058 a RF-063 |  Endpoints `/quotes` |  Sprint 10 (3 tareas) |  Consistente |
| Promociones | RF-064 a RF-066 |  Endpoints `/promotions` |  Sprint 10 (T-10-004) |  Consistente |
| WhatsApp | RF-067 a RF-068 |  Variable de entorno doc. |  Sprint 8 (T-08-005) |  Consistente |
| Dashboard | RF-069 a RF-072 |  Endpoints `/reports` |  Sprint 11 (6 tareas) |  Consistente |
| Reportes/CSV | RF-073 a RF-074 |  Endpoints `/reports/export` |  Sprint 12 (5 tareas) |  Consistente |

**Resultado:**  Todos los requerimientos funcionales tienen diseo tcnico y tarea asignada.

### 1.2 Consistencia del Stack Tecnolgico

| Tecnologa | requirements.md | design.md | tasks.md |
|---|---|---|---|
| React + Vite + TypeScript |  Definido |  Detallado |  T-01-002 |
| Node.js + Express + TypeScript |  Definido |  Detallado |  T-01-003 |
| PostgreSQL + Prisma ORM |  Definido |  Schema completo |  T-01-004 |
| JWT + Bcrypt |  Definido |  Flujo detallado |  T-02-001/002 |
| Cloudinary |  Definido |  Servicio documentado |  T-04-002 |
| Neon + Render + Vercel |  Definido |  Infraestructura doc. |  Sprint 14 |
| TanStack Query + React Hook Form |  Definido |  Mencionado en FE |  T-01-002 |
| Tailwind CSS |  Definido |  Paleta y breakpoints |  T-01-002 |

**Resultado:**  Stack tecnolgico 100% consistente entre los tres documentos.

### 1.3 Consistencia del Modelo de Dominio

| Entidad | requirements.md | Prisma Schema | Diagrama ER |
|---|---|---|---|
| User |  Roles definidos |  Modelo completo |  Incluido |
| Product |  RF-016/025 |  Modelo completo |  Incluido |
| Category |  RF-028 |  Modelo completo |  Incluido |
| Brand + VehicleModel |  RF-031/032 |  Modelos completos |  Incluido |
| Cart + CartItem |  RF-041 |  Modelos completos |  Incluido |
| Order + OrderItem |  RF-048 |  Modelos completos |  Incluido |
| Quote + QuoteItem |  RF-058 |  Modelos completos |  Incluido |
| InventoryMovement |  RF-037 |  Modelo completo |  Incluido |
| Promotion |  RF-064 |  Modelo completo |  Incluido |
| RefreshToken |  RN-22 |  Modelo completo |  Incluido |
| PasswordReset |  RF-008 |  Modelo completo |  Incluido |

**Resultado:**  Modelo de datos completamente consistente.

---

## 2. Requerimientos Duplicados o Redundantes

Se revisaron los 74 requerimientos funcionales y 30 no funcionales en busca de duplicaciones.

### 2.1 Hallazgos

| # | Observacin | Clasificacin |
|---|---|---|
| D-01 | RF-013 ("listar administradores") y RF-014 ("listar clientes") son conceptualmente similares pero se refieren a roles distintos y audiencias diferentes. **No es duplicado real.** |  Sin accin |
| D-02 | RF-003 ("cifrar contrasenas") y RNF-005 ("bcrypt con factor 12") describen el mismo requisito desde perspectivas diferente (funcional vs. no funcional). Son complementarios, no duplicados. |  Sin accin |
| D-03 | RN-13 ("Stock al confirmar pedido") y RF-039 ("descontar stock al confirmar") expresan la misma regla desde documentos distintos. Esto es **intencional** en SDD (regla de negocio + requerimiento funcional se complementan). |  Sin accin |
| D-04 | RN-14 ("Stock al cancelar") y RF-040 ("reponer stock al cancelar")  igual que D-03, complementarios por diseo. |  Sin accin |

**Resultado:**  No se encontraron requerimientos genuinamente duplicados.

---

## 3. Requerimientos Ambiguos

### 3.1 Ambigedades Identificadas

| ID | Requerimiento | Ambigedad | Resolucin Propuesta |
|---|---|---|---|
| AMB-01 | **RF-004**: "El sistema debe permitir el inicio de sesion mediante email y contrasena" | No especifica qu pasa con la cuenta del carrito de sesion (GUEST) al hacer login. Se fusiona el carrito de sesion con el carrito del usuario? | **Decisin:** Al hacer login, si el usuario tiene tems en el carrito de sesion (localStorage), deben fusionarse con su carrito en servidor. Agregar RF-004b: "Al iniciar sesion, el sistema debe fusionar el carrito de sesion con el carrito persistente del usuario." |
| AMB-02 | **RF-016**: "El sistema debe mostrar el catalogo de productos activos con paginacin" | No especifica el lmite por defecto de la paginacin ni el mximo. | **Decisin:** Documentar explcitamente: `limit` por defecto = 12, mximo permitido = 50. Agregar al criterio de aceptacin del catalogo. |
| AMB-03 | **RN-06**: "Stock crtico cuando cae por debajo de 5 unidades (configurable)" | La palabra "configurable" implica una interfaz o variable de configuracion, pero no se especifica dnde ni cmo. Es por producto (`minStock`) o es un valor global del sistema? | **Decisin (ya resuelta en design.md):** El `minStock` es por producto en la columna `min_stock` de la tabla `products`. Actualizar RN-06 para clarificar esto explcitamente. |
| AMB-04 | **RF-041**: "El sistema debe permitir agregar productos al carrito"  aplica a GUEST. | El GUEST tiene carrito de sesion pero cmo se implementa? localStorage? Cookie? No est especificado tcnicamente. | **Decisin:** El carrito del GUEST se almacena en `localStorage` del navegador. Al hacer login, se fusiona con el carrito del servidor. Agregar nota tcnica en design.md. |
| AMB-05 | **RF-051**: "El sistema debe enviar una notificacin al administrador cuando se crea un nuevo pedido" | No se especifica el canal de notificacin: email, notificacin en el dashboard, o ambos? | **Decisin:** La notificacin es por email al admin en esta version. El dashboard muestra el conteo actualizado al refrescar. Documentar en RF-051. |

---

## 4. Historias de Usuario Repetidas

Se revisaron las 37 historias de usuario (HU-001 a HU-037).

### 4.1 Hallazgos

| # | Observacin | Resultado |
|---|---|---|
| H-01 | HU-007 ("Ver catalogo") y HU-012 ("Ver detalle producto") son distintas y necesarias. |  Sin accin |
| H-02 | HU-025 ("Crear producto") y HU-026 ("Editar producto") podran unificarse en "Gestionar producto" pero mantenerlas separadas mejora la granularidad del backlog. |  Sin accin  granularidad correcta |
| H-03 | **GAP DETECTADO:** No existe una historia de usuario explcita para "Ver productos en promocin en la pgina de inicio / catalogo". La funcionalidad est en RF-024 y RF-065/066, pero no hay HU que la represente desde la perspectiva del cliente. |  Agregar HU-038 |
| H-04 | HU-019 ("Realizar pedido") y HU-022 ("Cancelar pedido propio") son complementarias pero distintas. |  Sin accin |

### 4.2 Historia de Usuario Faltante

**HU-038 (nueva):** Como **cliente**, quiero **ver los productos en promocin claramente diferenciados** en el catalogo con el precio original tachado y el descuento visible, para **aprovechar las mejores ofertas disponibles**.

- pica: Catalogo y Bsqueda
- Prioridad: Media (Should Have)
- Sprint: 10 (junto con T-10-004 Promociones)
- Story Points: Ya cubiertos en T-10-004 y T-04-007

---

## 5. Revisin de Riesgos

Se evaluaron los 10 riesgos definidos en `requirements.md` y se verifica si estn mitigados en el diseo y las tareas.

### 5.1 Evaluacin de Riesgos

| Riesgo | Mitigado en design.md | Tarea de mitigacin | Evaluacin |
|---|---|---|---|
| R-01: Cambios de reqs. |  Proceso de aprobacion por sprint |  SDD como metodologa |  Adecuado |
| R-02: Render cold start |  Mencionado pero sin solucin tcnica |  Sin tarea especfica |  Ver R-02 abajo |
| R-03: Prdida de imagenes |  URLs en BD |  CloudinaryService |  Adecuado |
| R-04: Neon cold start |  Mencionado, connection pooling sugerido |  Sin tarea especfica |  Ver R-04 abajo |
| R-05: JWT vulnerabilidades |  Refresh token rotation, HS256 256-bit |  T-02-001, T-02-006 |  Bien mitigado |
| R-06: UX mvil |  Diseo responsive documentado |  T-13-005 testing E2E |  Adecuado |
| R-07: Sin datos de prueba |  Seed en T-01-005 |  T-01-005 |  Resuelto |
| R-08: Config Cloudinary |  Variables documentadas |  T-04-002 |  Adecuado |
| R-09: Inconsistencia FE/BE |  DTOs tipados + contratos de API |  Tipos compartidos |  Bien mitigado |
| R-10: Deuda tcnica |  DoD estricta |  Revisin en cada sprint |  Adecuado |

### 5.2 Riesgos sin Mitigacin Tcnica Concreta

**R-02 (Render cold start):** Render en plan gratuito pone el servicio a "dormir" despus de 15 minutos de inactividad, con un cold start de ~30 segundos. Esto afecta la primera visita de cada da.

**Mitigacin recomendada:** Agregar tarea T-14-008: "Configurar health check ping para mantener el servicio activo" (ej: usar un cron job externo como UptimeRobot o Cron-job.org que haga ping a `/api/v1/health` cada 10 minutos).

**R-04 (Neon cold start):** Neon en tier gratuito tambin tiene cold start en la conexin.

**Mitigacin recomendada:** Configurar `connection_limit` y `pool_timeout` en el `DATABASE_URL` de Prisma (parmetros de connection pooling de Neon). Documentar en T-01-004.

### 5.3 Riesgos no Contemplados (Nuevos)

| ID | Nuevo Riesgo | Probabilidad | Impacto | Mitigacin |
|---|---|---|---|---|
| R-11 | **Inconsistencia de precios** entre el momento de agregar al carrito y el momento de confirmar el pedido (si cambia el precio del producto) | Media | Medio | El `unitPrice` del `CartItem` se congela al agregar. Al confirmar el pedido, se usa el precio del `CartItem`, no el precio actual del producto. Ya implementado en diseo  documentar explcitamente en RN-nueva. |
| R-12 | **Bloqueo de cuenta de Cloudinary** si se exceden los lmites del plan gratuito (25GB, 25 crditos) | Baja | Alto | Monitorear uso en Cloudinary dashboard; comprimir imagenes antes de subir; configurar lmite de tamao en upload middleware (ya en T-04-002: 5MB max). |
| R-13 | **Problemas de encoding en CSV exportado** en Windows (Excel no interpreta UTF-8 sin BOM) | Alta | Bajo | Ya mitigado en T-12-001 con "UTF-8 BOM". Verificar durante las pruebas. |

---

## 6. Revisin de Dependencias

### 6.1 Dependencias entre Sprints

La tabla de dependencias en `tasks.md` es correcta. Se verifica un punto crtico:

| Observacin | Estado |
|---|---|
| Sprint 4 (Productos) requiere Categorias y Marcas (Sprints 5 y 6) |  **Orden de sprints necesita ajuste**  ver abajo |
| Sprint 9 (Pedidos) requiere Sprint 7 (Inventario) y Sprint 8 (Carrito) |  Correcto |
| Sprint 11 (Dashboard) requiere todos los mdulos operativos |  Correcto |
| Sprint 13 (Pruebas) requiere Sprint 12 completado |  Correcto |

### 6.2 Problema de Orden: Sprints 4, 5 y 6

**Problema identificado:** `tasks.md` define Sprint 4 (Productos) con dependencia de Sprints 5 y 6 (Categorias y Marcas). Pero los sprints se numeran en orden 456, lo que implica que Categorias y Marcas se desarrollaran **despus** de Productos, creando un conflicto de dependencia.

**Resolucin:** El `tasks.md` ya incluye la nota "Sprints 5 y 6 pueden ejecutarse en paralelo con Sprint 2 o antes del Sprint 4". Sin embargo, para mayor claridad en la implementacin secuencial, se propone documentar explcitamente el orden recomendado de ejecucin:

```
Orden recomendado (un solo desarrollador):
Sprint 1  Sprint 2  Sprint 3  Sprint 5  Sprint 6  Sprint 4  Sprint 7  Sprint 8  ...
```

Esta correccin se aplica en `tasks.md`.

### 6.3 Dependencias Externas Crticas

| Dependencia | Riesgo si falta | Hay tarea de verificacin? |
|---|---|---|
| Credenciales Cloudinary | Bloquea Sprint 4 completamente |  No hay tarea explcita de "obtener credenciales antes del Sprint 4" |
| Nmero de WhatsApp | Bloquea T-08-005 |  Documentado en Supuesto S-04 |
| Cuenta SMTP | Bloquea RF-008 (recuperar contrasena) |  No hay tarea de "configurar SMTP" en Sprint 1 |

**Mejora:** Agregar al Sprint 1 una tarea T-01-010 de "Obtener y verificar credenciales de todos los servicios externos (Cloudinary, SMTP, Neon, WhatsApp)".

---

## 7. Revisin de Arquitectura

### 7.1 Evaluacin de Clean Architecture

| Criterio | Evaluacin | Observacin |
|---|---|---|
| Separacin de capas |  Excelente | 4 capas claramente definidas con responsabilidades explcitas |
| Direccin de dependencias |  Correcto | Las capas externas dependen de las internas, nunca al revs |
| Interfaces de repositorios |  Correcto | `IUserRepository`, `IProductRepository`, etc. en capa de dominio |
| Use Cases con responsabilidad nica |  Correcto | Un use case = una operacin de negocio |
| Controllers sin lgica de negocio |  Correcto | Explcitamente prohibido en convenciones |
| Value Objects en dominio |  Incluido | `Email`, `Money`, `StockLevel` definidos |
| DTOs como contrato entre capas |  Correcto | DTOs en capa de aplicacin |

### 7.2 Observaciones Arquitectnicas

**OA-01: Inyeccin de Dependencias**
El `design.md` menciona "dependencias inyectadas mediante un contenedor simple" pero no define cmo se implementar. Sin un contenedor de DI (como `tsyringe` o instanciacin manual en el entry point), la arquitectura pierde parte de su testabilidad.

**Recomendacin:** Definir explcitamente en `design.md` que la DI se realizar mediante instanciacin manual en un archivo `container.ts` o `dependencies.ts` en el entry point del servidor. No es necesario un framework DI para el tamao del proyecto.

**OA-02: Transacciones de Prisma**
El flujo de `CreateOrderUseCase` requiere una transaccin atmica que involucra mltiples repositorios. En Clean Architecture estricta, una transaccin que cruza repositorios es compleja porque los repositorios son independientes.

**Solucin ya documentada (correcta):** `T-09-002` indica usar `$transaction` de Prisma pasando el cliente como parmetro. La solucin propuesta es pragmtica y correcta para el tamao del proyecto.

**OA-03: Ausencia de capa de cach del servidor**
El diseo no contempla cach a nivel de servidor para consultas frecuentes del catalogo (que son las ms costosas). Para la version inicial esto es aceptable (TanStack Query en el frontend hace cach del cliente), pero debera estar documentado como evolucin planificada.

**Estado:** Ya documentado en la seccin 21 de `design.md` como estrategia futura (Redis). 

### 7.3 Evaluacin SOLID

| Principio | Evaluacin | Evidencia |
|---|---|---|
| **S** (Single Responsibility) |  Excelente | Un use case por operacin, un controller por mdulo |
| **O** (Open/Closed) |  Bien planteado | RNF-019, estructura modular permite agregar mdulos sin modificar existentes |
| **L** (Liskov Substitution) |  Satisfecho | Las implementaciones concretas de repositorios son intercambiables |
| **I** (Interface Segregation) |  Satisfecho | Una interfaz por repositorio, no una interfaz global |
| **D** (Dependency Inversion) |  Excelente | Use cases dependen de `IRepository`, no de `PrismaRepository` |

### 7.4 Evaluacin del Modelo de Datos

| Criterio | Evaluacin |
|---|---|
| Normalizacin |  3NF alcanzado en todas las entidades |
| ndices para rendimiento |  ndices documentados para las consultas ms frecuentes |
| Integridad referencial |  Foreign keys con polticas ON DELETE correctas |
| Soft delete |  No implementado  productos y usuarios se marcan con `isActive` (correcto para este caso) |
| UUID vs. Integer PK |  UUID correcto para distribuibilidad y seguridad (no exposicin de conteos) |
| Desnormalizacin estratgica |  `productName` en `QuoteItem` y `unitPrice` en `CartItem`/`OrderItem`  deliberado y correcto |
| Campos de auditora |  `createdAt` y `updatedAt` en todas las entidades principales |

**OA-04: Campo `lastName` faltante en User (frontend)**
El modelo `User` tiene `name` y `lastName` como campos separados en el Prisma schema, pero en la historia de usuario HU-001 se menciona "nombre" como campo nico en el formulario de registro. Los wireframes en `design.md` muestran "nombre" sin especificar si son uno o dos campos.

**Resolucin:** Clarificar en los formularios que el registro pide "Nombre" y "Apellido" como campos separados, consistente con el modelo de datos. Actualizar el wireframe de registro.

---

## 8. Revisin de Seguridad

### 8.1 Checklist de Seguridad

| Control de Seguridad | Especificado | Implementado en design.md | Tarea asignada |
|---|---|---|---|
| Contrasenas cifradas con bcrypt (cost 12) |  RNF-005 |  Seccin 16 |  T-02-002 |
| HTTPS obligatorio |  RNF-006 |  Mencionado |  T-14 (deploy) |
| JWT con algoritmo seguro |  RNF-012 |  HS256, 256-bit |  T-02-001 |
| Refresh token rotation |  RN-22 |  Flujo documentado |  T-02-006 |
| Rate limiting en auth |  RNF-009 |  10 req/min |  T-01-009 |
| Bloqueo por intentos fallidos |  RN-24 |  5 intentos, 15 min |  T-02-005 |
| CORS con lista blanca |  RNF-008 |  Configurado |  T-14-004 |
| Headers de seguridad (Helmet) |  RNF-013 |  Headers definidos |  T-01-009 |
| Validacin de inputs (Zod) |  RNF-010 |  Por mdulo |  En cada sprint |
| Queries parametrizadas |  RNF-011 |  Prisma garantiza |  Automtico |
| No exponer datos sensibles |  DoD |  DTOs sin password |  En cada sprint |
| Variables de entorno documentadas |  RNF-028 |  .env.example completo |  T-01-008 |

### 8.2 Vulnerabilidades No Contempladas

**SEG-01: Proteccin contra enumeracin de usuarios**
RF-008 (recuperar contrasena) ya especifica correctamente "retorna 200 siempre". Sin embargo, el endpoint de registro RF-001 devuelve 409 con "Email ya registrado". Esto es aceptable en registro (el usuario necesita saber que debe usar otro email), pero debe documentarse como decisin consciente.

**SEG-02: Expiracin de tokens de refresh al cambiar contrasena**
T-02-007 especifica "Al resetear, todas las sesiones activas se revocan". Esto es correcto y est bien documentado. Sin embargo, no se especifica qu pasa cuando el usuario **cambia la contrasena desde el perfil** (RF-012). 

**Mejora requerida:** Agregar a los criterios de aceptacin de T-03-001 / RF-012: "Al cambiar la contrasena desde el perfil, todas las sesiones del usuario (refresh tokens) deben revocarse excepto la sesion actual."

**SEG-03: Upload de imagenes  validacin de tipo MIME**
T-04-002 especifica validar el tipo de archivo. Sin embargo, se debe validar el **tipo MIME real del archivo** (usando `file-type` o validacin de los primeros bytes), no solo la extensin del nombre del archivo, para prevenir ataques de extensin falsa (ej: un archivo `.php` renombrado como `.jpg`).

**Mejora recomendada:** Agregar a T-04-002: "Validar el tipo MIME real usando los magic bytes del archivo, no solo la extensin."

**SEG-04: Lmite de tamao del payload JSON**
T-01-003 configura Express con `express.json({ limit: '10mb' })`. Para un e-commerce de repuestos, 10MB es excesivo para un payload JSON y podra usarse en ataques DoS.

**Mejora:** Reducir a `1mb` para JSON. El lmite de 10MB aplica solo al upload de imagenes (multipart/form-data) que ya est controlado por Multer.

---

## 9. Revisin de Escalabilidad

### 9.1 Evaluacin General

| Criterio | Estado | Observacin |
|---|---|---|
| Backend stateless |  JWT, sin estado en servidor | Escala horizontalmente sin cambios |
| Base de datos con ndices |  ndices documentados | Soporta carga significativa |
| CDN para imagenes |  Cloudinary CDN global | No hay carga de imagenes en el servidor |
| Paginacin en todos los listados |  Pgina + lmite en todos | Sin queries sin lmite |
| Carga diferida (lazy loading) |  Documentado en frontend | Code splitting por ruta |
| Connection pooling |  Mencionado, no detallado | Ver abajo |

### 9.2 Observacin de Connection Pooling

Neon PostgreSQL requiere configuracion especfica en el `DATABASE_URL` para usar el connection pooler de Neon (PgBouncer). La URL tiene dos variantes:
- URL de conexin directa: para migraciones.
- URL de connection pooler: para la aplicacin.

Esto no est documentado en el `design.md` ni en las variables de entorno del `.env.example`.

**Mejora:** Agregar a `design.md` seccin de variables de entorno:
```bash
# Para migraciones (conexin directa)
DATABASE_URL="postgresql://..."
# Para la aplicacin (con pooler)
DATABASE_URL_POOLER="postgresql://.../neondb?pgbouncer=true"
```

Y en T-01-004 agregar el criterio: "Configurar dos variables: `DATABASE_URL` para migraciones y `DATABASE_URL` con pooler habilitado para la app en produccion."

---

## 10. Revisin de Calidad General

### 10.1 Calidad del requirements.md

| Criterio | Puntuacin | Observacin |
|---|---|---|
| Completitud | 9.5/10 | 25 secciones cubiertas exhaustivamente |
| Trazabilidad | 9/10 | IDs consistentes, referencias cruzadas claras |
| Sin ambigedades | 8/10 | 5 ambigedades menores identificadas y resueltas |
| Criterios verificables | 9/10 | La mayora son objetivos y medibles |
| Lenguaje claro | 9/10 | Redaccin profesional y sin tecnicismos innecesarios |

### 10.2 Calidad del design.md

| Criterio | Puntuacin | Observacin |
|---|---|---|
| Completitud arquitectnica | 10/10 | Todos los componentes del sistema estn diseados |
| Prisma Schema | 9.5/10 | Completo y bien tipado |
| Diseo de API | 9.5/10 | Todos los endpoints documentados |
| Diagramas | 9/10 | Representaciones textuales claras y comprensibles |
| Decisiones tcnicas justificadas | 9/10 | Cada eleccin tiene su razn |
| Convenciones de cdigo | 9/10 | Naming, estructura y patrones bien definidos |

### 10.3 Calidad del tasks.md

| Criterio | Puntuacin | Observacin |
|---|---|---|
| Granularidad de tareas | 9/10 | Tareas concretas, implementables en horas |
| Criterios de aceptacin | 9.5/10 | Verificables, concretos y sin ambigedad |
| Estimaciones realistas | 8.5/10 | Conservadoras pero razonables |
| Dependencias mapeadas | 9/10 | Dependencias entre tareas y sprints claras |
| Trazabilidad hacia HU | 9/10 | Cada sprint referencia sus historias |
| Cobertura del MVP | 10/10 | Todos los mdulos del MVP tienen tareas |

### 10.4 Inconsistencia Menor: Story Points

El `requirements.md` (Product Backlog, seccin 19) suma **159 Story Points** para las historias de usuario, mientras que `tasks.md` suma **233 Story Points** para todas las tareas tcnicas. Esto es **esperado y correcto** porque el product backlog mide las historias de usuario (valor de negocio) mientras que tasks.md incluye tareas tcnicas de infraestructura, testing y despliegue que no tienen HU directa. No es una inconsistencia problemtica, pero conviene documentarlo explcitamente.

---

## 11. Gaps Identificados

Funcionalidades o aspectos presentes en los requerimientos pero sin cobertura completa en diseo o tareas.

| ID | Gap | Documento afectado | Impacto | Accin |
|---|---|---|---|---|
| G-01 | **Fusin del carrito de sesion (GUEST) al hacer login**  no hay tarea explcita para esto | tasks.md | Medio  afecta la UX de conversion GUEST  CUSTOMER | Agregar sub-tarea en T-08-004 |
| G-02 | **Regla de precios congelados en carrito** (el precio del CartItem no cambia aunque cambie el precio del producto)  es un comportamiento crtico no documentado explcitamente como regla de negocio | requirements.md | Medio  podra generar disputas con clientes | Agregar RN-31 |
| G-03 | **Credenciales externas** (Cloudinary, SMTP, WhatsApp)  no hay tarea de "obtener y verificar credenciales" en Sprint 1 | tasks.md | Alto  bloquea sprints posteriores si no se gestiona a tiempo | Agregar T-01-010 |
| G-04 | **Email de confirmacin de pedido al cliente**  RF-051 solo menciona notificacin al admin. El cliente no recibe confirmacin por email del pedido. | requirements.md | Medio  expectativa bsica de cualquier e-commerce | Agregar RF-048b o actualizar RF-051 |

---

## 12. Mejoras Propuestas

### 12.1 Mejoras de Alta Prioridad

**M-01: Agregar confirmacin de pedido por email al cliente**

Actualmente RF-051 solo notifica al administrador. Se propone agregar:

> **RF-048b (nuevo):** El sistema debe enviar un email de confirmacin al cliente al crear el pedido, incluyendo: nmero de pedido, lista de tems, total y direccin de envo.

Impacto en tasks.md: Agregar sub-tarea en T-09-002 (usar el `EmailService` ya implementado en T-02-007).

**M-02: Documentar explcitamente la regla de precio congelado**

> **RN-31 (nueva):** El precio de un tem del carrito se captura en el momento de ser agregado (`unitPrice`). Si el precio del producto cambia posteriormente, el precio del tem en el carrito **no se actualiza**. El precio definitivo del pedido es el `unitPrice` del carrito en el momento de confirmar.

Esta regla protege tanto al cliente (precio garantizado) como al negocio (no prdidas por cambios de precio en proceso de compra).

**M-03: Middleware de validacin de MIME en imagenes**

Actualizar T-04-002 para incluir validacin de magic bytes con la librera `file-type`:
```typescript
import { fileTypeFromBuffer } from 'file-type';
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp'];
const type = await fileTypeFromBuffer(file.buffer);
if (!type || !ALLOWED_MIME.includes(type.mime)) throw new ValidationError(...);
```

### 12.2 Mejoras de Media Prioridad

**M-04: Paginacin por defecto documentada**

Agregar a `design.md` seccin 15 (Convenciones Generales de API):
- Paginacin por defecto: `page=1`, `limit=12`.
- Lmite mximo: `limit=50` (rechazar requests con `limit > 50` con error 400).

**M-05: Revocar sesiones al cambiar contrasena (perfil)**

Actualizar T-03-001 criterios de aceptacin:
> Al cambiar la contrasena desde el perfil (`PUT /users/profile/password`), se revocan todos los refresh tokens del usuario excepto el de la sesion activa.

**M-06: Tarea de gestion de credenciales externas (Sprint 1)**

> **T-01-010 (nueva):** Obtener y verificar credenciales de servicios externos.
> - Crear cuenta Cloudinary, obtener `CLOUD_NAME`, `API_KEY`, `API_SECRET`.
> - Verificar proveedor SMTP (Gmail con App Password o SendGrid).
> - Obtener nmero de WhatsApp Business.
> - Crear proyecto en Neon, obtener `DATABASE_URL`.
> - Configurar todas las variables en `.env` y verificar conectividad.
> - SP: 1 | Tiempo: 2h | Prioridad:  Crtica.

**M-07: Documentar orden de sprints recomendado**

Actualizar la seccin "Notas de Implementacin" en `tasks.md`:

```
Orden recomendado para un solo desarrollador:
1  2  3  5  6  4  7  8  9  10  11  12  13  14

(Sprints 5 y 6 antes del 4, ya que Productos depende de Categorias y Marcas)
```

**M-08: Agregar Connection Pooling de Neon en variables de entorno**

Actualizar `design.md` seccin de Variables de Entorno y T-01-004 para diferenciar `DATABASE_URL` (directa, para migraciones) de la URL con pooler de Neon (para la aplicacin en produccion).

### 12.3 Mejoras de Baja Prioridad (version futura)

**M-09:** Sistema de notificaciones en tiempo real con WebSockets (para el dashboard del admin cuando llega un nuevo pedido).

**M-10:** Historial de cambios de precio de productos para auditora.

**M-11:** Soporte para imagenes en formato AVIF (mejor compresin que WebP).

**M-12:** Cach de server-side para el catalogo con Redis, cuando el trfico lo justifique.

---

## 13. Correcciones Aplicadas

Las siguientes correcciones se aplican directamente a los documentos:

### 13.1 Correcciones en requirements.md
