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

test('login form can authenticate an admin and reach the dashboard', async ({ page }) => {
  const email = process.env.E2E_ADMIN_EMAIL || 'admin@radiadores-huaman.com';
  const password = process.env.E2E_ADMIN_PASSWORD || 'Admin1234!';

  await page.goto('/login');
  await page.getByLabel(/Email/i).fill(email);
  await page.locator('#password').fill(password);
  await page.getByRole('button', { name: /Iniciar Sesi/i }).click();

  await expect(page).toHaveURL('/');
  await page.goto('/admin/dashboard');
  await expect(page.getByRole('heading', { name: /Dashboard/i })).toBeVisible();
});
