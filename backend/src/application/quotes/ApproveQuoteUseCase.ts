import { IQuoteRepository } from '@domain/repositories/IQuoteRepository';
import { EmailService } from '@infrastructure/services/EmailService';
import { BusinessRuleError, NotFoundError } from '@shared/errors';
import { QuoteStatus } from '@prisma/client';

export class ApproveQuoteUseCase {
  constructor(
    private readonly quoteRepo: IQuoteRepository,
    private readonly emailService: EmailService
  ) {}

  async execute(id: string, adminId: string) {
    const quote = await this.quoteRepo.findById(id);
    if (!quote) {
      throw new NotFoundError('Cotización');
    }

    if (quote.status !== QuoteStatus.REVIEWED) {
      throw new BusinessRuleError(`Solo se pueden aprobar cotizaciones en estado REVIEWED. Estado actual: ${quote.status}.`);
    }

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days expiration

    const updated = await this.quoteRepo.updateResponse(id, {
      status: QuoteStatus.APPROVED,
      respondedById: adminId,
      expiresAt,
      responsePrice: Number(quote.responsePrice || 0),
      responseNotes: quote.responseNotes || undefined,
    });

    this.emailService.sendQuoteStatusEmail(
      quote.user.email,
      id,
      QuoteStatus.APPROVED,
      quote.responseNotes || undefined,
      Number(quote.responsePrice)
    ).catch(err => console.error('Error sending quote approved email:', err));

    return updated;
  }
}
