import { useEffect, useState } from 'react';
import { AlertTriangle, Save, UserCircle } from 'lucide-react';
import { Button, Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { axiosClient } from '@/infrastructure/api/axiosClient';
import { useAuth } from '@/presentation/context/AuthContext';

export function ProfilePage() {
  const { user, refreshAuth } = useAuth();
  const [form, setForm] = useState({ name: '', lastName: '', phone: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setForm({
        name: user.firstName || (user as any).name || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
      });
      setIsLoading(false);
    }
  }, [user]);

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setIsSaving(true);
      setError('');
      setMessage('');
      await axiosClient.put('/users/profile', form);
      await refreshAuth();
      setMessage('Perfil actualizado correctamente.');
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo actualizar el perfil.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container-custom flex min-h-[360px] items-center justify-center py-8">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <div>
        <p className="text-sm font-medium text-primary-700">Cuenta</p>
        <h1 className="mt-1 font-heading text-3xl font-bold text-gray-900">Mi perfil</h1>
      </div>

      <Card variant="bordered" className="mt-6 max-w-2xl">
        <CardHeader className="flex items-center gap-3">
          <UserCircle className="h-6 w-6 text-primary-700" />
          <div>
            <h2 className="font-heading text-lg font-bold text-gray-900">Datos personales</h2>
            <p className="text-sm text-gray-600">{user?.email}</p>
          </div>
        </CardHeader>
        <CardBody>
          {message && <Notice type="success">{message}</Notice>}
          {error && <Notice type="error">{error}</Notice>}

          <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={saveProfile}>
            <label>
              <span className="text-sm font-medium text-gray-700">Nombre</span>
              <input
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="input-field mt-1"
              />
            </label>
            <label>
              <span className="text-sm font-medium text-gray-700">Apellido</span>
              <input
                value={form.lastName}
                onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))}
                className="input-field mt-1"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="text-sm font-medium text-gray-700">Telefono</span>
              <input
                value={form.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                className="input-field mt-1"
              />
            </label>
            <div className="sm:col-span-2">
              <Button type="submit" isLoading={isSaving}>
                <Save className="mr-2 h-4 w-4" />
                Guardar cambios
              </Button>
            </div>
          </form>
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
    <div className={`mb-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${styles}`}>
      {type === 'error' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </div>
  );
}
