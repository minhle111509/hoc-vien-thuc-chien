// Prints the whole curriculum as JSON for scripts/build-pdf.py.
// Usage: node scripts/export-catalog.mjs > catalog.json
import {courses} from '../src/data/courses.js';
import {LESSON_CASES} from '../src/data/lesson-cases.js';
import {deepLesson} from '../src/data/deep-lessons.js';
import {TOOLS_CHECKED} from '../src/data/tool-updates.js';
import {COURSE_META} from '../src/ui/home.js';

const catalog = {
  toolsChecked: TOOLS_CHECKED,
  meta: COURSE_META,
  courses: courses.map(c => {
    const d = deepLesson(c.id, 0);
    return {
      id: c.id,
      name: c.name,
      materials: d.materials,
      quality: d.assessment,
      safety: d.safety,
      lessons: c.lessons.map(l => {
        const lc = LESSON_CASES[l.id];
        const g = lc.teach?.guided;
        return {
          id: l.id,
          title: l.title,
          stage: l.stage,
          checkpoint: l.checkpoint,
          minutes: l.duration,
          outcome: g?.outcome || '',
          analogy: g?.analogy || '',
          labType: g?.lab?.type || '',
          labIntro: g?.lab?.intro || g?.lab?.task || '',
          concept: lc.concept,
          task: lc.task,
          tools: lc.tools || '',
        };
      }),
    };
  }),
};
process.stdout.write(JSON.stringify(catalog));
