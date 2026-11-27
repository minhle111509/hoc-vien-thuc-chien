import test from 'node:test';
import assert from 'node:assert/strict';
import {loadDraft, saveDraft, clearDraft, listDrafts, validateDraft} from '../src/core/drafts.js';

const memory = () => { const m = new Map(); return {getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), _m: m}; };

test('a half-done lesson is saved and restored field by field', () => {
  const st = memory();
  saveDraft('photo-3', {step: 1, walk: 2}, st, 1);
  saveDraft('photo-3', {labPassed: true, quiz: [0, -1, 2]}, st, 2);
  saveDraft('photo-3', {artifact: 'Ảnh bạn nhảy, tốc độ 1/1000', checks: [true, false, true, false]}, st, 3);
  const d = loadDraft('photo-3', st);
  assert.equal(d.step, 1);
  assert.equal(d.walk, 2);
  assert.equal(d.labPassed, true);
  assert.deepEqual(d.quiz, [0, -1, 2]);
  assert.equal(d.artifact, 'Ảnh bạn nhảy, tốc độ 1/1000');
  assert.deepEqual(d.checks, [true, false, true, false]);
});

test('clearing on completion removes the draft; nothing saved for an untouched lesson', () => {
  const st = memory();
  saveDraft('claude-1', {step: 0, walk: 0}, st);
  assert.equal(loadDraft('claude-1', st), null, 'empty drafts are not stored');
  saveDraft('claude-1', {step: 2}, st);
  clearDraft('claude-1', st);
  assert.equal(loadDraft('claude-1', st), null);
});

test('drafts are listed newest first and capped, and bad data is ignored', () => {
  const st = memory();
  for (let n = 1; n <= 28; n++) saveDraft(`office-${n}`, {step: 1}, st, n);
  for (let n = 1; n <= 28; n++) saveDraft(`design-${n}`, {step: 2}, st, 100 + n);
  for (let n = 1; n <= 10; n++) saveDraft(`gemini-${n}`, {step: 3}, st, 200 + n);
  const all = listDrafts(st);
  assert.equal(all.length, 60);
  assert.equal(all[0].id, 'gemini-10');
  assert.equal(loadDraft('office-1', st), null, 'oldest dropped');
  assert.equal(saveDraft('../evil', {step: 1}, st), false);
  st.setItem('academy_drafts_v1', '{"photo-1":{"step":99,"artifact":5,"quiz":"x"},"bad":{"step":1}}');
  assert.deepEqual(Object.keys(Object.fromEntries(listDrafts(st).map(d => [d.id, d]))), ['photo-1']);
  assert.equal(loadDraft('photo-1', st).step, 3);
  st.setItem('academy_drafts_v1', 'not json');
  assert.deepEqual(listDrafts(st), []);
  assert.equal(validateDraft({artifact: 'x'.repeat(5000)}).artifact.length, 2500);
});

test('a full or blocked storage does not break the lesson page', () => {
  const st = {getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); }};
  assert.equal(saveDraft('photo-2', {step: 1}, st), false);
});
