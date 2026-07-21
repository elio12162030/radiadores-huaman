import { expect, test } from '@playwright/test';
import { createAuthenticatedContext, registerCustomer, uniqueEmail } from './e2e-helpers';

type FlowState = {
  email: string;
  password: string;
  orderNumber: string;
};

const flowState: FlowState = {
  email: '',
  password: 'Admin1234!',
  orderNumber: '',
};

test.describe.serial('Critical E2E flows', () => {
  test('customer registration works end to end', async ({ page }) => {
    await registerCustomer(page, {
      firstName: 'E2E',
      lastName: 'Cliente',
      email: uniqueEmail('e2e.registro'),
      phone: '999888777',
      password: 'Admin1234!',
    });

    await expect(page.getByRole('heading', { name: /Alta Calidad/i })).toBeVisible();
  });

  test('customer can quote, buy and see the order in history', async ({ browser, page }) => {
    flowState.email = uniqueEmail('e2e.compra');

    await registerCustomer(page, {
      firstName: 'E2E',
      lastName: 'Compra',
      email: flowState.email,
      phone: '999888778',
      password: flowState.password,
    });

    await page.goto('/mis-cotizaciones');
    await page.getByLabel(/Producto o repuesto/i).fill('Radiador Toyota Hilux');
    await page.getByLabel(/Cantidad/i).fill('2');
    await page.getByLabel(/Mensaje/i).fill('Necesito cotizacion para pruebas automatizadas.');
    await page.getByRole('button', { name: /Enviar cotizacion/i }).click();

    await expect(page.getByText(/Cotizacion enviada correctamente/i)).toBeVisible();
    await expect(page.getByText(/Pendiente/i).first()).toBeVisible();

    await page.goto('/productos');
    await page.getByPlaceholder(/Buscar por nombre o SKU/i).fill('Hilux');
    await expect(page.getByText(/Radiador Toyota Hilux 2\.5 \/ 3\.0 Diesel/i)).toBeVisible();
    await page.getByRole('link', { name: /Radiador Toyota Hilux 2\.5 \/ 3\.0 Diesel/i }).first().click();

    await expect(page.getByRole('heading', { name: /Radiador Toyota Hilux 2\.5 \/ 3\.0 Diesel/i })).toBeVisible();
    await expect(page.getByRole('main').getByRole('link', { name: /WhatsApp/i })).toHaveAttribute('target', '_blank');
    await page.getByRole('button', { name: /Agregar al carrito/i }).click();
    await expect(page.getByText(/Producto agregado al carrito/i)).toBeVisible();

    await page.goto('/carrito');
    await expect(page.getByRole('heading', { name: /Carrito de compras/i })).toBeVisible();
    await expect(page.getByText(/Radiador Toyota Hilux/i)).toBeVisible();
    await page.getByRole('button', { name: /Crear pedido/i }).click();

    const orderNotice = page.getByText(/Pedido RH-\d{4}-\d{4} creado correctamente\./);
    await expect(orderNotice).toBeVisible();
    const noticeText = (await orderNotice.textContent()) || '';
    const match = noticeText.match(/Pedido (RH-\d{4}-\d{4}) creado correctamente\./);
    expect(match, 'Order number should be present in the success notice').not.toBeNull();
    flowState.orderNumber = match?.[1] || '';

    await page.goto('/mis-pedidos');
    await expect(page.getByRole('heading', { name: /Mis pedidos/i })).toBeVisible();
    await expect(page.getByText(flowState.orderNumber)).toBeVisible();
    await expect(page.getByText(/Pendiente/i)).toBeVisible();

    const { context: adminContext, page: adminPage } = await createAuthenticatedContext(
      browser,
      process.env.E2E_ADMIN_EMAIL || 'admin@radiadores-huaman.com',
      process.env.E2E_ADMIN_PASSWORD || 'Admin1234!'
    );

    try {
      await adminPage.goto('/admin/dashboard');
      await expect(adminPage.getByRole('heading', { name: /Dashboard/i })).toBeVisible();
      await expect(adminPage.getByText(/Pedidos pendientes/i)).toBeVisible();

      await adminPage.goto('/admin/pedidos');
      await expect(adminPage.getByRole('heading', { name: /^Pedidos$/i })).toBeVisible();
      await expect(adminPage.getByText(flowState.orderNumber)).toBeVisible();

      const orderRow = adminPage.getByRole('row', { name: new RegExp(flowState.orderNumber) });
      await expect(orderRow).toBeVisible();
      await orderRow.locator('select').selectOption('CONFIRMED');
      await expect(orderRow).toContainText(/Confirmado/i);
    } finally {
      await adminContext.close();
    }

    await page.reload();
    await page.goto('/mis-pedidos');
    await expect(page.getByText(flowState.orderNumber)).toBeVisible();
    await expect(page.getByRole('row', { name: new RegExp(flowState.orderNumber) })).toContainText(/Confirmado/i);
  });

  test('admin dashboard and order management stay available on a fresh session', async ({ browser }) => {
    const { context, page } = await createAuthenticatedContext(
      browser,
      process.env.E2E_ADMIN_EMAIL || 'admin@radiadores-huaman.com',
      process.env.E2E_ADMIN_PASSWORD || 'Admin1234!'
    );

    try {
      await page.goto('/admin/dashboard');
      await expect(page.getByRole('heading', { name: /Dashboard/i })).toBeVisible();
      await expect(page.getByRole('heading', { name: /^Stock critico$/i })).toBeVisible();

      await page.goto('/admin/productos');
      await expect(page.getByRole('heading', { name: /^Productos$/i })).toBeVisible();
      await expect(page.getByPlaceholder(/Buscar por nombre, SKU/i)).toBeVisible();

      await page.goto('/admin/pedidos');
      await expect(page.getByRole('heading', { name: /^Pedidos$/i })).toBeVisible();
      await expect(page.getByPlaceholder(/Buscar pedido o cliente/i)).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
