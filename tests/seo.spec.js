import { expect, test } from '@playwright/test';

test('content is readable without JavaScript', async ({ request }) => {
  const html = await (await request.get('/')).text();
  for (const text of ['<h1 id="hero-title">Tarık Çetintürk</h1>', 'Kamyoon', 'Orta seviye (middle)', 'rel="canonical"', 'application/ld+json']) {
    expect(html).toContain(text);
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  expect(schema['@graph'].map((item) => item['@type'])).toContain('Person');
});

test('hydration has no errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Kısa cevaplar' })).toBeVisible();
  await page.waitForLoadState('load');
  expect(errors).toEqual([]);
});

test('English page fits the screen and links back', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('.NET backend');
  await expect(page.getByRole('link', { name: 'Türkçe' }).first()).toHaveAttribute('href', '/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBeFalsy();
});

test('crawler files are served', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://takosware.com/sitemap.xml');
  expect(await (await request.get('/sitemap.xml')).text()).toContain('<urlset');
  expect(await (await request.get('/llms.txt')).text()).toContain('# Takosware');
});
