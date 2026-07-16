import { axiosClient } from './axiosClient';
import { API_ROUTES } from '@/shared/constants';
import type { User, AuthResponse, ApiResponse } from '@/shared/types';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}

export class AuthService {
  private normalizeAuthResponse(response: any): AuthResponse {
    return {
      ...response,
      user: {
        ...response.user,
        firstName: response.user.firstName || response.user.name || '',
      },
    };
  }

  private normalizeUser(user: any): User {
    return {
      ...user,
      firstName: user.firstName || user.name || '',
    };
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await axiosClient.post<ApiResponse<AuthResponse>>(
      API_ROUTES.AUTH.LOGIN,
      credentials
    );
    return this.normalizeAuthResponse(response.data!);
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const payload = {
      name: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone?.trim() || undefined,
      password: data.password.trim(),
      confirmPassword: data.confirmPassword.trim(),
    };

    const response = await axiosClient.post<ApiResponse<AuthResponse>>(
      API_ROUTES.AUTH.REGISTER,
      payload
    );
    return this.normalizeAuthResponse(response.data!);
  }

  async logout(): Promise<void> {
    await axiosClient.post(API_ROUTES.AUTH.LOGOUT);
  }

  async refreshToken(): Promise<{ accessToken: string }> {
    const response = await axiosClient.post<ApiResponse<{ accessToken: string }>>(
      API_ROUTES.AUTH.REFRESH
    );
    return response.data!;
  }

  async getProfile(): Promise<User> {
    const response = await axiosClient.get<ApiResponse<User>>(
      API_ROUTES.AUTH.ME
    );
    return this.normalizeUser(response.data!);
  }

  async forgotPassword(data: ForgotPasswordData): Promise<void> {
    await axiosClient.post<ApiResponse>(
      API_ROUTES.AUTH.FORGOT_PASSWORD,
      data
    );
  }

  async resetPassword(data: ResetPasswordData): Promise<void> {
    await axiosClient.post<ApiResponse>(
      API_ROUTES.AUTH.RESET_PASSWORD,
      data
    );
  }
}

export const authService = new AuthService();
