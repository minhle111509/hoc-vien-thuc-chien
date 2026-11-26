// Mini terminal lab: learners type real commands (git, npm, cat, echo…) into a simulated shell and see
// realistic output. A small model of a project (files, Git commits, branches, .gitignore, test results,
// npm packages) makes commands behave like the real thing, so a wrong or out-of-order command teaches too.
//  - createState / runCommand / applyEvent need no DOM, so tests drive them directly.
//  - mountTerminalLab(parent, spec) renders tasks, the terminal and a file panel.
// spec: {files, setup?: {commit, branches?: {name: {files, commit}}, branch?}, tests?: [{name, file, has, error?}],
//        packages?: {name: output}, tasks: [{prompt, match, hint: 'Gõ: …', explain, before?, allowFail?}]}
// before: {files: {name: content}, note} — something that happens just before the task (e.g. Claude edits files).

const h = (tag, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

const hash = n => ((n * 2654435761) >>> 0).toString(16).padStart(8, '0').slice(0, 7);
const NOT_REPO = 'fatal: not a git repository\n(Thư mục này chưa có Git. Gõ git init trước.)';
const BAD_MESSAGES = ['update', 'sửa', 'fix', 'abc', 'test', 'commit', 'a', '.', 'merge'];

const cur = st => st.branches[st.branch];
const ignoredBy = (st, f) => f !== '.gitignore' && (st.files['.gitignore'] || '').split('\n').map(s => s.trim()).includes(f);

function commitAll(st, msg) {
  const b = cur(st);
  for (const [f, c] of Object.entries(st.staged)) b.committed[f] = c;
  const n = Object.keys(st.staged).length;
  st.staged = {};
  const id = hash(++st.counter + 7);
  b.commits.unshift({id, msg});
  return {id, n};
}

export function createState(files = {}, opts = {}) {
  const st = {repo: false, files: {...files}, staged: {}, branch: 'main', branches: {main: {committed: {}, commits: [], base: {}}},
    conflicts: new Set(), merging: null, counter: 0, tests: opts.tests || [], packages: opts.packages || {}};
  const setup = opts.setup;
  if (setup) {
    st.repo = true;
    for (const f of Object.keys(st.files)) if (!ignoredBy(st, f)) st.staged[f] = st.files[f];
    commitAll(st, setup.commit);
    for (const [name, b] of Object.entries(setup.branches || {})) {
      const main = cur(st);
      st.branches[name] = {committed: {...main.committed, ...b.files}, commits: [{id: hash(++st.counter + 7), msg: b.commit}, ...main.commits], base: {...main.committed}};
    }
    if (setup.branch) {
      const main = cur(st);
      st.branches[setup.branch] = {committed: {...main.committed}, commits: [...main.commits], base: {...main.committed}};
      st.branch = setup.branch;
    }
  }
  return st;
}

export function applyEvent(st, before) {
  if (!before) return;
  for (const [f, c] of Object.entries(before.files || {})) st.files[f] = c;
}

export function fileStatus(st, name) {
  if (!st.repo) return 'none';
  if (st.conflicts.has(name)) return 'conflict';
  if (name in st.staged) return 'staged';
  const committed = cur(st).committed;
  if (!(name in committed)) return ignoredBy(st, name) ? 'ignored' : 'untracked';
  return st.files[name] === committed[name] ? 'clean' : 'modified';
}

export function normalize(line) {
  return line.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
}

function diffLines(a = '', b = '') {
  const A = a.split('\n'), B = b.split('\n'), out = [];
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    if (A[i] === B[i]) out.push(`  ${A[i]}`);
    else { if (A[i] !== undefined) out.push(`- ${A[i]}`); if (B[i] !== undefined) out.push(`+ ${B[i]}`); }
  }
  return out.join('\n');
}

function runTests(st) {
  const ran = st.tests.filter(t => (st.files[t.in] || '').includes(t.name));
  if (!ran.length) return {ok: false, out: 'Không tìm thấy kiểm thử nào.'};
  const lines = [];
  let pass = 0;
  for (const t of ran) {
    const ok = !t.has || (st.files[t.file] || '').includes(t.has);
    if (ok) { pass++; lines.push(`✓ ${t.name}`); } else lines.push(`✗ ${t.name}${t.error ? `\n    ${t.error}` : ''}`);
  }
  const fail = ran.length - pass;
  lines.push(fail ? `${pass} đạt, ${fail} chưa đạt` : `${pass} đạt · tất cả kiểm thử đều qua`);
  return {ok: fail === 0, out: lines.join('\n')};
}

