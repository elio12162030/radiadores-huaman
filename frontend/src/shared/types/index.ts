// ────────────────────────────────────────────────────────────────────
// API Response Types
// ────────────────────────────────────────────────────────────────────
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  code?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  code: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

// ────────────────────────────────────────────────────────────────────
// User Types
// ────────────────────────────────────────────────────────────────────
export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'CUSTOMER' | 'GUEST';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

// ────────────────────────────────────────────────────────────────────
// Product Types
// ────────────────────────────────────────────────────────────────────
export interface ProductImage {
  id: string;
  url: string;
  publicId: string;
  order: number;
  isMain: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  isActive: boolean;
  categoryId?: string;
  category?: Category;
  brandId?: string;
  brand?: Brand;
  vehicleModels?: VehicleModel[];
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────────────────
// Category Types
// ────────────────────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  order: number;
  productsCount?: number;
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────────────────
// Brand Types
// ────────────────────────────────────────────────────────────────────
export interface VehicleModel {
  id: string;
  name: string;
  brandId: string;
  brand?: Brand;
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  isActive: boolean;
  order: number;
  vehicleModels?: VehicleModel[];
  productsCount?: number;
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────────────────
// Cart Types
// ────────────────────────────────────────────────────────────────────
export interface CartItem {
  id: string;
  cartId: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface Cart {
  id: string;
  userId?: string;
  sessionId?: string;
  items: CartItem[];
  total: number;
  itemsCount: number;
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────────────────
// Order Types
// ────────────────────────────────────────────────────────────────────
export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentMethod = 'CASH' | 'TRANSFER' | 'CARD' | 'YAPE' | 'PLIN';

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user: User;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress?: string;
  notes?: string;
  cancelReason?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────────────────
// Quote Types
// ────────────────────────────────────────────────────────────────────
export type QuoteStatus = 'PENDING' | 'SENT' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';

export interface QuoteItem {
  id: string;
  quoteId: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice?: number;
  subtotal?: number;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  userId?: string;
  user?: User;
  status: QuoteStatus;
  items: QuoteItem[];
  subtotal?: number;
  discount?: number;
  total?: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  message?: string;
  notes?: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────────────────
// Inventory Types
// ────────────────────────────────────────────────────────────────────
export type MovementType = 'IN' | 'OUT' | 'ADJUSTMENT';

export interface InventoryMovement {
  id: string;
  productId: string;
  product: Product;
  type: MovementType;
  quantity: number;
  reason: string;
  userId?: string;
  user?: User;
  createdAt: string;
}

export interface InventoryAlert {
  id: string;
  product: Product;
  currentStock: number;
  minStock: number;
  status: 'LOW' | 'OUT_OF_STOCK';
}

// ────────────────────────────────────────────────────────────────────
// Filter Types
// ────────────────────────────────────────────────────────────────────
export interface ProductFilters {
  search?: string;
  categoryId?: string;
  brandId?: string;
  vehicleModelId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: 'name' | 'price' | 'createdAt';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
