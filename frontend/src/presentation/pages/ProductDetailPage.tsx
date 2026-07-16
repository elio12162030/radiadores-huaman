import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, BadgePercent, MessageCircle, Package, ShoppingCart } from 'lucide-react';
import { Button, Card, CardBody, Loading } from '@/presentation/components/common';
import { productService } from '@/infrastructure/api/productService';
import { cartService } from '@/infrastructure/api/cartService';
import { useAuth } from '@/presentation/context/AuthContext';
import { WHATSAPP_URL } from '@/shared/constants';
import { formatCurrency } from '@/shared/utils';

interface DetailProduct {
  id: string;
  sku: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  minStock?: number;
  weight?: number;
  dimensions?: string;
  category?: { name: string };
  brand?: { name: string };
  images?: Array<{ id: string; url: string; isMain?: boolean }>;
  compatibilities?: Array<{
    id: string;
    brand?: { name: string };
    vehicleModel?: { name: string; year?: string };
  }>;
  promotion?: { discountedPrice: number; startDate?: string; endDate?: string; isActive: boolean } | null;
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState<DetailProduct | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!slug) return;
      try {
        setIsLoading(true);
        const data = (await productService.getProductById(slug)) as unknown as DetailProduct;
        setProduct(data);
        const mainImage = data.images?.find((item) => item.isMain) || data.images?.[0];
        setSelectedImage(mainImage?.url || null);
      } catch {
        setError('No se pudo cargar el producto solicitado.');
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  const addToCart = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      setError('Inicia sesion para agregar productos al carrito.');
      return;
    }

    try {
      setIsAdding(true);
      setError(null);
      const cart = await cartService.addItem(product.id, quantity);
      window.dispatchEvent(
        new CustomEvent('cart:updated', {
          detail: { count: cart.items.reduce((total, item) => total + item.quantity, 0) },
        })
      );
      setMessage('Producto agregado al carrito.');
    } catch {
      setError('No se pudo agregar el producto al carrito.');
    } finally {
      setIsAdding(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container-custom flex min-h-[420px] items-center justify-center py-8">
        <Loading size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-custom py-8">
        <Notice type="error">{error || 'Producto no encontrado.'}</Notice>
        <Link to="/productos" className="mt-4 inline-flex items-center text-sm font-semibold text-primary-700">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver al catalogo
        </Link>
      </div>
    );
  }

  const promo = getActivePromotionPrice(product);
  const maxQuantity = Math.max(1, product.stock);
  const whatsappText = encodeURIComponent(`Hola, me interesa el producto: ${product.name} (SKU: ${product.sku}).`);

  return (
    <div className="container-custom py-8">
      <Link to="/productos" className="inline-flex items-center text-sm font-semibold text-primary-700">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver al catalogo
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,1.05fr)]">
        <div>
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-primary-100 bg-[radial-gradient(circle_at_22%_18%,rgba(37,99,235,0.22),transparent_30%),radial-gradient(circle_at_82%_20%,rgba(16,185,129,0.18),transparent_28%),linear-gradient(135deg,#eff6ff_0%,#ffffff_46%,#e0f2fe_100%)] shadow-sm">
            <div className="absolute inset-x-8 bottom-8 h-16 rounded-full bg-slate-900/10 blur-2xl" />
            <div className="absolute left-5 top-5 h-20 w-20 rounded-full border border-white/70 bg-white/35" />
            <div className="absolute bottom-5 right-5 h-28 w-28 rounded-full border border-primary-200/70 bg-primary-100/30" />
            {selectedImage ? (
              <img src={selectedImage} alt={product.name} className="relative z-10 h-full w-full object-contain p-8 drop-shadow-2xl" />
            ) : (
              <Package className="relative z-10 h-16 w-16 text-gray-400" />
            )}
          </div>

          {product.images && product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {product.images.map((image) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setSelectedImage(image.url)}
                  className="aspect-square overflow-hidden rounded-md border border-gray-200 bg-gray-100"
                >
                  <img src={image.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase text-primary-700">{product.brand?.name || 'Producto'}</p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-gray-900">{product.name}</h1>
          <p className="mt-2 text-sm text-gray-500">SKU {product.sku}</p>

          <div className="mt-5 flex items-end gap-3">
            {promo ? (
              <div>
                <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
                  <BadgePercent className="h-4 w-4" />
                  Promocion
                </span>
                <div className="flex items-end gap-3">
                  <p className="font-heading text-3xl font-bold text-emerald-700">{formatCurrency(promo)}</p>
                  <p className="pb-1 text-lg text-gray-400 line-through">{formatCurrency(product.price)}</p>
                </div>
              </div>
            ) : (
              <p className="font-heading text-3xl font-bold text-gray-900">{formatCurrency(product.price)}</p>
            )}
          </div>

          <div className="mt-4">
            <StockLabel stock={product.stock} minStock={product.minStock || 0} />
          </div>

          {product.description && <p className="mt-6 leading-7 text-gray-700">{product.description}</p>}

          <Card variant="bordered" className="mt-6">
            <CardBody className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Info label="Categoria" value={product.category?.name || 'Sin categoria'} />
                <Info label="Dimensiones" value={product.dimensions || 'No especificado'} />
                <Info label="Peso" value={product.weight ? `${product.weight} kg` : 'No especificado'} />
                <Info label="Stock disponible" value={`${product.stock} unidades`} />
              </div>

              {product.compatibilities && product.compatibilities.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-900">Compatibilidad</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.compatibilities.map((item) => (
                      <span key={item.id} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {item.brand?.name} {item.vehicleModel?.name} {item.vehicleModel?.year}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          {message && <Notice type="success">{message}</Notice>}
          {error && <Notice type="error">{error}</Notice>}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <select
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              disabled={product.stock <= 0}
              className="h-12 rounded-lg border border-gray-300 bg-white px-3 text-sm font-semibold"
            >
              {Array.from({ length: Math.min(maxQuantity, 10) }, (_, index) => index + 1).map((item) => (
                <option key={item} value={item}>
                  {item} unidad{item > 1 ? 'es' : ''}
                </option>
              ))}
            </select>
            <Button className="h-12 flex-1" disabled={product.stock <= 0} isLoading={isAdding} onClick={addToCart}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Agregar al carrito
            </Button>
            <a
              href={`${WHATSAPP_URL}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border-2 border-emerald-600 px-4 font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function getActivePromotionPrice(product: DetailProduct): number | null {
  const promotion = product.promotion;
  if (!promotion?.isActive) return null;

  const now = Date.now();
  const startsAt = promotion.startDate ? new Date(promotion.startDate).getTime() : null;
  const endsAt = promotion.endDate ? new Date(promotion.endDate).getTime() : null;

  if (startsAt && startsAt > now) return null;
  if (endsAt && endsAt < now) return null;

  return promotion.discountedPrice;
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-gray-900">{value}</p>
    </div>
  );
}

function StockLabel({ stock, minStock }: { stock: number; minStock: number }) {
  if (stock <= 0) return <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-700">Sin stock</span>;
  if (stock <= minStock) return <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">Stock limitado ({stock})</span>;
  return <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">En stock</span>;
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
