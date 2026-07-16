import { expect, test } from '@playwright/test';

test('home page loads main navigation', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText(/Radiadores Huam/i).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Productos/i }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Carrito/i }).first()).toBeVisible();
});

test('catalog page exposes product search and content area', async ({ page }) => {
  await page.goto('/productos');

  await expect(page.getByRole('heading', { name: /Productos/i })).toBeVisible();
  await expect(page.getByPlaceholder(/Buscar por nombre o SKU/i)).toBeVisible();
});

test('cart redirects guests to login prompt', async ({ page }) => {
  await page.goto('/carrito');

  await expect(page.getByRole('heading', { name: /Carrito de compras/i })).toBeVisible();
  await expect(page.getByText(/Inicia sesion para guardar productos/i)).toBeVisible();
});

test('admin dashboard can be opened with configured credentials', async ({ page }) => {
  const email = process.env.E2E_ADMIN_EMAIL;
  const password = process.env.E2E_ADMIN_PASSWORD;

  test.skip(!email || !password, 'Set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to run admin flow.');

  await page.goto('/admin/dashboard');
  await page.getByLabel(/Email/i).fill(email);
  await page.locator('#password').fill(password);
  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/\/admin\/dashboard/);
  await expect(page.getByRole('heading', { name: /Dashboard/i })).toBeVisible();
});
