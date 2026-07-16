import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Layout Components
import { MainLayout } from '@/presentation/components/layout/MainLayout';
import { AdminLayout } from '@/presentation/components/layout/AdminLayout';

// Page Components
import { HomePage } from '@/presentation/pages/HomePage';
import { ProductsPage } from '@/presentation/pages/ProductsPage';
import { ProductDetailPage } from '@/presentation/pages/ProductDetailPage';
import { CartPage } from '@/presentation/pages/CartPage';
import { LoginPage } from '@/presentation/pages/LoginPage';
import { RegisterPage } from '@/presentation/pages/RegisterPage';
import { ProfilePage } from '@/presentation/pages/ProfilePage';
import { OrdersPage } from '@/presentation/pages/OrdersPage';
import { QuotesPage } from '@/presentation/pages/QuotesPage';
import { NotFoundPage } from '@/presentation/pages/NotFoundPage';

// Admin Pages
import { AdminDashboardPage } from '@/presentation/pages/admin/AdminDashboardPage';
import { AdminProductsPage } from '@/presentation/pages/admin/AdminProductsPage';
import { AdminOrdersPage } from '@/presentation/pages/admin/AdminOrdersPage';
import { AdminUsersPage } from '@/presentation/pages/admin/AdminUsersPage';
import { AdminReportsPage } from '@/presentation/pages/admin/AdminReportsPage';
import { AdminNotificationsPage } from '@/presentation/pages/admin/AdminNotificationsPage';
import { AdminAuditPage } from '@/presentation/pages/admin/AdminAuditPage';
import { AdminSettingsPage } from '@/presentation/pages/admin/AdminSettingsPage';

// Route Guards
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="productos" element={<ProductsPage />} />
          <Route path="productos/:slug" element={<ProductDetailPage />} />
          <Route path="carrito" element={<CartPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="registro" element={<RegisterPage />} />
        </Route>

        {/* Protected User Routes */}
        <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path="perfil" element={<ProfilePage />} />
          <Route path="mis-pedidos" element={<OrdersPage />} />
          <Route path="mis-cotizaciones" element={<QuotesPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="reportes" element={<AdminReportsPage />} />
          <Route path="productos" element={<AdminProductsPage />} />
          <Route path="pedidos" element={<AdminOrdersPage />} />
          <Route path="usuarios" element={<AdminUsersPage />} />
          <Route path="notificaciones" element={<AdminNotificationsPage />} />
          <Route path="auditoria" element={<AdminAuditPage />} />
          <Route path="configuracion" element={<AdminSettingsPage />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
