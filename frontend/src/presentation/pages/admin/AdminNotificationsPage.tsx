import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { AlertTriangle, Bell, CheckCircle2, Clock, Package } from 'lucide-react';
import { Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { adminOperationalService } from '@/infrastructure/api/adminOperationalService';
import type { AdminNotificationRow } from '@/infrastructure/api/adminOperationalService';
import { formatDate } from '@/shared/utils';

export function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState<AdminNotificationRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminOperationalService.getNotifications()
      .then(setNotifications)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[420px] items-center justify-center">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <AdminTablePage
      eyebrow="Centro de alertas"
      title="Notificaciones"
      description="Revisa avisos del sistema, prioridad y estado de lectura."
      stats={[
        { label: 'Total', value: notifications.length.toString(), icon: Bell, tone: 'sky' },
        { label: 'Pendientes', value: notifications.filter((item) => item.status === 'Pendiente').length.toString(), icon: Clock, tone: 'amber' },
        { label: 'Leidas', value: notifications.filter((item) => item.status === 'Leida').length.toString(), icon: CheckCircle2, tone: 'emerald' },
        { label: 'Alta prioridad', value: notifications.filter((item) => item.priority === 'Alta').length.toString(), icon: AlertTriangle, tone: 'rose' },
      ]}
      tableTitle="Tabla de notificaciones"
    >
      <thead className="bg-slate-50">
        <tr>
          <TableHead>Codigo</TableHead>
          <TableHead>Notificacion</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead>Prioridad</TableHead>
          <TableHead>Fecha</TableHead>
          <TableHead>Estado</TableHead>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 bg-white">
        {notifications.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50">
          <TableCell className="font-semibold text-slate-950">{item.code}</TableCell>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.type}</TableCell>
          <TableCell><PriorityBadge priority={item.priority} /></TableCell>
          <TableCell>{formatDate(item.createdAt, true)}</TableCell>
          <TableCell><StatusBadge status={item.status} /></TableCell>
          </tr>
        ))}
      </tbody>
    </AdminTablePage>
  );
}

type StatItem = {
  label: string;
  value: string;
  icon: typeof Package;
  tone: 'sky' | 'amber' | 'emerald' | 'rose' | 'slate';
};

export function AdminTablePage({
  eyebrow,
  title,
  description,
  stats,
  tableTitle,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  stats: StatItem[];
  tableTitle: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary-700">{eyebrow}</p>
        <h1 className="mt-1 font-heading text-3xl font-bold text-slate-950">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">{description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <Card variant="bordered">
        <CardHeader>
          <h2 className="font-heading text-lg font-bold text-slate-950">{tableTitle}</h2>
          <p className="mt-1 text-sm text-slate-500">Informacion organizada para consulta administrativa.</p>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">{children}</table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, tone }: StatItem) {
  const tones = {
    sky: 'bg-sky-100 text-sky-700',
    amber: 'bg-amber-100 text-amber-800',
    emerald: 'bg-emerald-100 text-emerald-700',
    rose: 'bg-rose-100 text-rose-700',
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

export function TableHead({ children }: { children: ReactNode }) {
  return (
    <th className="whitespace-nowrap px-6 py-3 text-left text-xs font-bold uppercase tracking-normal text-slate-500">
      {children}
    </th>
  );
}

export function TableCell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <td className={`whitespace-nowrap px-6 py-4 text-sm text-slate-600 ${className}`}>{children}</td>;
}

function PriorityBadge({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    Alta: 'bg-rose-100 text-rose-700',
    Media: 'bg-amber-100 text-amber-800',
    Baja: 'bg-slate-100 text-slate-700',
  };

  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${styles[priority]}`}>{priority}</span>;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pendiente: 'bg-amber-100 text-amber-800',
    Leida: 'bg-emerald-100 text-emerald-700',
  };

  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${styles[status]}`}>{status}</span>;
}
