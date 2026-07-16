import { axiosClient } from './axiosClient';
import { API_ROUTES } from '@/shared/constants';
import type { Product, PaginatedResponse, ProductFilters } from '@/shared/types';

export class ProductService {
  async getProducts(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
    }

    const response = await axiosClient.get<PaginatedResponse<Product>>(
      `${API_ROUTES.PRODUCTS.BASE}?${params.toString()}`
    );
    return response;
  }

  async getProductById(id: string): Promise<Product> {
    const response = await axiosClient.get<{ success: boolean; data: Product }>(
      API_ROUTES.PRODUCTS.BY_ID(id)
    );
    return response.data;
  }

  async getProductBySku(sku: string): Promise<Product> {
    const response = await axiosClient.get<{ success: boolean; data: Product }>(
      API_ROUTES.PRODUCTS.BY_SKU(sku)
    );
    return response.data;
  }

  async createProduct(productData: Partial<Product>): Promise<Product> {
    const response = await axiosClient.post<{ success: boolean; data: Product }>(
      API_ROUTES.PRODUCTS.BASE,
      productData
    );
    return response.data;
  }

  async updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
    const response = await axiosClient.put<{ success: boolean; data: Product }>(
      API_ROUTES.PRODUCTS.BY_ID(id),
      productData
    );
    return response.data;
  }

  async toggleProductStatus(id: string, isActive: boolean): Promise<Product> {
    const response = await axiosClient.patch<{ success: boolean; data: Product }>(
      `${API_ROUTES.PRODUCTS.BY_ID(id)}/status`,
      { isActive }
    );
    return response.data;
  }

  async deleteProduct(id: string): Promise<void> {
    await axiosClient.delete(API_ROUTES.PRODUCTS.BY_ID(id));
  }

  async uploadProductImages(id: string, files: File[]): Promise<any> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    const response = await axiosClient.post(
      API_ROUTES.PRODUCTS.UPLOAD_IMAGES(id),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response;
  }

  async deleteProductImage(productId: string, imageId: string): Promise<void> {
    await axiosClient.delete(
      API_ROUTES.PRODUCTS.DELETE_IMAGE(productId, imageId)
    );
  }

  async reorderProductImages(id: string, imageIds: string[]): Promise<void> {
    await axiosClient.post(
      API_ROUTES.PRODUCTS.REORDER_IMAGES(id),
      { imageIds }
    );
  }
}

export const productService = new ProductService();
