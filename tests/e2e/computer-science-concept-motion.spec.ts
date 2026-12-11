import { expect, test, type Page } from '@playwright/test';
import { MISSIONS } from '../../src/data/gameData';

// Diagrams whose motion shows the idea they teach (src/data/csMotion.ts).
const KEYS = ['switches', 'places', 'div2', 'units', 'asciitable', 'unicode', 'rgbmix', 'rle', 'hex', 'infowords', 'recipe', 'pixels',
  'ioflow', 'email', 'share', 'calendar', 'wp', 'ergo', 'sheetvis', 'rangevis', 'pyops', 'props', 'hwsw', 'malware', 'stack', 'networks',
  'flowex', 'structures', 'sampling', 'charts', 'ramstick'];

function locate(key: string) {
  for (let m = 0; m < MISSIONS.length; m++) {
    const scenes = (MISSIONS[m] as any).scenes || [];
    const s = scenes.findIndex((scene: any) => scene.vis === key && !scene.type);
    if (s >= 0) return { missionIndex: m, sceneIndex: s };
  }
  throw new Error(`No scene uses ${key}`);
}

async function open(page: Page, key: string) {
  const { missionIndex, sceneIndex } = locate(key);
  await page.addInitScript(({ missionIndex, sceneIndex }) => {
    window.localStorage.setItem('circuit-hunter-academy-v2', JSON.stringify({ grade: 'grade9', name: 'Motion Hunter', lang: 'en', xp: 0, subject: 'cs', unit: 0, cleared: {}, seen: {}, flawless: {}, learningProgress: {}, checkpointProgress: {}, v: 3 }));
    window.localStorage.setItem('circuit-hunter-academy-navigation-v2', JSON.stringify({ view: 'scene', currentMissionIndex: missionIndex, currentSceneIndex: sceneIndex, battleContext: null }));
  }, { missionIndex, sceneIndex });
  await page.goto('/');
  await expect(page.locator('.visual').first()).toBeVisible();
}

const shot = async (page: Page) => (await page.locator('.visual').first().screenshot()).toString('base64');

test.describe.configure({ mode: 'parallel' });

for (const key of KEYS) {
  test(`${key} diagram moves`, async ({ page }) => {
    await open(page, key);
    await page.waitForTimeout(600);
    const frames = new Set<string>();
    for (let i = 0; i < 5; i++) { frames.add(await shot(page)); await page.waitForTimeout(800); }
    expect(frames.size, `${key} should change over time`).toBeGreaterThan(1);
  });

  test(`${key} diagram stays still with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, key);
    await page.waitForTimeout(800);
    const first = await shot(page);
    await page.waitForTimeout(1500);
    expect(await shot(page)).toBe(first);
  });
}
