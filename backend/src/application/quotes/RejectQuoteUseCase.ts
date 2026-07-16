import { IQuoteRepository } from '@domain/repositories/IQuoteRepository';
import { EmailService } from '@infrastructure/services/EmailService';
import { BusinessRuleError, NotFoundError } from '@shared/errors';
import { QuoteStatus } from '@prisma/client';

export class RejectQuoteUseCase {
  constructor(
    private readonly quoteRepo: IQuoteRepository,
    private readonly emailService: EmailService
  ) {}

  async execute(id: string, adminId: string, dto: { reason?: string }) {
    const quote = await this.quoteRepo.findById(id);
    if (!quote) {
      throw new NotFoundError('Cotización');
    }

    if (quote.status !== QuoteStatus.PENDING && quote.status !== QuoteStatus.REVIEWED) {
      throw new BusinessRuleError(`No se puede rechazar una cotización finalizada en estado ${quote.status}.`);
    }

    const updated = await this.quoteRepo.updateResponse(id, {
      status: QuoteStatus.REJECTED,
      respondedById: adminId,
      responseNotes: dto.reason || 'Rechazada por el administrador',
      responsePrice: quote.responsePrice ? Number(quote.responsePrice) : undefined,
    });

    this.emailService.sendQuoteStatusEmail(
      quote.user.email,
      id,
      QuoteStatus.REJECTED,
      dto.reason || 'Rechazada por el administrador',
      quote.responsePrice ? Number(quote.responsePrice) : undefined
    ).catch(err => console.error('Error sending quote rejected email:', err));

    return updated;
  }
}
