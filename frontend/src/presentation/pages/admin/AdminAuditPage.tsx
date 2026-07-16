import { useEffect, useState } from 'react';
import { ClipboardList, Edit3, ShieldCheck, UserCheck, Users } from 'lucide-react';
import { Loading } from '@/presentation/components/common';
import { adminOperationalService } from '@/infrastructure/api/adminOperationalService';
import type { AdminAuditRow } from '@/infrastructure/api/adminOperationalService';
import { formatDate } from '@/shared/utils';
import { AdminTablePage, TableCell, TableHead } from './AdminNotificationsPage';

export function AdminAuditPage() {
  const [auditRows, setAuditRows] = useState<AdminAuditRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminOperationalService.getAuditLogs()
      .then(setAuditRows)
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
      eyebrow="Control interno"
      title="Auditoria"
      description="Consulta acciones administrativas, usuarios responsables y resultado de cada evento."
      stats={[
        { label: 'Eventos', value: auditRows.length.toString(), icon: ClipboardList, tone: 'slate' },
        { label: 'Usuarios', value: new Set(auditRows.map((item) => item.userName)).size.toString(), icon: Users, tone: 'sky' },
        { label: 'Correctos', value: auditRows.filter((item) => item.result === 'Correcto').length.toString(), icon: ShieldCheck, tone: 'emerald' },
        { label: 'Bloqueados', value: auditRows.filter((item) => item.result === 'Bloqueado').length.toString(), icon: UserCheck, tone: 'amber' },
      ]}
      tableTitle="Tabla de auditoria"
    >
      <thead className="bg-slate-50">
        <tr>
          <TableHead>Codigo</TableHead>
          <TableHead>Usuario</TableHead>
          <TableHead>Accion</TableHead>
          <TableHead>Modulo</TableHead>
          <TableHead>Fecha</TableHead>
          <TableHead>Resultado</TableHead>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 bg-white">
        {auditRows.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50">
            <TableCell className="font-semibold text-slate-950">{item.code}</TableCell>
            <TableCell>{item.userName}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Edit3 className="h-4 w-4 text-slate-400" />
                <span>{item.action}</span>
              </div>
            </TableCell>
            <TableCell>{item.module}</TableCell>
            <TableCell>{formatDate(item.createdAt, true)}</TableCell>
            <TableCell>
              <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${item.result === 'Correcto' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                {item.result}
              </span>
            </TableCell>
          </tr>
        ))}
      </tbody>
    </AdminTablePage>
  );
}
