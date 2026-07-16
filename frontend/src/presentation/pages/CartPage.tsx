import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CreditCard, Minus, Package, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { Button, Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { cartService } from '@/infrastructure/api/cartService';
import type { ApiCart, ApiCartItem } from '@/infrastructure/api/cartService';
import { useAuth } from '@/presentation/context/AuthContext';
import { axiosClient } from '@/infrastructure/api/axiosClient';
import { formatCurrency } from '@/shared/utils';

type PaymentMethod = 'CASH' | 'TRANSFER' | 'CARD' | 'YAPE' | 'PLIN';

const paymentOptions: Array<{ value: PaymentMethod; label: string }> = [
  { value: 'CASH', label: 'Efectivo' },
  { value: 'TRANSFER', label: 'Transferencia' },
  { value: 'CARD', label: 'Tarjeta' },
  { value: 'YAPE', label: 'Yape' },
  { value: 'PLIN', label: 'Plin' },
];

export function CartPage() {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState<ApiCart | null>(null);
  const [shippingAddress, setShippingAddress] = useState('Av. Prueba 123, Lima');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CASH');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadCart = async () => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    try {
      setError(null);
      setIsLoading(true);
      const data = await cartService.getCart();
      setCart(data);
      window.dispatchEvent(
        new CustomEvent('cart:updated', {
          detail: { count: data.items.reduce((total, item) => total + item.quantity, 0) },
        })
      );
    } catch {
      setError('No se pudo cargar el carrito.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const total = useMemo(() => {
    return cart?.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) || 0;
  }, [cart]);

  const updateQuantity = async (item: ApiCartItem, quantity: number) => {
    if (quantity < 1) return;
    try {
      setUpdatingId(item.productId);
      await cartService.updateItem(item.productId, quantity);
      await loadCart();
    } catch {
      setError('No se pudo actualizar la cantidad.');
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (item: ApiCartItem) => {
    try {
      setUpdatingId(item.productId);
      await cartService.removeItem(item.productId);
      await loadCart();
    } catch {
      setError('No se pudo quitar el producto.');
    } finally {
      setUpdatingId(null);
    }
  };

  const createOrder = async () => {
    try {
      setIsCreatingOrder(true);
      setError(null);
      const response = await axiosClient.post<{ success: boolean; data: { orderNumber: string } }>('/orders', {
        shippingAddress,
        paymentMethod,
        notes: notes || undefined,
      });
      setMessage(`Pedido ${response.data.orderNumber} creado correctamente.`);
      await loadCart();
    } catch (err: any) {
      const validationMessage = err.response?.data?.errors?.[0]?.message;
      setError(validationMessage || err.response?.data?.message || 'No se pudo crear el pedido.');
    } finally {
      setIsCreatingOrder(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container-custom py-8">
        <Card variant="bordered" className="mx-auto max-w-xl">
          <CardBody className="text-center">
            <ShoppingCart className="mx-auto h-10 w-10 text-gray-400" />
            <h1 className="mt-4 font-heading text-2xl font-bold text-gray-900">Carrito de compras</h1>
            <p className="mt-2 text-sm text-gray-600">Inicia sesion para guardar productos y realizar pedidos.</p>
            <Link to="/login">
              <Button className="mt-5">Iniciar sesion</Button>
            </Link>
          </CardBody>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container-custom flex min-h-[420px] items-center justify-center py-8">
        <Loading size="lg" />
      </div>
    );
  }

  const items = cart?.items || [];

  return (
    <div className="container-custom py-8">
      <div>
        <p className="text-sm font-medium text-primary-700">Compra</p>
        <h1 className="mt-1 font-heading text-3xl font-bold text-gray-900">Carrito de compras</h1>
      </div>

      {message && <Notice type="success">{message}</Notice>}
      {error && <Notice type="error">{error}</Notice>}

      {items.length === 0 ? (
        <div className="mt-8 rounded-lg border border-gray-200 bg-white px-6 py-16 text-center">
          <ShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-3 font-semibold text-gray-900">Tu carrito esta vacio</p>
          <Link to="/productos">
            <Button className="mt-5">Ver productos</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Card variant="bordered">
            <CardHeader>
              <h2 className="font-heading text-lg font-bold text-gray-900">Productos seleccionados</h2>
            </CardHeader>
            <CardBody className="divide-y divide-gray-100 p-0">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  isUpdating={updatingId === item.productId}
                  onUpdate={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </CardBody>
          </Card>

          <Card variant="bordered" className="h-fit">
            <CardHeader>
              <h2 className="font-heading text-lg font-bold text-gray-900">Resumen</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-3 text-base">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-heading text-xl font-bold text-gray-900">{formatCurrency(total)}</span>
                </div>
              </div>

              <label className="mt-5 block">
                <span className="text-sm font-medium text-gray-700">Direccion de entrega</span>
                <input
                  value={shippingAddress}
                  onChange={(event) => setShippingAddress(event.target.value)}
                  className="input-field mt-1"
                />
              </label>

              <label className="mt-3 block">
                <span className="text-sm font-medium text-gray-700">Metodo de pago</span>
                <div className="relative mt-1">
                  <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <select
                    value={paymentMethod}
                    onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}
                    className="input-field pl-9"
                  >
                    {paymentOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <label className="mt-3 block">
                <span className="text-sm font-medium text-gray-700">Notas</span>
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="input-field mt-1 min-h-[86px]"
                />
              </label>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <Button className="w-full" isLoading={isCreatingOrder} onClick={createOrder}>
                  Crear pedido
                </Button>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700" isLoading={isCreatingOrder} onClick={createOrder}>
                  Comprar
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  );
}

function CartItemRow({
  item,
  isUpdating,
  onUpdate,
  onRemove,
}: {
  item: ApiCartItem;
  isUpdating: boolean;
  onUpdate: (item: ApiCartItem, quantity: number) => void;
  onRemove: (item: ApiCartItem) => void;
}) {
  const image = item.product?.images?.find((entry) => entry.isMain) || item.product?.images?.[0];

  return (
    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
      <div className="flex flex-1 items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-100">
          {image ? <img src={image.url} alt="" className="h-full w-full object-cover" /> : <Package className="h-6 w-6 text-gray-400" />}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{item.product?.name || 'Producto'}</p>
          <p className="mt-1 text-xs text-gray-500">SKU {item.product?.sku}</p>
          <p className="mt-1 text-sm font-semibold text-gray-900">{formatCurrency(item.unitPrice)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <div className="flex items-center rounded-lg border border-gray-300">
          <button
            type="button"
            disabled={isUpdating || item.quantity <= 1}
            onClick={() => onUpdate(item, item.quantity - 1)}
            className="p-2 disabled:opacity-40"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold">{item.quantity}</span>
          <button
            type="button"
            disabled={isUpdating || (!!item.product && item.quantity >= item.product.stock)}
            onClick={() => onUpdate(item, item.quantity + 1)}
            className="p-2 disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <p className="w-24 text-right font-bold text-gray-900">{formatCurrency(item.unitPrice * item.quantity)}</p>
        <button
          type="button"
          disabled={isUpdating}
          onClick={() => onRemove(item)}
          className="rounded-md p-2 text-red-600 hover:bg-red-50 disabled:opacity-40"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Notice({ type, children }: { type: 'success' | 'error'; children: React.ReactNode }) {
  const styles =
    type === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : 'border-red-200 bg-red-50 text-red-700';

  return (
    <div className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm ${styles}`}>
      {type === 'error' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </div>
  );
}
