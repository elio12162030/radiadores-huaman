import { IQuoteRepository } from '@domain/repositories/IQuoteRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';
import { QuoteStatus } from '@prisma/client';

export class GetAllQuotesUseCase {
  constructor(private readonly quoteRepo: IQuoteRepository) {}

  async execute(filters: { status?: QuoteStatus }, page: number, limit: number): Promise<PaginatedResult<any>> {
    const result = await this.quoteRepo.findAll(filters, page, limit);
    const meta = buildPaginationMeta(result.total, { page, limit });

    return {
      data: result.data.map(q => ({
        id: q.id,
        status: q.status,
        message: q.message,
        responsePrice: q.responsePrice ? Number(q.responsePrice) : null,
        responseNotes: q.responseNotes,
        expiresAt: q.expiresAt,
        createdAt: q.createdAt,
        user: {
          name: q.user.name,
          lastName: q.user.lastName,
          email: q.user.email,
        },
      })),
      meta,
    };
  }
}
