import { Quote, QuoteStatus, QuoteItem } from '@prisma/client';

export interface CreateQuoteData {
  userId: string;
  message: string;
  items: Array<{
    productId?: string;
    productName: string;
    quantity: number;
  }>;
}

export interface QuoteWithRelations extends Quote {
  user: { id: string; name: string; lastName: string; email: string; phone: string | null };
  respondedBy: { id: string; name: string; lastName: string } | null;
  items: Array<QuoteItem & {
    product: { id: string; sku: string; name: string; price: import('@prisma/client').Prisma.Decimal } | null;
  }>;
}

export interface IQuoteRepository {
  findById(id: string): Promise<QuoteWithRelations | null>;
  findByUserId(userId: string, page: number, limit: number): Promise<{ data: QuoteWithRelations[]; total: number }>;
  findAll(filters: { status?: QuoteStatus }, page: number, limit: number): Promise<{ data: QuoteWithRelations[]; total: number }>;
  create(data: CreateQuoteData): Promise<Quote>;
  updateResponse(id: string, data: {
    status: QuoteStatus;
    responsePrice?: number;
    responseNotes?: string;
    respondedById: string;
    expiresAt?: Date;
  }): Promise<Quote>;
}
