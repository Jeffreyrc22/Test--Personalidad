import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRecord, headers } from '../server/record.ts';
const valid = { id: '67a26e59-9807-4b98-8574-5fc980b92711', participant: { firstName: 'Prueba', lastName: 'Local', email: 'test@example.com', birthDate: '1990-01-01', jobTitle: 'Desarrollo', company: 'Prueba' }, answers: Array(16).fill(0) };
test('analytics row matches columns and recalculates results', () => {
  const row = buildRecord({ ...valid, scores: { colerico: 999 }, dominant: 'flematico' }, new Date('2026-11-27T12:00:00Z'));
  assert.equal(row.length, headers.length);
  const record = Object.fromEntries(headers.map((key, i) => [key, row[i]]));
  assert.equal(record.puntos_colerico, 8);
  assert.equal(record.porcentaje_colerico, 0.5);
  assert.equal(record.dominante, 'colerico');
  assert.equal(record.respuesta_16, 1);
  assert.equal(record.fecha_utc, '2026-11-27T12:00:00.000Z');
});
test('reject malformed participants, ids and incomplete evaluations', () => {
  for (const value of [null, {}, { ...valid, id: 'bad' }, { ...valid, participant: {} }, { ...valid, answers: [] }, { ...valid, answers: Array(16).fill('0') }, { ...valid, tieChoice: 'wrong' }]) assert.throws(() => buildRecord(value));
});
