import test from 'node:test';
import assert from 'node:assert/strict';
import { questions, scoreAnswers } from '../src/questions.ts';
const answersFor = keys => keys.map((key, index) => questions[index].options.findIndex(option => option.profile === key));
test('each of the 16 questions has one option per temperament', () => {
  assert.equal(questions.length, 16);
  for (const question of questions) assert.equal(new Set(question.options.map(option => option.profile)).size, 4);
});
test('all answers for a profile score 16, independent of option position', () => {
  for (const key of ['colerico', 'sanguineo', 'melancolico', 'flematico']) {
    const result = scoreAnswers(answersFor(Array(16).fill(key)));
    assert.equal(result.dominant, key);
    assert.equal(result.scores[key], 16);
    assert.deepEqual(result.secondary, []);
  }
});
test('complement is shown only at one or two points distance', () => {
  for (const [counts, expected] of [[[7, 5, 4], ['melancolico']], [[7, 6, 3], ['melancolico']], [[8, 5, 3], []]]) {
    const keys = ['colerico', 'melancolico', 'flematico'].flatMap((key, i) => Array(counts[i]).fill(key));
    const result = scoreAnswers(answersFor(keys));
    assert.deepEqual(result.secondary, expected);
    assert.equal(Object.values(result.scores).reduce((a, b) => a + b), 16);
  }
});
test('critical questions resolve a double tie', () => {
  const keys = Array(6).fill('colerico').concat(Array(6).fill('melancolico'), Array(2).fill('sanguineo'), Array(2).fill('flematico'));
  assert.equal(scoreAnswers(answersFor(keys)).dominant, 'colerico');
});
test('decision block resolves a critical-question tie', () => {
  const keys = ['melancolico','colerico','colerico','colerico','colerico','colerico','sanguineo','sanguineo','melancolico','melancolico','melancolico','melancolico','colerico','melancolico','flematico','flematico'];
  assert.equal(scoreAnswers(answersFor(keys)).dominant, 'melancolico');
});
test('unresolved tie accepts only a finalist and does not add points', () => {
  const keys = ['colerico','sanguineo','sanguineo','melancolico','sanguineo','sanguineo','flematico','flematico','melancolico','colerico','colerico','melancolico','colerico','melancolico','flematico','flematico'];
  const answers = answersFor(keys);
  const result = scoreAnswers(answers);
  assert.equal(result.dominant, null);
  assert.deepEqual(new Set(result.tied), new Set(['colerico', 'melancolico']));
  assert.equal(scoreAnswers(answers, 'melancolico').dominant, 'melancolico');
  assert.deepEqual(scoreAnswers(answers, 'melancolico').scores, result.scores);
  assert.throws(() => scoreAnswers(answers, 'flematico'));
});
test('incomplete and invalid answers never produce results', () => {
  for (const answers of [[], Array(16).fill(null), Array(16).fill(4), Array(16).fill(-1), Array(16).fill(0.5)]) assert.throws(() => scoreAnswers(answers));
});
