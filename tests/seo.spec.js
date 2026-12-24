import { expect, test } from '@playwright/test';

test('content is readable without JavaScript', async ({ request }) => {
  const html = await (await request.get('/')).text();
  for (const text of ['<h1 id="hero-title">Tarık Çetintürk</h1>', 'Kamyoon', 'Orta seviye (middle)', 'rel="canonical"', 'application/ld+json']) {
    expect(html).toContain(text);
  }
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  expect(schema['@graph'].map((item) => item['@type'])).toContain('Person');
});

for (const [path, heading] of [['/', 'Kısa cevaplar'], ['/en/', 'Short answers']]) test(`hydration has no errors on ${path}`, async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(path);
  await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  await page.waitForLoadState('load');
  expect(errors).toEqual([]);
});

test('English page fits the screen and links back', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tarık Çetintürk');
  await expect(page.getByText('.NET Backend and Mobile App Developer', { exact: true })).toBeVisible();
  for (const name of ['Makasio', 'Roomora', 'Repair Town', 'Dragon Kebab', 'Gezzenti', 'BuiltWhys Shorts Factory', 'Trakya University', 'Short answers']) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'Türkçe' }).first()).toHaveAttribute('href', '/?lang=tr');
  await expect(page.getByRole('link', { name: 'Download CV' })).toHaveAttribute('href', /tarik-cetinturk-cv-en\.pdf/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBeFalsy();
});

test.describe('browser language selection', () => {
  test.use({ locale: 'de-DE' });

  test('non-Turkish visitors see English and can choose either language', async ({ page }) => {
    await page.goto('/?utm_source=test#projects');
    await expect(page).toHaveURL('/en/?utm_source=test#projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('link', { name: 'Türkçe' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');

    await expect(page.locator('.site-header').getByRole('link', { name: 'Türkçe' })).toHaveAttribute('aria-current', 'true');
    await page.locator('.site-header').getByRole('link', { name: 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.goto('/');
    await expect(page).toHaveURL('/en/');
  });
});

test('Turkish browser language opens the Turkish homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});

test('crawler files are served', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://takosware.com/sitemap.xml');
  expect(await (await request.get('/sitemap.xml')).text()).toContain('<urlset');
  expect(await (await request.get('/llms.txt')).text()).toContain('# Takosware');
});

test('Roomora page fits the screen and splits a bill', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/roomora/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kim kime borçlu?');
  await expect(page.locator('#pay')).toHaveText('600,00 TL');
  await expect(page.locator('#odemeler li')).toHaveText(['Mert → Deniz450,00 TL', 'Ece → Deniz150,00 TL']);
  await page.locator('.tutar').first().fill('100');
  await page.locator('.tutar').nth(1).fill('0');
  await page.locator('.tutar').nth(2).fill('0');
  await expect(page.locator('#pay')).toHaveText('33,33 TL');
  await expect(page.locator('#odemeler li')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBeFalsy();
  expect(errors).toEqual([]);
});
