import { IQuoteRepository } from '@domain/repositories/IQuoteRepository';
import { EmailService } from '@infrastructure/services/EmailService';
import { BusinessRuleError, NotFoundError } from '@shared/errors';
import { QuoteStatus } from '@prisma/client';

export class RespondQuoteUseCase {
  constructor(
    private readonly quoteRepo: IQuoteRepository,
    private readonly emailService: EmailService
  ) {}

  async execute(id: string, adminId: string, dto: { responsePrice: number; responseNotes?: string }) {
    const quote = await this.quoteRepo.findById(id);
    if (!quote) {
      throw new NotFoundError('Cotización');
    }

    if (quote.status !== QuoteStatus.PENDING) {
      throw new BusinessRuleError(`No se puede responder una cotización en estado ${quote.status}.`);
    }

    const updated = await this.quoteRepo.updateResponse(id, {
      status: QuoteStatus.REVIEWED,
      responsePrice: dto.responsePrice,
      responseNotes: dto.responseNotes,
      respondedById: adminId,
    });

    this.emailService.sendQuoteStatusEmail(
      quote.user.email,
      id,
      QuoteStatus.REVIEWED,
      dto.responseNotes,
      dto.responsePrice
    ).catch(err => console.error('Error sending quote reviewed email:', err));

    return updated;
  }
}
