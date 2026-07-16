import { IOrderRepository, OrderFilters } from '@domain/repositories/IOrderRepository';

export class ExportOrdersCsvUseCase {
  constructor(private readonly orderRepo: IOrderRepository) {}

  async execute(filters: OrderFilters): Promise<string> {
    const orders = await this.orderRepo.findForExport(filters);

    // CSV Headers
    const headers = ['Número', 'Cliente', 'Email', 'Total', 'Estado', 'Fecha', 'Dirección'];
    const rows = [headers.join(',')];

    for (const o of orders) {
      const customerName = `"${o.user.name} ${o.user.lastName}"`;
      const address = `"${o.shippingAddress.replace(/"/g, '""')}"`;
      const date = o.createdAt.toISOString().split('T')[0];

      const row = [
        o.orderNumber,
        customerName,
        o.user.email,
        Number(o.totalAmount).toFixed(2),
        o.status,
        date,
        address,
      ];
      rows.push(row.join(','));
    }

    // Add UTF-8 BOM prefix for Microsoft Excel compatibility
    const csvContent = '\uFEFF' + rows.join('\n');
    return csvContent;
  }
}
