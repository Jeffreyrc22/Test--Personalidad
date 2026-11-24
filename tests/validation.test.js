import test from 'node:test';
import assert from 'node:assert/strict';
import { fields, validateField } from '../src/validation.ts';
test('all six fields reject whitespace and excessive length', () => {
  assert.equal(fields.length, 6);
  for (const { name } of fields) {
    assert.ok(validateField(name, '   '));
    assert.ok(validateField(name, 'x'.repeat(151)));
  }
});
test('email rejects missing domain, spaces and multiple at signs', () => {
  for (const email of ['a@', 'a b@company.com', 'a@@company.com', 'a@company']) assert.ok(validateField('email', email));
  assert.equal(validateField('email', ' maria+test@empresa.com.co '), '');
});
test('birth date accepts real dates including leap days', () => {
  for (const value of ['2000-02-29', '1995-12-31', '2026-11-10']) {
    assert.equal(validateField('birthDate', value, '2026-11-10'), '');
  }
});
test('birth date rejects impossible dates and invalid formats', () => {
  for (const value of ['2001-02-29', '2000-02-30', '1995-04-31', '1995-13-01', '0000-01-01', '10/11/2000', '2000-1-1']) {
    assert.ok(validateField('birthDate', value, '2026-11-10'));
  }
});
test('birth date rejects future dates', () => {
  assert.equal(validateField('birthDate', '2026-11-11', '2026-11-10'), 'La fecha de nacimiento no puede estar en el futuro.');
});
