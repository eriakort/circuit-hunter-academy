import { expect, test } from '@playwright/test';

// The knowledge test lets the learner type any number of questions.
async function openTest(page: import('@playwright/test').Page, subject: string, grade: string) {
  await page.addInitScript(({ subject, grade }) => {
    if (window.sessionStorage.getItem('seeded')) return;
    window.sessionStorage.setItem('seeded', '1');
    window.localStorage.setItem('circuit-hunter-academy-v2', JSON.stringify({ grade, name: 'Tester', lang: 'en', xp: 0, subject, unit: 0, cleared: {}, seen: {}, flawless: {}, learningProgress: {}, checkpointProgress: {}, v: 3 }));
    window.localStorage.setItem('circuit-hunter-academy-navigation-v2', JSON.stringify({ view: 'test', currentMissionIndex: 0, currentSceneIndex: 0, battleContext: null }));
  }, { subject, grade });
  await page.goto('/');
}

for (const [subject, grade] of [['cs', 'grade9'], ['math', 'grade9'], ['science', 'grade5']] as const) {
  test(`custom question count works for ${subject}`, async ({ page }) => {
    await openTest(page, subject, grade);
    await page.getByRole('button', { name: 'Custom', exact: true }).click();
    const box = page.getByRole('spinbutton', { name: /How many questions\?/ });
    await box.fill('7');
    await expect(page.getByText('Questions in this test:')).toContainText('7');
    await page.getByRole('button', { name: /Start Knowledge Test/ }).click();
    await expect(page.getByText(/Question 1 \/ 7/)).toBeVisible();
  });
}

test('custom count is capped to the questions available and blocks empty input', async ({ page }) => {
  await openTest(page, 'cs', 'grade9');
  await page.getByRole('button', { name: 'Custom', exact: true }).click();
  const box = page.getByRole('spinbutton', { name: /How many questions\?/ });
  const start = page.getByRole('button', { name: /Start Knowledge Test/ });
  await box.fill('');
  await expect(start).toBeDisabled();
  await box.fill('0');
  await expect(start).toBeDisabled();
  await box.fill('99999');
  await expect(start).toBeEnabled();
  const poolText = await page.getByText(/questions available/).first().textContent();
  const pool = Number((poolText || '').match(/(\d+)/)?.[1]);
  await expect(page.getByText('Questions in this test:')).toContainText(String(pool));
  await start.click();
  await expect(page.getByText(new RegExp(`Question 1 / ${pool}\\b`))).toBeVisible();
});
