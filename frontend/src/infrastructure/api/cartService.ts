import axiosClient from './axiosClient';

export interface ApiCartItem {
  id: string;
  productId: string;
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
  currentPrice?: number;
  stock?: number;
  isActive?: boolean;
  imageUrl?: string | null;
  subtotal?: number;
}

export interface ApiCart {
  id: string;
  items: ApiCartItem[];
  total: number;
  itemsCount?: number;
}

class CartService {
  async getCart(): Promise<ApiCart> {
    const response = await axiosClient.get<{ success: boolean; data: ApiCart }>('/cart');
    return response.data;
  }

  async addItem(productId: string, quantity: number): Promise<ApiCart> {
    const response = await axiosClient.post<{ success: boolean; data: ApiCart }>('/cart/items', {
      productId,
      quantity,
    });
    return response.data;
  }

  async updateItem(productId: string, quantity: number): Promise<ApiCart> {
    const response = await axiosClient.put<{ success: boolean; data: ApiCart }>(`/cart/items/${productId}`, {
      quantity,
    });
    return response.data;
  }

  async removeItem(productId: string): Promise<void> {
    await axiosClient.delete(`/cart/items/${productId}`);
  }

  async clear(): Promise<void> {
    await axiosClient.delete('/cart');
  }
}

export const cartService = new CartService();
