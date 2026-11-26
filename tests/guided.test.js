import test from 'node:test';
import assert from 'node:assert/strict';
import {evalFormula, shiftFormula, referencedCells, isErr} from '../src/core/formula.js';
import {OFFICE_GUIDED} from '../src/data/courses-2026/office-guided.js';

const grid = {A1: 'Giá', B1: 85000, B2: 'Số áo', B3: 2, B4: 3, C2: 8.5, C3: 7, C4: 8, B5: 'Tổ 1', B6: 'Tổ 2', D5: 50, D6: 40};
const val = f => evalFormula(f, grid).value;

test('arithmetic, references and errors behave like Excel', () => {
  assert.equal(val('=B3*$B$1'), 170000);
  assert.equal(val('=(B3+B4)*2'), 10);
  assert.ok(isErr(val('=B3*B2')), 'number times text is #VALUE!');
  assert.equal(val('=B3/0').error, '#DIV/0!');
  assert.equal(val('=NOPE(1)').error, '#NAME?');
  assert.equal(evalFormula('B3*2', grid).message, 'Công thức phải bắt đầu bằng dấu =');
  assert.ok(evalFormula('=SUM(B3:B4', grid).message);
});

test('IF, COUNTIF, SUMIF accept "," and ";" and are case-insensitive for text', () => {
  assert.equal(val('=IF(C2>=8,"Đạt","Chưa đạt")'), 'Đạt');
  assert.equal(val('=if(C3>=8;"Đạt";"Chưa đạt")'), 'Chưa đạt');
  assert.equal(val('=COUNTIF(C2:C4,">=8")'), 2);
  assert.equal(val('=COUNTIF(C2:C4,">8")'), 1);
  assert.equal(val('=SUMIF(B5:B6,"tổ 1",D5:D6)'), 50);
  assert.equal(val('=SUM(C2:C4)'), 23.5);
});

test('fill-down shifts only unlocked rows and skips text inside quotes', () => {
  assert.equal(shiftFormula('=B3*$B$1', 2), '=B5*$B$1');
  assert.equal(shiftFormula('=B3*B1', 1), '=B4*B2');
  assert.equal(shiftFormula('=B3*B$1', 1), '=B4*B$1');
  assert.equal(shiftFormula('=IF(C2>=8,"C2","x")', 1), '=IF(C3>=8,"C2","x")');
  assert.deepEqual([...referencedCells('=SUM(C2:C4)+B1')], ['C2', 'C3', 'C4', 'B1']);
});

test('each guided lesson has a plain outcome, comparison, walkthrough and a solvable lab', () => {
  for (const [n, g] of Object.entries(OFFICE_GUIDED)) {
    assert.ok(g.outcome.length > 30 && g.analogy.length > 30, `lesson ${n}`);
    assert.ok(g.walkthrough.length >= 4, `lesson ${n} walkthrough`);
    for (const s of g.walkthrough) assert.ok(s.title && [].concat(s.text).every(t => t.length > 20), `lesson ${n}: ${s.title}`);
    assert.ok(g.lab && g.lab.intro.length > 20);
    if (g.lab.type === 'styles') assert.ok(g.lab.paragraphs.some(p => p.want === 'Heading 1') && g.lab.paragraphs.some(p => p.want === 'Heading 2'));
  }
});

test('the sheet tasks accept the taught answer and reject the classic mistakes', () => {
  const solve = (lab, task, formula) => {
    const cells = {...lab.sheet.cells};
    const start = Number(task.cell.slice(1)), col = task.cell[0];
    const last = task.fillTo || start;
    for (let r = start; r <= last; r++) cells[col + r] = evalFormula(shiftFormula(formula, r - start), cells).value;
    for (let r = start; r <= last; r++) {
      const want = typeof task.expect === 'function' ? task.expect(cells, r) : task.expect;
      if (cells[col + r] !== want) return false;
    }
    return true;
  };
  const shirts = OFFICE_GUIDED[9].lab, [t9] = shirts.sheet.tasks;
  assert.equal(solve(shirts, t9, '=B3*$B$1'), true);
  assert.equal(solve(shirts, t9, '=B3*B1'), false, 'missing $ breaks lower rows');
  const grades = OFFICE_GUIDED[10].lab, [ifTask, countTask, sumTask] = grades.sheet.tasks;
  assert.equal(solve(grades, ifTask, '=IF(C2>=8,"Đạt","Chưa đạt")'), true);
  assert.equal(solve(grades, ifTask, '=IF(C2>8,"Đạt","Chưa đạt")'), false, 'a score of exactly 8 must pass');
  assert.equal(solve(grades, countTask, '=COUNTIF(C2:C9,">=8")'), true);
  assert.equal(solve(grades, sumTask, '=SUMIF(B2:B9,"Tổ 1",D2:D9)'), true);
});

