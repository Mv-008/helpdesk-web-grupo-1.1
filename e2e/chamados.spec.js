const {test,expect}=require('@playwright/test');
import { test, expect } from '@playwright/test';

test('G1 criar pela interface', async ({ page }) => {
  const solicitante = `Davi E2E ${Date.now()}`;

  await page.goto('/');

  await page.locator('#solicitante').fill(solicitante);
  await page.locator('#descricao').fill('Falha de teste');
  await page.getByRole('button', { name: 'Abrir chamado' }).click();

  await expect(page.locator('#mensagem')).toContainText(/sucesso/i);
  await expect(page.locator('#lista')).toContainText(solicitante);
});
