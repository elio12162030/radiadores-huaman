import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  AlertTriangle,
  RefreshCw,
  Search,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  UserCheck,
  Users,
  UserX,
} from 'lucide-react';
import { Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { userService } from '@/infrastructure/api/userService';
import type { AdminUser, AdminUserRole } from '@/infrastructure/api/userService';
import { useAuth } from '@/presentation/context/AuthContext';
import { formatDate } from '@/shared/utils';

const roleLabels: Record<AdminUserRole, string> = {
  SUPER_ADMIN: 'Super admin',
  ADMIN: 'Admin',
  CUSTOMER: 'Cliente',
};

const roleStyles: Record<AdminUserRole, string> = {
  SUPER_ADMIN: 'bg-purple-100 text-purple-800',
  ADMIN: 'bg-sky-100 text-sky-700',
  CUSTOMER: 'bg-slate-100 text-slate-700',
};

const roleOptions: Array<{ value: '' | AdminUserRole; label: string }> = [
  { value: '', label: 'Todos los roles' },
  { value: 'SUPER_ADMIN', label: 'Super admin' },
  { value: 'ADMIN', label: 'Admin' },
  { value: 'CUSTOMER', label: 'Cliente' },
];

export function AdminUsersPage() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'SUPER_ADMIN';
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [role, setRole] = useState<'' | AdminUserRole>('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async ({ quiet = false } = {}) => {
    try {
      quiet ? setIsRefreshing(true) : setIsLoading(true);
      setError(null);
      const response = await userService.getUsers({ page, limit: 10, role });
      setUsers(response.data);
      setTotalPages(response.meta.totalPages);
      setTotal(response.meta.total);
    } catch {
      setError('No se pudieron cargar los usuarios.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [page, role]);

  const visibleUsers = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return users;

    return users.filter((item) =>
      `${item.name} ${item.lastName} ${item.email} ${item.phone || ''}`.toLowerCase().includes(value)
    );
  }, [users, search]);

  const stats = useMemo(() => {
    return {
      total,
      admins: users.filter((item) => item.role === 'ADMIN' || item.role === 'SUPER_ADMIN').length,
      active: users.filter((item) => item.isActive).length,
      inactive: users.filter((item) => !item.isActive).length,
    };
  }, [total, users]);

  const toggleStatus = async (target: AdminUser) => {
    if (!isSuperAdmin) {
      setError('Solo un super admin puede cambiar el estado de usuarios.');
      return;
    }

    try {
      setUpdatingId(target.id);
      const updated = await userService.toggleStatus(target.id, !target.isActive);
      setUsers((current) => current.map((item) => (item.id === target.id ? { ...item, ...updated } : item)));
    } catch {
      setError('No se pudo cambiar el estado del usuario.');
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
          <p className="text-sm font-medium text-primary-700">Accesos y clientes</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-slate-950">Usuarios</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Consulta usuarios registrados, roles, actividad y estado de acceso.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadUsers({ quiet: true })}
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
        <StatCard label="Usuarios registrados" value={stats.total.toString()} icon={Users} tone="slate" />
        <StatCard label="Administradores" value={stats.admins.toString()} icon={ShieldCheck} tone="purple" />
        <StatCard label="Activos" value={stats.active.toString()} icon={UserCheck} tone="emerald" />
        <StatCard label="Inactivos" value={stats.inactive.toString()} icon={UserX} tone="rose" />
      </div>

      {!isSuperAdmin && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Tu usuario puede consultar la informacion. Los cambios de estado requieren rol SUPER_ADMIN.
        </div>
      )}

      <Card variant="bordered">
        <CardHeader>
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-950">Listado de usuarios</h2>
              <p className="mt-1 text-sm text-slate-500">{total} usuarios encontrados</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_auto]">
              <label className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Buscar usuario..."
                />
              </label>
              <select
                value={role}
                onChange={(event) => {
                  setRole(event.target.value as '' | AdminUserRole);
                  setPage(1);
                }}
                className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              >
                {roleOptions.map((option) => (
                  <option key={option.value || 'all'} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardHeader>

        <CardBody className="p-0">
          {visibleUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-slate-500">
                <Users className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-700">No hay usuarios para mostrar</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Telefono</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Ultimo acceso</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Accion</TableHead>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {visibleUsers.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <TableCell>
                        <div>
                          <p className="font-semibold text-slate-950">{`${item.name} ${item.lastName}`}</p>
                          <p className="text-xs text-slate-500">{item.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{item.phone || 'Sin telefono'}</TableCell>
                      <TableCell>
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${roleStyles[item.role]}`}>
                          {roleLabels[item.role]}
                        </span>
                      </TableCell>
                      <TableCell>{item.lastLoginAt ? formatDate(item.lastLoginAt, true) : 'Sin acceso'}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                            item.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {item.isActive ? 'Activo' : 'Inactivo'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <button
                          type="button"
                          disabled={!isSuperAdmin || updatingId === item.id || item.id === user?.id}
                          onClick={() => toggleStatus(item)}
                          className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {item.isActive ? <ToggleRight className="h-4 w-4 text-emerald-600" /> : <ToggleLeft className="h-4 w-4" />}
                          {item.isActive ? 'Desactivar' : 'Activar'}
                        </button>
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

function StatCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  icon: typeof Users;
  tone: 'slate' | 'purple' | 'emerald' | 'rose';
}) {
  const tones = {
    slate: 'bg-slate-100 text-slate-700',
    purple: 'bg-purple-100 text-purple-800',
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
