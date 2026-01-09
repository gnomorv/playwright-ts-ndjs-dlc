import { test } from '@playwright/test';

test('Open site and print page title', async ({ page }) => {
  // Abrir la URL
  await page.goto('https://dlccorpdev.wpenginepowered.com/');

  // Obtener el título de la página
  const title = await page.title();

  // Imprimir el título en consola
  console.log('Page title is:', title);
});