function gitCommand(st, line, args) {
  const sub = (args[0] || '').toLowerCase();
  if (sub === '--version' || sub === 'version' || sub === '-v') return {ok: true, out: 'git version 2.47.0'};
  if (sub === 'init') {
    if (st.repo) return {ok: true, out: 'Reinitialized existing Git repository\n(Kho đã có rồi, không cần init lại.)'};
    st.repo = true;
    return {ok: true, out: 'Initialized empty Git repository in /clb-sach/.git/'};
  }
  if (!st.repo) return {ok: false, out: NOT_REPO};
  const names = Object.keys(st.files);
  const pick = rest => (rest.length === 0 ? null : rest.includes('.') ? names : rest.filter(f => names.includes(f)));
  const b = cur(st);

  if (sub === 'status') {
    const by = k => names.filter(f => fileStatus(st, f) === k);
    const [conflict, staged, modified, untracked] = ['conflict', 'staged', 'modified', 'untracked'].map(by);
    const out = [`On branch ${st.branch}`];
    if (st.merging) out.push(`(Đang gộp nhánh ${st.merging}.)`);
    if (!conflict.length && !staged.length && !modified.length && !untracked.length) return {ok: true, out: [...out, 'nothing to commit, working tree clean', '(Mọi thay đổi đã được lưu.)'].join('\n')};
    if (conflict.length) out.push('Unmerged paths:', ...conflict.map(f => `\tboth modified: ${f}`), '(Xung đột: hai nhánh sửa cùng chỗ. Chọn bản đúng rồi git add.)');
    if (staged.length) out.push('Changes to be committed:', ...staged.map(f => `\t${f in b.committed ? 'modified' : 'new file'}: ${f}`), '(Đã chọn, sẵn sàng commit.)');
    if (modified.length) out.push('Changes not staged for commit:', ...modified.map(f => `\tmodified: ${f}`), '(Tệp đã bị sửa so với lần lưu gần nhất.)');
    if (untracked.length) out.push('Untracked files:', ...untracked.map(f => `\t${f}`), '(Git chưa theo dõi tệp này. git add sẽ chọn nó.)');
    return {ok: true, out: out.join('\n')};
  }
  if (sub === 'add') {
    const rest = args.slice(1);
    const list = pick(rest);
    if (!list) return {ok: false, out: 'Nothing specified, nothing added.\n(Cần ghi tên tệp hoặc dấu chấm: git add .)'};
    if (!list.length) return {ok: false, out: `fatal: pathspec '${rest[0]}' did not match any files\n(Không có tệp tên đó. Gõ ls để xem tên tệp.)`};
    const blocked = rest.includes('.') ? [] : list.filter(f => ignoredBy(st, f));
    if (blocked.length) return {ok: false, out: `The following paths are ignored by one of your .gitignore files:\n${blocked.join('\n')}\n(Tệp này nằm trong .gitignore nên Git không lưu. Đúng như mong muốn với .env!)`};
    for (const f of list) {
      if (st.conflicts.has(f)) { st.conflicts.delete(f); st.staged[f] = st.files[f]; continue; }
      const s = fileStatus(st, f);
      if (s === 'modified' || s === 'untracked') st.staged[f] = st.files[f];
    }
    return {ok: true, out: ''};
  }
  if (sub === 'commit') {
    const m = line.match(/-m\s+(["'])(.*)\1\s*$/) || line.match(/-m\s+(\S+)\s*$/);
    if (!m) return {ok: false, out: 'error: thiếu lời nhắn\n(Gõ: git commit -m "lời nhắn ghi đã làm gì")'};
    const msg = (m[2] ?? m[1]).trim();
    if (st.conflicts.size) return {ok: false, out: `error: Committing is not possible because you have unmerged files.\n(Còn xung đột ở: ${[...st.conflicts].join(', ')}. Chọn bản đúng rồi git add trước.)`};
    if (!Object.keys(st.staged).length && !st.merging) return {ok: false, out: 'nothing added to commit\n(Chưa chọn tệp nào. Gõ git add trước.)'};
    if (msg.split(' ').length < 3 || BAD_MESSAGES.includes(msg.toLowerCase())) return {ok: false, out: `(Lời nhắn “${msg}” quá ngắn, sau này đọc không biết đã làm gì. Viết ít nhất 3 từ, ví dụ: git commit -m "Add word counter function")`};
    const {id, n} = commitAll(st, msg);
    st.merging = null;
    return {ok: true, out: `[${st.branch} ${id}] ${msg}\n ${n} file${n === 1 ? '' : 's'} changed`};
  }
  if (sub === 'log') {
    if (!b.commits.length) return {ok: false, out: `fatal: your current branch '${st.branch}' does not have any commits yet\n(Chưa có lần lưu nào.)`};
    return {ok: true, out: b.commits.map(c => `${c.id} ${c.msg}`).join('\n')};
  }
  if (sub === 'diff') {
    const rest = args.slice(1).filter(a => !a.startsWith('-'));
    const pool = rest.length ? rest : names;
    const missing = rest.filter(f => !names.includes(f));
    if (missing.length) return {ok: false, out: `fatal: ambiguous argument '${missing[0]}': unknown revision or path\n(Không có tệp tên đó. Gõ ls để xem tên tệp.)`};
    const changed = pool.filter(f => fileStatus(st, f) === 'modified');
    if (!changed.length) return {ok: true, out: '(Không có thay đổi nào chưa lưu.)'};
    return {ok: true, out: changed.map(f => `--- ${f} (lần lưu gần nhất)\n+++ ${f} (bây giờ)\n${diffLines(b.committed[f], st.files[f])}`).join('\n')};
  }
  if (sub === 'restore') {
    const rest = args.slice(1).filter(a => a !== '--staged');
    const list = pick(rest);
    if (!list) return {ok: false, out: 'fatal: you must specify path(s) to restore\n(Ghi tên tệp hoặc dấu chấm: git restore .)'};
    if (!list.length) return {ok: false, out: `error: pathspec '${rest[0]}' did not match any file(s) known to git`};
    if (args.includes('--staged')) { for (const f of list) delete st.staged[f]; return {ok: true, out: ''}; }
    for (const f of list) if (f in b.committed && !(f in st.staged)) st.files[f] = b.committed[f];
    return {ok: true, out: ''};
  }
  if (sub === 'branch') {
    if (args[1]) {
      if (st.branches[args[1]]) return {ok: false, out: `fatal: a branch named '${args[1]}' already exists`};
      st.branches[args[1]] = {committed: {...b.committed}, commits: [...b.commits], base: {...b.committed}};
      return {ok: true, out: ''};
    }
    return {ok: true, out: Object.keys(st.branches).map(n => `${n === st.branch ? '*' : ' '} ${n}`).join('\n') + '\n(Dấu * là nhánh em đang đứng.)'};
  }
  if (sub === 'switch' || (sub === 'checkout' && !args.includes('--theirs') && !args.includes('--ours'))) {
    const create = args[1] === '-c' || args[1] === '-b';
    const name = create ? args[2] : args[1];
    if (!name) return {ok: false, out: 'fatal: missing branch name\n(Ví dụ: git switch -c ten-nhanh-moi)'};
    const dirty = names.some(f => ['modified', 'staged', 'conflict'].includes(fileStatus(st, f)));
    if (dirty) return {ok: false, out: 'error: Your local changes would be overwritten by checkout.\n(Còn thay đổi chưa lưu. Hãy commit hoặc restore trước khi đổi nhánh.)'};
    if (create) {
      if (st.branches[name]) return {ok: false, out: `fatal: a branch named '${name}' already exists`};
      st.branches[name] = {committed: {...b.committed}, commits: [...b.commits], base: {...b.committed}};
      st.branch = name;
      return {ok: true, out: `Switched to a new branch '${name}'`};
    }
    if (!st.branches[name]) return {ok: false, out: `fatal: invalid reference: ${name}\n(Không có nhánh tên đó. Gõ git branch để xem danh sách.)`};
    st.branch = name;
    Object.assign(st.files, cur(st).committed);
    return {ok: true, out: `Switched to branch '${name}'`};
  }
  if (sub === 'checkout') { // --theirs / --ours during a merge
    const side = args.includes('--theirs') ? 'theirs' : 'ours';
    const files = args.slice(1).filter(a => !a.startsWith('-'));
    if (!st.merging) return {ok: false, out: '(Lệnh này chỉ dùng khi đang gộp nhánh có xung đột.)'};
    const bad = files.filter(f => !st.conflicts.has(f));
    if (!files.length || bad.length) return {ok: false, out: `error: path '${bad[0] || ''}' does not have a conflict\n(Ghi đúng tên tệp đang xung đột. Gõ git status để xem.)`};
    for (const f of files) st.files[f] = side === 'theirs' ? st.branches[st.merging].committed[f] : b.committed[f];
    return {ok: true, out: `Updated ${files.length} path${files.length > 1 ? 's' : ''} (đã chọn bản ${side === 'theirs' ? 'của nhánh kia' : 'của em'}; nhớ git add)`};
  }
  if (sub === 'merge') {
    const name = args[1];
    const other = st.branches[name];
    if (!other) return {ok: false, out: `merge: ${name || ''} - not something we can merge\n(Không có nhánh tên đó. Gõ git branch để xem.)`};
    if (names.some(f => ['modified', 'staged'].includes(fileStatus(st, f)))) return {ok: false, out: 'error: Your local changes would be overwritten by merge.\n(Commit hoặc restore trước khi gộp.)'};
    const files = new Set([...Object.keys(b.committed), ...Object.keys(other.committed)]);
    const conflicts = [], taken = [];
    for (const f of files) {
      const ours = b.committed[f], theirs = other.committed[f], base = other.base[f];
      if (theirs === ours || theirs === base) continue;
      if (ours === base) { st.files[f] = theirs; st.staged[f] = theirs; taken.push(f); continue; }
      st.files[f] = `<<<<<<< ${st.branch} (bản của em)\n${ours}\n=======\n${theirs}\n>>>>>>> ${name}`;
      st.conflicts.add(f);
      conflicts.push(f);
    }
    if (!conflicts.length && !taken.length) return {ok: true, out: 'Already up to date.'};
    st.merging = name;
    if (!conflicts.length) {
      commitAll(st, `Merge branch '${name}' into ${st.branch}`);
      st.merging = null;
      return {ok: true, out: `Merge made by the 'ort' strategy.\n ${taken.join(', ')} | cập nhật từ nhánh ${name}`};
    }
    return {ok: false, out: conflicts.map(f => `Auto-merging ${f}\nCONFLICT (content): Merge conflict in ${f}`).join('\n') + '\nAutomatic merge failed; fix conflicts and then commit the result.\n(Hai nhánh cùng sửa một chỗ. Git cần em chọn bản đúng.)'};
  }
  return {ok: false, out: `git: '${args[0] || ''}' is not a git command.\n(Gõ help để xem các lệnh dùng được trong bài này.)`};
}

// Returns {ok, out}. ok=false means the command failed (like a non-zero exit code).
export function runCommand(st, raw) {
  const line = normalize(raw);
  if (!line) return {ok: false, out: ''};
  const [cmd, ...args] = line.split(' ');
  const lower = line.toLowerCase();
  if (lower === 'help') return {ok: true, out: 'Lệnh dùng được: ls, cat <tệp>, echo "chữ" >> <tệp>, node --version, npm test, npm view <gói>, git init, git status, git add, git commit -m "…", git diff, git restore, git log --oneline, git branch, git switch, git merge, git checkout --theirs/--ours <tệp>, clear'};
  if (lower === 'node --version' || lower === 'node -v') return {ok: true, out: 'v22.11.0'};
  if (lower === 'ls' || lower === 'dir') return {ok: true, out: Object.keys(st.files).join('   ')};
  if (lower === 'ls -a') return {ok: true, out: Object.keys(st.files).join('   ') + (st.repo ? '   .git' : '')};
  if (cmd === 'cat' || cmd === 'type') {
    const f = args[0];
    if (!f) return {ok: false, out: '(Ghi tên tệp: cat ten-tep)'};
    if (!(f in st.files)) return {ok: false, out: `cat: ${f}: No such file or directory\n(Không có tệp tên đó. Gõ ls để xem.)`};
    return {ok: true, out: st.files[f].split('\n').map((l, i) => `${String(i + 1).padStart(2)}  ${l}`).join('\n')};
  }
  if (cmd === 'echo') {
    const m = line.match(/^echo\s+(?:(["'])(.*?)\1|(\S+))\s*(>>?)\s*(\S+)$/);
    if (!m) return {ok: true, out: line.slice(5).replace(/^["']|["']$/g, '')};
    const text = m[2] ?? m[3], file = m[5];
    st.files[file] = m[4] === '>>' && st.files[file] ? `${st.files[file].replace(/\n$/, '')}\n${text}` : text;
    return {ok: true, out: ''};
  }
  if (cmd === 'npm') {
    const sub = (args[0] || '').toLowerCase();
    if (sub === 'test' || sub === 't') return runTests(st);
    if (sub === 'view' || sub === 'info') {
      const name = args[1];
      if (!name) return {ok: false, out: '(Ghi tên gói: npm view ten-goi)'};
      return st.packages[name] ? {ok: true, out: st.packages[name]} : {ok: false, out: `npm error 404 Not Found - '${name}' is not in this registry\n(Gói này không tồn tại. AI có thể đã “bịa” ra tên.)`};
    }
    return {ok: false, out: `(Bài này chỉ mô phỏng npm test và npm view.)`};
  }
  if (cmd.toLowerCase() === 'git') return gitCommand(st, line, args);
  return {ok: false, out: `${cmd}: command not found\n(Máy không biết lệnh “${cmd}”. Kiểm tra chính tả, hoặc gõ help để xem các lệnh.)`};
}

const STATUS_LABEL = {none: ['—', 'Chưa có Git'], untracked: ['?', 'Chưa theo dõi'], staged: ['●', 'Đã chọn (add)'], modified: ['✎', 'Đã bị sửa'], clean: ['✓', 'Đã lưu (commit)'], conflict: ['⚠', 'Xung đột'], ignored: ['⊘', 'Git bỏ qua (.gitignore)']};

export function mountTerminalLab(parent, spec, {onPass} = {}) {
  const st = createState(spec.files, spec);
  const tasks = spec.tasks;
  let t = 0;
  const box = h('div', 'term-lab');
  const taskBox = h('div', 'sheet-task');
  const layout = h('div', 'term-lab-layout');
  const screen = h('div', 'term-screen');
  screen.setAttribute('role', 'log');
  screen.setAttribute('aria-live', 'polite');
  const panel = h('aside', 'term-files');
  const form = h('form', 'term-form');
  const input = h('input', 'term-input');
  input.type = 'text';
  input.autocomplete = 'off';
  input.autocapitalize = 'off';
  input.spellcheck = false;
  input.setAttribute('aria-label', 'Gõ lệnh vào terminal');
  const run = h('button', 'primary', '▶ Chạy');
  run.type = 'submit';
  form.append(h('span', 'term-prompt', '$'), input, run);
  const status = h('div', 'feedback', 'Gõ lệnh rồi bấm Chạy (hoặc Enter). Gõ help để xem các lệnh.');
  layout.append(screen, panel);
  box.append(taskBox, layout, form, status);
  parent.append(box);

  const print = (text, cls) => { if (text) screen.append(h('div', cls, text)); screen.scrollTop = screen.scrollHeight; };
  function drawFiles() {
    panel.replaceChildren(h('p', 'term-files-title', '📁 clb-sach'));
    if (st.repo) panel.append(h('p', 'term-branch', `🌿 Nhánh: ${st.branch}${st.merging ? ` (đang gộp ${st.merging})` : ''}`));
    for (const f of Object.keys(st.files)) {
      const s = fileStatus(st, f);
      const [icon, label] = STATUS_LABEL[s];
      const row = h('p', `term-file s-${s}`);
      row.append(h('span', 'term-file-name', `${icon} ${f}`), h('span', 'term-file-state', label));
      panel.append(row);
    }
    panel.append(h('p', 'term-files-title', `🕘 Số lần lưu: ${cur(st).commits.length}`));
  }
  function showTask() {
    const task = tasks[t];
    if (!task) { taskBox.replaceChildren(h('p', 'sheet-done', `🎉 Em đã gõ xong cả ${tasks.length} lệnh.`)); drawFiles(); return; }
    if (task.before) { applyEvent(st, task.before); print(task.before.note, 'term-event'); }
    taskBox.replaceChildren(h('p', 'sheet-task-text', `Việc ${t + 1}/${tasks.length}: ${task.prompt}`));
    if (task.hint) { const d = h('details', 'hint'); d.append(h('summary', '', 'Gợi ý'), h('p', '', task.hint)); taskBox.append(d); }
    drawFiles();
  }
  if (spec.startNote) print(spec.startNote, 'term-event');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const line = input.value;
    if (!line.trim()) { status.textContent = 'Hãy gõ một lệnh.'; return; }
    input.value = '';
    if (normalize(line).toLowerCase() === 'clear') { screen.replaceChildren(); return; }
    print(`$ ${normalize(line)}`, 'term-cmd');
    const task = tasks[t];
    const res = runCommand(st, line);
    print(res.out, res.ok ? 'term-out' : 'term-err');
    drawFiles();
    if (!task) return;
    const matched = new RegExp(task.match, 'i').test(normalize(line));
    if (matched && (res.ok || task.allowFail)) {
      status.textContent = `✓ Đúng rồi! ${task.explain || ''}`;
      t++;
      showTask();
      if (t === tasks.length) onPass?.();
    } else if (res.ok) status.textContent = `Lệnh chạy được, nhưng chưa phải việc đang cần. ${task.hint || ''}`;
    else status.textContent = '✗ Lệnh báo lỗi. Đọc dòng giải thích trong ngoặc ở terminal rồi thử lại.';
    input.focus();
  });
  showTask();
  return box;
}
