import { expect, test } from '@playwright/test';

const postsURL = 'https://jsonplaceholder.typicode.com/posts?_limit=6';
const cors = { 'access-control-allow-origin': '*' };

test('показывает заголовки и текст публикаций из подставленного ответа', async ({ page }) => {
  await page.route(postsURL, (route) => route.fulfill({
    headers: cors,
    json: [
      { id: 1, userId: 1, title: 'Моковая публикация', body: 'Текст из тестового ответа.' },
      { id: 2, userId: 1, title: 'Вторая публикация', body: 'Ещё один тестовый текст.' },
    ],
  }));

  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Моковая публикация' })).toBeVisible();
  await expect(page.getByText('Текст из тестового ответа.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Вторая публикация' })).toBeVisible();
  await expect(page.getByRole('alert')).toBeHidden();
});

test('объясняет отказ в доступе, когда API возвращает 403', async ({ page }) => {
  await page.route(postsURL, (route) => route.fulfill({
    status: 403,
    headers: cors,
    json: { message: 'Forbidden' },
  }));

  await page.goto('/');

  await expect(page.getByRole('alert')).toHaveText(/403.*доступ запрещён/i);
  await expect(page.getByRole('article')).toHaveCount(0);
});
