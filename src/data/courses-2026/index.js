// Courses added in November 2026. Each module holds its lessons plus the per-course data
// (framework, games, mission, scenario, quiz, rubric) that the older courses keep in separate files.
import {OFFICE} from './office.js';
import {GEMINI} from './gemini.js';
import {DESIGN} from './design.js';
import {AIBASICS} from './aibasics.js';
import {MCP} from './mcp.js';
import {COWORK} from './cowork.js';
import {AICODE} from './aicode.js';
import {AGENTDEV} from './agentdev.js';
import {AUTOMATION} from './automation.js';
import {LOCALAI} from './localai.js';
import {CLAUDEDESIGN} from './claudedesign.js';
import {WEBDEPLOY} from './webdeploy.js';
import {OFFICE_TEACH} from './office-teach.js';
import {OFFICE_GUIDED} from './office-guided.js';
import {OFFICE_GUIDED_2} from './office-guided-2.js';
import {OFFICE_GUIDED_3} from './office-guided-3.js';
Object.assign(OFFICE_GUIDED, OFFICE_GUIDED_2, OFFICE_GUIDED_3);
import {COWORK_TEACH} from './cowork-teach.js';
import {COWORK_TEACH_2} from './cowork-teach-2.js';
import {COWORK_TEACH_3} from './cowork-teach-3.js';
import {COWORK_TEACH_MEETINGS} from './cowork-teach-meetings.js';
import {balanceQuizzes} from './balance.js';
import {CLAUDE_TEACH_1} from './claude-teach-1.js';
import {CLAUDE_TEACH_2} from './claude-teach-2.js';
import {CLAUDEDESIGN_TEACH_1} from './claudedesign-teach-1.js';
import {CLAUDEDESIGN_TEACH_2} from './claudedesign-teach-2.js';
import {AICODE_TEACH_1} from './aicode-teach-1.js';
import {AICODE_TEACH_2} from './aicode-teach-2.js';
import {CLAUDE_TEACH_NEW, AGENT_TEACH} from './updates-2026-11.js';
import {AGENT_TEACH_1} from './agent-teach-1.js';
import {AGENT_TEACH_2} from './agent-teach-2.js';
import {GEMINI_TEACH_1} from './gemini-teach-1.js';
import {GEMINI_TEACH_2} from './gemini-teach-2.js';
import {CHATGPT_TEACH_1} from './chatgpt-teach-1.js';
import {CHATGPT_TEACH_2} from './chatgpt-teach-2.js';
import {AIBASICS_TEACH_1} from './aibasics-teach-1.js';
import {AIBASICS_TEACH_2} from './aibasics-teach-2.js';
import {DESIGN_TEACH_1} from './design-teach-1.js';
import {DESIGN_TEACH_2} from './design-teach-2.js';
import {WEBDEPLOY_TEACH_1} from './webdeploy-teach-1.js';
import {WEBDEPLOY_TEACH_2} from './webdeploy-teach-2.js';
import {MCP_TEACH_1} from './mcp-teach-1.js';
import {MCP_TEACH_2} from './mcp-teach-2.js';
import {AUTOMATION_TEACH_1} from './automation-teach-1.js';
import {AUTOMATION_TEACH_2} from './automation-teach-2.js';
import {AGENTDEV_TEACH_1} from './agentdev-teach-1.js';
import {AGENTDEV_TEACH_2} from './agentdev-teach-2.js';
import {LOCALAI_TEACH_1} from './localai-teach-1.js';
import {LOCALAI_TEACH_2} from './localai-teach-2.js';
import {PHOTO_TEACH_1} from './photo-teach-1.js';
import {PHOTO_TEACH_2} from './photo-teach-2.js';
// Claude basics (part 1 of the Claude learning path) — the course itself lives in courses.js.
const CLAUDE_TEACH = balanceQuizzes({...CLAUDE_TEACH_1, ...CLAUDE_TEACH_2, ...CLAUDE_TEACH_NEW});
// Whole Cowork course in the guided format (lessons 1, 3, 4 were the trial).
Object.assign(COWORK_TEACH, balanceQuizzes({...COWORK_TEACH_2, ...COWORK_TEACH_3, ...COWORK_TEACH_MEETINGS}));
// Beginner walkthrough + in-page lab (trial on 3 lessons).
for (const [n, g] of Object.entries(OFFICE_GUIDED)) OFFICE_TEACH[n].guided = g;

