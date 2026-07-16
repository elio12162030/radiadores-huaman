import { useEffect, useState } from 'react';
import { AlertTriangle, FileText, Plus, RefreshCw, Send } from 'lucide-react';
import { Button, Card, CardBody, CardHeader, Loading } from '@/presentation/components/common';
import { quoteService } from '@/infrastructure/api/quoteService';
import type { Quote, QuoteStatus } from '@/infrastructure/api/quoteService';
import { formatCurrency, formatDate } from '@/shared/utils';

const statusLabels: Record<QuoteStatus, string> = {
  PENDING: 'Pendiente',
  REVIEWED: 'Revisada',
  APPROVED: 'Aprobada',
  REJECTED: 'Rechazada',
};

const statusStyles: Record<QuoteStatus, string> = {
  PENDING: 'bg-amber-100 text-amber-800',
  REVIEWED: 'bg-sky-100 text-sky-700',
  APPROVED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-rose-100 text-rose-700',
};

export function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const loadQuotes = async ({ quiet = false } = {}) => {
    try {
      quiet ? setIsRefreshing(true) : setIsLoading(true);
      setError('');
      const response = await quoteService.getMyQuotes();
      setQuotes(response.data);
    } catch {
      setError('No se pudieron cargar tus cotizaciones.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const submitQuote = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setIsSaving(true);
      setError('');
      setNotice('');
      await quoteService.createQuote(message, [{ productName, quantity }]);
      setProductName('');
      setQuantity(1);
      setMessage('');
      setNotice('Cotizacion enviada correctamente.');
      await loadQuotes({ quiet: true });
    } catch (err: any) {
      setError(err.response?.data?.message || 'No se pudo crear la cotizacion.');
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary-700">Cuenta</p>
          <h1 className="mt-1 font-heading text-3xl font-bold text-gray-900">Mis cotizaciones</h1>
          <p className="mt-2 text-sm text-gray-600">Solicita precios especiales o repuestos especificos.</p>
        </div>
        <Button variant="outline" onClick={() => loadQuotes({ quiet: true })}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>

      {notice && <Notice type="success">{notice}</Notice>}
      {error && <Notice type="error">{error}</Notice>}

      <div className="mt-6 grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
        <Card variant="bordered" className="h-fit">
          <CardHeader className="flex items-center gap-3">
            <Plus className="h-5 w-5 text-primary-700" />
            <h2 className="font-heading text-lg font-bold text-gray-900">Nueva solicitud</h2>
          </CardHeader>
          <CardBody>
            <form className="space-y-4" onSubmit={submitQuote}>
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Producto o repuesto</span>
                <input
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                  className="input-field mt-1"
                  placeholder="Radiador Toyota Hilux..."
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Cantidad</span>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  className="input-field mt-1"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Mensaje</span>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="input-field mt-1 min-h-[120px]"
                  placeholder="Indica modelo, anio, motor o detalle de tu necesidad."
                  required
                />
              </label>
              <Button type="submit" className="w-full" isLoading={isSaving}>
                <Send className="mr-2 h-4 w-4" />
                Enviar cotizacion
              </Button>
            </form>
          </CardBody>
        </Card>

        <Card variant="bordered">
          <CardHeader>
            <h2 className="font-heading text-lg font-bold text-gray-900">Historial</h2>
          </CardHeader>
          <CardBody className="p-0">
            {quotes.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <FileText className="h-10 w-10 text-gray-400" />
                <p className="mt-3 font-semibold text-gray-900">Aun no tienes cotizaciones</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {quotes.map((quote) => (
                  <div key={quote.id} className="p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[quote.status]}`}>
                          {statusLabels[quote.status]}
                        </span>
                        <p className="mt-3 text-sm text-gray-700">{quote.message}</p>
                        <p className="mt-2 text-xs text-gray-500">{formatDate(quote.createdAt, true)}</p>
                      </div>
                      {quote.responsePrice && (
                        <p className="font-heading text-xl font-bold text-emerald-700">
                          {formatCurrency(quote.responsePrice)}
                        </p>
                      )}
                    </div>
                    {quote.items && quote.items.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {quote.items.map((item) => (
                          <span key={item.id} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                            {item.quantity} x {item.productName}
                          </span>
                        ))}
                      </div>
                    )}
                    {quote.responseNotes && <p className="mt-3 rounded-lg bg-sky-50 p-3 text-sm text-sky-800">{quote.responseNotes}</p>}
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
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
