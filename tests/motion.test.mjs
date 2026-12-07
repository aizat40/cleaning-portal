import test from 'node:test';
import assert from 'node:assert/strict';
import { pointerOffset } from '../src/utils/motion.js';

test('pointer offsets are centered and bounded even outside the element', () => {
  const rect = { left: 10, top: 20, width: 100, height: 200 };
  assert.deepEqual(pointerOffset(60, 120, rect), { x: 0, y: 0 });
  assert.deepEqual(pointerOffset(1000, -1000, rect), { x: 1, y: -1 });
});

test('empty rectangles cannot produce invalid transforms', () => {
  assert.deepEqual(pointerOffset(1, 1, { left: 0, top: 0, width: 0, height: 0 }), { x: 0, y: 0 });
});
