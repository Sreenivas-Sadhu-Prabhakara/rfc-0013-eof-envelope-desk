import test from 'node:test';
import assert from 'node:assert/strict';
import {FIELDS, estimateEnvelope} from '../core.mjs';
test('figure has 80 known bits, zero file text and unknown padding', () => {
  assert.deepEqual(FIELDS.map(f => f.bits), [32,32,16]);
  const r = estimateEnvelope(); assert.equal(r.knownBits, 80); assert.equal(r.paddingBits, null); assert.equal(r.totalBits, null); assert.equal(r.byteEquivalent, null);
});
test('unknown multiplied remains unknown', () => {
  const r = estimateEnvelope({files: 100}); assert.equal(r.knownTotalBits, 8000); assert.equal(r.totalBits, null);
});
test('explicit zero padding is distinct from unknown', () => {
  const r = estimateEnvelope({mode: 'manual', padding: 0}); assert.equal(r.envelopeBits, 80); assert.equal(r.byteEquivalent, 10);
});
test('manual padding and multiple files are included exactly once per EOF', () => {
  const r = estimateEnvelope({files: 3, mode: 'manual', padding: 7}); assert.equal(r.totalBits, 261); assert.equal(r.byteEquivalent, 32.625);
});
test('36-bit whole-envelope assumption requires 28 fill bits', () => {
  const r = estimateEnvelope({mode: 'alignment', wordBits: 36}); assert.equal(r.paddingBits, 28); assert.equal(r.envelopeBits, 108);
});
test('already aligned sizes need no padding', () => {
  for (const wordBits of [1,8,16,80]) assert.equal(estimateEnvelope({mode:'alignment',wordBits}).paddingBits, 0);
});
test('alignment produces the smallest fitting multiple', () => {
  for (let wordBits=1; wordBits<=256; wordBits++) {
    const r=estimateEnvelope({mode:'alignment',wordBits}); assert.equal(r.envelopeBits % wordBits,0); assert.ok(r.paddingBits < wordBits);
  }
});
test('large allowed values remain safe integers', () => assert.equal(estimateEnvelope({files:1000000,mode:'manual',padding:1000000}).totalBits,1000080000000));
test('invalid counts and modes rejected', () => {
  for(const files of [0,-1,1.2,NaN,Infinity,1000001,'2']) assert.throws(()=>estimateEnvelope({files}));
  assert.throws(()=>estimateEnvelope({mode:'automatic'}));
});
test('only active assumptions require values', () => {
  assert.equal(estimateEnvelope({mode:'unknown',padding:NaN,wordBits:NaN}).totalBits,null);
  for(const padding of [-1,0.1,1000001,NaN]) assert.throws(()=>estimateEnvelope({mode:'manual',padding}));
  for(const wordBits of [0,0.1,257,NaN]) assert.throws(()=>estimateEnvelope({mode:'alignment',wordBits}));
});
