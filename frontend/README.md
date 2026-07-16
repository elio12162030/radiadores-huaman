# Radiadores Huamán - Frontend

Frontend de la plataforma de e-commerce para Radiadores Huamán, desarrollado con React, TypeScript, Vite y Tailwind CSS.

## 🚀 Tecnologías

- **React 19** - Biblioteca para construir interfaces de usuario
- **TypeScript** - Superset tipado de JavaScript
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Framework CSS utility-first
- **React Router DOM** - Enrutamiento para React
- **TanStack Query** - Gestión de estado del servidor
- **Axios** - Cliente HTTP
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de esquemas
- **Lucide React** - Iconos

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── core/                    # Capa de dominio
│   │   ├── domain/
│   │   │   ├── entities/        # Entidades del dominio
│   │   │   ├── repositories/    # Interfaces de repositorios
│   │   │   └── types/           # Tipos del dominio
│   │   └── usecases/            # Casos de uso
│   │
│   ├── infrastructure/          # Capa de infraestructura
│   │   ├── api/                 # Cliente HTTP y servicios
│   │   └── storage/             # Almacenamiento local
│   │
│   ├── presentation/            # Capa de presentación
│   │   ├── components/          # Componentes reutilizables
│   │   │   ├── common/          # Componentes comunes
│   │   │   ├── features/        # Componentes de features
│   │   │   └── layout/          # Componentes de layout
│   │   ├── pages/               # Páginas
│   │   │   └── admin/           # Páginas de administración
│   │   ├── hooks/               # Custom hooks
│   │   ├── context/             # Contextos de React
│   │   └── router/              # Configuración de rutas
│   │
│   ├── shared/                  # Código compartido
│   │   ├── utils/               # Utilidades
│   │   ├── constants/           # Constantes
│   │   └── types/               # Tipos compartidos
│   │
│   ├── assets/                  # Recursos estáticos
│   ├── App.tsx                  # Componente raíz
│   ├── main.tsx                 # Punto de entrada
│   └── style.css                # Estilos globales
│
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Arquitectura

El proyecto sigue los principios de **Clean Architecture** con 4 capas principales:

1. **Domain** - Entidades y reglas de negocio
2. **Application (Use Cases)** - Lógica de aplicación
3. **Infrastructure** - Implementaciones técnicas (API, almacenamiento)
4. **Presentation** - Componentes UI y páginas

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone [repository-url]

# Navegar al directorio
cd frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

## ⚙️ Variables de Entorno

Crear un archivo `.env` con las siguientes variables:

```env
VITE_API_URL=http://localhost:6502/api/v1
VITE_WHATSAPP_NUMBER=51949211150
```

## 🚀 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Verificación de tipos
npm run type-check

# Linting
npm run lint
```

## 📱 Páginas Principales

### Públicas
- `/` - Página de inicio
- `/productos` - Catálogo de productos
- `/productos/:slug` - Detalle de producto
- `/carrito` - Carrito de compras
- `/login` - Inicio de sesión
- `/registro` - Registro de usuarios

### Protegidas (Usuario autenticado)
- `/perfil` - Perfil del usuario
- `/mis-pedidos` - Historial de pedidos
- `/mis-cotizaciones` - Historial de cotizaciones

### Administración
- `/admin/dashboard` - Panel de control
- `/admin/productos` - Gestión de productos
- `/admin/pedidos` - Gestión de pedidos
- `/admin/usuarios` - Gestión de usuarios

## 🔐 Autenticación

El sistema utiliza JWT con:
- Access token (15 minutos)
- Refresh token (7 días) almacenado en cookies HTTP-only

## 🎨 Diseño

- **Colores principales**: Azul (primary) y Gris (secondary)
- **Tipografía**: Inter (body) y Poppins (headings)
- **Framework CSS**: Tailwind CSS
- **Iconos**: Lucide React

## 📦 Backend

El backend está disponible en: [../backend](../backend)

## 👥 Autores

- Equipo de Desarrollo - Radiadores Huamán

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
