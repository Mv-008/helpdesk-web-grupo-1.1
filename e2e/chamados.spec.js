const { test, expect } = require('@playwright/test');

test('G1 criar pela interface', async ({ page }) => {
  // Nome único, para não passar por causa de um chamado de execução anterior
  const solicitante = `Davi E2E ${Date.now()}`;

  await page.goto('/');

  await page.locator('#solicitante').fill(solicitante);
  await page.locator('#descricao').fill('Falha de teste');
  await page.getByRole('button', { name: 'Abrir chamado' }).click();

  await expect(page.locator('#mensagem')).toContainText(/sucesso/i);
  await expect(page.locator('#lista')).toContainText(solicitante);
});
