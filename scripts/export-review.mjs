// Prints every lesson's full guided content (walkthrough, lab with answers, quiz with answers)
// as JSON for scripts/build-review-pdf.py, the teacher review kit.
import {courses} from '../src/data/courses.js';
import {LESSON_CASES} from '../src/data/lesson-cases.js';
import {COURSE_META} from '../src/ui/home.js';
import {PATHS} from '../src/data/paths.js';

const claudeParts = new Set(PATHS.flatMap(p => p.parts?.map(x => x.course) || []));
const out = courses.map(c => ({
  id: c.id,
  name: c.name,
  meta: COURSE_META[c.id] || (claudeParts.has(c.id) ? COURSE_META['claude-path'] : {}) || {},
  lessons: c.lessons.map(l => {
    const t = LESSON_CASES[l.id].teach;
    return {id: l.id, title: l.title, stage: l.stage, checkpoint: l.checkpoint, minutes: l.duration,
      steps: t.steps || [], guided: t.guided, quiz: t.quiz || []};
  }),
}));
process.stdout.write(JSON.stringify(out));
