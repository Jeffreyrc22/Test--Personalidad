import test from 'node:test';
import assert from 'node:assert/strict';
import { fields, validateField } from '../src/validation.js';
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
test('phone supports international formatting and rejects invalid lengths and letters', () => {
  assert.equal(validateField('phone', '+57 (300) 123-4567'), '');
  for (const phone of ['123', '+1234567890123456', '300CALLNOW', '++573001234567']) assert.ok(validateField('phone', phone));
});
