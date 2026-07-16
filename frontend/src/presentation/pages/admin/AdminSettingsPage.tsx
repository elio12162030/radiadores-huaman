import { useEffect, useState } from 'react';
import { Bell, CreditCard, Settings, ShieldCheck, Store } from 'lucide-react';
import { Loading } from '@/presentation/components/common';
import { adminOperationalService } from '@/infrastructure/api/adminOperationalService';
import type { AdminSettingRow } from '@/infrastructure/api/adminOperationalService';
import { AdminTablePage, TableCell, TableHead } from './AdminNotificationsPage';

export function AdminSettingsPage() {
  const [settingsRows, setSettingsRows] = useState<AdminSettingRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminOperationalService.getSettings()
      .then(setSettingsRows)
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
      eyebrow="Parametros del sistema"
      title="Configuracion"
      description="Revisa parametros operativos y valores activos del panel administrativo."
      stats={[
        { label: 'Parametros', value: settingsRows.length.toString(), icon: Settings, tone: 'slate' },
        { label: 'Tienda', value: settingsRows.filter((item) => item.area === 'Tienda').length.toString(), icon: Store, tone: 'sky' },
        { label: 'Alertas', value: settingsRows.filter((item) => item.area === 'Notificaciones').length.toString(), icon: Bell, tone: 'amber' },
        { label: 'Seguridad', value: settingsRows.filter((item) => item.area === 'Seguridad').length.toString(), icon: ShieldCheck, tone: 'emerald' },
      ]}
      tableTitle="Tabla de configuracion"
    >
      <thead className="bg-slate-50">
        <tr>
          <TableHead>Parametro</TableHead>
          <TableHead>Valor</TableHead>
          <TableHead>Area</TableHead>
          <TableHead>Actualizado por</TableHead>
          <TableHead>Estado</TableHead>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 bg-white">
        {settingsRows.map((item) => (
          <tr key={item.key} className="hover:bg-slate-50">
            <TableCell className="font-semibold text-slate-950">{item.key}</TableCell>
            <TableCell>{item.value}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {item.area === 'Pagos' ? <CreditCard className="h-4 w-4 text-slate-400" /> : null}
                <span>{item.area}</span>
              </div>
            </TableCell>
            <TableCell>{item.updatedBy}</TableCell>
            <TableCell>
              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                {item.status}
              </span>
            </TableCell>
          </tr>
        ))}
      </tbody>
    </AdminTablePage>
  );
}
