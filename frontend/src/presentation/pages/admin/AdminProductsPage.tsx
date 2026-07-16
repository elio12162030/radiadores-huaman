import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BadgePercent,
  Boxes,
  CheckCircle2,
  Eye,
  ImagePlus,
  Pencil,
  Save,
  Package,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import { Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { axiosClient } from '@/infrastructure/api/axiosClient';
import { productService } from '@/infrastructure/api/productService';
import { formatCurrency } from '@/shared/utils';
import type { PaginatedResponse } from '@/shared/types';

interface AdminProduct {
  id: string;
  sku: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  minStock: number;
  weight?: number | null;
  dimensions?: string | null;
  isActive: boolean;
  category?: { id: string; name: string; slug?: string };
  brand?: { id: string; name: string };
  images?: Array<{ id: string; url: string; isMain?: boolean }>;
  compatibilities?: Array<{
    id: string;
    brand?: { id: string; name: string };
    vehicleModel?: { id: string; name: string; year?: string };
  }>;
  promotion?: {
    id: string;
    discountedPrice: number;
    startDate?: string;
    endDate?: string;
    isActive: boolean;
  } | null;
}

interface OptionItem {
  id: string;
  name: string;
}

const stockFilterOptions = [
  { value: 'all', label: 'Todos' },
  { value: 'inStock', label: 'Con stock' },
  { value: 'critical', label: 'Stock critico' },
  { value: 'out', label: 'Sin stock' },
] as const;

export function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [meta, setMeta] = useState<PaginatedResponse<AdminProduct>['meta'] | null>(null);
  const [categories, setCategories] = useState<OptionItem[]>([]);
  const [brands, setBrands] = useState<OptionItem[]>([]);
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<(typeof stockFilterOptions)[number]['value']>('all');
  const [page, setPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [promotionProduct, setPromotionProduct] = useState<AdminProduct | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSavingPromotion, setIsSavingPromotion] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [editSelectedImage, setEditSelectedImage] = useState<File | null>(null);
  const [deletingImageId, setDeletingImageId] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const editImageInputRef = useRef<HTMLInputElement | null>(null);
  const [createForm, setCreateForm] = useState({
    sku: '',
    name: '',
    description: '',
    price: '',
    stock: '0',
    minStock: '5',
    categoryId: '',
    brandId: '',
    weight: '',
    dimensions: '',
  });
  const [editForm, setEditForm] = useState({
    sku: '',
    name: '',
    description: '',
    price: '',
    stock: '0',
    minStock: '5',
    categoryId: '',
    brandId: '',
    weight: '',
    dimensions: '',
  });
  const [promotionForm, setPromotionForm] = useState({
    discountedPrice: '',
    startDate: '',
    endDate: '',
    isActive: true,
  });

  const formatDateInput = (value: string | Date) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toISOString().slice(0, 10);
  };

  const getDefaultEndDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 30);
    return formatDateInput(date);
  };

  const loadOptions = async () => {
    try {
      const [categoriesResponse, brandsResponse] = await Promise.all([
        axiosClient.get<{ success: boolean; data: OptionItem[] }>('/categories'),
        axiosClient.get<{ success: boolean; data: OptionItem[] }>('/brands'),
      ]);

      setCategories(categoriesResponse.data);
      setBrands(brandsResponse.data);

      setCreateForm((current) => ({
        ...current,
        categoryId: current.categoryId || categoriesResponse.data[0]?.id || '',
        brandId: current.brandId || brandsResponse.data[0]?.id || '',
      }));
    } catch {
      setError('No se pudieron cargar categorias o marcas para crear productos.');
    }
  };

  const loadProducts = async ({ quiet = false } = {}) => {
    try {
      if (quiet) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      const response = await productService.getProducts({
        search,
        page,
        limit: 10,
        sortBy: 'createdAt',
        order: 'desc',
      });

      setProducts(response.data as unknown as AdminProduct[]);
      setMeta(response.meta);
    } catch {
      setError('No se pudieron cargar los productos. Verifica tu sesion o el backend.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      loadProducts();
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [search, page]);

  useEffect(() => {
    loadOptions();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (stockFilter === 'inStock') return product.stock > product.minStock;
      if (stockFilter === 'critical') return product.stock > 0 && product.stock <= product.minStock;
      if (stockFilter === 'out') return product.stock === 0;
      return true;
    });
  }, [products, stockFilter]);

  const stats = useMemo(() => {
    const active = products.filter((product) => product.isActive).length;
    const critical = products.filter((product) => product.stock > 0 && product.stock <= product.minStock).length;
    const out = products.filter((product) => product.stock === 0).length;

    return {
      total: meta?.total ?? products.length,
      active,
      critical,
      out,
    };
  }, [meta, products]);

  const deleteProduct = async (product: AdminProduct) => {
    const confirmed = window.confirm(`Eliminar producto "${product.name}"? Esta accion no se puede deshacer.`);
    if (!confirmed) return;

    try {
      setDeletingId(product.id);
      setError(null);
      await productService.deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
      await loadProducts({ quiet: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo eliminar el producto.');
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setStockFilter('all');
    setPage(1);
  };

  const openCreateModal = () => {
    setError(null);
    setSelectedImage(null);
    setCreateForm({
      sku: '',
      name: '',
      description: '',
      price: '',
      stock: '0',
      minStock: '5',
      categoryId: categories[0]?.id || '',
      brandId: brands[0]?.id || '',
      weight: '',
      dimensions: '',
    });
    setIsCreateOpen(true);
  };

  const closeCreateModal = () => {
    setIsCreateOpen(false);
    setSelectedImage(null);
  };

  const openEditModal = (product: AdminProduct) => {
    setError(null);
    setEditSelectedImage(null);
    setEditingProduct(product);
    setEditForm({
      sku: product.sku,
      name: product.name,
      description: product.description || '',
      price: String(product.price),
      stock: String(product.stock),
      minStock: String(product.minStock),
      categoryId: product.category?.id || categories[0]?.id || '',
      brandId: product.brand?.id || '',
      weight: product.weight ? String(product.weight) : '',
      dimensions: product.dimensions || '',
    });
  };

  const closeEditModal = () => {
    setEditingProduct(null);
    setEditSelectedImage(null);
    if (editImageInputRef.current) {
      editImageInputRef.current.value = '';
    }
  };

  const openPromotionModal = (product: AdminProduct) => {
    setError(null);
    setPromotionProduct(product);
    setPromotionForm({
      discountedPrice: product.promotion ? String(product.promotion.discountedPrice) : '',
      startDate: product.promotion?.startDate ? formatDateInput(product.promotion.startDate) : formatDateInput(new Date()),
      endDate: product.promotion?.endDate ? formatDateInput(product.promotion.endDate) : getDefaultEndDate(),
      isActive: product.promotion?.isActive ?? true,
    });
  };

  const closePromotionModal = () => {
    setPromotionProduct(null);
  };

  const savePromotion = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!promotionProduct) return;

    try {
      setIsSavingPromotion(true);
      setError(null);

      const payload = {
        productId: promotionProduct.id,
        discountedPrice: Number(promotionForm.discountedPrice),
        startDate: promotionForm.startDate,
        endDate: promotionForm.endDate,
        isActive: promotionForm.isActive,
      };

      if (promotionProduct.promotion?.id) {
        await axiosClient.put(`/promotions/${promotionProduct.promotion.id}`, payload);
      } else {
        await axiosClient.post('/promotions', payload);
      }

      closePromotionModal();
      await loadProducts({ quiet: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo guardar la promocion.');
    } finally {
      setIsSavingPromotion(false);
    }
  };

  const deletePromotion = async () => {
    if (!promotionProduct?.promotion?.id) return;

    const confirmed = window.confirm(`Quitar promocion de "${promotionProduct.name}"?`);
    if (!confirmed) return;

    try {
      setIsSavingPromotion(true);
      setError(null);
      await axiosClient.delete(`/promotions/${promotionProduct.promotion.id}`);
      closePromotionModal();
      await loadProducts({ quiet: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo eliminar la promocion.');
    } finally {
      setIsSavingPromotion(false);
    }
  };

  const createProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    let imageUploadFailed = false;

    try {
      setIsCreating(true);
      setError(null);

      const createdProduct = await productService.createProduct({
        sku: createForm.sku.trim().toUpperCase(),
        name: createForm.name.trim(),
        description: createForm.description.trim() || undefined,
        price: Number(createForm.price),
        stock: Number(createForm.stock),
        minStock: Number(createForm.minStock),
        categoryId: createForm.categoryId,
        brandId: createForm.brandId || undefined,
        weight: createForm.weight ? Number(createForm.weight) : undefined,
        dimensions: createForm.dimensions.trim() || undefined,
      } as any);

      if (selectedImage) {
        try {
          await productService.uploadProductImages(createdProduct.id, [selectedImage]);
        } catch {
          imageUploadFailed = true;
        }
      }

      closeCreateModal();
      setPage(1);
      await loadProducts({ quiet: true });

      if (imageUploadFailed) {
        setError('Producto creado, pero no se pudo subir la imagen. Intenta agregarla nuevamente.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo crear el producto.');
    } finally {
      setIsCreating(false);
    }
  };

  const updateProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingProduct) return;

    try {
      setIsEditing(true);
      setError(null);

      const updatedProduct = await productService.updateProduct(editingProduct.id, {
        sku: editForm.sku.trim().toUpperCase(),
        name: editForm.name.trim(),
        description: editForm.description.trim() || undefined,
        price: Number(editForm.price),
        stock: Number(editForm.stock),
        minStock: Number(editForm.minStock),
        categoryId: editForm.categoryId,
        brandId: editForm.brandId || undefined,
        weight: editForm.weight ? Number(editForm.weight) : undefined,
        dimensions: editForm.dimensions.trim() || undefined,
      } as any);

      if (editSelectedImage) {
        await productService.uploadProductImages(editingProduct.id, [editSelectedImage]);
      }

      setProducts((current) =>
        current.map((item) => (item.id === editingProduct.id ? ({ ...item, ...updatedProduct } as AdminProduct) : item))
      );
      closeEditModal();
      await loadProducts({ quiet: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo editar el producto.');
    } finally {
      setIsEditing(false);
    }
  };

  const deleteProductImage = async (imageId: string) => {
    if (!editingProduct) return;

    const confirmed = window.confirm('Eliminar esta imagen del producto?');
    if (!confirmed) return;

    try {
      setDeletingImageId(imageId);
      setError(null);
      await productService.deleteProductImage(editingProduct.id, imageId);
      const nextImages = editingProduct.images?.filter((image) => image.id !== imageId) || [];
      setEditingProduct({ ...editingProduct, images: nextImages });
      setProducts((current) =>
        current.map((item) => (item.id === editingProduct.id ? ({ ...item, images: nextImages } as AdminProduct) : item))
      );
      await loadProducts({ quiet: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo eliminar la imagen.');
    } finally {
      setDeletingImageId(null);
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
          <p className="text-sm font-medium text-primary-700">Catalogo administrativo</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-slate-950">Productos</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Gestiona precios, stock, estado y compatibilidad de productos del catalogo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => loadProducts({ quiet: true })}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
          >
            <Plus className="h-4 w-4" />
            Nuevo producto
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Productos registrados" value={stats.total.toString()} icon={Boxes} tone="slate" />
        <StatCard label="Activos visibles" value={stats.active.toString()} icon={CheckCircle2} tone="emerald" />
        <StatCard label="Stock critico" value={stats.critical.toString()} icon={AlertTriangle} tone="amber" />
        <StatCard label="Sin stock" value={stats.out.toString()} icon={Package} tone="rose" />
      </div>

      <Card variant="bordered">
        <CardHeader>
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-950">Listado de productos</h2>
              <p className="mt-1 text-sm text-slate-500">
                {meta ? `${meta.total} productos encontrados` : 'Productos cargados'}
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_auto_auto]">
              <label className="relative block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  className="h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Buscar por nombre, SKU..."
                />
              </label>

              <label className="relative block">
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={stockFilter}
                  onChange={(event) => setStockFilter(event.target.value as typeof stockFilter)}
                  className="h-10 rounded-md border border-slate-300 bg-white pl-9 pr-8 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  {stockFilterOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={clearFilters}
                className="h-10 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Limpiar
              </button>
            </div>
          </div>
        </CardHeader>

        <CardBody className="p-0">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-slate-500">
                <Package className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-700">No hay productos para estos filtros</p>
              <button type="button" onClick={clearFilters} className="mt-3 text-sm font-semibold text-primary-700">
                Limpiar filtros
              </button>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto lg:block">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <TableHead>Producto</TableHead>
                      <TableHead>Categoria</TableHead>
                      <TableHead>Marca</TableHead>
                      <TableHead>Precio</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Acciones</TableHead>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredProducts.map((product) => (
                      <ProductTableRow
                        key={product.id}
                        product={product}
                        deletingId={deletingId}
                        onEdit={openEditModal}
                        onPromote={openPromotionModal}
                        onDelete={deleteProduct}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-slate-100 lg:hidden">
                {filteredProducts.map((product) => (
                  <ProductMobileCard
                    key={product.id}
                    product={product}
                    deletingId={deletingId}
                    onEdit={openEditModal}
                    onPromote={openPromotionModal}
                    onDelete={deleteProduct}
                  />
                ))}
              </div>
            </>
          )}
        </CardBody>
      </Card>

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            Pagina {meta.page} de {meta.totalPages}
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
              disabled={page >= meta.totalPages}
              onClick={() => setPage((current) => Math.min(meta.totalPages, current + 1))}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}

      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-slate-950">Nuevo producto</h2>
                <p className="mt-1 text-sm text-slate-600">Completa los datos basicos para publicarlo en el catalogo.</p>
              </div>
              <button
                type="button"
                onClick={closeCreateModal}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cerrar
              </button>
            </div>

            <form className="grid gap-4 px-6 py-5 sm:grid-cols-2" onSubmit={createProduct}>
              <Field
                label="SKU"
                value={createForm.sku}
                onChange={(value) => setCreateForm((current) => ({ ...current, sku: value.toUpperCase() }))}
                placeholder="RAD-TOY-001"
              />
              <Field
                label="Nombre"
                value={createForm.name}
                onChange={(value) => setCreateForm((current) => ({ ...current, name: value }))}
                placeholder="Radiador Toyota Hilux"
              />

              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Descripcion</span>
                <textarea
                  value={createForm.description}
                  onChange={(event) => setCreateForm((current) => ({ ...current, description: event.target.value }))}
                  className="mt-1 min-h-[96px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Detalle del producto, compatibilidad o material..."
                />
              </label>

              <Field
                label="Precio"
                type="number"
                value={createForm.price}
                onChange={(value) => setCreateForm((current) => ({ ...current, price: value }))}
                placeholder="580"
                min="0"
                step="0.01"
              />
              <Field
                label="Stock"
                type="number"
                value={createForm.stock}
                onChange={(value) => setCreateForm((current) => ({ ...current, stock: value }))}
                min="0"
              />
              <Field
                label="Stock minimo"
                type="number"
                value={createForm.minStock}
                onChange={(value) => setCreateForm((current) => ({ ...current, minStock: value }))}
                min="0"
              />
              <Field
                label="Peso kg"
                type="number"
                value={createForm.weight}
                onChange={(value) => setCreateForm((current) => ({ ...current, weight: value }))}
                min="0"
                step="0.01"
                required={false}
              />

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Categoria</span>
                <select
                  required
                  value={createForm.categoryId}
                  onChange={(event) => setCreateForm((current) => ({ ...current, categoryId: event.target.value }))}
                  className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Marca</span>
                <select
                  value={createForm.brandId}
                  onChange={(event) => setCreateForm((current) => ({ ...current, brandId: event.target.value }))}
                  className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">Sin marca</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </label>

              <Field
                label="Dimensiones"
                value={createForm.dimensions}
                onChange={(value) => setCreateForm((current) => ({ ...current, dimensions: value }))}
                placeholder="60x45x3.5 cm"
                required={false}
              />

              <div className="sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Imagen del producto</span>
                <div className="mt-1 flex flex-col gap-3 rounded-md border border-dashed border-slate-300 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {selectedImage ? selectedImage.name : 'No hay imagen seleccionada'}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">JPG, PNG o WebP. Maximo 5MB.</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(event) => setSelectedImage(event.target.files?.[0] || null)}
                    />
                    {selectedImage && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedImage(null);
                          if (imageInputRef.current) {
                            imageInputRef.current.value = '';
                          }
                        }}
                        className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        title="Quitar imagen"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-primary-200 bg-white px-4 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                    >
                      <ImagePlus className="h-4 w-4" />
                      Agregar imagen
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-200 pt-4 sm:col-span-2">
                <button
                  type="button"
                  onClick={closeCreateModal}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  {isCreating ? 'Guardando...' : 'Guardar producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-slate-950">Editar producto</h2>
                <p className="mt-1 text-sm text-slate-600">Actualiza los datos principales del producto seleccionado.</p>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cerrar
              </button>
            </div>

            <form className="grid gap-4 px-6 py-5 sm:grid-cols-2" onSubmit={updateProduct}>
              <Field
                label="SKU"
                value={editForm.sku}
                onChange={(value) => setEditForm((current) => ({ ...current, sku: value.toUpperCase() }))}
                placeholder="RAD-TOY-001"
              />
              <Field
                label="Nombre"
                value={editForm.name}
                onChange={(value) => setEditForm((current) => ({ ...current, name: value }))}
                placeholder="Radiador Toyota Hilux"
              />

              <label className="block sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Descripcion</span>
                <textarea
                  value={editForm.description}
                  onChange={(event) => setEditForm((current) => ({ ...current, description: event.target.value }))}
                  className="mt-1 min-h-[96px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Detalle del producto, compatibilidad o material..."
                />
              </label>

              <Field
                label="Precio"
                type="number"
                value={editForm.price}
                onChange={(value) => setEditForm((current) => ({ ...current, price: value }))}
                min="0"
                step="0.01"
              />
              <Field
                label="Stock"
                type="number"
                value={editForm.stock}
                onChange={(value) => setEditForm((current) => ({ ...current, stock: value }))}
                min="0"
              />
              <Field
                label="Stock minimo"
                type="number"
                value={editForm.minStock}
                onChange={(value) => setEditForm((current) => ({ ...current, minStock: value }))}
                min="0"
              />
              <Field
                label="Peso kg"
                type="number"
                value={editForm.weight}
                onChange={(value) => setEditForm((current) => ({ ...current, weight: value }))}
                min="0"
                step="0.01"
                required={false}
              />

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Categoria</span>
                <select
                  required
                  value={editForm.categoryId}
                  onChange={(event) => setEditForm((current) => ({ ...current, categoryId: event.target.value }))}
                  className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Marca</span>
                <select
                  value={editForm.brandId}
                  onChange={(event) => setEditForm((current) => ({ ...current, brandId: event.target.value }))}
                  className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                >
                  <option value="">Sin marca</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </label>

              <Field
                label="Dimensiones"
                value={editForm.dimensions}
                onChange={(value) => setEditForm((current) => ({ ...current, dimensions: value }))}
                placeholder="60x45x3.5 cm"
                required={false}
              />

              <div className="space-y-3 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">Imagen del producto</span>

                {editingProduct.images && editingProduct.images.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {editingProduct.images.map((image) => (
                      <div
                        key={image.id}
                        className="flex items-center gap-3 rounded-md border border-slate-200 bg-white p-3"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-slate-100">
                          <img src={image.url} alt={editingProduct.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-800">
                            {image.isMain ? 'Imagen principal' : 'Imagen del catalogo'}
                          </p>
                          <p className="mt-1 truncate text-xs text-slate-500">{image.url}</p>
                        </div>
                        <button
                          type="button"
                          disabled={deletingImageId === image.id}
                          onClick={() => deleteProductImage(image.id)}
                          className="inline-flex h-9 items-center justify-center rounded-md border border-rose-200 bg-white px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                          title="Eliminar imagen"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
                    Este producto todavia no tiene imagen.
                  </div>
                )}

                <div className="flex flex-col gap-3 rounded-md border border-dashed border-slate-300 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {editSelectedImage ? editSelectedImage.name : 'No hay nueva imagen seleccionada'}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">JPG, PNG o WebP. Maximo 5MB.</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <input
                      ref={editImageInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(event) => setEditSelectedImage(event.target.files?.[0] || null)}
                    />
                    {editSelectedImage && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditSelectedImage(null);
                          if (editImageInputRef.current) {
                            editImageInputRef.current.value = '';
                          }
                        }}
                        className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        title="Quitar seleccion"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => editImageInputRef.current?.click()}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-primary-200 bg-white px-4 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                    >
                      <ImagePlus className="h-4 w-4" />
                      Agregar imagen
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-200 pt-4 sm:col-span-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isEditing}
                  className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  {isEditing ? 'Guardando...' : 'Guardar cambios'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {promotionProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-lg bg-white shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-slate-950">Promocionar producto</h2>
                <p className="mt-1 text-sm text-slate-600">{promotionProduct.name}</p>
              </div>
              <button
                type="button"
                onClick={closePromotionModal}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cerrar
              </button>
            </div>

            <form className="space-y-4 px-6 py-5" onSubmit={savePromotion}>
              <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase text-slate-500">Precio original</p>
                <p className="mt-1 font-heading text-2xl font-bold text-slate-950">{formatCurrency(promotionProduct.price)}</p>
              </div>

              <Field
                label="Precio promocional"
                type="number"
                value={promotionForm.discountedPrice}
                onChange={(value) => setPromotionForm((current) => ({ ...current, discountedPrice: value }))}
                min="0"
                max={String(promotionProduct.price - 0.01)}
                step="0.01"
                placeholder="320"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Inicio"
                  type="date"
                  value={promotionForm.startDate}
                  onChange={(value) => setPromotionForm((current) => ({ ...current, startDate: value }))}
                />
                <Field
                  label="Fin"
                  type="date"
                  value={promotionForm.endDate}
                  onChange={(value) => setPromotionForm((current) => ({ ...current, endDate: value }))}
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={promotionForm.isActive}
                  onChange={(event) => setPromotionForm((current) => ({ ...current, isActive: event.target.checked }))}
                  className="h-4 w-4 rounded border-slate-300 text-primary-600"
                />
                Mostrar promocion activa en catalogo
              </label>

              <div className="flex flex-col gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-between">
                {promotionProduct.promotion?.id ? (
                  <button
                    type="button"
                    disabled={isSavingPromotion}
                    onClick={deletePromotion}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Quitar promocion
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={closePromotionModal}
                    className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingPromotion}
                    className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <BadgePercent className="h-4 w-4" />
                    {isSavingPromotion ? 'Guardando...' : 'Guardar promocion'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = true,
  ...inputProps
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        {...inputProps}
      />
    </label>
  );
}

function ProductTableRow({
  product,
  deletingId,
  onEdit,
  onPromote,
  onDelete,
}: {
  product: AdminProduct;
  deletingId: string | null;
  onEdit: (product: AdminProduct) => void;
  onPromote: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
}) {
  return (
    <tr className="hover:bg-slate-50">
      <TableCell>
        <ProductIdentity product={product} />
      </TableCell>
      <TableCell>{product.category?.name || 'Sin categoria'}</TableCell>
      <TableCell>{product.brand?.name || 'Sin marca'}</TableCell>
      <TableCell>
        <PriceBlock product={product} />
      </TableCell>
      <TableCell>
        <StockBadge product={product} />
      </TableCell>
      <TableCell>
        <StatusBadge isActive={product.isActive} />
      </TableCell>
      <TableCell>
        <ActionButtons
          product={product}
          deletingId={deletingId}
          onEdit={onEdit}
          onPromote={onPromote}
          onDelete={onDelete}
        />
      </TableCell>
    </tr>
  );
}

function ProductMobileCard({
  product,
  deletingId,
  onEdit,
  onPromote,
  onDelete,
}: {
  product: AdminProduct;
  deletingId: string | null;
  onEdit: (product: AdminProduct) => void;
  onPromote: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
}) {
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-start justify-between gap-3">
        <ProductIdentity product={product} />
        <StatusBadge isActive={product.isActive} />
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <Info label="Categoria" value={product.category?.name || 'Sin categoria'} />
        <Info label="Marca" value={product.brand?.name || 'Sin marca'} />
        <div>
          <p className="text-xs font-medium text-slate-500">Precio</p>
          <PriceBlock product={product} />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">Stock</p>
          <div className="mt-1">
            <StockBadge product={product} />
          </div>
        </div>
      </div>
      <ActionButtons
        product={product}
        deletingId={deletingId}
        onEdit={onEdit}
        onPromote={onPromote}
        onDelete={onDelete}
      />
    </div>
  );
}

function ProductIdentity({ product }: { product: AdminProduct }) {
  const mainImage = product.images?.find((image) => image.isMain) || product.images?.[0];

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100 text-slate-500">
        {mainImage ? (
          <img src={mainImage.url} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <Package className="h-5 w-5" />
        )}
      </div>
      <div className="min-w-0">
        <p className="line-clamp-2 text-sm font-semibold text-slate-950">{product.name}</p>
        <p className="mt-1 text-xs text-slate-500">SKU {product.sku}</p>
      </div>
    </div>
  );
}

function PriceBlock({ product }: { product: AdminProduct }) {
  const promo = product.promotion?.isActive ? product.promotion.discountedPrice : null;

  return (
    <div className="text-sm">
      {promo ? (
        <>
          <span className="mb-1 inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
            Promocion
          </span>
          <p className="font-bold text-emerald-700">{formatCurrency(promo)}</p>
          <p className="text-xs text-slate-400 line-through">{formatCurrency(product.price)}</p>
        </>
      ) : (
        <p className="font-bold text-slate-950">{formatCurrency(product.price)}</p>
      )}
    </div>
  );
}

function StockBadge({ product }: { product: AdminProduct }) {
  if (product.stock === 0) {
    return <span className="inline-flex rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-700">Sin stock</span>;
  }

  if (product.stock <= product.minStock) {
    return (
      <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
        Critico: {product.stock}
      </span>
    );
  }

  return (
    <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
      Stock: {product.stock}
    </span>
  );
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
        isActive ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-600'
      }`}
    >
      {isActive ? 'Activo' : 'Inactivo'}
    </span>
  );
}

function ActionButtons({
  product,
  deletingId,
  onEdit,
  onPromote,
  onDelete,
}: {
  product: AdminProduct;
  deletingId: string | null;
  onEdit: (product: AdminProduct) => void;
  onPromote: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
}) {
  const isDeleting = deletingId === product.id;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`/productos/${product.id}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
      >
        <Eye className="h-4 w-4" />
        Ver
      </a>
      <button
        type="button"
        onClick={() => onEdit(product)}
        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-primary-200 bg-white px-3 text-sm font-semibold text-primary-700 hover:bg-primary-50"
      >
        <Pencil className="h-4 w-4" />
        Editar
      </button>
      <button
        type="button"
        onClick={() => onPromote(product)}
        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-emerald-200 bg-white px-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
      >
        <BadgePercent className="h-4 w-4" />
        {product.promotion ? 'Promocion' : 'Promocionar'}
      </button>
      <button
        type="button"
        disabled={isDeleting}
        onClick={() => onDelete(product)}
        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-rose-200 bg-white px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 className="h-4 w-4" />
        {isDeleting ? 'Eliminando...' : 'Eliminar'}
      </button>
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
  icon: typeof Boxes;
  tone: 'slate' | 'emerald' | 'amber' | 'rose';
}) {
  const tones = {
    slate: 'bg-slate-100 text-slate-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-800',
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

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function TableHead({ children }: { children: React.ReactNode }) {
  return (
    <th className="whitespace-nowrap px-6 py-3 text-left text-xs font-bold uppercase tracking-normal text-slate-500">
      {children}
    </th>
  );
}

function TableCell({ children }: { children: React.ReactNode }) {
  return <td className="px-6 py-4 text-sm text-slate-600">{children}</td>;
}