test('Cowork trial lessons: guided content, valid labs and balanced quizzes', async () => {
  const {COWORK_TEACH} = await import('../src/data/courses-2026/cowork-teach.js');
  const positions = [0, 0, 0];
  for (const n of [1, 3, 4]) {
    const t = COWORK_TEACH[n];
    assert.ok(t.guided.outcome.length > 30 && t.guided.analogy.length > 30, `cowork-${n}`);
    assert.ok(t.guided.walkthrough.length >= 5);
    assert.equal(t.quiz.length, 3);
    for (const q of t.quiz) { assert.equal(q.options.length, 3); positions[q.answer]++; }
    const lab = t.guided.lab;
    if (lab.type === 'sort') for (const it of lab.items) assert.ok(lab.groups.includes(it.group) && it.why.length > 10);
    if (lab.type === 'plan') {
      assert.ok(lab.steps.some(s => s.ok.includes('keep')) && lab.steps.some(s => s.ok.includes('remove')));
      for (const s of lab.steps) assert.ok(s.ok.every(v => ['keep', 'ask', 'remove'].includes(v)) && s.why.length > 10);
    }
    if (lab.type === 'brief') {
      // The sample brief must itself pass every check, otherwise learners copying its pattern would fail.
      for (const f of lab.fields) {
        const v = lab.example[f.key].toLowerCase();
        assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `example ${f.key}`);
      }
      assert.ok(lab.plan(lab.example).length >= 4);
    }
  }
  assert.ok(positions.every(p => p >= 2), `answer positions ${positions}`);
});

test('the whole Cowork course uses the guided format with working labs', async () => {
  const {EXTRA_TEACH} = await import('../src/data/courses-2026/index.js');
  const {courses} = await import('../src/data/courses.js');
  const cowork = courses.find(c => c.id === 'cowork');
  const T = EXTRA_TEACH.cowork;
  const questions = new Set();
  for (let n = 1; n <= 29; n++) {
    const t = T[n];
    assert.ok(t?.guided, `cowork-${n} missing`);
    assert.equal(cowork.lessons[n - 1].duration, t.minutes);
    assert.ok(t.steps.length >= 4, `cowork-${n} steps`);
    const g = t.guided;
    assert.ok(g.outcome.length > 30 && g.analogy.length > 30, `cowork-${n} intro`);
    assert.ok(g.walkthrough.length >= 3, `cowork-${n} walkthrough`);
    for (const s of g.walkthrough) assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `cowork-${n}: ${s.title}`);
    assert.ok(['sort', 'brief', 'plan'].includes(g.lab.type), `cowork-${n} lab`);
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `cowork-${n}: ${it.text}`);
      assert.ok(new Set(g.lab.items.map(i => i.group)).size >= 2, `cowork-${n} uses one group only`);
    }
    if (g.lab.type === 'plan') assert.ok(g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')), `cowork-${n} plan`);
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `cowork-${n} example ${f.key}`);
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { assert.ok(qq.answer >= 0 && qq.answer < qq.options.length); questions.add(qq.q); }
  }
  assert.equal(questions.size, 87, 'no question reused across lessons');
});

