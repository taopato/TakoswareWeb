import { expect, test } from '@playwright/test';

test('portfolio renders key content without horizontal overflow', async ({ page }) => {
  await page.goto('/tarikcetinturk');
  await expect(page.getByRole('heading', { level: 1, name: 'Tarık Çetintürk' })).toBeVisible();
  await expect(page.locator('.site-header .takosware-mark')).toBeVisible();
  await expect(page.getByText('Bir Takosware projesi')).toBeVisible();
  await expect(page.locator('footer .takosware-mark')).toHaveAttribute('src', /takosware-mark-white/);
  await expect(page.getByRole('heading', { name: 'Roomora' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'App Store', exact: true })).toHaveAttribute('href', /id6800784560/);
  await expect(page.getByRole('link', { name: 'Google Play', exact: true })).toHaveAttribute('href', /com\.taopato\.roomora/);
  await expect(page.getByRole('heading', { name: 'Gezzenti' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'BuiltWhys Shorts Factory' })).toBeVisible();
  await expect(page.getByText('Fabrikadan çıkan videolar')).toBeVisible();
  await expect(page.getByText('Shorts · 9:16')).toBeVisible();
  await expect(page.getByText('Doğu Akdeniz Üniversitesi')).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBeFalsy();
});

for (const path of ['/tarikcetinturk', '/en/']) test(`all portfolio images load successfully on ${path}`, async ({ page }) => {
  await page.goto(path);
  const images = page.locator('img:visible');

  for (let index = 0; index < await images.count(); index += 1) {
    const currentImage = images.nth(index);
    await currentImage.scrollIntoViewIfNeeded();
    await expect.poll(() => currentImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  }
});

test('mobile navigation opens and reaches projects', async ({ page }) => {
  test.skip((page.viewportSize()?.width || 0) > 640, 'Mobil menü yalnızca dar görünümde gösterilir.');
  await page.goto('/tarikcetinturk');
  await page.getByRole('button', { name: 'Menüyü aç' }).click();
  const menu = page.getByRole('navigation', { name: 'Ana menü' });
  await expect(menu).toBeVisible();
  const bounds = await menu.boundingBox();
  expect(bounds.y).toBeGreaterThanOrEqual(60);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(page.viewportSize().height + 1);
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await page.getByRole('button', { name: 'Menüyü aç' }).click();
  await page.getByRole('link', { name: 'Projeler', exact: true }).click();
  await expect(page.locator('#projeler')).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Menüyü aç' })).toBeVisible();
});

test('English mobile navigation reaches projects', async ({ page }) => {
  test.skip((page.viewportSize()?.width || 0) > 640, 'Mobil menü yalnızca dar görünümde gösterilir.');
  await page.goto('/en/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Main menu' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page.locator('#projects')).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
});

test('Repair Town case study and its pages are reachable', async ({ page, request }) => {
  await page.goto('/tarikcetinturk');
  await expect(page.getByRole('heading', { name: 'Repair Town' })).toBeVisible();
  await expect(page.locator('#repair-town').getByText('Bir Takosware oyunu · Tarık Çetintürk')).toBeVisible();
  await expect(page.getByRole('link', { name: /Oyunun sayfasını aç/ })).toHaveAttribute('href', '/repairtown');
  for (const path of ['/repairtown/', '/repairtown/privacy/', '/repairtown/support/']) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    expect(await response.text()).toContain('Takosware');
  }
});
