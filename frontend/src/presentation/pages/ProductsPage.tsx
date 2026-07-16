import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, BadgePercent, Package, Search, ShoppingCart, SlidersHorizontal } from 'lucide-react';
import { Button, Card, CardBody, Loading } from '@/presentation/components/common';
import { productService } from '@/infrastructure/api/productService';
import { cartService } from '@/infrastructure/api/cartService';
import { useAuth } from '@/presentation/context/AuthContext';
import { formatCurrency } from '@/shared/utils';

interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  minStock?: number;
  isActive: boolean;
  category?: { id: string; name: string };
  brand?: { id: string; name: string };
  images?: Array<{ id: string; url: string; isMain?: boolean }>;
  promotion?: { discountedPrice: number; startDate?: string; endDate?: string; isActive: boolean } | null;
}

export function ProductsPage() {
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [search, setSearch] = useState('');
  const [stockOnly, setStockOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await productService.getProducts({
        search,
        inStock: stockOnly,
        page,
        limit: 12,
        sortBy: 'createdAt',
        order: 'desc',
      });
      setProducts(response.data as unknown as CatalogProduct[]);
      setTotalPages(response.meta.totalPages);
    } catch {
      setError('No se pudo cargar el catalogo de productos.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timeout = window.setTimeout(loadProducts, 250);
    return () => window.clearTimeout(timeout);
  }, [search, stockOnly, page]);

  const activeFilters = useMemo(() => search.trim() || stockOnly, [search, stockOnly]);

  const addToCart = async (product: CatalogProduct) => {
    if (!isAuthenticated) {
      setError('Inicia sesion para agregar productos al carrito.');
      return;
    }

    try {
      setAddingId(product.id);
      setMessage(null);
      const cart = await cartService.addItem(product.id, 1);
      window.dispatchEvent(
        new CustomEvent('cart:updated', {
          detail: { count: cart.items.reduce((total, item) => total + item.quantity, 0) },
        })
      );
      setMessage(`${product.name} agregado al carrito.`);
    } catch {
      setError('No se pudo agregar el producto al carrito.');
    } finally {
      setAddingId(null);
    }
  };

  return (
    <div className="container-custom py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary-700">Catalogo</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-gray-900">Productos</h1>
          <p className="mt-2 text-sm text-gray-600">
            Radiadores, intercoolers y repuestos disponibles para compra o consulta.
          </p>
        </div>
        <Link to="/carrito">
          <Button variant="outline">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Ver carrito
          </Button>
        </Link>
      </div>

      <Card variant="bordered" className="mt-6">
        <CardBody>
          <div className="grid gap-3 md:grid-cols-[minmax(240px,1fr)_auto_auto]">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                className="input-field pl-9"
                placeholder="Buscar por nombre o SKU..."
              />
            </label>
            <label className="inline-flex h-11 items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(event) => {
                  setStockOnly(event.target.checked);
                  setPage(1);
                }}
                className="h-4 w-4 rounded border-gray-300 text-primary-600"
              />
              Con stock
            </label>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setSearch('');
                setStockOnly(false);
                setPage(1);
              }}
              disabled={!activeFilters}
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Limpiar
            </Button>
          </div>
        </CardBody>
      </Card>

      {message && <Notice type="success">{message}</Notice>}
      {error && <Notice type="error">{error}</Notice>}

      {isLoading ? (
        <div className="flex min-h-[360px] items-center justify-center">
          <Loading size="lg" />
        </div>
      ) : products.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-6 py-16 text-center">
          <Package className="h-10 w-10 text-gray-400" />
          <p className="mt-3 font-semibold text-gray-900">No encontramos productos</p>
          <p className="mt-1 text-sm text-gray-600">Prueba con otra busqueda o limpia los filtros.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isAdding={addingId === product.id}
              onAdd={() => addToCart(product)}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Pagina {page} de {totalPages}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>
              Anterior
            </Button>
            <Button variant="outline" disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>
              Siguiente
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  product,
  isAdding,
  onAdd,
}: {
  product: CatalogProduct;
  isAdding: boolean;
  onAdd: () => void;
}) {
  const image = product.images?.find((item) => item.isMain) || product.images?.[0];
  const promo = getActivePromotionPrice(product);

  return (
    <Card variant="bordered" className="overflow-hidden">
      <Link to={`/productos/${product.id}`} className="block">
        <div className="relative flex aspect-[4/3] items-center justify-center bg-gray-100">
          {promo && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              <BadgePercent className="h-3.5 w-3.5" />
              Promocion
            </span>
          )}
          {image ? (
            <img src={image.url} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <Package className="h-10 w-10 text-gray-400" />
          )}
        </div>
      </Link>
      <CardBody>
        <div className="min-h-[88px]">
          <p className="text-xs font-semibold uppercase text-primary-700">{product.brand?.name || 'Sin marca'}</p>
          <Link to={`/productos/${product.id}`} className="mt-1 line-clamp-2 font-semibold text-gray-900 hover:text-primary-700">
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-gray-500">SKU {product.sku}</p>
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            {promo ? (
              <>
                <p className="font-heading text-2xl font-bold text-emerald-700">{formatCurrency(promo)}</p>
                <p className="mt-0.5 text-sm text-gray-400 line-through">{formatCurrency(product.price)}</p>
              </>
            ) : (
              <p className="font-heading text-xl font-bold text-gray-900">{formatCurrency(product.price)}</p>
            )}
          </div>
          <StockLabel stock={product.stock} minStock={product.minStock || 0} />
        </div>
        <Button className="mt-4 w-full" disabled={product.stock <= 0} isLoading={isAdding} onClick={onAdd}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Agregar
        </Button>
      </CardBody>
    </Card>
  );
}

function getActivePromotionPrice(product: CatalogProduct): number | null {
  const promotion = product.promotion;
  if (!promotion?.isActive) return null;

  const now = Date.now();
  const startsAt = promotion.startDate ? new Date(promotion.startDate).getTime() : null;
  const endsAt = promotion.endDate ? new Date(promotion.endDate).getTime() : null;

  if (startsAt && startsAt > now) return null;
  if (endsAt && endsAt < now) return null;

  return promotion.discountedPrice;
}

function StockLabel({ stock, minStock }: { stock: number; minStock: number }) {
  if (stock <= 0) return <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700">Sin stock</span>;
  if (stock <= minStock) return <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">Limitado</span>;
  return <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">En stock</span>;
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