test('the whole Office course uses the guided format; every sheet task is solvable with its model answer', async () => {
  const {EXTRA_TEACH} = await import('../src/data/courses-2026/index.js');
  const T = EXTRA_TEACH.office;
  const labTypes = new Set();
  for (let n = 1; n <= 28; n++) {
    const g = T[n].guided;
    assert.ok(g, `office-${n} missing guided`);
    assert.ok(g.outcome.length > 30 && g.analogy.length > 30, `office-${n} intro`);
    assert.ok(g.walkthrough.length >= 3, `office-${n} walkthrough`);
    for (const s of g.walkthrough) assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `office-${n}: ${s.title}`);
    labTypes.add(g.lab.type);
    if (g.lab.type === 'order') assert.equal(new Set(g.lab.items).size, g.lab.items.length, `office-${n} order items unique`);
    if (g.lab.type === 'sort') for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `office-${n}: ${it.text}`);
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `office-${n} example ${f.key}`);
    }
    if (g.lab.type === 'sheet') for (const task of g.lab.sheet.tasks) {
      const formula = task.answer;
      assert.ok(formula, `office-${n} ${task.cell} needs a model answer`);
      const cells = {...g.lab.sheet.cells};
      const col = task.cell.replace(/\d+/, ''), start = Number(task.cell.replace(/\D+/, ''));
      const last = task.fillTo || start;
      for (let r = start; r <= last; r++) cells[col + r] = evalFormula(shiftFormula(formula, r - start), cells).value;
      for (let r = start; r <= last; r++) {
        const want = typeof task.expect === 'function' ? task.expect(cells, r) : task.expect;
        const got = cells[col + r];
        assert.ok(typeof want === 'number' ? Math.abs(got - want) < 1e-9 : got === want, `office-${n} ${task.cell}: ${formula} gives ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
      }
    }
  }
  for (const t of ['sheet', 'styles', 'sort', 'order', 'plan', 'brief']) assert.ok(labTypes.has(t), `lab type ${t} used`);
});

test('XLOOKUP and CORREL behave like Excel for the lessons', () => {
  const g = {A2: 'S01', A3: 'S02', B2: 'Dế Mèn', B3: 'Tắt đèn', D2: 's02', D3: 'S02 '};
  assert.equal(evalFormula('=XLOOKUP(D2,A2:A3,B2:B3,"Chưa có")', g).value, 'Tắt đèn', 'case-insensitive');
  assert.equal(evalFormula('=XLOOKUP(D3,A2:A3,B2:B3,"Chưa có")', g).value, 'Chưa có', 'a trailing space does not match');
  assert.equal(evalFormula('=XLOOKUP(TRIM(D3),A2:A3,B2:B3,"Chưa có")', g).value, 'Tắt đèn', 'TRIM fixes it');
  assert.equal(evalFormula('=XLOOKUP("S09",A2:A3,B2:B3)', g).value.error, '#N/A');
  const c = {A1: 1, A2: 2, A3: 3, B1: 2, B2: 4, B3: 6};
  assert.ok(Math.abs(evalFormula('=CORREL(A1:A3,B1:B3)', c).value - 1) < 1e-12);
});

test('Claude basics: all 28 lessons guided, labs valid, model answers solve sheet tasks', async () => {
  const {deepLesson} = await import('../src/data/deep-lessons.js');
  const questions = new Set();
  for (let i = 0; i < 28; i++) {
    const t = deepLesson('claude', i).teach;
    assert.ok(t?.guided, `claude-${i + 1} missing guided`);
    const g = t.guided;
    assert.ok(g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `claude-${i + 1}`);
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) questions.add(qq.q);
    if (g.lab.type === 'sort') for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `claude-${i + 1}: ${it.text}`);
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `claude-${i + 1} example ${f.key}`);
    }
    if (g.lab.type === 'sheet') for (const task of g.lab.sheet.tasks) {
      const got = evalFormula(task.answer, g.lab.sheet.cells).value;
      assert.ok(Math.abs(got - task.expect) < 1e-9, `claude-${i + 1} ${task.cell}`);
    }
  }
  assert.equal(questions.size, 84);
});

test('the Claude learning path groups four courses into one subject without changing lesson ids', async () => {
  const {PATHS, pathOf, homeItems, nextPartStart} = await import('../src/data/paths.js');
  const {courses} = await import('../src/data/courses.js');
  const path = PATHS.find(p => p.id === 'claude-path');
  assert.deepEqual(path.parts.map(p => p.course), ['claude', 'cowork', 'claudedesign', 'aicode']);
  for (const part of path.parts) assert.ok(courses.find(c => c.id === part.course), part.course);
  assert.equal(pathOf('cowork').id, 'claude-path');
  assert.equal(pathOf('office'), null);
  const items = homeItems();
  assert.equal(items.filter(it => it.type === 'path').length, 1);
  assert.equal(items.length, courses.length - path.parts.length + 1);
  assert.equal(nextPartStart('claude').course.id, 'cowork');
  assert.equal(nextPartStart('aicode'), null);
  assert.equal(courses.find(c => c.id === 'claude').lessons[0].id, 'claude-1', 'ids unchanged, saved progress still matches');
});

test('the whole Claude Design course uses the guided format with working labs', async () => {
  const {EXTRA_TEACH, EXTRA_COURSES} = await import('../src/data/courses-2026/index.js');
  const course = EXTRA_COURSES.find(c => c.id === 'claudedesign');
  const T = EXTRA_TEACH.claudedesign;
  const questions = new Set();
  const answers = [0, 0, 0];
  for (let n = 1; n <= 28; n++) {
    const t = T[n];
    assert.ok(t?.guided, `claudedesign-${n} missing`);
    assert.equal(course.lessons[n - 1].duration, t.minutes);
    assert.ok(t.steps.length >= 4, `claudedesign-${n} steps`);
    const g = t.guided;
    assert.ok(g.outcome.length > 30 && g.analogy.length > 30, `claudedesign-${n} intro`);
    assert.ok(g.walkthrough.length >= 3, `claudedesign-${n} walkthrough`);
    for (const s of g.walkthrough) {
      assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `claudedesign-${n}: ${s.title}`);
      if (s.posters) assert.ok(s.posters.length >= 2 && s.posters.every(p => p.label && p.bg && p.fg && p.title), `claudedesign-${n} posters`);
      if (s.design) assert.ok(['comment', 'edit', 'sliders', 'share', 'export', 'chat', 'system', 'canvas'].includes(s.design.highlight), `claudedesign-${n} design`);
    }
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type), `claudedesign-${n} lab`);
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `claudedesign-${n}: ${it.text}`);
      assert.ok(new Set(g.lab.items.map(i => i.group)).size >= 2, `claudedesign-${n} uses one group only`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain, `claudedesign-${n} order`);
    if (g.lab.type === 'plan') assert.ok(g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')), `claudedesign-${n} plan`);
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `claudedesign-${n} example ${f.key}`);
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { assert.ok(qq.answer >= 0 && qq.answer < qq.options.length); questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused across lessons');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
});

test('the whole Claude Code part (aicode) uses the guided format with working labs and pictures', async () => {
  const {EXTRA_TEACH, EXTRA_COURSES} = await import('../src/data/courses-2026/index.js');
  const course = EXTRA_COURSES.find(c => c.id === 'aicode');
  const T = EXTRA_TEACH.aicode;
  const questions = new Set();
  const answers = [0, 0, 0];
  const HL = ['input', 'mode', 'permission', 'plan', 'slash', 'files', 'answer'];
  for (let n = 1; n <= 28; n++) {
    const t = T[n];
    assert.ok(t?.guided, `aicode-${n} missing`);
    assert.equal(course.lessons[n - 1].duration, t.minutes);
    assert.ok(t.steps.length >= 4, `aicode-${n} steps`);
    const g = t.guided;
    assert.ok(g.outcome.length > 30 && g.analogy.length > 30, `aicode-${n} intro`);
    assert.ok(g.walkthrough.length >= 3, `aicode-${n} walkthrough`);
    for (const s of g.walkthrough) {
      assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `aicode-${n}: ${s.title}`);
      if (s.cc) assert.ok(HL.includes(s.cc.highlight) && (!s.cc.mode || ['ask', 'edits', 'plan', 'auto'].includes(s.cc.mode)), `aicode-${n} cc`);
      for (const d of [].concat(s.diff || [])) assert.ok(d.file && d.lines.length && d.lines.every(([k, txt]) => [' ', '+', '-'].includes(k) && typeof txt === 'string'), `aicode-${n} diff`);
      if (s.term) assert.ok(s.term.lines.length && s.term.lines.every(l => l.cmd || l.out), `aicode-${n} term`);
    }
    assert.ok(['sort', 'brief', 'plan', 'order', 'terminal'].includes(g.lab.type), `aicode-${n} lab`);
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `aicode-${n}: ${it.text}`);
      assert.ok(new Set(g.lab.items.map(i => i.group)).size >= 2, `aicode-${n} uses one group only`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length, `aicode-${n} order`);
    if (g.lab.type === 'plan') assert.ok(g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')), `aicode-${n} plan`);
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `aicode-${n} example ${f.key}`);
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { assert.ok(qq.answer >= 0 && qq.answer < qq.options.length); questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused across lessons');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
});

test('mini terminal: every aicode terminal lab is solvable with its hinted commands and ends clean', async () => {
  const {EXTRA_TEACH} = await import('../src/data/courses-2026/index.js');
  const {createState, runCommand, normalize, applyEvent, fileStatus} = await import('../src/games/guided-terminal.js');
  const ids = [];
  for (const [n, t] of Object.entries(EXTRA_TEACH.aicode)) {
    const lab = t.guided.lab;
    if (lab.type !== 'terminal') continue;
    ids.push(Number(n));
    assert.ok(lab.tasks.length >= 6 && lab.intro, `aicode-${n} terminal size`);
    const st = createState(lab.files, lab);
    for (const task of lab.tasks) {
      assert.ok(task.prompt && task.explain && /^Gõ: /.test(task.hint), `aicode-${n}: ${task.prompt}`);
      applyEvent(st, task.before);
      const cmd = task.hint.replace(/^Gõ:\s*/, '').split('   ')[0];
      const res = runCommand(st, cmd);
      assert.ok((res.ok || task.allowFail) && new RegExp(task.match, 'i').test(normalize(cmd)), `aicode-${n}: "${cmd}" -> ${res.out}`);
    }
    assert.ok(Object.keys(st.files).every(f => !['modified', 'conflict', 'staged', 'untracked'].includes(fileStatus(st, f))), `aicode-${n}: lab should end with everything saved or restored`);
  }
  assert.deepEqual(ids, [2, 5, 6, 11, 18, 22]);
});

test('mini terminal: wrong or risky commands are caught with a Vietnamese explanation', async () => {
  const {EXTRA_TEACH} = await import('../src/data/courses-2026/index.js');
  const {createState, runCommand, applyEvent} = await import('../src/games/guided-terminal.js');
  const st = createState({'a.js': 'x'});
  assert.match(runCommand(st, 'git add .').out, /chưa có Git/);
  runCommand(st, 'git init');
  assert.equal(runCommand(st, 'git commit -m "Add the first file"').ok, false, 'nothing staged yet');
  runCommand(st, 'git add .');
  assert.equal(runCommand(st, 'git commit -m update').ok, false, 'vague message rejected');
  assert.equal(runCommand(st, 'git commit -m “Add the first file”').ok, true, 'smart quotes accepted');
  st.files['a.js'] = 'broken';
  assert.match(runCommand(st, 'git status').out, /modified: a\.js/);
  runCommand(st, 'git restore a.js');
  assert.equal(st.files['a.js'], 'x');
  assert.match(runCommand(st, 'gti status').out, /command not found/);

  // .env: once ignored, git add . skips it and adding it by name is refused.
  const L6 = EXTRA_TEACH.aicode[6].guided.lab;
  const s6 = createState(L6.files, L6);
  applyEvent(s6, L6.tasks[1].before);
  runCommand(s6, 'echo .env >> .gitignore');
  assert.equal(runCommand(s6, 'git add .env').ok, false);
  runCommand(s6, 'git add .');
  assert.ok(!('.env' in s6.staged));
  assert.match(runCommand(s6, 'npm view expresss').out, /đáng ngờ/);
  assert.match(runCommand(s6, 'npm view expressss').out, /không tồn tại/);

  // Tests: Claude editing the test file makes everything pass; restoring it shows the real failure.
  const L5 = EXTRA_TEACH.aicode[5].guided.lab;
  const s5 = createState(L5.files, L5);
  applyEvent(s5, L5.tasks[3].before);
  assert.equal(runCommand(s5, 'npm test').ok, true, 'the cheat passes');
  runCommand(s5, 'git restore xep-loai.test.js');
  assert.equal(runCommand(s5, 'npm test').ok, false, 'real result after restoring the answers');

  // Branches: committing while a conflict is open is refused; switching with unsaved changes too.
  const L22 = EXTRA_TEACH.aicode[22].guided.lab;
  const s22 = createState(L22.files, L22);
  s22.files['lich.js'] = "const ngayHop = 'Thứ Sáu';";
  assert.equal(runCommand(s22, 'git switch main').ok, false);
  runCommand(s22, 'git add .');
  runCommand(s22, 'git commit -m "Move meeting to Friday"');
  assert.match(runCommand(s22, 'git merge lan-doi-ngay').out, /CONFLICT/);
  assert.match(s22.files['lich.js'], /<<<<<<<[\s\S]*Thứ Sáu[\s\S]*=======[\s\S]*Chủ nhật/);
  assert.equal(runCommand(s22, 'git commit -m "Merge the branch of Lan"').ok, false);
  runCommand(s22, 'git checkout --ours lich.js');
  runCommand(s22, 'git add lich.js');
  assert.equal(runCommand(s22, 'git commit -m "Merge the branch of Lan"').ok, true);
  assert.equal(s22.files['lich.js'], "const ngayHop = 'Thứ Sáu';");
});

test('home page (style B): every course has an outcome and level, goals open real courses, try-it covers every choice', async () => {
  const {COURSE_META, GOALS, RANKS, rankOf, TRY_KINDS, TRY_TOPICS, TRY_ANSWERS} = await import('../src/ui/home.js');
  const {homeItems} = await import('../src/data/paths.js');
  const {courses} = await import('../src/data/courses.js');
  for (const it of homeItems()) {
    const id = it.type === 'path' ? 'claude-path' : it.course.id;
    const m = COURSE_META[id];
    assert.ok(m && m.outcome.length > 20 && /^(Dễ|Vừa|Nâng cao) · /.test(m.level) && m.grad.length === 2, `meta ${id}`);
  }
  for (const g of GOALS) assert.ok(courses.some(c => c.id === g.course), `goal ${g.title}`);
  for (const [k] of TRY_KINDS) for (const [t] of TRY_TOPICS) assert.ok(TRY_ANSWERS[`${k}-${t}`]?.length > 60, `${k}-${t}`);
  assert.equal(rankOf(0).rank.name, RANKS[0].name);
  assert.equal(rankOf(100).rank.name, RANKS[1].name);
  assert.equal(rankOf(99999).next, null);
});

test('Nov 2026 review: replaced Claude and Agent lessons are new topics in the guided format', async () => {
  const {courses} = await import('../src/data/courses.js');
  const {deepLesson} = await import('../src/data/deep-lessons.js');
  const {LESSON_UPDATES} = await import('../src/data/courses-2026/updates-2026-11.js');
  for (const [id, u] of Object.entries(LESSON_UPDATES)) {
    const [course, n] = id.split('-');
    const c = courses.find(x => x.id === course);
    assert.equal(c.lessons[n - 1].title, u.title, id);
    const t = deepLesson(course, n - 1);
    assert.equal(t.concept, u.case[0], `${id} case`);
    assert.ok(t.teach?.guided?.walkthrough.length >= 3 && t.teach.quiz.length === 3, `${id} guided`);
  }
  const agent = courses.find(x => x.id === 'agent');
  assert.equal(new Set(agent.lessons.map(l => l.title.toLowerCase())).size, 28, 'no duplicate lesson titles in AI Agent');
  const agentQs = new Set();
  for (let n = 22; n <= 27; n++) for (const qq of deepLesson('agent', n - 1).teach.quiz) agentQs.add(qq.q);
  assert.equal(agentQs.size, 18);
});

test('the whole AI Agent course uses the guided format with working labs and its own questions', async () => {
  const {deepLesson} = await import('../src/data/deep-lessons.js');
  const questions = new Set();
  const answers = [0, 0, 0];
  for (let i = 0; i < 28; i++) {
    const t = deepLesson('agent', i).teach;
    assert.ok(t?.guided, `agent-${i + 1} missing guided`);
    const g = t.guided;
    assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `agent-${i + 1}`);
    for (const s of g.walkthrough) assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `agent-${i + 1}: ${s.title}`);
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type), `agent-${i + 1} lab`);
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5 && new Set(g.lab.items.map(x => x.group)).size >= 2);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `agent-${i + 1}: ${it.text}`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length);
    if (g.lab.type === 'plan') assert.ok(g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')));
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `agent-${i + 1} example ${f.key}`);
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
});

test('the whole Gemini course uses the guided format, Gemini speaks as Gemini, and Classroom replaces the duplicate comparison lesson', async () => {
  const {EXTRA_TEACH, EXTRA_COURSES} = await import('../src/data/courses-2026/index.js');
  const course = EXTRA_COURSES.find(c => c.id === 'gemini');
  const T = EXTRA_TEACH.gemini;
  const questions = new Set();
  const answers = [0, 0, 0];
  for (let n = 1; n <= 28; n++) {
    const t = T[n];
    assert.ok(t?.guided, `gemini-${n} missing`);
    assert.equal(course.lessons[n - 1].duration, t.minutes);
    const g = t.guided;
    assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `gemini-${n}`);
    for (const s of g.walkthrough) {
      assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `gemini-${n}: ${s.title}`);
      for (const l of s.chat || []) assert.ok(['you', 'gemini'].includes(l.who), `gemini-${n} chat speaker ${l.who}`);
    }
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type), `gemini-${n} lab`);
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5 && new Set(g.lab.items.map(x => x.group)).size >= 2);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `gemini-${n}: ${it.text}`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length);
    if (g.lab.type === 'plan') assert.ok(g.lab.resultWho === 'gemini' && g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')), `gemini-${n} plan`);
    if (g.lab.type === 'brief') {
      assert.equal(g.lab.who, 'gemini', `gemini-${n} brief speaker`);
      for (const f of g.lab.fields) {
        const v = g.lab.example[f.key].toLowerCase();
        assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `gemini-${n} example ${f.key}`);
      }
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
  assert.equal(course.lessons[25].title, 'Gemini trong Google Classroom');
  const {chatPicture} = await import('../src/games/guided-agent.js').catch(() => ({}));
  assert.ok(typeof chatPicture === 'function');
});

test('the whole ChatGPT course is guided; lesson 24 covers ChatGPT for Teens; ChatGPT speaks as ChatGPT', async () => {
  const {deepLesson} = await import('../src/data/deep-lessons.js');
  const {courses} = await import('../src/data/courses.js');
  const c = courses.find(x => x.id === 'chatgpt');
  const questions = new Set();
  const answers = [0, 0, 0];
  for (let i = 0; i < 28; i++) {
    const t = deepLesson('chatgpt', i).teach;
    assert.ok(t?.guided, `chatgpt-${i + 1} missing guided`);
    const g = t.guided;
    assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `chatgpt-${i + 1}`);
    for (const s of g.walkthrough) {
      assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `chatgpt-${i + 1}: ${s.title}`);
      for (const l of s.chat || []) assert.ok(['you', 'chatgpt'].includes(l.who), `chatgpt-${i + 1} speaker ${l.who}`);
    }
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type));
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5 && new Set(g.lab.items.map(x => x.group)).size >= 2);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `chatgpt-${i + 1}: ${it.text}`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length);
    if (g.lab.type === 'brief') {
      assert.equal(g.lab.who, 'chatgpt');
      for (const f of g.lab.fields) {
        const v = g.lab.example[f.key].toLowerCase();
        assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `chatgpt-${i + 1} example ${f.key}`);
      }
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
  assert.equal(c.lessons[23].title, 'ChatGPT cho tuổi teen và phụ huynh đồng hành');
  assert.match(deepLesson('chatgpt', 23).tools, /ChatGPT for Teens/);
});

test('the whole AI foundations & ethics course is guided, with the Vietnam AI law and AI-companion lessons', async () => {
  const {EXTRA_TEACH, EXTRA_COURSES} = await import('../src/data/courses-2026/index.js');
  const course = EXTRA_COURSES.find(c => c.id === 'aibasics');
  const T = EXTRA_TEACH.aibasics;
  const questions = new Set();
  const answers = [0, 0, 0];
  for (let n = 1; n <= 28; n++) {
    const t = T[n];
    assert.ok(t?.guided, `aibasics-${n} missing`);
    assert.equal(course.lessons[n - 1].duration, t.minutes);
    const g = t.guided;
    assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `aibasics-${n}`);
    for (const s of g.walkthrough) {
      assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `aibasics-${n}: ${s.title}`);
      for (const l of s.chat || []) assert.ok(['you', 'ai'].includes(l.who), `aibasics-${n} speaker ${l.who}`);
    }
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type));
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5 && new Set(g.lab.items.map(x => x.group)).size >= 2);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `aibasics-${n}: ${it.text}`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length);
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
  assert.match(course.lessons[21].title, /bạn/);
  assert.match(EXTRA_TEACH.aibasics[20].guided.walkthrough[0].text.join(' '), /134\/2025\/QH15/);
});

test('the whole Design & short video course is guided, posters are drawable, AI labelling follows the Vietnam AI Law', async () => {
  const {EXTRA_TEACH, EXTRA_COURSES} = await import('../src/data/courses-2026/index.js');
  const course = EXTRA_COURSES.find(c => c.id === 'design');
  const T = EXTRA_TEACH.design;
  const questions = new Set();
  const answers = [0, 0, 0];
  let posters = 0;
  for (let n = 1; n <= 28; n++) {
    const t = T[n];
    assert.ok(t?.guided, `design-${n} missing`);
    assert.equal(course.lessons[n - 1].duration, t.minutes);
    const g = t.guided;
    assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `design-${n}`);
    for (const s of g.walkthrough) {
      assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `design-${n}: ${s.title}`);
      for (const l of s.chat || []) assert.ok(['you', 'ai'].includes(l.who), `design-${n} speaker ${l.who}`);
      if (s.posters) { posters++; assert.ok(s.posters.length >= 2 && s.posters.every(p => p.label && p.bg && p.fg && p.title), `design-${n} posters`); assert.ok(s.posters.some(p => /chưa/i.test(p.label)) && s.posters.some(p => /^tốt/i.test(p.label)), `design-${n} weak vs good`); }
    }
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type));
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5 && new Set(g.lab.items.map(x => x.group)).size >= 2);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `design-${n}: ${it.text}`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length);
    if (g.lab.type === 'plan') assert.ok(g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')));
    if (g.lab.type === 'brief') for (const f of g.lab.fields) {
      const v = g.lab.example[f.key].toLowerCase();
      assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `design-${n} example ${f.key}`);
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.ok(posters >= 4, 'side-by-side poster pictures');
  assert.equal(questions.size, 84, 'no question reused');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
  assert.match(T[20].guided.walkthrough[1].text.join(' '), /gắn nhãn/);
});

test('Web publishing, MCP, Automation, Building AI Agents and Local AI are fully guided with unique questions', async () => {
  const {EXTRA_TEACH, EXTRA_COURSES} = await import('../src/data/courses-2026/index.js');
  for (const id of ['webdeploy', 'mcp', 'automation', 'agentdev', 'localai']) {
    const course = EXTRA_COURSES.find(c => c.id === id);
    const T = EXTRA_TEACH[id];
    const questions = new Set();
    const answers = [0, 0, 0];
    assert.equal(course.lessons.length, 28, id);
    for (let n = 1; n <= 28; n++) {
      const t = T[n];
      assert.ok(t?.guided, `${id}-${n} missing`);
      assert.equal(course.lessons[n - 1].duration, t.minutes);
      const g = t.guided;
      assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `${id}-${n}`);
      for (const s of g.walkthrough) {
        assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `${id}-${n}: ${s.title}`);
        for (const l of s.chat || []) assert.ok(['you', 'ai', 'claude'].includes(l.who), `${id}-${n} speaker ${l.who}`);
      }
      assert.ok(['sort', 'brief', 'plan', 'order', 'terminal'].includes(g.lab.type), `${id}-${n} lab ${g.lab.type}`);
      if (g.lab.type === 'sort') {
        assert.ok(g.lab.items.length >= 4 && new Set(g.lab.items.map(x => x.group)).size >= 2, `${id}-${n} sort`);
        for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `${id}-${n}: ${it.text}`);
      }
      if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length, `${id}-${n} order`);
      if (g.lab.type === 'plan') assert.ok(g.lab.steps.some(s => s.ok.includes('keep')) && g.lab.steps.some(s => !s.ok.includes('keep')), `${id}-${n} plan`);
      if (g.lab.type === 'brief') for (const f of g.lab.fields) {
        const v = g.lab.example[f.key].toLowerCase();
        assert.ok(v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `${id}-${n} example ${f.key}`);
      }
      assert.equal(t.quiz.length, 3);
      for (const qq of t.quiz) { assert.equal(qq.options.length, 3); questions.add(qq.q); answers[qq.answer]++; }
    }
    assert.equal(questions.size, 84, `${id}: no question reused`);
    assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `${id} answers spread ${answers}`);
  }
  assert.match(EXTRA_COURSES.find(c => c.id === 'webdeploy').lessons[19].title, /Netlify/);
  assert.match(EXTRA_TEACH.automation[10].guided.walkthrough[2 - 1].code, /Asia\/Ho_Chi_Minh/);
  assert.match(EXTRA_TEACH.agentdev[26].guided.walkthrough[1].text.join(' '), /91\/2025\/QH15/);
  assert.match(EXTRA_TEACH.localai[8].guided.walkthrough[1].text.join(' '), /11434/);
});

test('the Photo course is fully guided; lesson 13 now teaches honest AI photo editing', async () => {
  const {courses} = await import('../src/data/courses.js');
  const {EXTRA_TEACH} = await import('../src/data/courses-2026/index.js');
  const {LESSON_CASES} = await import('../src/data/lesson-cases.js');
  const course = courses.find(c => c.id === 'photo');
  const T = EXTRA_TEACH.photo;
  const questions = new Set();
  const answers = [0, 0, 0];
  for (let n = 1; n <= 28; n++) {
    const t = T[n];
    assert.ok(t?.guided, `photo-${n} missing`);
    assert.equal(course.lessons[n - 1].duration, t.minutes);
    assert.equal(LESSON_CASES[`photo-${n}`].teach, t);
    const g = t.guided;
    assert.ok(t.steps.length >= 4 && g.outcome.length > 30 && g.analogy.length > 30 && g.walkthrough.length >= 3, `photo-${n}`);
    for (const s of g.walkthrough) assert.ok(s.title && [].concat(s.text).every(x => x.length > 20), `photo-${n}: ${s.title}`);
    assert.ok(['sort', 'brief', 'plan', 'order'].includes(g.lab.type));
    if (g.lab.type === 'sort') {
      assert.ok(g.lab.items.length >= 5 && new Set(g.lab.items.map(x => x.group)).size >= 2);
      for (const it of g.lab.items) assert.ok(g.lab.groups.includes(it.group), `photo-${n}: ${it.text}`);
    }
    if (g.lab.type === 'order') assert.ok(g.lab.items.length >= 4 && g.lab.explain && new Set(g.lab.items).size === g.lab.items.length);
    if (g.lab.type === 'brief') {
      assert.equal(typeof g.lab.plan, 'function');
      for (const f of g.lab.fields) {
        const v = g.lab.example[f.key].toLowerCase();
        assert.ok(f.ask && f.placeholder && v.length >= (f.minLen || 8) && (!f.any || f.any.some(k => v.includes(k))), `photo-${n} example ${f.key}`);
      }
    }
    assert.equal(t.quiz.length, 3);
    for (const qq of t.quiz) { questions.add(qq.q); answers[qq.answer]++; }
  }
  assert.equal(questions.size, 84, 'no question reused');
  assert.ok(Math.max(...answers) - Math.min(...answers) <= 12, `answers spread ${answers}`);
  assert.match(course.lessons[12].title, /AI/);
  assert.match(T[13].guided.walkthrough[2].text.join(' '), /Luật Trí tuệ nhân tạo/);
});
