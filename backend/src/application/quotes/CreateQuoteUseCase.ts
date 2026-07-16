import { IQuoteRepository, CreateQuoteData } from '@domain/repositories/IQuoteRepository';
import { IProductRepository } from '@domain/repositories/IProductRepository';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { NotFoundError } from '@shared/errors';

export class CreateQuoteUseCase {
  constructor(
    private readonly quoteRepo: IQuoteRepository,
    private readonly productRepo: IProductRepository,
    private readonly userRepo: IUserRepository
  ) {}

  async execute(userId: string, dto: { message: string; items: Array<{ productId?: string; productName: string; quantity: number }> }) {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new NotFoundError('Usuario');
    }

    const itemsData: any[] = [];

    for (const item of dto.items) {
      let finalProductName = item.productName;

      if (item.productId) {
        const product = await this.productRepo.findById(item.productId);
        if (!product) {
          throw new NotFoundError(`Producto ID ${item.productId}`);
        }
        finalProductName = product.name;
      }

      itemsData.push({
        productId: item.productId || null,
        productName: finalProductName,
        quantity: item.quantity,
      });
    }

    const quote = await this.quoteRepo.create({
      userId,
      message: dto.message,
      items: itemsData,
    });

    return quote;
  }
}
