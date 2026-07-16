import axiosClient from './axiosClient';

export interface AdminReportRow {
  id: string;
  name: string;
  area: string;
  period: string;
  records: number;
  amount: number;
  status: string;
}

export interface AdminNotificationRow {
  id: string;
  code: string;
  title: string;
  type: string;
  priority: string;
  status: string;
  createdAt: string;
}

export interface AdminAuditRow {
  id: string;
  code: string;
  userName: string;
  action: string;
  module: string;
  result: string;
  createdAt: string;
}

export interface AdminSettingRow {
  id: string;
  key: string;
  value: string;
  area: string;
  updatedBy: string;
  status: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

class AdminOperationalService {
  async getReports(): Promise<AdminReportRow[]> {
    const response = await axiosClient.get<ApiResponse<AdminReportRow[]>>('/reports/admin-summary');
    return response.data;
  }

  async getNotifications(): Promise<AdminNotificationRow[]> {
    const response = await axiosClient.get<ApiResponse<AdminNotificationRow[]>>('/admin/notifications');
    return response.data;
  }

  async getAuditLogs(): Promise<AdminAuditRow[]> {
    const response = await axiosClient.get<ApiResponse<AdminAuditRow[]>>('/admin/audit-logs');
    return response.data;
  }

  async getSettings(): Promise<AdminSettingRow[]> {
    const response = await axiosClient.get<ApiResponse<AdminSettingRow[]>>('/admin/settings');
    return response.data;
  }
}

export const adminOperationalService = new AdminOperationalService();
