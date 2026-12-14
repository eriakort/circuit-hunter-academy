import assert from 'node:assert/strict';
import { CS_CH4_QUESTIONS } from '../src/data/csCh4Questions';
import { CS_CH4_BOOK_QUESTIONS } from '../src/data/csCh4BookQuestions';
import { getCompleteQuestionBank, getCategories, filterQuestionPool } from '../src/data/questionBank';
import { ARCS, MISSIONS } from '../src/data/gameData';

// The teacher's Chapter 4 set is complete and numbered 1–100 exactly once.
assert.equal(CS_CH4_QUESTIONS.length, 100, 'Chapter 4 set has 100 questions');
const numbers = CS_CH4_QUESTIONS.map(item => Number(/^Cap\. 4, domanda (\d+)$/.exec(item.bookRef)?.[1]));
assert.deepEqual([...numbers].sort((x, y) => x - y), Array.from({ length: 100 }, (_, i) => i + 1), 'questions 1–100, each once');

const chapter4Arc = (ARCS as any[]).findIndex(arc => (arc.subject || 'cs') === 'cs' && arc.n === 4);
assert.ok(chapter4Arc >= 0, 'Computer Science chapter 4 exists');

// Questions written from the textbook name the page (72–95) their answer comes from.
assert.ok(CS_CH4_BOOK_QUESTIONS.length >= 150, 'textbook-based set is present');
for (const item of CS_CH4_BOOK_QUESTIONS) {
  const page = Number(/^Cap\. 4, p\. (\d+)$/.exec(item.bookRef)?.[1]);
  assert.ok(page >= 72 && page <= 95, `${item.bookRef}: page must be in Chapter 4 (pp. 72–95)`);
}
const stems = new Set<string>();
for (const item of [...CS_CH4_QUESTIONS, ...CS_CH4_BOOK_QUESTIONS]) {
  for (const lang of [0, 1]) {
    const key = `${lang}:${item.q[lang].toLowerCase()}`;
    assert.ok(!stems.has(key), `${item.bookRef}: duplicate question "${item.q[lang]}"`);
    stems.add(key);
  }
}

for (const item of [...CS_CH4_QUESTIONS, ...CS_CH4_BOOK_QUESTIONS]) {
  const label = item.bookRef;
  const mission = (MISSIONS as any[]).find(m => m.id === item.missionId);
  assert.ok(mission, `${label}: unknown mission ${item.missionId}`);
  assert.equal(mission.arc, chapter4Arc, `${label}: mission must belong to chapter 4`);
  assert.equal(item.a.length, 4, `${label}: four answers`);
  for (const lang of [0, 1]) {
    assert.equal(new Set(item.a.map(answer => answer[lang])).size, 4, `${label}: duplicate answers (${lang ? 'IT' : 'EN'})`);
  }
  for (const pair of [item.q, item.why, ...item.a]) {
    assert.ok(Array.isArray(pair) && pair[0].trim() && pair[1].trim(), `${label}: needs English and Italian text`);
  }
  assert.ok(/[?]$/.test(item.q[0]) && /[?]$/.test(item.q[1]), `${label}: stems are full questions in both languages`);
}

// Every question reaches the Chapter 4 test category with its own id.
const bank = getCompleteQuestionBank();
const added = bank.filter(q => q.id.includes('-ch4q'));
assert.equal(added.length, 100, 'all 100 questions are in the test bank');
assert.equal(new Set(bank.map(q => q.id)).size, bank.length, 'question ids are unique');
const chapter4 = getCategories('cs').find(category => category.type === 'arc' && category.arcIndex === chapter4Arc);
assert.ok(chapter4, 'Chapter 4 test category exists');
const pool = filterQuestionPool('cs', chapter4!);
assert.ok(added.every(q => pool.includes(q)), 'the set is offered under Chapter 4');
const addedBook = bank.filter(q => q.id.includes('-ch4b'));
assert.equal(addedBook.length, CS_CH4_BOOK_QUESTIONS.length, 'every textbook-based question is in the test bank');
assert.ok(addedBook.every(q => pool.includes(q)), 'textbook-based questions are offered under Chapter 4');
assert.equal(chapter4!.count, pool.length, 'category count matches its pool');

console.log(`csCh4Questions.test.ts ok! Chapter 4 test pool: ${pool.length} questions.`);
