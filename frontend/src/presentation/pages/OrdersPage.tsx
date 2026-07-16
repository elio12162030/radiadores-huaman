import { useEffect, useState } from 'react';
import { AlertTriangle, ClipboardList, RefreshCw } from 'lucide-react';
import { Button, Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { orderService } from '@/infrastructure/api/orderService';
import type { AdminOrder, AdminOrderStatus, OrderPaymentMethod } from '@/infrastructure/api/orderService';
import { formatCurrency, formatDate } from '@/shared/utils';

const statusLabels: Record<AdminOrderStatus, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmado',
  PROCESSING: 'En proceso',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
};

const statusStyles: Record<AdminOrderStatus, string> = {
  PENDING: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-sky-100 text-sky-800',
  PROCESSING: 'bg-indigo-100 text-indigo-800',
  SHIPPED: 'bg-orange-100 text-orange-800',
  DELIVERED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-rose-100 text-rose-800',
};

const paymentLabels: Record<OrderPaymentMethod, string> = {
  CASH: 'Efectivo',
  TRANSFER: 'Transferencia',
  CARD: 'Tarjeta',
  YAPE: 'Yape',
  PLIN: 'Plin',
};

export function OrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadOrders = async ({ quiet = false } = {}) => {
    try {
      quiet ? setIsRefreshing(true) : setIsLoading(true);
      setError('');
      const response = await orderService.getMyOrders({ limit: 20 });
      setOrders(response.data);
    } catch {
      setError('No se pudieron cargar tus pedidos.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="container-custom flex min-h-[360px] items-center justify-center py-8">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary-700">Cuenta</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-gray-900">Mis pedidos</h1>
          <p className="mt-2 text-sm text-gray-600">Consulta el estado de tus compras recientes.</p>
        </div>
        <Button variant="outline" onClick={() => loadOrders({ quiet: true })}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>

      {error && <Notice type="error">{error}</Notice>}

      <Card variant="bordered" className="mt-6">
        <CardHeader>
          <h2 className="font-heading text-lg font-bold text-gray-900">Historial</h2>
        </CardHeader>
        <CardBody className="p-0">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <ClipboardList className="h-10 w-10 text-gray-400" />
              <p className="mt-3 font-semibold text-gray-900">Aun no tienes pedidos</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Entrega</TableHead>
                    <TableHead>Pago</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Estado</TableHead>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <TableCell className="font-semibold text-gray-900">{order.orderNumber}</TableCell>
                      <TableCell>{formatDate(order.createdAt, true)}</TableCell>
                      <TableCell>{order.shippingAddress}</TableCell>
                      <TableCell>{paymentLabels[order.paymentMethod]}</TableCell>
                      <TableCell className="font-semibold text-gray-900">{formatCurrency(order.totalAmount)}</TableCell>
                      <TableCell>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[order.status]}`}>
                          {statusLabels[order.status]}
                        </span>
                      </TableCell>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}

function Notice({ type, children }: { type: 'success' | 'error'; children: React.ReactNode }) {
  const styles =
    type === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : 'border-red-200 bg-red-50 text-red-700';

  return (
    <div className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${styles}`}>
      {type === 'error' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </div>
  );
}

function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <th className="whitespace-nowrap px-6 py-3 text-left text-xs font-bold uppercase tracking-normal text-gray-500">
      {children}
    </th>
  );
}

function TableCell({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <td className={`whitespace-nowrap px-6 py-4 text-sm text-gray-600 ${className}`}>{children}</td>;
}
