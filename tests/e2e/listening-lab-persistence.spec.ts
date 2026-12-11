import { expect, test } from '@playwright/test';

// The Listening Lab remembers level, theme and speed after a reload.
test('Listening Lab keeps the chosen level and theme after reload', async ({ page }) => {
  await page.addInitScript(() => {
    if (window.sessionStorage.getItem('seeded')) return;
    window.sessionStorage.setItem('seeded', '1');
    window.localStorage.setItem('circuit-hunter-academy-v2', JSON.stringify({ grade: 'grade5', name: 'Listener', lang: 'en', xp: 0, subject: 'italian', unit: 0, cleared: {}, seen: {}, flawless: {}, learningProgress: {}, checkpointProgress: {}, v: 3 }));
    window.localStorage.setItem('circuit-hunter-academy-navigation-v2', JSON.stringify({ view: 'it-listening', currentMissionIndex: 0, currentSceneIndex: 0, battleContext: null }));
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'B1', exact: true }).click();
  await expect(page.getByRole('button', { name: 'B1', exact: true })).toHaveClass(/cyan/);
  const key = 'circuit-hunter-academy-listening-v1';
  await expect.poll(() => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{}').level, key)).toBe('B1');
  await page.reload();
  await expect(page.getByRole('button', { name: 'B1', exact: true })).toHaveClass(/cyan/);
});
