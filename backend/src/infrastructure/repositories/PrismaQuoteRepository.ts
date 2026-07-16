import { Quote, QuoteStatus } from '@prisma/client';
import { IQuoteRepository, CreateQuoteData, QuoteWithRelations } from '@domain/repositories/IQuoteRepository';
import { prisma } from '../database/prisma.client';

export class PrismaQuoteRepository implements IQuoteRepository {
  private getIncludeRelations() {
    return {
      user: {
        select: { id: true, name: true, lastName: true, email: true, phone: true },
      },
      respondedBy: {
        select: { id: true, name: true, lastName: true },
      },
      items: {
        include: {
          product: {
            select: { id: true, sku: true, name: true, price: true },
          },
        },
      },
    };
  }

  async findById(id: string): Promise<QuoteWithRelations | null> {
    const quote = await prisma.quote.findUnique({
      where: { id },
      include: this.getIncludeRelations(),
    });
    return quote as QuoteWithRelations | null;
  }

  async findByUserId(userId: string, page: number, limit: number): Promise<{ data: QuoteWithRelations[]; total: number }> {
    const [data, total] = await Promise.all([
      prisma.quote.findMany({
        where: { userId },
        include: this.getIncludeRelations(),
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.quote.count({ where: { userId } }),
    ]);
    return { data: data as QuoteWithRelations[], total };
  }

  async findAll(filters: { status?: QuoteStatus }, page: number, limit: number): Promise<{ data: QuoteWithRelations[]; total: number }> {
    const where: any = {};
    if (filters.status) {
      where.status = filters.status;
    }

    const [data, total] = await Promise.all([
      prisma.quote.findMany({
        where,
        include: this.getIncludeRelations(),
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.quote.count({ where }),
    ]);
    return { data: data as QuoteWithRelations[], total };
  }

  async create(data: CreateQuoteData): Promise<Quote> {
    return prisma.quote.create({
      data: {
        userId: data.userId,
        message: data.message,
        status: QuoteStatus.PENDING,
        items: {
          create: data.items.map(item => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
          })),
        },
      },
    });
  }

  async updateResponse(id: string, data: {
    status: QuoteStatus;
    responsePrice?: number;
    responseNotes?: string;
    respondedById: string;
    expiresAt?: Date;
  }): Promise<Quote> {
    return prisma.quote.update({
      where: { id },
      data: {
        status: data.status,
        responsePrice: data.responsePrice,
        responseNotes: data.responseNotes,
        respondedById: data.respondedById,
        respondedAt: new Date(),
        expiresAt: data.expiresAt,
      },
    });
  }
}
