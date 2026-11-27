// Home page, style B (modern: gradient hero, frosted-glass cards). Written for learners aged 13–15:
// it leads with what they can MAKE, lets them try something in 30 seconds before any lesson,
// and shows their rank so progress feels like levelling up.
// Everything here is local and simulated: no account, no AI call, no cost.

const el = (tag, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const btn = (label, fn, cls = '') => { const b = el('button', cls, label); b.type = 'button'; b.addEventListener('click', fn); return b; };

// What each course lets a learner make, how hard it is, and its card colours.
export const COURSE_META = {
  'claude-path': {outcome: 'Nhờ AI viết bài, thiết kế poster và tự làm được trang web của riêng em.', level: 'Vừa · từ 13 tuổi', grad: ['#f97316', '#ec4899']},
  photo: {outcome: 'Chụp ảnh sản phẩm đẹp như studio chỉ bằng điện thoại.', level: 'Dễ · từ 10 tuổi', grad: ['#f59e0b', '#ef4444']},
  chatgpt: {outcome: 'Dùng ChatGPT để học nhanh hơn mà không bị nó “nói bừa” qua mặt.', level: 'Dễ · từ 13 tuổi', grad: ['#10b981', '#06b6d4']},
  agent: {outcome: 'Hiểu “robot AI” tự làm việc ra sao và giữ nó an toàn.', level: 'Vừa · từ 13 tuổi', grad: ['#3b82f6', '#6366f1']},
  office: {outcome: 'Làm bảng điểm, slide, báo cáo nhanh gấp đôi với Word, Excel, PowerPoint.', level: 'Dễ · từ 10 tuổi', grad: ['#2563eb', '#22c55e']},
  gemini: {outcome: 'Học nhóm và làm bài cùng Google AI ngay trong Docs, Slides.', level: 'Vừa · từ 12 tuổi', grad: ['#8b5cf6', '#3b82f6']},
  design: {outcome: 'Làm ảnh và video ngắn thật bắt mắt cho lớp, cho CLB.', level: 'Dễ · từ 11 tuổi', grad: ['#ec4899', '#8b5cf6']},
  aibasics: {outcome: 'Hiểu AI “nghĩ” thế nào và nhận ra khi nào AI nói sai.', level: 'Dễ · từ 10 tuổi', grad: ['#14b8a6', '#6366f1']},
  mcp: {outcome: 'Nối AI với lịch, tài liệu, dữ liệu để nó làm được nhiều việc hơn.', level: 'Nâng cao · cấp 3', grad: ['#64748b', '#6366f1']},
  automation: {outcome: 'Cho máy tự làm những việc lặp đi lặp lại thay em.', level: 'Nâng cao · cấp 3', grad: ['#f43f5e', '#f59e0b']},
  webdeploy: {outcome: 'Đưa trang web của em lên mạng cho cả lớp cùng xem.', level: 'Vừa · từ 13 tuổi', grad: ['#0ea5e9', '#10b981']},
  agentdev: {outcome: 'Tự lập trình một trợ lý AI nhỏ biết dùng công cụ.', level: 'Nâng cao · cấp 3', grad: ['#7c3aed', '#db2777']},
  localai: {outcome: 'Chạy AI ngay trên máy tính của em, không cần mạng.', level: 'Nâng cao · cấp 3', grad: ['#475569', '#0ea5e9']},
};

// "What do you want AI to help you with?" — each goal opens the course that teaches it.
export const GOALS = [
  {icon: '🎨', title: 'Vẽ & thiết kế', text: 'Poster, logo, slide đẹp', course: 'claudedesign'},
  {icon: '🌐', title: 'Làm web của em', text: 'Tự làm trang web, đưa lên mạng', course: 'aicode'},
  {icon: '🎬', title: 'Làm video', text: 'Video ngắn, ảnh bắt mắt', course: 'design'},
  {icon: '✍️', title: 'Học giỏi hơn', text: 'Hỏi bài, ôn thi, viết văn', course: 'chatgpt'},
  {icon: '📊', title: 'Làm bài tập nhanh', text: 'Word, Excel, PowerPoint', course: 'office'},
  {icon: '🧠', title: 'Hiểu AI là gì', text: 'AI nghĩ thế nào, khi nào sai', course: 'aibasics'},
];

// 20 XP per finished lesson (see store.js).
export const RANKS = [
  {xp: 0, icon: '🌱', name: 'Tập sự AI'},
  {xp: 100, icon: '🧭', name: 'Nhà thám hiểm AI'},
  {xp: 300, icon: '🕵️', name: 'Thám tử AI'},
  {xp: 700, icon: '🛠️', name: 'Kỹ sư AI'},
  {xp: 1500, icon: '🚀', name: 'Bậc thầy AI'},
];
export function rankOf(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
  return {rank: RANKS[i], next: RANKS[i + 1] || null};
}

// 30-second try-it: pick what to write and the topic; a pre-written answer types itself out.
export const TRY_KINDS = [['tho', 'Bài thơ 4 câu'], ['truyen', 'Truyện 3 câu'], ['kehoach', 'Kế hoạch 3 bước']];
export const TRY_TOPICS = [['meo', 'chú mèo lười dậy đi học'], ['bong', 'trận bóng đá cuối giờ'], ['hoa', 'chuyến bay lên sao Hỏa']];
export const TRY_ANSWERS = {
  'tho-meo': 'Chuông reo inh ỏi sáng nay,\nMèo con vẫn ngủ, cuộn tay quanh đuôi.\n“Năm phút nữa thôi mà!” – rồi…\nĐến trường thì đã hết hồi trống ra!',
  'tho-bong': 'Trống trường vừa điểm, cả lớp lao ra,\nQuả bóng lăn tròn giữa nắng chiều xa.\nCú sút cuối cùng, khung thành rung nhẹ,\nCả sân reo hò: “Vào rồi! Ba – ba!”',
  'tho-hoa': 'Tên lửa rực lửa xé trời đêm,\nSao Hỏa đỏ au đứng chờ bên thềm.\nEm cắm lá cờ, gió bụi bay,\nGửi về Trái Đất: “Mẹ ơi, con tới rồi đây!”',
  'truyen-meo': 'Mèo Mướp đặt ba cái đồng hồ báo thức nhưng tắt cả ba. Khi tỉnh dậy, nó thấy cả lớp đang học… ngay trong giấc mơ của nó. Từ hôm đó, Mướp quyết định ngủ sớm hơn mười phút.',
  'truyen-bong': 'Còn đúng một phút, lớp 8A vẫn bị dẫn 1–2. Nam chuyền bóng cho cô bạn ít nói nhất lớp, và cô ấy sút một cú vào góc chết. Hóa ra suốt ba năm, cô ấy luyện sút một mình sau giờ học.',
  'truyen-hoa': 'Robot Pin được gửi lên sao Hỏa để tìm nước. Nó đào suốt 200 ngày mà chỉ thấy cát đỏ. Đến ngày 201, nó tìm thấy một khối băng nhỏ, và lần đầu tiên Trái Đất nghe thấy tiếng reo của một robot.',
  'kehoach-meo': '1. Tối: đặt báo thức xa giường, phải đứng dậy mới tắt được.\n2. Sáng: mở rèm cho nắng chiếu vào mặt ngay khi chuông reo.\n3. Thưởng: dậy đúng giờ 5 ngày liền thì được một hộp pate cá ngừ.',
  'kehoach-bong': '1. Chia đội đều: xếp người theo chiều cao, rồi đếm 1–2.\n2. Mỗi hiệp 10 phút, đổi sân giữa giờ, ai cũng được vào sân.\n3. Thua thì nhặt bóng, thắng thì cất lưới. Ai cũng có việc!',
  'kehoach-hoa': '1. Chuẩn bị: mang đủ nước, oxy, khoai tây giống để trồng.\n2. Đáp xuống: chọn vùng bằng phẳng gần băng ở cực.\n3. Sinh tồn: dựng nhà kính, gửi tín hiệu về Trái Đất mỗi ngày.',
};

const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function typeOut(node, text, done) {
  if (reduceMotion()) { node.textContent = text; done?.(); return () => {}; }
  // Based on elapsed time, not tick count, so a slow or throttled tab still finishes in about 2 seconds.
  const start = Date.now(), total = Math.min(2200, text.length * 12);
  node.textContent = '';
  const id = setInterval(() => {
    const i = Math.ceil(text.length * Math.min(1, (Date.now() - start) / total));
    node.textContent = text.slice(0, i);
    if (i >= text.length) { clearInterval(id); done?.(); }
  }, 30);
  return () => clearInterval(id);
}

function chipGroup(label, options, value, onPick) {
  const wrap = el('div', 'h2-chips');
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', label);
  const buttons = options.map(([key, text]) => {
    const b = btn(text, () => { buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b))); onPick(key); }, 'h2-chip');
    b.setAttribute('aria-pressed', String(key === value));
    return b;
  });
  wrap.append(...buttons);
  return wrap;
}

