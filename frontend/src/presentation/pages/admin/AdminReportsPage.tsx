import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { BarChart3, Boxes, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { adminOperationalService } from '@/infrastructure/api/adminOperationalService';
import type { AdminReportRow } from '@/infrastructure/api/adminOperationalService';
import { formatCurrency } from '@/shared/utils';

export function AdminReportsPage() {
  const [reports, setReports] = useState<AdminReportRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminOperationalService.getReports()
      .then(setReports)
      .finally(() => setIsLoading(false));
  }, []);

  const stats = useMemo(() => {
    return {
      totalAmount: reports.reduce((sum, report) => sum + report.amount, 0),
      updated: reports.filter((report) => report.status === 'Actualizado').length,
      records: reports.reduce((sum, report) => sum + report.records, 0),
    };
  }, [reports]);

  if (isLoading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary-700">Analisis operativo</p>
        <h1 className="mt-1 font-heading text-3xl font-bold text-slate-950">Reportes</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Consulta los reportes principales de ventas, productos, usuarios y pedidos.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Reportes" value={reports.length.toString()} icon={BarChart3} tone="sky" />
        <StatCard label="Actualizados" value={stats.updated.toString()} icon={TrendingUp} tone="emerald" />
        <StatCard label="Registros" value={stats.records.toString()} icon={Boxes} tone="amber" />
        <StatCard label="Monto total" value={formatCurrency(stats.totalAmount)} icon={ShoppingCart} tone="slate" />
      </div>

      <Card variant="bordered">
        <CardHeader>
          <h2 className="font-heading text-lg font-bold text-slate-950">Tabla de reportes</h2>
          <p className="mt-1 text-sm text-slate-500">Resumen disponible para seguimiento administrativo.</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <TableHead>Reporte</TableHead>
                  <TableHead>Area</TableHead>
                  <TableHead>Periodo</TableHead>
                  <TableHead>Registros</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Estado</TableHead>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {reports.map((report) => (
                  <tr key={report.id} className="hover:bg-slate-50">
                    <TableCell className="font-semibold text-slate-950">{report.name}</TableCell>
                    <TableCell>{report.area}</TableCell>
                    <TableCell>{report.period}</TableCell>
                    <TableCell>{report.records}</TableCell>
                    <TableCell className="font-semibold text-slate-950">
                      {report.amount > 0 ? formatCurrency(report.amount) : 'No aplica'}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={report.status} />
                    </TableCell>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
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
  icon: typeof Users;
  tone: 'sky' | 'emerald' | 'amber' | 'slate';
}) {
  const tones = {
    sky: 'bg-sky-100 text-sky-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-800',
    slate: 'bg-slate-100 text-slate-700',
  };

  return (
    <Card variant="bordered">
      <CardBody className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 truncate font-heading text-2xl font-bold text-slate-950">{value}</p>
        </div>
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${tones[tone]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </CardBody>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isUpdated = status === 'Actualizado';

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${isUpdated ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
      {status}
    </span>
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
