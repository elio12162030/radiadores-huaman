import axiosClient from './axiosClient';

export type AdminUserRole = 'SUPER_ADMIN' | 'ADMIN' | 'CUSTOMER';

export interface AdminUser {
  id: string;
  name: string;
  lastName: string;
  email: string;
  phone?: string | null;
  role: AdminUserRole;
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
}

export interface AdminUsersResponse {
  success: boolean;
  data: AdminUser[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext?: boolean;
    hasPrev?: boolean;
  };
}

export interface UserFilters {
  page?: number;
  limit?: number;
  role?: AdminUserRole | '';
}

class UserService {
  async getUsers(filters: UserFilters = {}): Promise<AdminUsersResponse> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });

    return axiosClient.get<AdminUsersResponse>(`/users?${params.toString()}`);
  }

  async toggleStatus(id: string, isActive: boolean): Promise<AdminUser> {
    const response = await axiosClient.patch<{ success: boolean; data: AdminUser }>(
      `/users/${id}/status`,
      { isActive }
    );
    return response.data;
  }
}

export const userService = new UserService();
