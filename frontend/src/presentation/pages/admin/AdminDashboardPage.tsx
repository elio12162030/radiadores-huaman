import { useEffect, useMemo, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  ClipboardList,
  PackageCheck,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { reportService } from '@/infrastructure/api/reportService';
import type { DashboardData, SalesReportRow } from '@/infrastructure/api/reportService';
import { formatCurrency, formatDate } from '@/shared/utils';

const statusLabels: Record<string, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmado',
  PROCESSING: 'En proceso',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
};

const statusStyles: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-sky-100 text-sky-800',
  PROCESSING: 'bg-indigo-100 text-indigo-800',
  SHIPPED: 'bg-orange-100 text-orange-800',
  DELIVERED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-rose-100 text-rose-800',
};

export function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [salesRows, setSalesRows] = useState<SalesReportRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async () => {
    try {
      setError(null);
      const now = new Date();
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 6);

      const data = await reportService.getDashboard();
      setDashboard(data);

      try {
        const sales = await reportService.getSalesReport({
          period: 'day',
          dateFrom: toDateParam(weekStart),
          dateTo: toDateParam(now),
        });
        setSalesRows(sales);
      } catch {
        setSalesRows([]);
      }
    } catch {
      setError('No se pudo cargar el dashboard. Verifica tu sesion o el backend.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const kpiCards = useMemo(() => {
    if (!dashboard) return [];

    return [
      {
        label: 'Ventas de hoy',
        value: formatCurrency(dashboard.kpis.salesToday),
        icon: TrendingUp,
        tone: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
      },
      {
        label: 'Pedidos pendientes',
        value: dashboard.kpis.pendingOrders.toString(),
        icon: ClipboardList,
        tone: 'bg-amber-50 text-amber-700 ring-amber-100',
      },
      {
        label: 'Stock critico',
        value: dashboard.kpis.criticalStock.toString(),
        icon: AlertTriangle,
        tone: 'bg-rose-50 text-rose-700 ring-rose-100',
      },
      {
        label: 'Ingresos del mes',
        value: formatCurrency(dashboard.kpis.salesMonth),
        icon: ShoppingBag,
        tone: 'bg-sky-50 text-sky-700 ring-sky-100',
      },
    ];
  }, [dashboard]);

  const refreshDashboard = () => {
    setIsLoading(true);
    loadDashboard();
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center">
        <Loading size="lg" />
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <Card variant="bordered" className="max-w-2xl">
        <CardBody>
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <h1 className="font-heading text-xl font-bold text-slate-950">Dashboard no disponible</h1>
              <p className="mt-1 text-sm text-slate-600">{error}</p>
              <button
                type="button"
                onClick={refreshDashboard}
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
              >
                <RefreshCw className="h-4 w-4" />
                Reintentar
              </button>
            </div>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary-700">Resumen operativo</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-slate-950">Dashboard</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Vista general de ventas, pedidos, inventario critico y actividad reciente.
          </p>
        </div>
        <button
          type="button"
          onClick={refreshDashboard}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label} variant="bordered">
              <CardBody className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-500">{item.label}</p>
                  <p className="mt-2 truncate font-heading text-2xl font-bold text-slate-950">
                    {item.value}
                  </p>
                </div>
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ring-1 ${item.tone}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <Card variant="bordered">
        <CardHeader className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-950">Panel de ventas</h2>
              <p className="mt-1 text-sm text-slate-500">Ventas registradas durante los ultimos 7 dias.</p>
            </div>
          </div>
          <Link
            to="/admin/reportes"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            Ver reportes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardHeader>
        <CardBody className="p-0">
          {salesRows.length === 0 ? (
            <EmptyState icon={TrendingUp} title="Sin ventas registradas en los ultimos dias" />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Pedidos</TableHead>
                    <TableHead>Total vendido</TableHead>
                    <TableHead>Ticket promedio</TableHead>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {salesRows.map((row) => (
                    <tr key={row.period} className="hover:bg-slate-50">
                      <TableCell className="font-semibold text-slate-950">{formatSalesPeriod(row.period)}</TableCell>
                      <TableCell>{row.count}</TableCell>
                      <TableCell className="font-semibold text-emerald-700">{formatCurrency(row.total)}</TableCell>
                      <TableCell className="font-semibold text-slate-950">
                        {formatCurrency(row.count > 0 ? row.total / row.count : 0)}
                      </TableCell>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-slate-200 bg-slate-50">
                  <tr>
                    <TableCell className="font-bold text-slate-950">Total</TableCell>
                    <TableCell className="font-bold text-slate-950">
                      {salesRows.reduce((sum, row) => sum + row.count, 0)}
                    </TableCell>
                    <TableCell className="font-bold text-emerald-700">
                      {formatCurrency(salesRows.reduce((sum, row) => sum + row.total, 0))}
                    </TableCell>
                    <TableCell className="font-bold text-slate-950">
                      {formatCurrency(getAverageTicket(salesRows))}
                    </TableCell>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </CardBody>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.65fr)]">
        <Card variant="bordered">
          <CardHeader className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-950">Ultimos pedidos</h2>
              <p className="mt-1 text-sm text-slate-500">Los 5 pedidos mas recientes del sistema.</p>
            </div>
            <Link
              to="/admin/pedidos"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardBody className="p-0">
            {dashboard.latestOrders.length === 0 ? (
              <EmptyState icon={ClipboardList} title="Aun no hay pedidos" />
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <TableHead>Pedido</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Estado</TableHead>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {dashboard.latestOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50">
                        <TableCell className="font-semibold text-slate-950">{order.orderNumber}</TableCell>
                        <TableCell>{order.customerName}</TableCell>
                        <TableCell>{formatDate(order.createdAt, true)}</TableCell>
                        <TableCell className="font-semibold text-slate-950">
                          {formatCurrency(order.totalAmount)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                              statusStyles[order.status] || 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {statusLabels[order.status] || order.status}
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

        <Card variant="bordered">
          <CardHeader>
            <h2 className="font-heading text-lg font-bold text-slate-950">Stock critico</h2>
            <p className="mt-1 text-sm text-slate-500">Productos en o bajo el minimo definido.</p>
          </CardHeader>
          <CardBody>
            {dashboard.criticalProducts.length === 0 ? (
              <EmptyState icon={PackageCheck} title="Inventario estable" compact />
            ) : (
              <div className="space-y-3">
                {dashboard.criticalProducts.map((product) => (
                  <div key={product.id} className="rounded-md border border-slate-200 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-950">{product.name}</p>
                        <p className="mt-1 text-xs text-slate-500">SKU {product.sku}</p>
                      </div>
                      <span className="rounded-md bg-rose-100 px-2 py-1 text-xs font-bold text-rose-700">
                        {product.stock}
                      </span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-rose-500"
                        style={{
                          width: `${Math.min(100, Math.max(8, (product.stock / Math.max(product.minStock, 1)) * 100))}%`,
                        }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-slate-500">Minimo: {product.minStock} unidades</p>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <Card variant="bordered">
        <CardHeader className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-slate-700">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-950">Productos mas vendidos</h2>
            <p className="mt-1 text-sm text-slate-500">Ranking del mes actual.</p>
          </div>
        </CardHeader>
        <CardBody>
          {dashboard.topProducts.length === 0 ? (
            <EmptyState icon={BarChart3} title="Sin ventas registradas este mes" compact />
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              {dashboard.topProducts.map((product, index) => (
                <div key={product.productId} className="rounded-md border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-50 text-sm font-bold text-primary-700">
                      {index + 1}
                    </span>
                    <span className="text-sm font-bold text-slate-950">{product.unitsSold} und.</span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm font-semibold text-slate-800">
                    {product.productName}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}

function toDateParam(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatSalesPeriod(period: string) {
  const date = new Date(`${period}T00:00:00`);
  if (Number.isNaN(date.getTime())) return period;
  return formatDate(date);
}

function getAverageTicket(rows: SalesReportRow[]) {
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  const count = rows.reduce((sum, row) => sum + row.count, 0);
  return count > 0 ? total / count : 0;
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

function EmptyState({
  icon: Icon,
  title,
  compact = false,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? 'py-6' : 'py-12'}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-slate-500">
        <Icon className="h-6 w-6" />
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-700">{title}</p>
    </div>
  );
}
