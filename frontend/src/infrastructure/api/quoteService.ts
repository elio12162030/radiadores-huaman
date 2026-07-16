import axiosClient from './axiosClient';

export type QuoteStatus = 'PENDING' | 'REVIEWED' | 'APPROVED' | 'REJECTED';

export interface QuoteItemPayload {
  productId?: string | null;
  productName: string;
  quantity: number;
}

export interface Quote {
  id: string;
  status: QuoteStatus;
  message: string;
  responsePrice?: number | null;
  responseNotes?: string | null;
  validUntil?: string | null;
  createdAt: string;
  items?: Array<{
    id: string;
    productName: string;
    quantity: number;
  }>;
}

export interface QuotesResponse {
  success: boolean;
  data: Quote[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

class QuoteService {
  async getMyQuotes(): Promise<QuotesResponse> {
    return axiosClient.get<QuotesResponse>('/quotes/my?limit=20');
  }

  async createQuote(message: string, items: QuoteItemPayload[]): Promise<Quote> {
    const response = await axiosClient.post<{ success: boolean; data: Quote }>('/quotes', {
      message,
      items,
    });
    return response.data;
  }
}

export const quoteService = new QuoteService();
