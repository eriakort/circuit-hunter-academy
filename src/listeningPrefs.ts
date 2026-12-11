import type { GrammarLevel } from './data/italianGrammar';
import type { ListeningTheme } from './data/italianListening';

export const LISTENING_STORAGE_KEY = 'circuit-hunter-academy-listening-v1';

export interface ListeningPrefs {
  level: GrammarLevel;
  theme: ListeningTheme;
  passageIndex: number;
  speed: number;
  scores: Record<string, { correct: number; total: number }>;
}

const LEVELS: GrammarLevel[] = ['A1', 'A2', 'B1'];
const THEMES: ListeningTheme[] = ['everyday', 'travel', 'work'];
const SPEEDS = [0.6, 0.75, 0.9, 1.0];

export const DEFAULT_LISTENING_PREFS: ListeningPrefs = { level: 'A1', theme: 'everyday', passageIndex: 0, speed: 0.9, scores: {} };

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

const store = (s?: StorageLike): StorageLike | null => {
  try { return s ?? (typeof localStorage !== 'undefined' ? localStorage : null); } catch { return null; }
};

/** Reads saved Listening Lab choices; anything missing or invalid falls back to the default. */
export function loadListeningPrefs(s?: StorageLike): ListeningPrefs {
  const d = DEFAULT_LISTENING_PREFS;
  try {
    const raw = store(s)?.getItem(LISTENING_STORAGE_KEY);
    if (!raw) return { ...d, scores: {} };
    const p = JSON.parse(raw) ?? {};
    const scores: ListeningPrefs['scores'] = {};
    for (const [id, v] of Object.entries(p.scores ?? {})) {
      const x = v as { correct?: unknown; total?: unknown };
      if (typeof x?.correct === 'number' && typeof x?.total === 'number' && x.total > 0 && x.correct >= 0 && x.correct <= x.total) {
        scores[id] = { correct: x.correct, total: x.total };
      }
    }
    return {
      level: LEVELS.includes(p.level) ? p.level : d.level,
      theme: THEMES.includes(p.theme) ? p.theme : d.theme,
      passageIndex: Number.isInteger(p.passageIndex) && p.passageIndex >= 0 ? p.passageIndex : 0,
      speed: SPEEDS.includes(p.speed) ? p.speed : d.speed,
      scores
    };
  } catch {
    return { ...d, scores: {} };
  }
}

export function saveListeningPrefs(prefs: ListeningPrefs, s?: StorageLike): void {
  try { store(s)?.setItem(LISTENING_STORAGE_KEY, JSON.stringify(prefs)); } catch { /* storage unavailable or full: keep going without saving */ }
}
