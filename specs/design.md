# System Design Document
# Radiadores Huaman  Plataforma de Venta en Linea

**Version:** 1.0.0  
**Fecha:** 10 de julio de 2026  
**Estado:** Borrador  Pendiente de aprobacion  
**Autor:** Equipo de Arquitectura y Producto  
**Proyecto:** Radiadores Huaman  

---

## Tabla de Contenidos

1. [Arquitectura General](#1-arquitectura-general)
2. [Arquitectura Cliente-Servidor](#2-arquitectura-cliente-servidor)
3. [Clean Architecture](#3-clean-architecture)
4. [Diagrama de Componentes](#4-diagrama-de-componentes)
5. [Diagrama de Capas](#5-diagrama-de-capas)
6. [Modelo C4](#6-modelo-c4)
7. [Modelo de Dominio](#7-modelo-de-dominio)
8. [Modelo Entidad-Relacin](#8-modelo-entidad-relacin)
9. [Modelo Relacional](#9-modelo-relacional)
10. [Diagrama UML de Clases](#10-diagrama-uml-de-clases)
11. [Diagrama de Secuencia](#11-diagrama-de-secuencia)
12. [Diagrama de Actividades](#12-diagrama-de-actividades)
13. [Diagrama de Casos de Uso](#13-diagrama-de-casos-de-uso)
14. [Modelo de Base de Datos](#14-modelo-de-base-de-datos)
15. [Diseo de API REST](#15-diseo-de-api-rest)
16. [Autenticacion y Seguridad](#16-autenticacion-y-seguridad)
17. [Diseo Frontend](#17-diseo-frontend)
18. [Estructura de Carpetas](#18-estructura-de-carpetas)
19. [Convenciones y Patrones](#19-convenciones-y-patrones)
20. [Estrategia de Pruebas](#20-estrategia-de-pruebas)
21. [Escalabilidad](#21-escalabilidad)
22. [Seguridad](#22-seguridad)

---

## 1. Arquitectura General

El sistema Radiadores Huaman sigue una **Arquitectura Cliente-Servidor** desacoplada con separacin completa entre frontend y backend. Cada capa es independientemente desplegable, escalable y mantenible.

### 1.1 Vista de Alto Nivel

```

                        INTERNET / CDN                               

                                             
          -       -
             FRONTEND                FRONTEND        
             (Pblico)               (Admin Panel)   
             React + Vite            React + Vite    
             Vercel CDN              Vercel CDN      
                 
                                             
                        HTTPS / REST API     
                   
                              
                   -
                        BACKEND API     
                      Node.js + Express 
                      TypeScript        
                      Render            
                   
                              
              
                                            
    - - -
      PostgreSQL DB    Cloudinary     SMTP Service  
      Neon              (Imagenes)    (Emails)      
      
```

### 1.2 Principios Arquitectnicos

| Principio | Aplicacin en el proyecto |
|---|---|
| **Separacin de preocupaciones** | Frontend, Backend y BD son capas completamente independientes |
| **API First** | El backend expone una API REST; el frontend es solo un consumidor |
| **Stateless** | El backend no mantiene estado de sesion; todo se valida por JWT |
| **Single Responsibility** | Cada mdulo, clase y funcin tiene una nica razn para cambiar |
| **Dependency Inversion** | Las capas superiores dependen de abstracciones, no de implementaciones concretas |
| **DRY** | Lgica compartida centralizada; sin duplicacin de cdigo |
| **KISS** | Soluciones simples y directas; complejidad solo cuando es necesaria |

---

## 2. Arquitectura Cliente-Servidor

### 2.1 Frontend (Cliente)

```
NAVEGADOR DEL USUARIO
 React SPA (Single Page Application)
    Routing  React Router v6
    Estado global  Context API + TanStack Query (server state)
    Formularios  React Hook Form + Zod
    HTTP Client  Axios con interceptors
    Estilos  Tailwind CSS
    Build  Vite

 Desplegado en: Vercel (CDN global)
```

**Responsabilidades del cliente:**
- Renderizado de la interfaz de usuario.
- Gestion del estado de UI (modales, formularios, navegacin).
- Cach de datos del servidor con TanStack Query.
- Validacin de formularios en el cliente (complementaria, no nica).
- Manejo de tokens JWT (almacenamiento seguro en memoria + refresh token en httpOnly cookie).

### 2.2 Backend (Servidor)

```
SERVIDOR NODE.JS
 Express.js (Framework HTTP)
    Capa de rutas (Routes)
    Capa de controladores (Controllers)
    Capa de servicios / Use Cases
    Capa de repositorios (Repositories)
    Middlewares globales

 Prisma ORM  PostgreSQL (Neon)
 JWT + Bcrypt  Autenticacion
 Cloudinary SDK  Imagenes
 Nodemailer  Emails
 Desplegado en: Render
```

**Responsabilidades del servidor:**
- Validacin de todas las entradas (Zod).
- Autenticacion y autorizacin (JWT + roles).
- Lgica de negocio (use cases).
- Acceso y persistencia de datos (repositories + Prisma).
- Integracin con servicios externos (Cloudinary, SMTP).

### 2.3 Comunicacin

| Aspecto | Decisin |
|---|---|
| Protocolo | HTTPS (TLS 1.2+) |
| Formato | JSON |
| Autenticacion | Bearer Token (JWT) en Authorization header |
| Versionado de API | `/api/v1/` |
| CORS | Lista blanca de orgenes (Vercel domain + localhost en dev) |
| Timeout | 30 segundos mximo por request |

---

## 3. Clean Architecture

El backend implementa **Clean Architecture** con 4 capas concntricas. Las dependencias siempre apuntan hacia adentro (hacia el dominio).

```
-
           4. INFRASTRUCTURE LAYER (Frameworks)           
      
           3. INTERFACE LAYER (Controllers)             
              
           2. APPLICATION LAYER (Use Cases)           
                      
            1. DOMAIN LAYER (Entities)              
            - Entities                              
            - Value Objects                         
            - Domain Services                       
            - Repository Interfaces                 
                      
         - Use Cases / Application Services           
         - DTOs (Data Transfer Objects)               
              
      - Controllers (Express Route Handlers)            
      - Request/Response mapping                        
      
   - Prisma Repository Implementations                    
   - Express Framework                                    
   - Cloudinary Service                                   
   - Email Service                                        

```

### 3.1 Descripcion de Capas

**1. Domain Layer (ncleo)**
- Entidades del negocio: `User`, `Product`, `Order`, `Cart`, `Category`, `Brand`, etc.
- Interfaces de repositorios: `IUserRepository`, `IProductRepository`, etc.
- Reglas de negocio puras (sin dependencias externas).
- Value Objects: `Email`, `Money`, `OrderNumber`, `StockLevel`.

**2. Application Layer (use cases)**
- Casos de uso: `CreateOrderUseCase`, `RegisterCustomerUseCase`, `UpdateStockUseCase`, etc.
- Orquesta las entidades del dominio para cumplir un objetivo especfico.
- Define los DTOs de entrada y salida.
- Depende nicamente de las interfaces del dominio (nunca de implementaciones concretas).

**3. Interface Layer (controllers)**
- Controllers Express que reciben `Request` y emiten `Response`.
- Mapean los DTOs de HTTP a los DTOs de los use cases.
- Manejan validacin HTTP y autenticacion a nivel de ruta.
- No contienen lgica de negocio.

**4. Infrastructure Layer (implementaciones)**
- Implementaciones concretas de los repositorios con Prisma.
- Servicios de Cloudinary, Nodemailer.
- Configuracion de Express, middleware, routing.
- Dependencias inyectadas mediante un contenedor simple.

### 3.2 Flujo de una Request

```
HTTP Request
    
    -
[Middleware: Auth JWT + Role Check + Rate Limit]
    
    -
[Controller: Validar input con Zod, extraer DTO]
    
    -
[Use Case: Ejecutar lgica de negocio]
    
     [Domain Entity: Aplicar reglas de negocio]
    
     [Repository Interface: Operaciones de datos]
              
              -
        [Prisma Repository: SQL via ORM]
              
              -
        [PostgreSQL - Neon]
    
    -
[Controller: Mapear resultado a HTTP Response]
    
    -
HTTP Response (JSON)
```

---

## 4. Diagrama de Componentes

```

                          FRONTEND (React)                           
                                                                     
        
    Public          Auth            Admin Panel               
    Pages           Pages           Pages                     
    - Home          - Login         - Dashboard               
    - Catalog       - Register      - Products CRUD           
    - Product       - Recovery      - Orders Mgmt             
    - Cart                          - Inventory               
    - Orders                        - Reports                 
        
                                                                 
  --- 
                Shared Components Library                         
    Button, Input, Modal, Table, Card, Badge, Spinner,            
    Pagination, Breadcrumb, Toast, WhatsAppButton                 
   
                                                                    
  -   
                     Services / Hooks Layer                       
    useAuth | useCart | useProducts | useOrders | useQuotes       
    TanStack Query (cache) | Axios HTTP client                    
     

                               HTTPS REST API
-
                          BACKEND (Node.js + Express)                
                                                                     
   
                        API Router (/api/v1)                       
    /auth | /users | /products | /categories | /brands            
    /inventory | /cart | /orders | /quotes | /reports             
   
                                                                    
  - 
                      Middleware Stack                             
    CORS | Helmet | Rate Limit | Auth JWT | Role Guard | Logger   
   
                                                                    
  -     
   Controllers    Use Cases      Repositories  Services    
   (Interface)   (Application) (Infrastruc.)   (Infra.)    
       

                                                 
-   -   -
  PostgreSQL         Cloudinary        SMTP Email     
  (Neon)             (Images)          Service        
      
```

---

## 5. Diagrama de Capas

```

                   PRESENTATION LAYER                    
              (React Components + Pages)                 
   Responsabilidad: Renderizar UI, capturar eventos      

                   APPLICATION LAYER                     
          (Custom Hooks + TanStack Query)                
   Responsabilidad: Orquestar datos, gestionar estado    

                   SERVICE LAYER                         
              (Axios Services / API Client)              
   Responsabilidad: Comunicacin HTTP con el backend     

                   API BOUNDARY (REST)                   
                  HTTPS JSON Interface                   

                   INTERFACE LAYER                       
             (Express Controllers + Routes)              
   Responsabilidad: HTTP in/out, validacin de request   

                   APPLICATION LAYER                     
                 (Use Cases / Services)                  
   Responsabilidad: Lgica de aplicacin, orquestacin  

                    DOMAIN LAYER                         
          (Entities + Interfaces + Value Objects)        
   Responsabilidad: Reglas de negocio puras              

                 INFRASTRUCTURE LAYER                    
     (Prisma Repositories + Cloudinary + Email)          
   Responsabilidad: Implementaciones concretas           

                    DATA LAYER                           
              (PostgreSQL via Neon)                      
   Responsabilidad: Persistencia de datos                

```

---

## 6. Modelo C4

### Nivel 1: Diagrama de Contexto del Sistema

```

                    SYSTEM CONTEXT                        
                                                          
                               
   Cliente  Explorar, comprar,  -                
   (User)     pedir cotizacin          RADIADORES   
                                HUAMN      
                                           SYSTEM      
                                            
    Admin   Gestionar negocio,  -   Web App      
    (User)    ver reportes              + REST API   
                               
                                                        
                               
                                                      
             -     -          
              Cloudinary        SMTP                 
              (Imagenes)        (Emails)             
                  -          

```

### Nivel 2: Diagrama de Contenedores

```

                         CONTAINERS                               
                                                                  
           
     Web Application              Admin SPA                   
     (React SPA)                  (React SPA)                 
     Vercel                       Vercel                      
     TypeScript+Vite              TypeScript+Vite             
           
                                                                
                              
                             HTTPS / REST JSON                   
             -         
                        API Application                         
                     (Node.js + Express)                        
                        Render                                  
                        TypeScript + Prisma                     
                      
                                                                 
         -                                  
             Database                                           
             PostgreSQL                                          
             Neon                                               
                                           

```

### Nivel 3: Diagrama de Componentes (Backend)

```

                     API APPLICATION                             
                                                                 
       
    Auth           Products       Orders                  
    Component      Component      Component               
                               
    Controller     Controller     Controller              
    UseCase        UseCase        UseCase                 
    Repository     Repository     Repository              
       
       
    Cart           Inventory      Reports                 
    Component      Component      Component               
       
                                                                 
     
                Shared Infrastructure                         
    PrismaClient | CloudinaryService | EmailService           
    JwtService | CryptoService | Logger                       
     

```

---

## 7. Modelo de Dominio

### 7.1 Entidades del Dominio

```
         
      User                       Product        
         -
 id                        id                   
 name                      sku                  
 email                     name                 
 password (hash)           description          
 phone                     price                
 role                      stock                
 isActive                  minStock (alert)     
 lastLoginAt               isActive             
 createdAt                 categoryId           
          createdAt            
 register()               -
 login()                   isAvailable()        
 changePassword()          isStockCritical()    
 hasRole()                 applyPromotion()     
         
                                       
                
             Category        ProductImage         Compatibility 
                
           id               id                   id             
           name             url (Cloudinary)     productId      
           description      publicId             brandId        
           slug             order                vehicleModelId 
           isActive         isMain              
             

         
      Brand                   VehicleModel      
         -
 id              - id                   
 name                      name                 
 logoUrl                   year                 
 isActive                  brandId              
         -

         
      Cart                     CartItem         
         -
 id              -1:N id                   
 userId                    cartId               
 createdAt                 productId            
          quantity             
 getTotalItems()           unitPrice            
 getTotalPrice()          -
 clear()         


         
      Order                    OrderItem        
         -
 id              -1:N id                   
 orderNumber               orderId              
 userId                    productId            
 status                    quantity             
 totalAmount               unitPrice            
 shippingAddress           subtotal             
 notes                    -
 createdAt       

 canBeCancelled()
 confirm()       
 cancel()        
 nextStatus()    


      
  InventoryMovement             Quote            
      -
 id                         id                   
 productId                  userId               
 type (IN/OUT/ADJ)          status               
 quantity                   message              
 reason                     responsePrice        
 userId (who did it)        responseNotes        
 createdAt                  expiresAt            
       createdAt            
                             -


     Promotion       

 id                  
 productId           
 discountedPrice     
 startDate           
 endDate             
 isActive            

 isValid()           

```

### 7.2 Enumeraciones del Dominio

```typescript
// Estado del pedido
enum OrderStatus {
  PENDING     = 'PENDING',      // Recin creado, sin confirmar
  CONFIRMED   = 'CONFIRMED',    // Confirmado por admin
  PROCESSING  = 'PROCESSING',   // En preparacin
  SHIPPED     = 'SHIPPED',      // Despachado
  DELIVERED   = 'DELIVERED',    // Entregado al cliente
  CANCELLED   = 'CANCELLED'     // Cancelado
}

// Estado de cotizacin
enum QuoteStatus {
  PENDING    = 'PENDING',       // Recibida, sin revisar
  REVIEWED   = 'REVIEWED',      // Revisada por admin
  APPROVED   = 'APPROVED',      // Aprobada con precio
  REJECTED   = 'REJECTED'       // Rechazada
}

// Rol de usuario
enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN       = 'ADMIN',
  CUSTOMER    = 'CUSTOMER'
}

// Tipo de movimiento de inventario
enum InventoryMovementType {
  IN          = 'IN',           // Entrada de mercanca
  OUT         = 'OUT',          // Salida por pedido
  ADJUSTMENT  = 'ADJUSTMENT'    // Ajuste manual
}
```

---

## 8. Modelo Entidad-Relacin

### 8.1 Diagrama ER (Textual)

```
USERS ||o{ ORDERS : "places"
USERS ||o{ QUOTES : "requests"
USERS |||{ CARTS : "has"
USERS ||o{ INVENTORY_MOVEMENTS : "performs"

PRODUCTS }o|| CATEGORIES : "belongs to"
PRODUCTS ||o{ PRODUCT_IMAGES : "has"
PRODUCTS ||o{ CART_ITEMS : "appears in"
PRODUCTS ||o{ ORDER_ITEMS : "included in"
PRODUCTS ||o{ QUOTE_ITEMS : "referenced in"
PRODUCTS ||o{ INVENTORY_MOVEMENTS : "tracked by"
PRODUCTS ||o{ COMPATIBILITIES : "has"
PRODUCTS ||o| PROMOTIONS : "has"

BRANDS ||o{ VEHICLE_MODELS : "has"
VEHICLE_MODELS ||o{ COMPATIBILITIES : "used in"

CARTS ||o{ CART_ITEMS : "contains"
ORDERS ||o{ ORDER_ITEMS : "contains"
QUOTES ||o{ QUOTE_ITEMS : "contains"
```

### 8.2 Diagrama ER Detallado

```
                
     USERS                    PRODUCTS                   CATEGORIES    
                
 PK id (uuid)             PK id (uuid)                PK id (uuid)     
    name                     sku (unique)                name          
    lastName                 name                        description   
    email(unique)            description                 slug (unique) 
    password                 price (decimal)             isActive      
    phone                    stock (int)                 createdAt     
    role (enum)              minStock (int)          
    isActive                 isActive                         -
    lastLoginAt           FK categoryId 
    createdAt             FK brandId                  
    updatedAt                weight                        BRANDS       
            dimensions               
                              createdAt                 PK id (uuid)     
                              updatedAt                    name          
                                    logoUrl       
                                                          isActive      
                  -                                  createdAt     
             -          
            PRODUCT_IMG    COMPATIBIL.       
                       
            PK id           PK id                   VEHICLE_MODELS  
            FK productId    FK productId          
               url          FK brandId       PK id (uuid)     
               publicId     FK modelId -     name          
               order                      year          
               isMain                                  FK brandId       
                                        
         
           
                                 ORDERS                              
         -  PK id | orderNumber | FK userId | status (enum)        
             totalAmount | shippingAddress | notes | createdAt      
           
                                    
                           -
                               ORDER_ITEMS     
                           -
                            PK id              
                            FK orderId         
                            FK productId       
                               quantity        
                               unitPrice       
                               subtotal        
                           
         
           
                                  CARTS                              
         -  PK id | FK userId (unique) | createdAt | updatedAt     
           
                                    
                           -
                               CART_ITEMS      
                           -
                            PK id              
                            FK cartId          
                            FK productId       
                               quantity        
                               unitPrice       
                           
         
           
         -  QUOTES: id | FK userId | status | message | response   
           
                                    
                           -
                               QUOTE_ITEMS     
                           -
                            PK id | FK quoteId 
                            FK productId       
                               quantity        
                           
         
           
         - INVENTORY_MOVEMENTS: id | FK productId | FK userId      
             type | quantity | reason | createdAt                    
            
```

---

## 9. Modelo Relacional

### Esquema completo de tablas

```sql
-- USUARIOS
users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100) NOT NULL,
  last_name   VARCHAR(100) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,  -- bcrypt hash
  phone       VARCHAR(20),
  role        user_role NOT NULL DEFAULT 'CUSTOMER',
  is_active   BOOLEAN NOT NULL DEFAULT true,
  last_login  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- REFRESH TOKENS
refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token       VARCHAR(512) UNIQUE NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL,
  is_revoked  BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- PASSWORD RESET TOKENS
password_resets (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token       VARCHAR(512) UNIQUE NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL,
  used_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- CATEGORAS
categories (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  slug        VARCHAR(120) UNIQUE NOT NULL,
  is_active   BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- MARCAS DE VEHCULOS
brands (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100) UNIQUE NOT NULL,
  logo_url    VARCHAR(500),
  is_active   BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- MODELOS DE VEHCULOS
vehicle_models (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100) NOT NULL,
  year        VARCHAR(20),
  brand_id    UUID NOT NULL REFERENCES brands(id) ON DELETE RESTRICT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(name, brand_id)
)

-- PRODUCTOS
products (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku         VARCHAR(50) UNIQUE NOT NULL,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  price       DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  min_stock   INTEGER NOT NULL DEFAULT 5,
  is_active   BOOLEAN NOT NULL DEFAULT true,
  weight      DECIMAL(8,3),
  dimensions  VARCHAR(100),
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  brand_id    UUID REFERENCES brands(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- IMGENES DE PRODUCTOS
product_images (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url         VARCHAR(500) NOT NULL,
  public_id   VARCHAR(255) NOT NULL,  -- Cloudinary public_id
  order       SMALLINT NOT NULL DEFAULT 0,
  is_main     BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- COMPATIBILIDADES PRODUCTO-VEHCULO
compatibilities (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id      UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  brand_id        UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  vehicle_model_id UUID REFERENCES vehicle_models(id) ON DELETE CASCADE,
  UNIQUE(product_id, brand_id, vehicle_model_id)
)

-- PROMOCIONES
promotions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id       UUID UNIQUE NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  discounted_price DECIMAL(10,2) NOT NULL,
  start_date       TIMESTAMPTZ NOT NULL,
  end_date         TIMESTAMPTZ NOT NULL,
  is_active        BOOLEAN NOT NULL DEFAULT true,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- CARRITOS
carts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- TEMS DEL CARRITO
cart_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id     UUID NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity    INTEGER NOT NULL CHECK (quantity > 0),
  unit_price  DECIMAL(10,2) NOT NULL,  -- precio al momento de agregar
  UNIQUE(cart_id, product_id)
)

-- PEDIDOS
orders (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number     VARCHAR(20) UNIQUE NOT NULL,  -- RH-2026-0001
  user_id          UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  status           order_status NOT NULL DEFAULT 'PENDING',
  total_amount     DECIMAL(10,2) NOT NULL,
  shipping_address TEXT NOT NULL,
  notes            TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- TEMS DEL PEDIDO
order_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id    UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity    INTEGER NOT NULL CHECK (quantity > 0),
  unit_price  DECIMAL(10,2) NOT NULL,  -- precio en el momento del pedido
  subtotal    DECIMAL(10,2) NOT NULL
)

-- COTIZACIONES
quotes (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  status           quote_status NOT NULL DEFAULT 'PENDING',
  message          TEXT NOT NULL,
  response_price   DECIMAL(10,2),
  response_notes   TEXT,
  responded_by     UUID REFERENCES users(id) ON DELETE SET NULL,
  responded_at     TIMESTAMPTZ,
  expires_at       TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
)

-- TEMS DE COTIZACIN
quote_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id    UUID NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
  product_id  UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name VARCHAR(255) NOT NULL,  -- desnormalizado por si se elimina el producto
  quantity    INTEGER NOT NULL CHECK (quantity > 0)
)

-- MOVIMIENTOS DE INVENTARIO
inventory_movements (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  type        inventory_movement_type NOT NULL,
  quantity    INTEGER NOT NULL,  -- positivo = entrada, negativo = salida
  reason      TEXT NOT NULL,
  order_id    UUID REFERENCES orders(id) ON DELETE SET NULL,  -- si viene de un pedido
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)
```

### ndices para Rendimiento

```sql
-- Bsqueda de productos
CREATE INDEX idx_products_name ON products USING gin(to_tsvector('spanish', name));
CREATE INDEX idx_products_category ON products(category_id) WHERE is_active = true;
CREATE INDEX idx_products_brand ON products(brand_id) WHERE is_active = true;
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_stock ON products(stock) WHERE stock <= min_stock;

-- Pedidos
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_orders_number ON orders(order_number);

-- Inventario
CREATE INDEX idx_inventory_product ON inventory_movements(product_id);
CREATE INDEX idx_inventory_created ON inventory_movements(created_at DESC);

-- Tokens
CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id) WHERE is_revoked = false;
```

---

## 10. Diagrama UML de Clases

### 10.1 Capa de Dominio

```
interface                       interface
IUserRepository                   IProductRepository
             
+ findById(id): User|null         + findById(id): Product|null
+ findByEmail(email): User|null   + findAll(filters): Product[]
+ create(data): User              + create(data): Product
+ update(id, data): User          + update(id, data): Product
+ delete(id): void                + delete(id): void
                                  + updateStock(id, qty): Product
                                  + findByCriteria(f): Product[]

entity                          entity
User                              Product
        
- id: string                      - id: string
- name: string                    - sku: string
- lastName: string                - name: string
- email: Email (VO)               - description: string
- password: string                - price: Money (VO)
- phone: string                   - stock: StockLevel (VO)
- role: UserRole                  - minStock: number
- isActive: boolean               - isActive: boolean
- lastLoginAt: Date               - categoryId: string
        - brandId: string
+ hasRole(role): boolean          
+ isAdmin(): boolean              + isAvailable(): boolean
+ activate(): void                + isStockCritical(): boolean
+ deactivate(): void              + getCurrentPrice(): Money
                                  + hasCompatibility(): boolean

value object    value object    value object
Email             Money             StockLevel
          
- value: string   - amount: number  - quantity: number
  - currency: str   
+ validate()          + isAvailable(): boolean
+ equals(): bool  + toString()      + isCritical(min): boolean
                  + isZero()        + canFulfill(qty): boolean

entity
Order

- id: string
- orderNumber: string
- userId: string
- status: OrderStatus
- items: OrderItem[]
- totalAmount: Money
- shippingAddress: string
- notes: string
- createdAt: Date

+ canBeCancelled(): boolean
+ confirm(): void
+ cancel(): void
+ ship(): void
+ deliver(): void
+ getNextAllowedStatuses(): OrderStatus[]
+ calculateTotal(): Money
```

### 10.2 Capa de Aplicacin (Use Cases)

```
use case                        use case
RegisterCustomerUseCase           CreateOrderUseCase
          
- userRepo: IUserRepository       - orderRepo: IOrderRepository
- cryptoService: ICrypto          - cartRepo: ICartRepository
          - productRepo: IProductRepository
+ execute(dto): UserDTO           - inventoryRepo: IInventoryRepo
                                  
use case                        + execute(dto): OrderDTO
LoginUseCase

- userRepo: IUserRepository       use case
- jwtService: IJwtService         UpdateOrderStatusUseCase
- cryptoService: ICrypto          
          - orderRepo: IOrderRepository
+ execute(dto): TokenDTO          - inventoryRepo: IInventoryRepo
                                  
use case                        + execute(dto): OrderDTO
GetProductCatalogUseCase

- productRepo: IProductRepository

+ execute(filters): PagedDTO
```

---

## 11. Diagrama de Secuencia

### 11.1 Flujo: Registro e Inicio de Sesion

```
Cliente          Frontend         Backend API        Database
                                                      
   Completa -                                  
       formulario                                     
                     POST -                  
                      /auth/register                  
                                     Validate Zod -
                                     findByEmail() -
                                    - null 
                                     bcrypt hash -
                                     create user -
                                    - user created 
                                     emit JWT 
                    - 201                   
                      {accessToken,                   
                       refreshToken}                  
  - Redirige                                   
      al inicio                                       
```

### 11.2 Flujo: Realizar un Pedido

```
Cliente        Frontend       Backend API      Database      Inventory
                                                              
   Confirma -                                            
     pedido                                                   
                   POST -                             
                   /orders                                    
                   {cartId,addr}                              
                                  Auth JWT -              
                                  getCart() -              
                                 - cartItems               
                                  validateStock-
                                 - stockOK 
                                                               
                                  BEGIN TRANSACTION -
                                  createOrder() -
                                  createOrderItems() -
                                  decrementStock() -
                                  logInventoryMovement() -
                                  clearCart() -
                                  COMMIT -
                                 - order created 
                  - 201                              
                    {orderNumber}                             
  - Redirige                                             
     a /orders/id                                             
```

### 11.3 Flujo: Renovacin de Access Token

```
Frontend              Backend API
                         
   Request con -
     token expirado        Verifica JWT
                           TokenExpiredError
  - 401 Unauthorized 
  
   POST /auth/refresh -
     {refreshToken}         Valida refresh token en DB
                            Verifica no expirado/revocado
                            Genera nuevo access token
                            Rota refresh token (invalida viejo, crea nuevo)
  - 200 
    {newAccessToken,       
     newRefreshToken}      
  
   Retry original -
     request                
```

---

## 12. Diagrama de Actividades

### 12.1 Proceso de Compra Completo

```
[Inicio]
    
    -
[Cliente accede al catalogo]
    
    -
[Busca / filtra productos]
    
    -
[Selecciona producto  Ve detalle]
    
    -
[Producto en stock?]
     No - [Muestra "Sin stock"] - [Contactar WhatsApp?]
                                            
     S                                     -
    -                                  [Abre WhatsApp]
[Selecciona cantidad]
    
    -
[Agrega al carrito]
    
    -
[Continuar comprando?]
     S - [Vuelve al catalogo]
    
     No
    -
[Accede al carrito]
    
    -
[Est autenticado?]
     No - [Login/Registro] - [Vuelve al carrito]
    
     S
    -
[Revisa tems y total]
    
    -
[Modifica cantidades?]
     S - [Actualiza carrito] - [Vuelve a revisar]
    
     No
    -
[Ingresa direccin de envo]
    
    -
[Confirma pedido]
    
    -
[Backend: Valida stock atmicamente]
    
    -
[Stock suficiente para todos?]
     No - [Notifica al cliente] - [Actualiza carrito]
    
     S
    -
[Crea pedido + Descuenta stock + Vaca carrito]
    
    -
[Muestra confirmacin con nmero de pedido]
    
    -
[Admin recibe notificacin de nuevo pedido]
    
    -
[Fin]
```

### 12.2 Proceso de Gestion de Pedido (Admin)

```
[Admin recibe notificacin]
    
    -
[Accede al panel de pedidos]
    
    -
[Filtra pedidos PENDING]
    
    -
[Selecciona pedido  Ver detalle]
    
    -
[Revisa tems, cliente, direccin]
    
    -
[Pedido vlido?]
     No - [CANCELLED] - [Repone stock] - [Fin]
    
     S
    -
[CONFIRMED  PROCESSING]
    
    -
[Prepara el pedido fsicamente]
    
    -
[PROCESSING  SHIPPED]
    
    -
[Despacha con transportista]
    
    -
[SHIPPED  DELIVERED]
    
    -
[Pedido completado]
    
    -
[Fin]
```

---

## 13. Diagrama de Casos de Uso

```
-
                    SISTEMA RADIADORES HUAMN                    
                                                                  
                                                      
              Ver Catalogo  
     GUEST    Buscar Productos   
              Ver Detalle Producto  
              Filtrar (Categora/Marca/Modelo)  
              Contactar WhatsApp   
              Registrarse   
              Iniciar Sesion   
    Recuperar Contrasena   
                                                                  
                                                      
              (hereda GUEST)   
   CUSTOMER   Gestionar Carrito  
              Realizar Pedido  
              Ver Historial Pedidos  
              Cancelar Pedido  
              Solicitar Cotizacin  
              Ver Cotizaciones  
              Gestionar Perfil  
                                                      
                                                                  
                                                      
              Gestionar Productos  
     ADMIN    Gestionar Categorias  
              Gestionar Marcas/Modelos  
              Gestionar Inventario  
              Gestionar Pedidos  
              Gestionar Cotizaciones  
              Gestionar Promociones  
              Ver Dashboard  
              Ver Reportes  
                                                      
                                                                  
                                                      
     SUPER    (hereda ADMIN)   
     ADMIN    Gestionar Administradores   
                                                      

```

---

## 14. Modelo de Base de Datos (Prisma Schema)

El schema de Prisma es la fuente de verdad para la base de datos. Se generar en `backend/prisma/schema.prisma`.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

//  ENUMS 

enum UserRole {
  SUPER_ADMIN
  ADMIN
  CUSTOMER
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

enum QuoteStatus {
  PENDING
  REVIEWED
  APPROVED
  REJECTED
}

enum InventoryMovementType {
  IN
  OUT
  ADJUSTMENT
}

//  MODELS 

model User {
  id          String    @id @default(uuid())
  name        String    @db.VarChar(100)
  lastName    String    @db.VarChar(100)
  email       String    @unique @db.VarChar(255)
  password    String    @db.VarChar(255)
  phone       String?   @db.VarChar(20)
  role        UserRole  @default(CUSTOMER)
  isActive    Boolean   @default(true)
  lastLoginAt DateTime?

  cart                  Cart?
  orders                Order[]
  quotes                Quote[]
  quotesResponded       Quote[]              @relation("QuoteResponder")
  inventoryMovements    InventoryMovement[]
  refreshTokens         RefreshToken[]
  passwordResets        PasswordReset[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model RefreshToken {
  id        String   @id @default(uuid())
  token     String   @unique @db.VarChar(512)
  userId    String
  expiresAt DateTime
  isRevoked Boolean  @default(false)
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@map("refresh_tokens")
}

model PasswordReset {
  id        String    @id @default(uuid())
  token     String    @unique @db.VarChar(512)
  userId    String
  expiresAt DateTime
  usedAt    DateTime?
  createdAt DateTime  @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("password_resets")
}

model Category {
  id          String    @id @default(uuid())
  name        String    @unique @db.VarChar(100)
  description String?   @db.Text
  slug        String    @unique @db.VarChar(120)
  isActive    Boolean   @default(true)
  products    Product[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@map("categories")
}

model Brand {
  id             String         @id @default(uuid())
  name           String         @unique @db.VarChar(100)
  logoUrl        String?        @db.VarChar(500)
  isActive       Boolean        @default(true)
  vehicleModels  VehicleModel[]
  products       Product[]
  compatibilities Compatibility[]
  createdAt      DateTime       @default(now())
  updatedAt      DateTime       @updatedAt

  @@map("brands")
}

model VehicleModel {
  id              String          @id @default(uuid())
  name            String          @db.VarChar(100)
  year            String?         @db.VarChar(20)
  brandId         String
  compatibilities Compatibility[]
  createdAt       DateTime        @default(now())

  brand Brand @relation(fields: [brandId], references: [id], onDelete: Restrict)

  @@unique([name, brandId])
  @@map("vehicle_models")
}

model Product {
  id          String   @id @default(uuid())
  sku         String   @unique @db.VarChar(50)
  name        String   @db.VarChar(255)
  description String?  @db.Text
  price       Decimal  @db.Decimal(10, 2)
  stock       Int      @default(0)
  minStock    Int      @default(5)
  isActive    Boolean  @default(true)
  weight      Decimal? @db.Decimal(8, 3)
  dimensions  String?  @db.VarChar(100)
  categoryId  String
  brandId     String?

  category            Category              @relation(fields: [categoryId], references: [id], onDelete: Restrict)
  brand               Brand?               @relation(fields: [brandId], references: [id], onDelete: SetNull)
  images              ProductImage[]
  compatibilities     Compatibility[]
  cartItems           CartItem[]
  orderItems          OrderItem[]
  quoteItems          QuoteItem[]
  inventoryMovements  InventoryMovement[]
  promotion           Promotion?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([categoryId])
  @@index([brandId])
  @@map("products")
}

model ProductImage {
  id        String   @id @default(uuid())
  productId String
  url       String   @db.VarChar(500)
  publicId  String   @db.VarChar(255)
  order     Int      @default(0)
  isMain    Boolean  @default(false)
  createdAt DateTime @default(now())

  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@map("product_images")
}

model Compatibility {
  id             String  @id @default(uuid())
  productId      String
  brandId        String
  vehicleModelId String?

  product      Product       @relation(fields: [productId], references: [id], onDelete: Cascade)
  brand        Brand         @relation(fields: [brandId], references: [id], onDelete: Cascade)
  vehicleModel VehicleModel? @relation(fields: [vehicleModelId], references: [id], onDelete: Cascade)

  @@unique([productId, brandId, vehicleModelId])
  @@map("compatibilities")
}

model Promotion {
  id               String   @id @default(uuid())
  productId        String   @unique
  discountedPrice  Decimal  @db.Decimal(10, 2)
  startDate        DateTime
  endDate          DateTime
  isActive         Boolean  @default(true)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@map("promotions")
}

model Cart {
  id        String     @id @default(uuid())
  userId    String     @unique
  items     CartItem[]
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("carts")
}

model CartItem {
  id        String  @id @default(uuid())
  cartId    String
  productId String
  quantity  Int
  unitPrice Decimal @db.Decimal(10, 2)

  cart    Cart    @relation(fields: [cartId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([cartId, productId])
  @@map("cart_items")
}

model Order {
  id              String      @id @default(uuid())
  orderNumber     String      @unique @db.VarChar(20)
  userId          String
  status          OrderStatus @default(PENDING)
  totalAmount     Decimal     @db.Decimal(10, 2)
  shippingAddress String      @db.Text
  notes           String?     @db.Text
  items           OrderItem[]
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Restrict)

  @@index([userId])
  @@index([status])
  @@index([createdAt(sort: Desc)])
  @@map("orders")
}

model OrderItem {
  id        String  @id @default(uuid())
  orderId   String
  productId String
  quantity  Int
  unitPrice Decimal @db.Decimal(10, 2)
  subtotal  Decimal @db.Decimal(10, 2)

  order   Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product Product @relation(fields: [productId], references: [id], onDelete: Restrict)

  @@map("order_items")
}

model Quote {
  id             String      @id @default(uuid())
  userId         String
  status         QuoteStatus @default(PENDING)
  message        String      @db.Text
  responsePrice  Decimal?    @db.Decimal(10, 2)
  responseNotes  String?     @db.Text
  respondedById  String?
  respondedAt    DateTime?
  expiresAt      DateTime?
  items          QuoteItem[]
  createdAt      DateTime    @default(now())
  updatedAt      DateTime    @updatedAt

  user        User  @relation(fields: [userId], references: [id], onDelete: Restrict)
  respondedBy User? @relation("QuoteResponder", fields: [respondedById], references: [id], onDelete: SetNull)

  @@map("quotes")
}

model QuoteItem {
  id          String  @id @default(uuid())
  quoteId     String
  productId   String?
  productName String  @db.VarChar(255)
  quantity    Int

  quote   Quote    @relation(fields: [quoteId], references: [id], onDelete: Cascade)
  product Product? @relation(fields: [productId], references: [id], onDelete: SetNull)

  @@map("quote_items")
}

model InventoryMovement {
  id        String                @id @default(uuid())
  productId String
  userId    String
  type      InventoryMovementType
  quantity  Int
  reason    String                @db.Text
  orderId   String?
  createdAt DateTime              @default(now())

  product Product @relation(fields: [productId], references: [id], onDelete: Cascade)
  user    User    @relation(fields: [userId], references: [id], onDelete: Restrict)

  @@index([productId])
  @@index([createdAt(sort: Desc)])
  @@map("inventory_movements")
}
```

---

## 15. Diseo de API REST

### 15.1 Convenciones Generales

| Aspecto | Convencin |
|---|---|
| Base URL | `https://api.radiadores-huaman.com/api/v1` |
| Formato | JSON (Content-Type: application/json) |
| Autenticacion | Bearer Token en `Authorization` header |
| Paginacin | Query params: `?page=1&limit=12` (default: page=1, limit=12, mximo limit=50) |
| Ordenamiento | Query params: `?sortBy=name&order=asc` |
| Filtros | Query params: `?categoryId=xxx&brandId=yyy` |
| Errores | Objeto: `{ success: false, message: string, errors?: [] }` |
| xito | Objeto: `{ success: true, data: any, meta?: pagination }` |

### 15.2 Cdigos HTTP Utilizados

| Cdigo | Significado | Cundo se usa |
|---|---|---|
| 200 OK | xito general | GET, PUT, PATCH exitosos |
| 201 Created | Recurso creado | POST exitosos |
| 204 No Content | Eliminado sin cuerpo | DELETE exitosos |
| 400 Bad Request | Datos invlidos | Errores de validacin |
| 401 Unauthorized | No autenticado | Token ausente o invlido |
| 403 Forbidden | Sin permisos | Rol insuficiente |
| 404 Not Found | No encontrado | Recurso inexistente |
| 409 Conflict | Conflicto de datos | Email duplicado, SKU duplicado |
| 422 Unprocessable | Lgica de negocio | Stock insuficiente, estado invlido |
| 429 Too Many Req | Rate limit | Exceso de peticiones |
| 500 Internal Error | Error del servidor | Errores no controlados |

### 15.3 Endpoints por Mdulo

#### AUTH  `/api/v1/auth`

| Mtodo | Endpoint | Auth | Descripcion |
|---|---|---|---|
| POST | `/register` | No | Registro de nuevo cliente |
| POST | `/login` | No | Iniciar sesion |
| POST | `/logout` | S | Cerrar sesion (revoca refresh token) |
| POST | `/refresh` | No | Renovar access token con refresh token |
| POST | `/forgot-password` | No | Solicitar recuperacin de contrasena |
| POST | `/reset-password` | No | Restablecer contrasena con token |
| GET | `/me` | S | Obtener perfil del usuario autenticado |

#### USERS  `/api/v1/users`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | S | ADMIN+ | Listar todos los usuarios |
| GET | `/:id` | S | ADMIN+ | Obtener usuario por ID |
| PUT | `/profile` | S | CUSTOMER+ | Actualizar perfil propio |
| PUT | `/profile/password` | S | CUSTOMER+ | Cambiar contrasena propia |
| POST | `/admins` | S | SUPER_ADMIN | Crear nuevo administrador |
| PATCH | `/:id/status` | S | SUPER_ADMIN | Activar/desactivar usuario |

#### CATEGORIES  `/api/v1/categories`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | No | Pblico | Listar categorias activas |
| GET | `/:id` | No | Pblico | Obtener categora por ID |
| POST | `/` | S | ADMIN+ | Crear categora |
| PUT | `/:id` | S | ADMIN+ | Editar categora |
| DELETE | `/:id` | S | ADMIN+ | Eliminar categora (sin productos) |

#### BRANDS  `/api/v1/brands`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | No | Pblico | Listar marcas activas |
| GET | `/:id` | No | Pblico | Obtener marca con modelos |
| GET | `/:id/models` | No | Pblico | Obtener modelos de una marca |
| POST | `/` | S | ADMIN+ | Crear marca |
| PUT | `/:id` | S | ADMIN+ | Editar marca |
| DELETE | `/:id` | S | ADMIN+ | Eliminar marca |
| POST | `/:id/models` | S | ADMIN+ | Agregar modelo a marca |
| DELETE | `/:id/models/:modelId` | S | ADMIN+ | Eliminar modelo |

#### PRODUCTS  `/api/v1/products`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | No | Pblico | Listar productos con filtros y paginacin |
| GET | `/:id` | No | Pblico | Obtener producto por ID |
| GET | `/sku/:sku` | No | Pblico | Obtener producto por SKU |
| POST | `/` | S | ADMIN+ | Crear producto |
| PUT | `/:id` | S | ADMIN+ | Editar producto |
| PATCH | `/:id/status` | S | ADMIN+ | Activar/desactivar producto |
| DELETE | `/:id` | S | ADMIN+ | Eliminar producto |
| POST | `/:id/images` | S | ADMIN+ | Subir imagenes a Cloudinary |
| DELETE | `/:id/images/:imageId` | S | ADMIN+ | Eliminar imagen |
| PUT | `/:id/images/reorder` | S | ADMIN+ | Reordenar imagenes |
| POST | `/:id/compatibility` | S | ADMIN+ | Agregar compatibilidad |
| DELETE | `/:id/compatibility/:compId` | S | ADMIN+ | Eliminar compatibilidad |

**Query params de GET `/products`:**
```
?page=1
&limit=12
&search=hilux (full-text en name, sku, description)
&categoryId=uuid
&brandId=uuid
&vehicleModelId=uuid
&minPrice=0
&maxPrice=1000
&inStock=true
&sortBy=price|name|createdAt
&order=asc|desc
```

#### INVENTORY  `/api/v1/inventory`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | S | ADMIN+ | Listar inventario con niveles de stock |
| GET | `/alerts` | S | ADMIN+ | Productos con stock crtico |
| GET | `/movements` | S | ADMIN+ | Historial de movimientos |
| GET | `/movements/:productId` | S | ADMIN+ | Movimientos de un producto |
| POST | `/adjust` | S | ADMIN+ | Ajuste manual de stock |

#### CART  `/api/v1/cart`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | S | CUSTOMER+ | Obtener carrito del usuario |
| POST | `/items` | S | CUSTOMER+ | Agregar tem al carrito |
| PUT | `/items/:productId` | S | CUSTOMER+ | Actualizar cantidad de un tem |
| DELETE | `/items/:productId` | S | CUSTOMER+ | Eliminar tem del carrito |
| DELETE | `/` | S | CUSTOMER+ | Vaciar carrito |

#### ORDERS  `/api/v1/orders`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/my` | S | CUSTOMER+ | Historial de pedidos del cliente |
| GET | `/my/:id` | S | CUSTOMER+ | Detalle de pedido propio |
| POST | `/` | S | CUSTOMER+ | Crear pedido desde el carrito |
| PATCH | `/my/:id/cancel` | S | CUSTOMER+ | Cancelar pedido propio |
| GET | `/` | S | ADMIN+ | Listar todos los pedidos (admin) |
| GET | `/:id` | S | ADMIN+ | Detalle de cualquier pedido |
| PATCH | `/:id/status` | S | ADMIN+ | Cambiar estado del pedido |

**Query params de GET `/orders` (admin):**
```
?page=1&limit=20
&status=PENDING|CONFIRMED|...
&userId=uuid
&dateFrom=2026-01-01
&dateTo=2026-12-31
```

#### QUOTES  `/api/v1/quotes`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/my` | S | CUSTOMER+ | Cotizaciones del cliente |
| GET | `/my/:id` | S | CUSTOMER+ | Detalle de cotizacin propia |
| POST | `/` | S | CUSTOMER+ | Solicitar cotizacin |
| GET | `/` | S | ADMIN+ | Listar todas las cotizaciones |
| GET | `/:id` | S | ADMIN+ | Detalle de cualquier cotizacin |
| PATCH | `/:id/respond` | S | ADMIN+ | Responder cotizacin |
| PATCH | `/:id/approve` | S | ADMIN+ | Aprobar cotizacin |
| PATCH | `/:id/reject` | S | ADMIN+ | Rechazar cotizacin |

#### PROMOTIONS  `/api/v1/promotions`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/` | No | Pblico | Listar promociones vigentes |
| POST | `/` | S | ADMIN+ | Crear promocin para un producto |
| PUT | `/:id` | S | ADMIN+ | Editar promocin |
| DELETE | `/:id` | S | ADMIN+ | Eliminar promocin |

#### REPORTS  `/api/v1/reports`

| Mtodo | Endpoint | Auth | Rol | Descripcion |
|---|---|---|---|---|
| GET | `/dashboard` | S | ADMIN+ | KPIs del dashboard |
| GET | `/sales` | S | ADMIN+ | Ventas por perodo |
| GET | `/top-products` | S | ADMIN+ | Top 10 productos vendidos |
| GET | `/orders/export` | S | ADMIN+ | Exportar pedidos en CSV |

**Query params de `/reports/sales`:**
```
?period=day|week|month|year
&dateFrom=2026-01-01
&dateTo=2026-12-31
```

### 15.4 Estructura de Respuesta Estndar

```typescript
// Respuesta exitosa con datos
{
  "success": true,
  "data": { ... } | [ ... ],
  "meta": {          // solo en listados paginados
    "page": 1,
    "limit": 12,
    "total": 150,
    "totalPages": 13,
    "hasNext": true,
    "hasPrev": false
  }
}

// Respuesta de error
{
  "success": false,
  "message": "Descripcion del error para el usuario",
  "errors": [         // solo en errores de validacin
    {
      "field": "email",
      "message": "El email no es vlido"
    }
  ],
  "code": "INVALID_CREDENTIALS"   // cdigo interno opcional
}
```

---

## 16. Autenticacion y Seguridad

### 16.1 Flujo de Autenticacion JWT

```
1. REGISTRO / LOGIN
    Backend genera:
       access_token: JWT firmado (HS256, 15 min)
         payload: { sub: userId, role: UserRole, iat, exp }
       refresh_token: UUID v4 random (7 das)
           Almacenado hasheado en DB (tabla refresh_tokens)
           Enviado al cliente como httpOnly cookie
   
2. REQUEST AUTENTICADA
    Cliente enva: Authorization: Bearer <access_token>
    Middleware verifica firma y expiracin
    Extrae userId y role  disponibles en req.user
   
3. RENOVACIN (token expirado)
    Cliente enva: cookie con refresh_token
    Backend verifica token en DB (no expirado, no revocado)
    Genera nuevo access_token
    Rota el refresh_token (invalida el viejo, crea nuevo)
    Retorna: { accessToken, refreshToken }

4. LOGOUT
    Backend marca el refresh_token como revocado en DB
```

### 16.2 Middleware Stack (orden de ejecucin)

```typescript
// Orden de middlewares en cada request:

app.use(helmet())                    // 1. Headers de seguridad HTTP
app.use(cors(corsOptions))           // 2. CORS con whitelist
app.use(express.json({ limit: '1mb' }))  // 3. Parse JSON (1MB max para JSON)
app.use(requestLogger)              // 4. Logging de requests
app.use('/api/v1/auth', rateLimiter) // 5. Rate limiting en auth
app.use('/api/v1', router)           // 6. Rutas de la API
app.use(notFoundHandler)             // 7. 404 handler
app.use(globalErrorHandler)         // 8. Manejo centralizado de errores
```

### 16.3 Permisos por Rol

```
Endpoint / Accin              GUEST    CUSTOMER   ADMIN    SUPER_ADMIN

Ver catalogo                                             
Ver detalle producto                                     
Buscar / filtrar                                         
Contactar WhatsApp                                       
Registrarse / Login                                        
Gestionar carrito                                          
Realizar pedido                                            
Ver pedidos propios                                        
Cancelar pedido propio                                     
Solicitar cotizacin                                       
Gestionar perfil propio                                   
CRUD Productos                                             
CRUD Categorias                                            
CRUD Marcas                                                
Gestionar Inventario                                       
Gestionar Pedidos (todos)                                  
Gestionar Cotizaciones                                     
Dashboard y Reportes                                       
Gestionar Administradores                                   
```

### 16.4 Validaciones con Zod

```typescript
// Ejemplo de schema de validacin para crear producto
const CreateProductSchema = z.object({
  sku: z.string().min(3).max(50).regex(/^[A-Z0-9-_]+$/),
  name: z.string().min(3).max(255).trim(),
  description: z.string().max(2000).optional(),
  price: z.number().positive().multipleOf(0.01),
  stock: z.number().int().min(0),
  minStock: z.number().int().min(0).default(5),
  categoryId: z.string().uuid(),
  brandId: z.string().uuid().optional(),
  weight: z.number().positive().optional(),
  dimensions: z.string().max(100).optional(),
})
```

---

## 17. Diseo Frontend

### 17.1 Mapa de Navegacin

```
/ (Home)
 /catalog                           Catalogo completo
    /catalog/:id                   Detalle de producto
 /cart                              Carrito de compras
 /auth
    /auth/login                    Inicio de sesion
    /auth/register                 Registro
    /auth/forgot-password          Solicitar recuperacin
    /auth/reset-password?token=   Nueva contrasena
 /account (requiere CUSTOMER)
    /account/profile               Editar perfil
    /account/orders                Historial de pedidos
       /account/orders/:id        Detalle de pedido
    /account/quotes                Historial de cotizaciones
        /account/quotes/:id        Detalle de cotizacin
 /admin (requiere ADMIN+)
     /admin/dashboard               Dashboard con KPIs
     /admin/products                Lista de productos
        /admin/products/new        Crear producto
        /admin/products/:id/edit   Editar producto
     /admin/categories              Gestion de categorias
     /admin/brands                  Gestion de marcas/modelos
     /admin/inventory               Control de inventario
     /admin/orders                  Gestion de pedidos
        /admin/orders/:id          Detalle de pedido
     /admin/quotes                  Gestion de cotizaciones
        /admin/quotes/:id          Detalle de cotizacin
     /admin/promotions              Gestion de promociones
     /admin/users                   Gestion de usuarios (SUPER_ADMIN)
     /admin/reports                 Reportes y exportaciones
```

### 17.2 Wireframes Textuales

#### Pgina de Inicio (/)

```

 NAVBAR: [Logo] [Catalogo] [Buscar...________] [Cart] [Login]

                                                                
              HERO: "Radiadores para tu vehculo"              
         [Subtitle: Calidad garantizada para todo tipo]        
              [Btn: Ver catalogo] [Btn: Cotizar]               
                                                               

  Categorias Destacadas                                         
  [Radiadores Agua] [Radiadores Aceite] [Mangueras] [...]      

  Productos Destacados                          Ver todos     
             
    [Img]       [Img]       [Img]       [Img]        
   Nombre      Nombre      Nombre      Nombre        
   S/120.00    S/89.00     S/340.00    S/210.00      
   En stock    En stock    Limitado    En stock      
  [Agregar]   [Agregar]   [Agregar]   [Agregar]      
             

  Promociones del Mes                                          
  [Banner de oferta con cuenta regresiva]                      

  FOOTER: [Contacto] [WhatsApp] [Redes] [Categorias]          
           Botn flotante WhatsApp                           

```

#### Catalogo (/catalog)

```

 NAVBAR                                                         

                    Resultados: 48 productos    [Grid|List]    
  FILTROS                                                      
             ...      
  Categora          [img]    [img]    [img]            
  - Radiadores       Nombre   Nombre   Nombre           
  - Mangueras        S/120    S/ 89    S/340            
  - Tapas                       
                                                               
  Marca Vehculo       ...      
  - Toyota           [img]    [img]    [img]            
  - Nissan           Nombre   Nombre   Nombre           
  - Hyundai          S/180    S/210    S/ 95            
                                
  Modelo                                                       
  - Hilux                  - 1  2  3  4  5 -                  
  - Corolla                                                    
                                                               
  Disponibilidad                                               
   En stock                                                   
                                                               
  [Limpiar]                                                    

```

#### Detalle de Producto (/catalog/:id)

```

 NAVBAR > Catalogo > Radiadores > Nombre del Producto           

                                                                
       
                             Nombre del Producto           
      [Imagen Principal]     SKU: RH-001                   
                                     
                             S/ 120.00                     
                             ~~S/ 150.00~~ (si promo)      
                                     
  [Thumb][Thumb][Thumb]        En stock (15 unidades)    
               
                               Cantidad: [] [2] [+]         
                               [  Agregar al carrito  ]      
                               [  Consultar WhatsApp  ]      
                                       
                               Compatible con:               
                               Toyota Hilux / Corolla        
                               Nissan Frontier               
                               
                                                                
  Descripcion del Producto                                     
  [Texto completo de descripcin...]                           
                                                                
  Productos Relacionados                                       
  [Card] [Card] [Card] [Card]                                  

```

#### Dashboard Admin (/admin/dashboard)

```

 SIDEBAR: [Dashboard][Productos][Categorias][Marcas]           
          [Inventario][Pedidos][Cotizaciones][Reportes]         

  Dashboard                               Hoy: 10/07/2026      
                                                                
      
   Ventas Hoy     Pedidos        Stock      Ingresos  
    S/ 2,450      Pendientes     Crtico      Mes     
    +12% ayer         8             3       S/48,200  
      
                                                                
  Ventas por perodo                    ltimos Pedidos        
      
    Grfico de barras/linea        #RH-001 Pendiente $120  
    [Day][Week][Month][Year]       #RH-002 Enviado   $340  
     #RH-003 Entregado $89   
                                      
  Stock Crtico                     Top Productos              
      
    Radiad. Hilux   2 uds       1. Radiador Corolla     
    Manguera Nissan 1 ud        2. Tapa Radiador        
    Tapa Toyota    4 uds        3. Manguera Hilux       
      

```

### 17.3 Paleta de Colores

```
PRIMARIOS

Primary-900   #0c2340   (Azul marino oscuro  textos, ttulos)
Primary-700   #1a3a5c   (Azul marino  navbar, sidebar)
Primary-500   #1e5799   (Azul  botones primarios, links)
Primary-300   #5b9bd5   (Azul claro  hover states)
Primary-100   #dce9f5   (Azul muy claro  backgrounds suaves)

ACENTO

Accent-600    #c84b11   (Naranja oscuro  CTA principal, precios)
Accent-500    #e55a1c   (Naranja  botones de accin, badges)
Accent-300    #f5956a   (Naranja claro  hover)
Accent-100    #fde8da   (Naranja muy claro  backgrounds)

NEUTROS

Gray-900      #111827   (Texto principal)
Gray-700      #374151   (Texto secundario)
Gray-500      #6b7280   (Texto muted)
Gray-300      #d1d5db   (Bordes)
Gray-100      #f3f4f6   (Backgrounds claros)
White         #ffffff   (Background principal)

SEMNTICOS

Success       #16a34a   (Verde  en stock, entregado)
Warning       #d97706   (Amarillo  stock limitado, pendiente)
Error         #dc2626   (Rojo  sin stock, cancelado, errores)
Info          #2563eb   (Azul  informacin general)
```

### 17.4 Tipografa

```
FAMILIA PRINCIPAL: Inter (Google Fonts)
Uso: Todo el contenido de texto

FAMILIA SECUNDARIA: Poppins (Google Fonts)
Uso: Ttulos principales (h1, h2), nombres de productos

ESCALA TIPOGRFICA (Tailwind CSS)

text-xs      12px / 0.75rem    Badges, labels pequeos
text-sm      14px / 0.875rem   Texto secundario, metadata
text-base    16px / 1rem       Texto del cuerpo
text-lg      18px / 1.125rem   Subttulos de seccin
text-xl      20px / 1.25rem    Ttulos de tarjeta
text-2xl     24px / 1.5rem     Ttulos de pgina
text-3xl     30px / 1.875rem   Ttulos principales
text-4xl     36px / 2.25rem    Hero headline

PESOS

font-normal  400   Texto del cuerpo
font-medium  500   Labels, botones secundarios
font-semibold 600  Subttulos, precios destacados
font-bold    700   Ttulos, botones primarios
```

### 17.5 Breakpoints (Responsive Design)

```
MOBILE FIRST  Tailwind CSS Breakpoints

xs   < 375px     Mviles pequeos
sm    640px     Mviles grandes
md    768px     Tablets
lg    1024px    Laptops
xl    1280px    Desktops
2xl   1536px    Pantallas grandes

GRILLA DE PRODUCTOS
Mobile (xs-sm):  1 columna
Tablet (md):     2 columnas
Desktop (lg):    3 columnas
Wide (xl+):      4 columnas
```

### 17.6 Componentes Reutilizables

```
TOMOS (components/ui/)

Button           Variantes: primary, secondary, outline, ghost, danger
                  Tamaos: sm, md, lg
                  Estados: loading, disabled
Input            Label, placeholder, error message, icon
Textarea         Similar a Input
Select           Opciones, placeholder
Badge            Variantes: success, warning, error, info, default
Spinner          Indicador de carga
Avatar           Imagen con fallback a iniciales
Tooltip          Hover informativo

MOLCULAS (components/common/)

ProductCard      Imagen, nombre, precio, stock badge, botn
SearchBar        Input con botn de bsqueda y limpiar
FilterPanel      Panel lateral de filtros
Pagination       Botones prev/next con pginas numeradas
Modal            Dialog con overlay, ttulo, contenido, acciones
Toast            Notificaciones temporales (success/error/info)
ConfirmDialog    Modal de confirmacin de acciones destructivas
EmptyState       Pantalla cuando no hay resultados
ErrorBoundary    Captura errores de React
ImageGallery     Galera con imagen principal y thumbnails
WhatsAppButton   Botn flotante y en linea
Table            Tabla con sorting, seleccin, acciones
FormField        Input + label + error integrado

ORGANISMOS (components/layouts/)

Navbar           Barra de navegacin pblica
AdminSidebar     Sidebar del panel admin
Footer           Pie de pgina pblico
AdminLayout      Layout wrapper para pginas admin
PublicLayout     Layout wrapper para pginas pblicas
CartDrawer       Panel lateral del carrito
```

---

## 18. Estructura de Carpetas

### 18.1 Frontend

```
frontend/
 public/
    favicon.ico
    logo.svg
 src/
    assets/                    # Imagenes estticas, iconos
       images/
   
    components/                # Componentes reutilizables
       ui/                    # tomos: Button, Input, Badge...
       common/                # Molculas: ProductCard, Modal...
       layouts/               # Organismos: Navbar, AdminSidebar...
   
    pages/                     # Pginas / Vistas
       public/                # Pginas sin autenticacion
          Home.tsx
          Catalog.tsx
          ProductDetail.tsx
       auth/                  # Pginas de autenticacion
          Login.tsx
          Register.tsx
          ForgotPassword.tsx
          ResetPassword.tsx
       account/               # Pginas del cliente autenticado
          Profile.tsx
          Orders.tsx
          OrderDetail.tsx
          Quotes.tsx
          QuoteDetail.tsx
       cart/
          Cart.tsx
       admin/                 # Panel administrativo
           Dashboard.tsx
           products/
              ProductList.tsx
              ProductForm.tsx
              ProductImages.tsx
           categories/
              CategoryList.tsx
           brands/
              BrandList.tsx
           inventory/
              InventoryList.tsx
              InventoryMovements.tsx
           orders/
              OrderList.tsx
              OrderDetail.tsx
           quotes/
              QuoteList.tsx
              QuoteDetail.tsx
           promotions/
              PromotionList.tsx
           users/
              UserList.tsx
           reports/
               Reports.tsx
   
    hooks/                     # Custom hooks
       useAuth.ts
       useCart.ts
       useProducts.ts
       useOrders.ts
       useDebounce.ts
   
    services/                  # Llamadas a la API (Axios)
       api.ts                 # Instancia Axios + interceptors
       auth.service.ts
       product.service.ts
       category.service.ts
       brand.service.ts
       cart.service.ts
       order.service.ts
       quote.service.ts
       inventory.service.ts
       report.service.ts
   
    store/                     # Estado global (Context API)
       AuthContext.tsx
       CartContext.tsx
   
    types/                     # TypeScript interfaces y tipos
       user.types.ts
       product.types.ts
       order.types.ts
       cart.types.ts
       quote.types.ts
       api.types.ts           # ApiResponse, PaginationMeta
   
    utils/                     # Funciones de utilidad
       formatters.ts          # Formateo de precios, fechas
       validators.ts          # Validaciones compartidas
       constants.ts           # Constantes de la app
   
    router/                    # Configuracion de rutas
       index.tsx
       PrivateRoute.tsx       # Guard para rutas autenticadas
       AdminRoute.tsx         # Guard para rutas de admin
   
    App.tsx
    main.tsx
    vite-env.d.ts

 .env.example
 .eslintrc.json
 index.html
 package.json
 tailwind.config.ts
 tsconfig.json
 vite.config.ts
```

### 18.2 Backend

```
backend/
 prisma/
    schema.prisma              # Esquema de la BD
    migrations/                # Migraciones de Prisma
    seed.ts                    # Datos iniciales

 src/
    domain/                    # Capa de Dominio (ncleo)
       entities/
          User.ts
          Product.ts
          Order.ts
          Cart.ts
          Quote.ts
       value-objects/
          Email.ts
          Money.ts
          StockLevel.ts
       repositories/          # Interfaces de repositorios
          IUserRepository.ts
          IProductRepository.ts
          IOrderRepository.ts
          ICartRepository.ts
          IQuoteRepository.ts
          IInventoryRepository.ts
       enums/
           UserRole.ts
           OrderStatus.ts
           QuoteStatus.ts
   
    application/               # Capa de Aplicacin (Use Cases)
       auth/
          RegisterCustomerUseCase.ts
          LoginUseCase.ts
          LogoutUseCase.ts
          RefreshTokenUseCase.ts
          ForgotPasswordUseCase.ts
          ResetPasswordUseCase.ts
       products/
          GetProductCatalogUseCase.ts
          GetProductByIdUseCase.ts
          CreateProductUseCase.ts
          UpdateProductUseCase.ts
          DeleteProductUseCase.ts
       orders/
          CreateOrderUseCase.ts
          GetOrdersByUserUseCase.ts
          UpdateOrderStatusUseCase.ts
          CancelOrderUseCase.ts
       cart/
          GetCartUseCase.ts
          AddToCartUseCase.ts
          UpdateCartItemUseCase.ts
          RemoveFromCartUseCase.ts
       inventory/
          GetInventoryUseCase.ts
          AdjustStockUseCase.ts
       quotes/
          CreateQuoteUseCase.ts
          RespondQuoteUseCase.ts
       dtos/                  # Data Transfer Objects
           auth.dto.ts
           product.dto.ts
           order.dto.ts
           cart.dto.ts
   
    infrastructure/            # Capa de Infraestructura
       repositories/          # Implementaciones con Prisma
          PrismaUserRepository.ts
          PrismaProductRepository.ts
          PrismaOrderRepository.ts
          PrismaCartRepository.ts
          PrismaQuoteRepository.ts
          PrismaInventoryRepository.ts
       services/
          CloudinaryService.ts
          EmailService.ts
          JwtService.ts
          CryptoService.ts
       database/
           prisma.client.ts   # Singleton de PrismaClient
   
    interface/                 # Capa de Interfaz (Controllers)
       controllers/
          auth.controller.ts
          user.controller.ts
          product.controller.ts
          category.controller.ts
          brand.controller.ts
          inventory.controller.ts
          cart.controller.ts
          order.controller.ts
          quote.controller.ts
          report.controller.ts
       routes/
          index.ts           # Router principal
          auth.routes.ts
          user.routes.ts
          product.routes.ts
          category.routes.ts
          brand.routes.ts
          inventory.routes.ts
          cart.routes.ts
          order.routes.ts
          quote.routes.ts
          report.routes.ts
       middleware/
          auth.middleware.ts  # Verificar JWT
          role.middleware.ts  # Verificar roles
          validate.middleware.ts # Validacin Zod
          upload.middleware.ts   # Multer para imagenes
          rateLimiter.middleware.ts
       validators/            # Schemas Zod por mdulo
           auth.schemas.ts
           product.schemas.ts
           order.schemas.ts
           cart.schemas.ts
   
    config/                    # Configuraciones
       env.ts                 # Variables de entorno validadas
       cors.ts
       cloudinary.ts
   
    shared/                    # Cdigo compartido
       errors/
          AppError.ts        # Clase base de errores
          NotFoundError.ts
          ValidationError.ts
          AuthError.ts
          BusinessRuleError.ts
       utils/
          orderNumber.util.ts
          slug.util.ts
          pagination.util.ts
       types/
           express.d.ts       # Extensin del tipo Request
   
    app.ts                     # Configuracion Express

 server.ts                      # Entry point
 .env.example
 .eslintrc.json
 package.json
 tsconfig.json
```

---

## 19. Convenciones y Patrones

### 19.1 Convenciones de Nombrado

| Elemento | Convencin | Ejemplo |
|---|---|---|
| Archivos React (componentes) | PascalCase | `ProductCard.tsx` |
| Archivos de servicio / hook | camelCase | `product.service.ts`, `useCart.ts` |
| Archivos de entidades | PascalCase | `Product.ts` |
| Archivos de use cases | PascalCase | `CreateOrderUseCase.ts` |
| Variables / funciones | camelCase | `getProductById`, `totalAmount` |
| Constantes | UPPER_SNAKE_CASE | `MAX_CART_ITEMS`, `JWT_EXPIRY` |
| Interfaces | PascalCase con I prefix | `IProductRepository` |
| Types / DTOs | PascalCase con sufijo | `CreateProductDto`, `ProductResponseDto` |
| Enumeraciones | PascalCase | `OrderStatus`, `UserRole` |
| CSS Classes (Tailwind) | kebab-case (se usa directamente) | `text-gray-700 font-semibold` |
| Rutas de API | kebab-case plural | `/api/v1/order-items` |
| Columnas de BD | snake_case | `order_number`, `created_at` |

### 19.2 Patrones Implementados

| Patrn | Dnde se aplica | Beneficio |
|---|---|---|
| Repository Pattern | Acceso a datos en backend | Desacopla la lgica de negocio del ORM |
| Use Case Pattern | Lgica de aplicacin | Una clase = una operacin de negocio |
| DTO Pattern | Entrada/salida de use cases | Tipos explcitos sin exponer entidades |
| Factory Pattern | Creacin de entidades complejas | Centraliza la creacin con validaciones |
| Singleton | PrismaClient, Logger | Una sola instancia de conexin a BD |
| Decorator | Middleware de Express | Composicin de comportamiento en rutas |
| Observer | TanStack Query cache invalidation | Reactividad automtica en UI |
| Strategy | Sorting/filtering de productos | Intercambiable sin cambiar el use case |

### 19.3 Reglas de Cdigo

```typescript
//  CORRECTO: Use case con responsabilidad nica
class CreateOrderUseCase {
  constructor(
    private readonly orderRepo: IOrderRepository,
    private readonly cartRepo: ICartRepository,
    private readonly inventoryRepo: IInventoryRepository,
  ) {}

  async execute(dto: CreateOrderDto): Promise<OrderResponseDto> {
    // 1. Validar que el carrito existe y tiene tems
    // 2. Validar stock para cada tem
    // 3. Crear el pedido en transaccin
    // 4. Descontar stock
    // 5. Vaciar carrito
    // 6. Retornar DTO de respuesta
  }
}

//  CORRECTO: Controller delgado
class OrderController {
  async create(req: Request, res: Response): Promise<void> {
    const dto = CreateOrderSchema.parse(req.body);
    const order = await this.createOrderUseCase.execute({
      ...dto,
      userId: req.user.id,
    });
    res.status(201).json({ success: true, data: order });
  }
}

//  INCORRECTO: Lgica de negocio en el controller
class OrderController {
  async create(req: Request, res: Response): Promise<void> {
    //  No hacer consultas directas a Prisma en controllers
    const cart = await prisma.cart.findUnique({ where: { userId: req.user.id } });
    //  No implementar reglas de negocio aqu
    if (cart.items.length === 0) throw new Error('Carrito vaco');
    // ...
  }
}
```

### 19.4 Manejo de Errores

```typescript
// Jerarqua de errores del backend
AppError (base)
 NotFoundError       (404)  Recurso no encontrado
 ValidationError     (400)  Datos de entrada invlidos
 AuthError           (401)  No autenticado
 ForbiddenError      (403)  Sin permisos
 ConflictError       (409)  Duplicados, conflictos
 BusinessRuleError   (422)  Regla de negocio violada
 ExternalServiceError (503)  Cloudinary, SMTP, etc.

// Middleware global de errores
function globalErrorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      code: err.code,
    });
  }
  // Error no controlado  500
  logger.error(err);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
  });
}
```

---

## 20. Estrategia de Pruebas

### 20.1 Tipos de Pruebas

| Tipo | Herramienta | Cobertura objetivo | Cundo ejecutar |
|---|---|---|---|
| Unit Tests (Backend) | Vitest / Jest | Use cases y entidades del dominio | En cada commit |
| Integration Tests | Supertest | Endpoints de la API | En cada PR |
| Unit Tests (Frontend) | Vitest + RTL | Componentes crticos | En cada commit |
| E2E Tests | Playwright | Flujos crticos del usuario | Antes de deploy |
| Manual Testing | Chrome DevTools | Responsive, UX | Al completar cada historia |

### 20.2 Prioridad de Pruebas

**Crtico (obligatorio antes de deploy):**
1. Autenticacion: registro, login, refresh token, logout.
2. Flujo de pedido: carrito  pedido  descuento de stock.
3. Validacin de stock: no oversell.
4. Control de acceso: rutas protegidas por rol.

**Importante:**
5. CRUD de productos.
6. Gestion de inventario.
7. Cotizaciones.

**Deseable:**
8. Dashboard y reportes.
9. Componentes de UI.

### 20.3 Estrategia de Testing en Backend

```
// Ejemplo: Test de CreateOrderUseCase
describe('CreateOrderUseCase', () => {
  it('debe crear un pedido y descontar stock', async () => {
    // Arrange: mock de repositories
    // Act: useCase.execute(dto)
    // Assert: pedido creado, stock decrementado, carrito vaco
  });

  it('debe lanzar BusinessRuleError si el stock es insuficiente', async () => {
    // Arrange: stock = 0
    // Act + Assert: expect(() => ...).toThrow(BusinessRuleError)
  });

  it('debe asignar nmero de pedido con formato RH-YYYY-NNNN', async () => {
    // ...
  });
});
```

---

## 21. Escalabilidad

### 21.1 Estrategia de Escalabilidad

| Dimensin | Estrategia actual | Estrategia futura |
|---|---|---|
| **Horizontal** | Backend stateless  mltiples instancias en Render | Load balancer + N instancias |
| **Base de datos** | Connection pooling con Prisma + ndices | Read replicas para consultas de reportes |
| **Cach** | TanStack Query en el cliente | Redis para cach del servidor (stock, catalogo) |
| **Imagenes** | Cloudinary CDN global | Ya escalable por diseo |
| **Bsqueda** | Full-text search de PostgreSQL | Elasticsearch para bsquedas avanzadas |
| **Colas** | No implementado en v1 | Bull Queue para emails y notificaciones async |

### 21.2 Optimizaciones de Base de Datos

```sql
-- ndices compuestos para consultas frecuentes
CREATE INDEX idx_products_active_category 
  ON products(category_id, is_active) 
  WHERE is_active = true;

CREATE INDEX idx_orders_user_status 
  ON orders(user_id, status);

CREATE INDEX idx_order_items_order 
  ON order_items(order_id);

-- Paginacin eficiente con cursor
-- Usar keyset pagination para tablas grandes en lugar de OFFSET
```

### 21.3 Optimizaciones de Frontend

```typescript
// Code splitting por ruta
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const Catalog = lazy(() => import('@/pages/public/Catalog'));

// Infinite scroll para catalogo (alternativa a paginacin)
const { data, fetchNextPage } = useInfiniteQuery(...)

// Imagenes lazy loading
<img loading="lazy" src={product.imageUrl} alt={product.name} />

// Memoizacin de componentes costosos
const ProductCard = memo(({ product }) => { ... });
```

---

## 22. Seguridad

### 22.1 Medidas de Seguridad Implementadas

| Amenaza | Mitigacin |
|---|---|
| **SQL Injection** | Prisma ORM usa queries parametrizadas por defecto |
| **XSS** | React escapa HTML por defecto; sanitizar inputs de texto libre |
| **CSRF** | Tokens JWT en header (no en cookies para API); httpOnly para refresh |
| **Brute Force** | Rate limiting en `/auth/*`: 10 req/min por IP; bloqueo de cuenta tras 5 intentos |
| **Token Theft** | Access token de corta duracin (15 min); refresh token rotation |
| **Exposicin de datos** | DTOs controlan exactamente qu se retorna; nunca exponer password hash |
| **Inyeccin de headers** | Helmet.js configura CSP, HSTS, X-Frame-Options, etc. |
| **CORS** | Whitelist de orgenes; no `*` en produccion |
| **Datos sensibles en logs** | Nunca loggear passwords, tokens, ni datos de pago |
| **Dependencias vulnerables** | `npm audit` en CI; dependencias con versiones fijas |
| **Variables de entorno** | `.env` nunca commiteado; `.env.example` sin valores reales |

### 22.2 Headers de Seguridad (Helmet.js)

```
Content-Security-Policy: default-src 'self'; img-src 'self' https://res.cloudinary.com
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

### 22.3 Variables de Entorno Requeridas

```bash
# backend/.env.example

# Application
NODE_ENV=development
PORT=3001
API_URL=http://localhost:3001

# Backend
DATABASE_URL=postgresql://user:password@host:5432/radiadores_db
# Para produccion con Neon: usar URL con connection pooler para la app
# DATABASE_URL_DIRECT se usa solo para migraciones (npx prisma migrate deploy)

# JWT
JWT_SECRET=your-256-bit-secret-here
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@radiadores-huaman.com
SMTP_PASS=your-smtp-password
EMAIL_FROM=Radiadores Huaman <noreply@radiadores-huaman.com>

# Frontend URL (for CORS and email links)
FRONTEND_URL=http://localhost:5173

# WhatsApp
WHATSAPP_NUMBER=51999999999

# frontend/.env.example

VITE_API_URL=http://localhost:3001/api/v1
VITE_WHATSAPP_NUMBER=51999999999
VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
```

---

## Control de Versiones del Documento

| Version | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0.0 | 10/07/2026 | Equipo de Arquitectura | Version inicial completa |

---

*Este documento es la referencia tcnica de diseo para el proyecto Radiadores Huaman.*  
*Todos los cambios arquitectnicos deben ser reflejados en este documento antes de implementarse.*