// Teaching layer (how-to, worked example, exercise, lesson quiz) — pilot course: office.
export const EXTRA_TEACH = {office: OFFICE_TEACH, cowork: COWORK_TEACH, claude: CLAUDE_TEACH, claudedesign: balanceQuizzes({...CLAUDEDESIGN_TEACH_1, ...CLAUDEDESIGN_TEACH_2}), aicode: balanceQuizzes({...AICODE_TEACH_1, ...AICODE_TEACH_2}), agent: balanceQuizzes({...AGENT_TEACH_1, ...AGENT_TEACH_2, ...AGENT_TEACH}), gemini: balanceQuizzes({...GEMINI_TEACH_1, ...GEMINI_TEACH_2}), chatgpt: balanceQuizzes({...CHATGPT_TEACH_1, ...CHATGPT_TEACH_2}), aibasics: balanceQuizzes({...AIBASICS_TEACH_1, ...AIBASICS_TEACH_2}), design: balanceQuizzes({...DESIGN_TEACH_1, ...DESIGN_TEACH_2}), webdeploy: balanceQuizzes({...WEBDEPLOY_TEACH_1, ...WEBDEPLOY_TEACH_2}), mcp: balanceQuizzes({...MCP_TEACH_1, ...MCP_TEACH_2}), automation: balanceQuizzes({...AUTOMATION_TEACH_1, ...AUTOMATION_TEACH_2}), agentdev: balanceQuizzes({...AGENTDEV_TEACH_1, ...AGENTDEV_TEACH_2}), localai: balanceQuizzes({...LOCALAI_TEACH_1, ...LOCALAI_TEACH_2}), photo: balanceQuizzes({...PHOTO_TEACH_1, ...PHOTO_TEACH_2})};

// AI track order: foundations → connections (MCP) → agents at work (Cowork) → coding agents → building agents.
export const EXTRA = [OFFICE, GEMINI, DESIGN, AIBASICS, MCP, COWORK, AUTOMATION, CLAUDEDESIGN, AICODE, WEBDEPLOY, AGENTDEV, LOCALAI];
export const EXTRA_IDS = EXTRA.map(c => c.id);
const byId = key => Object.fromEntries(EXTRA.map(c => [c.id, c[key]]));

const lower = s => (/^[A-ZĐ]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
// Same lesson shape as courses.js so every existing screen and test keeps working.
function lessonObject(course, [title, , situation, task], i) {
  const n = i + 1;
  return {
    id: `${course.id}-${n}`,
    title,
    stage: course.stages[Math.floor(i / 7)],
    description: situation,
    prompt: task,
    objective: `Sau bài này, học viên giải thích và áp dụng được: ${lower(title)}.`,
    warmup: `Tình huống: ${situation} Em sẽ hỏi gì trước khi làm?`,
    practice: task,
    evidence: `Một minh chứng cụ thể về “${title}”: tệp sản phẩm, ảnh chụp màn hình hoặc bản giải thích có tiêu chí.`,
    verification: 'Đối chiếu với mục tiêu và tiêu chí, tìm ít nhất một lỗi hoặc giới hạn và đề xuất sửa.',
    transfer: `Nêu một tình huống mới ở trường hoặc ở nhà mà em có thể vận dụng “${lower(title)}”.`,
    duration: EXTRA_TEACH[course.id]?.[n]?.minutes || '15–25 phút',
    checkpoint: n % 7 === 0,
  };
}

export const EXTRA_COURSES = EXTRA.map(c => ({
  id: c.id,
  name: c.name,
  description: `${c.rows.length} nhiệm vụ · 3 chặng · trò chơi tình huống · thực hành có kiểm chứng · học ngoại tuyến.`,
  lessons: c.rows.map((row, i) => lessonObject(c, row, i)),
}));

export const EXTRA_CASES = Object.fromEntries(EXTRA.flatMap(c => c.rows.map(([, concept, situation, task, misconception], i) =>
  [`${c.id}-${i + 1}`, {concept, situation, task, misconception, ...(EXTRA_TEACH[c.id]?.[i + 1] ? {teach: EXTRA_TEACH[c.id][i + 1]} : {})}])));

export const EXTRA_FRAMEWORKS = byId('framework');
export const EXTRA_GAMES = byId('games');
export const EXTRA_MISSIONS = byId('mission');
export const EXTRA_SCENARIOS = byId('scenario');
export const EXTRA_QUIZ = byId('quiz');
export const EXTRA_RUBRIC = byId('rubric');
