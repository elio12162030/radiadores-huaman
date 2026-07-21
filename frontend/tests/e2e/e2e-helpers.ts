import { expect, type Browser, type Page } from '@playwright/test';

export function uniqueEmail(prefix: string): string {
  const safePrefix = prefix.replace(/[^a-z0-9]+/gi, '.').toLowerCase();
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return `${safePrefix}.${unique}@example.com`;
}

async function loginWithCredentials(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.getByLabel(/Email/i).fill(email);
  await page.locator('#password').fill(password);
  await page.getByRole('button', { name: /Iniciar Sesi/i }).click();
  await expect(page).toHaveURL('/');
}

export async function registerCustomer(page: Page, data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}) {
  await page.goto('/registro');
  await page.getByLabel(/Nombre/i).fill(data.firstName);
  await page.getByLabel(/Apellido/i).fill(data.lastName);
  await page.getByLabel(/^Email$/i).fill(data.email);
  await page.getByLabel(/Telefono/i).fill(data.phone);
  await page.getByLabel(/^Contrasena$/i).fill(data.password);
  await page.getByLabel(/^Confirmar contrasena$/i).fill(data.password);
  await page.getByRole('button', { name: /Registrarme/i }).click();

  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { name: /Radiadores de/i })).toBeVisible();
}

export async function loginCustomer(page: Page, email: string, password: string) {
  await loginWithCredentials(page, email, password);
}

export async function loginAdmin(page: Page, email: string, password: string) {
  await loginWithCredentials(page, email, password);
}

export async function createAuthenticatedContext(browser: Browser, email: string, password: string) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await loginWithCredentials(page, email, password);
  return { context, page };
}
