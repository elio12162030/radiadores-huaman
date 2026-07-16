import axiosClient from './axiosClient';

export type AdminOrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type OrderPaymentMethod = 'CASH' | 'TRANSFER' | 'CARD' | 'YAPE' | 'PLIN';

export interface AdminOrder {
  id: string;
  orderNumber: string;
  status: AdminOrderStatus;
  paymentMethod: OrderPaymentMethod;
  totalAmount: number;
  shippingAddress: string;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  user?: {
    name: string;
    lastName: string;
    email: string;
  };
}

export interface AdminOrdersResponse {
  success: boolean;
  data: AdminOrder[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext?: boolean;
    hasPrev?: boolean;
  };
}

export interface OrderFilters {
  page?: number;
  limit?: number;
  status?: AdminOrderStatus | '';
}

class OrderService {
  async getOrders(filters: OrderFilters = {}): Promise<AdminOrdersResponse> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });

    return axiosClient.get<AdminOrdersResponse>(`/orders?${params.toString()}`);
  }

  async updateStatus(id: string, status: AdminOrderStatus): Promise<AdminOrder> {
    const response = await axiosClient.patch<{ success: boolean; data: AdminOrder }>(
      `/orders/${id}/status`,
      { status }
    );
    return response.data;
  }

  async getMyOrders(filters: OrderFilters = {}): Promise<AdminOrdersResponse> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });

    return axiosClient.get<AdminOrdersResponse>(`/orders/my?${params.toString()}`);
  }

  async cancelMyOrder(id: string): Promise<AdminOrder> {
    const response = await axiosClient.patch<{ success: boolean; data: AdminOrder }>(`/orders/my/${id}/cancel`);
    return response.data;
  }
}

export const orderService = new OrderService();