function tryIt(onLearn, cleanup) {
  const box = el('section', 'h2-try h2-glass');
  box.id = 'thu-ngay';
  let kind = 'tho', topic = 'meo', stop = () => {};
  const prompt = el('p', 'h2-prompt');
  const answer = el('pre', 'h2-answer');
  answer.setAttribute('aria-live', 'polite');
  const after = el('div', 'h2-try-after');
  const showPrompt = () => { prompt.textContent = `“Viết ${TRY_KINDS.find(k => k[0] === kind)[1].toLowerCase()} về ${TRY_TOPICS.find(t => t[0] === topic)[1]}.”`; };
  const send = btn('✨ Gửi cho AI', () => {
    stop();
    after.hidden = true;
    stop = typeOut(answer, TRY_ANSWERS[`${kind}-${topic}`], () => { after.hidden = false; });
  }, 'h2-send');
  cleanup.push(() => stop());
  add(after, el('p', '', '👀 Thấy chưa? Câu lệnh càng rõ (viết gì, về cái gì, dài bao nhiêu), AI càng làm đúng ý. Đó là kỹ năng đầu tiên em sẽ học.'), btn('Học cách ra lệnh cho AI thật →', onLearn, 'h2-cta'));
  after.hidden = true;
  add(box,
    el('p', 'h2-eyebrow', '⚡ THỬ NGAY 30 GIÂY'),
    el('h2', '', 'Ra lệnh cho AI viết giúp em'),
    el('p', 'h2-step', '1. Em muốn AI viết gì?'),
    chipGroup('Loại bài', TRY_KINDS, kind, k => { kind = k; showPrompt(); }),
    el('p', 'h2-step', '2. Về chủ đề nào?'),
    chipGroup('Chủ đề', TRY_TOPICS, topic, k => { topic = k; showPrompt(); }),
    el('p', 'h2-step', '3. Câu lệnh của em:'),
    prompt, send, answer, after,
    el('p', 'h2-note', 'Đây là mô phỏng: câu trả lời đã viết sẵn để em thấy AI làm việc thế nào. Không cần tài khoản, không tốn tiền.'));
  showPrompt();
  return box;
}
function add(p, ...c) { p.append(...c); return p; }

