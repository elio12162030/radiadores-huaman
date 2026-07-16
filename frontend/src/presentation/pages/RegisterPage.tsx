import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, UserPlus } from 'lucide-react';
import { Button, Card, CardBody } from '@/presentation/components/common';
import { useAuth } from '@/presentation/context/AuthContext';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    const password = form.password.trim();
    const confirmPassword = form.confirmPassword.trim();

    if (password !== confirmPassword) {
      setError('Las contrasenas no coinciden.');
      return;
    }

    try {
      setIsLoading(true);
      await register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || undefined,
        password,
        confirmPassword,
      });
      navigate('/', { replace: true });
    } catch (err: any) {
      const validationMessage = err.response?.data?.errors?.[0]?.message;
      setError(validationMessage || err.response?.data?.message || 'No se pudo crear la cuenta.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-custom py-10">
      <Card variant="bordered" className="mx-auto max-w-2xl">
        <CardBody>
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
              <UserPlus className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900">Crear cuenta</h1>
            <p className="mt-2 text-sm text-gray-600">
              Ya tienes cuenta?{' '}
              <Link to="/login" className="font-semibold text-primary-700">
                Inicia sesion
              </Link>
            </p>
          </div>

          {error && (
            <div className="mt-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <Field
              label="Nombre"
              name="given-name"
              autoComplete="given-name"
              value={form.firstName}
              onChange={(value) => handleChange('firstName', value)}
            />
            <Field
              label="Apellido"
              name="family-name"
              autoComplete="family-name"
              value={form.lastName}
              onChange={(value) => handleChange('lastName', value)}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(value) => handleChange('email', value)}
            />
            <Field
              label="Telefono"
              name="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(value) => handleChange('phone', value)}
            />
            <Field
              label="Contrasena"
              name="new-password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={(value) => handleChange('password', value)}
            />
            <Field
              label="Confirmar contrasena"
              name="confirm-password"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(value) => handleChange('confirmPassword', value)}
            />
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Registrarme
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <input
        required={label !== 'Telefono'}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input-field mt-1"
      />
    </label>
  );
}
