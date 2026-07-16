import { Order, OrderStatus, OrderItem, Prisma } from '@prisma/client';

export type PaymentMethodValue = 'CASH' | 'TRANSFER' | 'CARD' | 'YAPE' | 'PLIN';

export interface CreateOrderData {
  orderNumber: string;
  userId: string;
  totalAmount: number;
  shippingAddress: string;
  paymentMethod: PaymentMethodValue;
  notes?: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }>;
}

export interface OrderWithRelations extends Order {
  user: { id: string; name: string; lastName: string; email: string; phone: string | null };
  items: Array<OrderItem & {
    product: { id: string; sku: string; name: string; images: Array<{ url: string; isMain: boolean }> };
  }>;
  statusHistory: Array<{ id: string; status: OrderStatus; changedBy: string | null; createdAt: Date }>;
}

export interface OrderFilters {
  status?: OrderStatus;
  userId?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface IOrderRepository {
  findById(id: string): Promise<OrderWithRelations | null>;
  findByUserId(userId: string, page: number, limit: number): Promise<{ data: OrderWithRelations[]; total: number }>;
  findAll(filters: OrderFilters, page: number, limit: number): Promise<{ data: OrderWithRelations[]; total: number }>;
  create(data: CreateOrderData, tx?: Prisma.TransactionClient): Promise<Order>;
  updateStatus(id: string, status: OrderStatus, changedBy: string): Promise<Order>;
  getNextOrderSequence(): Promise<number>;
  countByStatus(status: OrderStatus): Promise<number>;
  getSalesSum(dateFrom: Date, dateTo: Date, statuses: OrderStatus[]): Promise<number>;
  getSalesByPeriod(dateFrom: Date, dateTo: Date, groupBy: 'hour' | 'day' | 'month'): Promise<Array<{ period: string; total: number; count: number }>>;
  findForExport(filters: OrderFilters): Promise<OrderWithRelations[]>;
}
