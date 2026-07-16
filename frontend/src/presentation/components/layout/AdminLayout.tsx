import { NavLink, Outlet } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from 'lucide-react';
import { useAuth } from '@/presentation/context/AuthContext';
import { ThemeToggle } from '@/presentation/components/common';
import { cn } from '@/shared/utils';

export function AdminLayout() {
  const { user, logout } = useAuth();

  const navItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/reportes', label: 'Reportes', icon: BarChart3 },
    { to: '/admin/productos', label: 'Productos', icon: Package },
    { to: '/admin/pedidos', label: 'Pedidos', icon: ShoppingCart },
    { to: '/admin/usuarios', label: 'Usuarios', icon: Users },
    { to: '/admin/notificaciones', label: 'Notificaciones', icon: Bell },
    { to: '/admin/auditoria', label: 'Auditoria', icon: ClipboardList },
    { to: '/admin/configuracion', label: 'Configuracion', icon: Settings },
  ];

  const displayName = user ? `${user.firstName || 'Admin'} ${user.lastName || ''}`.trim() : 'Administrador';

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 bg-slate-950 text-white lg:flex lg:flex-col">
          <div className="border-b border-white/10 px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-600">
                <Boxes className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold leading-tight">Panel Admin</h2>
                <p className="text-xs text-slate-400">Radiadores Huaman</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-white text-slate-950'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <div className="mb-3 min-w-0">
              <p className="truncate text-sm font-semibold">{displayName}</p>
              <p className="truncate text-xs text-slate-400">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              <span>Cerrar sesion</span>
            </button>
            <ThemeToggle showLabel className="mt-2 w-full border-white/10 bg-white/5 text-slate-200 hover:bg-white/10" />
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary-600" />
                <span className="font-heading font-bold text-slate-950">Panel Admin</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700"
              >
                Salir
              </button>
              <ThemeToggle />
            </div>
          </header>

          <div className="px-4 py-5 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
