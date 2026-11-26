// Pictures for the Claude Code lessons (part 4 of the Claude learning path):
//  - codeScreen: simplified Claude Code session in a terminal, circling the part to look at
//  - diffPicture: a change shown as removed (−) and added (+) lines, like a real diff
//  - termPicture: a few terminal commands with their output
// All text comes from lesson data; the terminal look uses theme tokens so it works in light and dark.

const h = (tag, cls = '', text = '') => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const NOTE = ' (Hình minh họa đơn giản; giao diện thật có thể khác một chút.)';

const MODES = {ask: '⏵ Hỏi trước mỗi thao tác', edits: '⏵⏵ Tự chấp nhận sửa tệp', plan: '⏸ Plan mode (chỉ lập kế hoạch)', auto: '⏵⏵ Auto mode (có kiểm tra an toàn)'};

// highlight: 'input' | 'mode' | 'permission' | 'plan' | 'slash' | 'files' | 'answer'
// lines: [{who: 'you' | 'claude' | 'tool', text}], permission: 'text of the question', plan: [...steps]
export function codeScreen({highlight, caption, mode = 'ask', lines = [], permission, plan, slash}) {
  const fig = h('figure', 'claude-pic code-pic');
  fig.setAttribute('role', 'img');
  fig.setAttribute('aria-label', `Minh họa Claude Code${caption ? ': ' + caption : ''}`);
  const top = h('div', 'cc-top');
  top.append(h('span', 'cc-dot'), h('span', 'cc-dot'), h('span', 'cc-dot'), h('span', `cc-title${highlight === 'files' ? ' hl' : ''}`, '📁 clb-sach (thư mục dự án)'));
  const body = h('div', 'cc-body');
  body.append(h('p', 'cc-welcome', '✻ Claude Code · gõ yêu cầu, hoặc / để xem lệnh'));
  for (const l of lines) body.append(h('p', `cc-line ${l.who}${highlight === 'answer' && l.who === 'claude' ? ' hl' : ''}`, `${l.who === 'you' ? '> ' : l.who === 'tool' ? '  ⎿ ' : '● '}${l.text}`));
  if (plan) {
    const p = h('div', `cc-plan${highlight === 'plan' ? ' hl' : ''}`);
    p.append(h('strong', '', 'Kế hoạch (chưa sửa tệp nào):'));
    const ol = h('ol');
    plan.forEach(t => ol.append(h('li', '', t)));
    p.append(ol, h('div', 'cp-plan-actions', 'Đồng ý làm · Sửa kế hoạch'));
    body.append(p);
  }
  if (permission) {
    const p = h('div', `cc-perm${highlight === 'permission' ? ' hl' : ''}`);
    p.append(h('strong', '', `Cho phép? ${permission}`), h('div', 'cp-plan-actions', '1. Có   2. Có, và không hỏi lại   3. Không, bảo Claude làm khác'));
    body.append(p);
  }
  if (slash) {
    const menu = h('div', `cc-slash${highlight === 'slash' ? ' hl' : ''}`);
    for (const [cmd, what] of slash) { const row = h('p', 'cc-slash-row'); row.append(h('code', '', cmd), document.createTextNode(` ${what}`)); menu.append(row); }
    body.append(menu);
  }
  const input = h('div', `cc-input${highlight === 'input' ? ' hl' : ''}`, slash ? '> /' : '> Nhập yêu cầu…');
  const status = h('div', `cc-mode${highlight === 'mode' ? ' hl' : ''}`, `${MODES[mode]} · Shift+Tab để đổi chế độ`);
  fig.append(top, body, input, status, h('figcaption', 'ribbon-cap', `${caption || ''}${NOTE}`));
  return fig;
}

// {file, lines: [[' ' | '+' | '-', text]], caption}
export function diffPicture({file, lines, caption}) {
  const fig = h('figure', 'diff-pic');
  fig.setAttribute('role', 'img');
  const added = lines.filter(l => l[0] === '+').length, removed = lines.filter(l => l[0] === '-').length;
  fig.setAttribute('aria-label', `Thay đổi trong tệp ${file}: thêm ${added} dòng, xóa ${removed} dòng. ${caption || ''}`);
  const head = h('div', 'diff-head');
  head.append(h('span', 'diff-file', file), h('span', 'diff-count', `+${added} −${removed}`));
  const pre = h('div', 'diff-body');
  for (const [kind, text] of lines) pre.append(h('div', `diff-line ${kind === '+' ? 'add' : kind === '-' ? 'del' : 'same'}`, `${kind === '-' ? '−' : kind} ${text}`));
  fig.append(head, pre);
  if (caption) fig.append(h('figcaption', 'ribbon-cap', caption));
  return fig;
}

// {lines: [{cmd} | {out}], caption}
export function termPicture({lines, caption}) {
  const fig = h('figure', 'term-pic');
  fig.setAttribute('role', 'img');
  fig.setAttribute('aria-label', `Cửa sổ terminal: ${lines.map(l => l.cmd || l.out).join('; ')}`);
  const body = h('div', 'term-body');
  for (const l of lines) body.append(h('div', l.cmd ? 'term-cmd' : 'term-out', l.cmd ? `$ ${l.cmd}` : l.out));
  fig.append(body);
  if (caption) fig.append(h('figcaption', 'ribbon-cap', caption));
  return fig;
}
