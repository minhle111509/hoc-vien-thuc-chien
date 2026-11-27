// Lesson drafts: where a learner stopped inside a lesson, so reopening it continues from there.
// Saved per device in localStorage (its own key, separate from the progress record) on every
// meaningful change; cleared when the lesson is completed. Nothing leaves the device.

const KEY = 'academy_drafts_v1';
const LESSON_RE = /^[a-z]+-\d{1,2}$/;
const MAX_DRAFTS = 60;
const MAX_TEXT = 2500;

const clampInt = (v, lo, hi) => (Number.isInteger(v) ? Math.max(lo, Math.min(hi, v)) : lo);

// Keeps only known fields with safe types and sizes; returns null when nothing worth restoring.
export function validateDraft(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return null;
  const out = {
    step: clampInt(d.step, 0, 3),
    walk: clampInt(d.walk, 0, 30),
    labPassed: d.labPassed === true,
    quiz: Array.isArray(d.quiz) ? d.quiz.slice(0, 5).map(v => clampInt(v, -1, 5)) : [],
    quizPassed: d.quizPassed === true,
    artifact: typeof d.artifact === 'string' ? d.artifact.slice(0, MAX_TEXT) : '',
    reflection: typeof d.reflection === 'string' ? d.reflection.slice(0, MAX_TEXT) : '',
    checks: Array.isArray(d.checks) ? d.checks.slice(0, 4).map(v => v === true) : [],
    updated: Number.isFinite(d.updated) ? d.updated : 0,
  };
  const empty = !out.step && !out.walk && !out.labPassed && !out.quiz.some(v => v >= 0) && !out.artifact && !out.reflection && !out.checks.some(Boolean);
  return empty ? null : out;
}

function readAll(storage) {
  try {
    const raw = JSON.parse(storage.getItem(KEY) || '{}');
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const out = {};
    for (const [k, v] of Object.entries(raw).slice(0, MAX_DRAFTS * 2)) {
      const d = LESSON_RE.test(k) ? validateDraft(v) : null;
      if (d) out[k] = d;
    }
    return out;
  } catch {
    return {};
  }
}

function writeAll(storage, all) {
  const keep = Object.entries(all).sort((a, b) => b[1].updated - a[1].updated).slice(0, MAX_DRAFTS);
  try { storage.setItem(KEY, JSON.stringify(Object.fromEntries(keep))); return true; } catch { return false; }
}

const store = () => (typeof localStorage === 'undefined' ? null : localStorage);

export function loadDraft(lessonId, storage = store()) {
  return storage ? readAll(storage)[lessonId] || null : null;
}

// Merges a partial change into the lesson's draft. Returns false if storage is unavailable.
export function saveDraft(lessonId, patch, storage = store(), now = Date.now()) {
  if (!storage || !LESSON_RE.test(lessonId)) return false;
  const all = readAll(storage);
  const d = validateDraft({...(all[lessonId] || {}), ...patch, updated: now});
  if (d) all[lessonId] = d; else delete all[lessonId];
  return writeAll(storage, all);
}

export function clearDraft(lessonId, storage = store()) {
  if (!storage) return;
  const all = readAll(storage);
  if (all[lessonId]) { delete all[lessonId]; writeAll(storage, all); }
}

// All drafts, most recently touched first: [{id, ...draft}].
export function listDrafts(storage = store()) {
  if (!storage) return [];
  return Object.entries(readAll(storage)).map(([id, d]) => ({id, ...d})).sort((a, b) => b.updated - a.updated);
}
