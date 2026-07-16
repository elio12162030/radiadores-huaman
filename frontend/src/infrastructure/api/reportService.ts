import axiosClient from './axiosClient';

export interface DashboardKpis {
  salesToday: number;
  pendingOrders: number;
  criticalStock: number;
  salesMonth: number;
}

export interface DashboardOrder {
  id: string;
  orderNumber: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  customerName: string;
}

export interface DashboardCriticalProduct {
  id: string;
  sku: string;
  name: string;
  stock: number;
  minStock: number;
}

export interface DashboardTopProduct {
  productId: string;
  productName: string;
  unitsSold: number;
}

export interface DashboardData {
  kpis: DashboardKpis;
  latestOrders: DashboardOrder[];
  criticalProducts: DashboardCriticalProduct[];
  topProducts: DashboardTopProduct[];
}

export interface SalesReportRow {
  period: string;
  total: number;
  count: number;
}

interface DashboardResponse {
  success: boolean;
  data: DashboardData;
}

interface SalesReportResponse {
  success: boolean;
  data: SalesReportRow[];
}

class ReportService {
  async getDashboard(): Promise<DashboardData> {
    const response = await axiosClient.get<DashboardResponse>('/reports/dashboard');
    return response.data;
  }

  async getSalesReport(filters: {
    period: 'hour' | 'day' | 'month';
    dateFrom: string;
    dateTo: string;
  }): Promise<SalesReportRow[]> {
    const params = new URLSearchParams();
    params.append('period', filters.period);
    params.append('dateFrom', filters.dateFrom);
    params.append('dateTo', filters.dateTo);

    const response = await axiosClient.get<SalesReportResponse>(`/reports/sales?${params.toString()}`);
    return response.data;
  }
}

export const reportService = new ReportService();