const splitName = name => { const i = name.indexOf(' '); return [name.slice(0, i), name.slice(i + 1)]; };

export function renderHome(app, {state, courses, items, pathCourses, showPath, showCourse, showLesson, extraButtons, cleanup, resume}) {
  const page = el('div', 'home2');
  const lessonsAll = courses.flatMap(c => c.lessons.map((l, i) => ({c, l, i})));
  const doneCount = lessonsAll.filter(x => state.progress[x.l.id]?.completed).length;
  const next = lessonsAll.find(x => !state.progress[x.l.id]?.completed);
  const claudePath = items.find(it => it.type === 'path')?.path;

  // Hero
  const hero = el('section', 'h2-hero');
  hero.append(el('span', 'h2-blob b1'), el('span', 'h2-blob b2'), el('span', 'h2-blob b3'));
  const inner = el('div', 'h2-hero-inner');
  const actions = el('div', 'h2-hero-actions');
  actions.append(btn('⚡ Thử ngay 30 giây', () => page.querySelector('#thu-ngay')?.scrollIntoView({behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start'}), 'h2-cta'));
  if (resume) actions.append(btn(`▶ Học tiếp: ${resume.l.title} (bước ${resume.step + 1}/4)`, () => showLesson(resume.c, resume.l, resume.i), 'h2-ghost'));
  else if (next) actions.append(btn(doneCount ? `▶ Học tiếp: ${next.l.title}` : '🚀 Bắt đầu bài đầu tiên', () => (doneCount ? showLesson(next.c, next.l, next.i) : claudePath ? showPath(claudePath.id) : showLesson(next.c, next.l, next.i)), 'h2-ghost'));
  const stats = el('div', 'h2-stats');
  for (const s of [`${items.length} môn học`, `${lessonsAll.length} bài`, 'Miễn phí', 'Học trên điện thoại']) stats.append(el('span', 'h2-stat', s));
  add(inner,
    el('p', 'h2-eyebrow', 'HỌC VIỆN THỰC CHIẾN · HỌC AI BẰNG CÁCH LÀM THẬT'),
    el('h1', 'h2-title', 'Em muốn AI giúp em làm gì hôm nay?'),
    el('p', 'h2-sub', 'Vẽ poster, viết truyện, làm web, làm video… Mỗi bài khoảng 20 phút, có trò chơi, có chấm điểm ngay, lên cấp như chơi game.'),
    actions, stats);
  hero.append(inner);
  page.append(hero);

  // Rank card
  const {rank, next: nextRank} = rankOf(state.xp || 0);
  const rankCard = el('section', 'h2-rank h2-glass');
  const pct = nextRank ? Math.round(((state.xp - rank.xp) / (nextRank.xp - rank.xp)) * 100) : 100;
  const bar = el('div', 'h2-bar');
  const fill = el('span');
  fill.style.width = `${Math.max(4, pct)}%`;
  bar.append(fill);
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-valuenow', String(pct));
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');
  bar.setAttribute('aria-label', 'Tiến độ lên cấp');
  const ladder = el('div', 'h2-ladder');
  RANKS.forEach(r => ladder.append(el('span', `h2-rung${(state.xp || 0) >= r.xp ? ' on' : ''}`, r.icon)));
  add(rankCard,
    el('div', 'h2-rank-icon', rank.icon),
    add(el('div', 'h2-rank-body'),
      el('p', 'h2-rank-label', 'Cấp của em'),
      el('p', 'h2-rank-name', rank.name),
      bar,
      el('p', 'h2-rank-next', nextRank ? `${state.xp || 0} XP · còn ${nextRank.xp - (state.xp || 0)} XP nữa lên ${nextRank.icon} ${nextRank.name} (mỗi bài xong +20 XP)` : `${state.xp} XP · Em đã đạt cấp cao nhất!`)),
    ladder);
  page.append(rankCard);

  // Goals
  const goals = el('section', 'h2-section');
  add(goals, el('h2', 'h2-h', '🎯 Chọn điều em muốn làm'));
  const goalGrid = el('div', 'h2-goals');
  for (const g of GOALS) {
    const b = btn('', () => showCourse(g.course), 'h2-goal h2-glass');
    b.append(el('span', 'h2-goal-icon', g.icon), el('span', 'h2-goal-title', g.title), el('span', 'h2-goal-text', g.text));
    goalGrid.append(b);
  }
  goals.append(goalGrid);
  page.append(goals);

  // Try it
  page.append(tryIt(() => (claudePath ? showPath(claudePath.id) : showCourse('claude')), cleanup));

  // All courses
  const all = el('section', 'h2-section');
  add(all, el('h2', 'h2-h', '📚 Tất cả môn học'), el('p', 'h2-hint', 'Mới bắt đầu? Chọn môn có nhãn “Dễ”. Một số công cụ AI có giới hạn tuổi, hãy dùng cùng thầy cô hoặc phụ huynh.'));
  const grid = el('div', 'h2-grid');
  for (const it of items) {
    const isPath = it.type === 'path';
    const id = isPath ? 'claude-path' : it.course.id;
    const meta = COURSE_META[id] || {outcome: '', level: '', grad: ['#6366f1', '#ec4899']};
    const lessons = isPath ? pathCourses(it.path).flatMap(c => c.lessons) : it.course.lessons;
    const done = lessons.filter(l => state.progress[l.id]?.completed).length;
    const [icon, name] = splitName(isPath ? it.path.name : it.course.name);
    const card = el('article', `h2-card h2-glass${isPath ? ' featured' : ''}`);
    card.style.setProperty('--g1', meta.grad[0]);
    card.style.setProperty('--g2', meta.grad[1]);
    const head = el('div', 'h2-card-head');
    add(head, el('span', 'h2-card-icon', icon), el('span', `h2-level ${meta.level.split(' ')[0] === 'Dễ' ? 'easy' : meta.level.startsWith('Vừa') ? 'mid' : 'hard'}`, meta.level));
    add(card, head, el('h3', 'h2-card-title', name.replace(/^[–-]\s*/, '')), el('p', 'h2-card-out', `Học xong em làm được: ${meta.outcome}`));
    if (isPath) { const ul = el('div', 'h2-parts'); it.path.parts.forEach((p, k) => ul.append(el('span', 'h2-part', `${k + 1}. ${p.title.replace(/^Phần \d+\.\s*/, '').split(':')[0]}`))); card.append(ul); }
    const prog = el('div', 'h2-card-prog');
    const pb = el('div', 'h2-bar small');
    const pf = el('span');
    pf.style.width = `${(done / lessons.length) * 100}%`;
    pb.append(pf);
    add(prog, pb, el('span', 'h2-card-count', `${done}/${lessons.length} bài`));
    add(card, prog, btn(done ? 'Học tiếp →' : 'Bắt đầu →', () => (isPath ? showPath(it.path.id) : showCourse(it.course.id)), 'h2-card-btn'));
    grid.append(card);
  }
  all.append(grid);
  page.append(all);

  // For teachers
  const teachers = el('section', 'h2-teachers');
  add(teachers, el('p', 'h2-hint', '👩‍🏫 Dành cho thầy cô và phụ huynh'), ...extraButtons);
  page.append(teachers);
  app.append(page);
}
