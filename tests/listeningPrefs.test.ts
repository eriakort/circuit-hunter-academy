import { test, expect } from 'bun:test';
import { loadListeningPrefs, saveListeningPrefs, LISTENING_STORAGE_KEY, DEFAULT_LISTENING_PREFS } from '../src/listeningPrefs';

const fake = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); } }; };

test('defaults when nothing is saved', () => {
  expect(loadListeningPrefs(fake())).toEqual(DEFAULT_LISTENING_PREFS);
});
test('saved choices and scores come back', () => {
  const s = fake();
  saveListeningPrefs({ level: 'B1', theme: 'travel', passageIndex: 2, speed: 0.6, scores: { p1: { correct: 2, total: 3 } } }, s);
  expect(loadListeningPrefs(s)).toEqual({ level: 'B1', theme: 'travel', passageIndex: 2, speed: 0.6, scores: { p1: { correct: 2, total: 3 } } });
});
test('corrupt or invalid data is ignored, not trusted', () => {
  const s = fake();
  s.setItem(LISTENING_STORAGE_KEY, '{nope');
  expect(loadListeningPrefs(s)).toEqual(DEFAULT_LISTENING_PREFS);
  s.setItem(LISTENING_STORAGE_KEY, JSON.stringify({ level: 'Z9', theme: 5, passageIndex: -1, speed: 7, scores: { a: { correct: 9, total: 3 }, b: { correct: 1, total: 2 } } }));
  const r = loadListeningPrefs(s);
  expect(r.level).toBe('A1'); expect(r.theme).toBe('everyday'); expect(r.passageIndex).toBe(0); expect(r.speed).toBe(0.9);
  expect(r.scores).toEqual({ b: { correct: 1, total: 2 } });
});
test('throwing storage does not break the screen', () => {
  const bad = { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); } };
  expect(loadListeningPrefs(bad)).toEqual(DEFAULT_LISTENING_PREFS);
  expect(() => saveListeningPrefs(DEFAULT_LISTENING_PREFS, bad)).not.toThrow();
});
