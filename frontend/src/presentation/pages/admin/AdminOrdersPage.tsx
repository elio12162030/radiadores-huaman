import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  AlertTriangle,
  ClipboardList,
  PackageCheck,
  RefreshCw,
  Search,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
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

const nextStatuses: Record<AdminOrderStatus, AdminOrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PROCESSING', 'CANCELLED'],
  PROCESSING: ['SHIPPED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};

const statusOptions: Array<{ value: '' | AdminOrderStatus; label: string }> = [
  { value: '', label: 'Todos los estados' },
  { value: 'PENDING', label: 'Pendientes' },
  { value: 'CONFIRMED', label: 'Confirmados' },
  { value: 'PROCESSING', label: 'En proceso' },
  { value: 'SHIPPED', label: 'Enviados' },
  { value: 'DELIVERED', label: 'Entregados' },
  { value: 'CANCELLED', label: 'Cancelados' },
];

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [status, setStatus] = useState<'' | AdminOrderStatus>('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = async ({ quiet = false } = {}) => {
    try {
      quiet ? setIsRefreshing(true) : setIsLoading(true);
      setError(null);
      const response = await orderService.getOrders({ page, limit: 10, status });
      setOrders(response.data);
      setTotalPages(response.meta.totalPages);
      setTotal(response.meta.total);
    } catch {
      setError('No se pudieron cargar los pedidos.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [page, status]);

  const visibleOrders = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return orders;

    return orders.filter((order) => {
      const customer = `${order.user?.name || ''} ${order.user?.lastName || ''} ${order.user?.email || ''}`;
      return `${order.orderNumber} ${customer}`.toLowerCase().includes(value);
    });
  }, [orders, search]);

  const stats = useMemo(() => {
    return {
      pending: orders.filter((order) => order.status === 'PENDING').length,
      active: orders.filter((order) => ['CONFIRMED', 'PROCESSING', 'SHIPPED'].includes(order.status)).length,
      delivered: orders.filter((order) => order.status === 'DELIVERED').length,
      cancelled: orders.filter((order) => order.status === 'CANCELLED').length,
    };
  }, [orders]);

  const updateStatus = async (order: AdminOrder, nextStatus: AdminOrderStatus) => {
    try {
      setUpdatingId(order.id);
      const updated = await orderService.updateStatus(order.id, nextStatus);
      setOrders((current) => current.map((item) => (item.id === order.id ? { ...item, ...updated } : item)));
    } catch {
      setError('No se pudo actualizar el estado del pedido.');
    } finally {
      setUpdatingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-medium text-primary-700">Operacion comercial</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-slate-950">Pedidos</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Revisa pedidos, filtra por estado y avanza su flujo operativo.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadOrders({ quiet: true })}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Actualizar
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Pendientes" value={stats.pending.toString()} icon={ClipboardList} tone="amber" />
        <StatCard label="En atencion" value={stats.active.toString()} icon={Truck} tone="sky" />
        <StatCard label="Entregados" value={stats.delivered.toString()} icon={PackageCheck} tone="emerald" />
        <StatCard label="Cancelados" value={stats.cancelled.toString()} icon={AlertTriangle} tone="rose" />
      </div>

      <Card variant="bordered">
        <CardHeader>
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-950">Listado de pedidos</h2>
              <p className="mt-1 text-sm text-slate-500">{total} pedidos encontrados</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_auto]">
              <label className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Buscar pedido o cliente..."
                />
              </label>
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value as '' | AdminOrderStatus);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              >
                {statusOptions.map((option) => (
                  <option key={option.value || 'all'} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          {visibleOrders.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Pago</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Accion</TableHead>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {visibleOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <TableCell className="font-semibold text-slate-950">{order.orderNumber}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-semibold text-slate-800">
                            {order.user ? `${order.user.name} ${order.user.lastName}` : 'Cliente'}
                          </p>
                          <p className="text-xs text-slate-500">{order.user?.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(order.createdAt, true)}</TableCell>
                      <TableCell>{paymentLabels[order.paymentMethod]}</TableCell>
                      <TableCell className="font-semibold text-slate-950">
                        {formatCurrency(order.totalAmount)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={order.status} />
                      </TableCell>
                      <TableCell>
                        <select
                          value=""
                          disabled={nextStatuses[order.status].length === 0 || updatingId === order.id}
                          onChange={(event) => updateStatus(order, event.target.value as AdminOrderStatus)}
                          className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Cambiar estado</option>
                          {nextStatuses[order.status].map((next) => (
                            <option key={next} value={next}>
                              {statusLabels[next]}
                            </option>
                          ))}
                        </select>
                      </TableCell>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            Pagina {page} de {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Anterior
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: AdminOrderStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[status]}`}>
      {statusLabels[status]}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-slate-500">
        <ShoppingCart className="h-6 w-6" />
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-700">No hay pedidos para mostrar</p>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  icon: typeof ShoppingCart;
  tone: 'amber' | 'sky' | 'emerald' | 'rose';
}) {
  const tones = {
    amber: 'bg-amber-100 text-amber-800',
    sky: 'bg-sky-100 text-sky-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    rose: 'bg-rose-100 text-rose-700',
  };

  return (
    <Card variant="bordered">
      <CardBody className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 font-heading text-2xl font-bold text-slate-950">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-md ${tones[tone]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </CardBody>
    </Card>
  );
}

function TableHead({ children }: { children: ReactNode }) {
  return (
    <th className="whitespace-nowrap px-6 py-3 text-left text-xs font-bold uppercase tracking-normal text-slate-500">
      {children}
    </th>
  );
}

function TableCell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <td className={`whitespace-nowrap px-6 py-4 text-sm text-slate-600 ${className}`}>{children}</td>;
}
