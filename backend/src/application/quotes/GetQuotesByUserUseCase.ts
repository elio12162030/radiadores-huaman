import { IQuoteRepository } from '@domain/repositories/IQuoteRepository';
import { buildPaginationMeta, PaginatedResult } from '@shared/utils/pagination';

export class GetQuotesByUserUseCase {
  constructor(private readonly quoteRepo: IQuoteRepository) {}

  async execute(userId: string, page: number, limit: number): Promise<PaginatedResult<any>> {
    const result = await this.quoteRepo.findByUserId(userId, page, limit);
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
      })),
      meta,
    };
  }
}
