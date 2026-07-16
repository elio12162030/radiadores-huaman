export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:6502/api/v1';

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  PRODUCTS: {
    BASE: '/products',
    BY_ID: (id: string) => `/products/${id}`,
    BY_SKU: (sku: string) => `/products/sku/${sku}`,
    UPLOAD_IMAGES: (id: string) => `/products/${id}/images`,
    DELETE_IMAGE: (productId: string, imageId: string) => `/products/${productId}/images/${imageId}`,
    REORDER_IMAGES: (id: string) => `/products/${id}/images/reorder`,
  },
  CATEGORIES: {
    BASE: '/categories',
    BY_ID: (id: string) => `/categories/${id}`,
  },
  BRANDS: {
    BASE: '/brands',
    BY_ID: (id: string) => `/brands/${id}`,
    VEHICLE_MODELS: (brandId: string) => `/brands/${brandId}/models`,
    VEHICLE_MODEL_BY_ID: (brandId: string, modelId: string) => `/brands/${brandId}/models/${modelId}`,
  },
  CART: {
    BASE: '/cart',
    ADD: '/cart/add',
    UPDATE: (itemId: string) => `/cart/${itemId}`,
    REMOVE: (itemId: string) => `/cart/${itemId}`,
    CLEAR: '/cart/clear',
  },
  ORDERS: {
    BASE: '/orders',
    BY_ID: (id: string) => `/orders/${id}`,
    MY_ORDERS: '/orders/my-orders',
    CANCEL: (id: string) => `/orders/${id}/cancel`,
    EXPORT_CSV: '/orders/export/csv',
  },
  QUOTES: {
    BASE: '/quotes',
    BY_ID: (id: string) => `/quotes/${id}`,
    MY_QUOTES: '/quotes/my-quotes',
  },
  REPORTS: {
    SALES: '/reports/sales',
    INVENTORY: '/reports/inventory',
    CUSTOMERS: '/reports/customers',
  },
  USERS: {
    BASE: '/users',
    BY_ID: (id: string) => `/users/${id}`,
    PROFILE: '/users/profile',
  },
  INVENTORY: {
    BASE: '/inventory',
    BY_PRODUCT_ID: (productId: string) => `/inventory/product/${productId}`,
    ALERTS: '/inventory/alerts',
    MOVEMENTS: '/inventory/movements',
    ADJUST: '/inventory/adjust',
  },
  PROMOTIONS: {
    BASE: '/promotions',
    BY_ID: (id: string) => `/promotions/${id}`,
    ACTIVE: '/promotions/active',
  },
} as const;
