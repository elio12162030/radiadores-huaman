import axiosClient from './axiosClient';

export interface ApiCartItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  subtotal?: number;
  product?: {
    id: string;
    sku: string;
    name: string;
    price: number;
    stock: number;
    images?: Array<{ id: string; url: string; isMain?: boolean }>;
  };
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
