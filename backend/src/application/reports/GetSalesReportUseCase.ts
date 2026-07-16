import { IOrderRepository } from '@domain/repositories/IOrderRepository';

export class GetSalesReportUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(dto: { period: 'hour' | 'day' | 'month'; dateFrom: Date; dateTo: Date }) {
    const reportData = await this.orderRepo.getSalesByPeriod(dto.dateFrom, dto.dateTo, dto.period);
    return reportData;
  }
}
