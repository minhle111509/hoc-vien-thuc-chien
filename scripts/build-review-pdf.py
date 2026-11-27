"""Build the teacher review kit: one fillable PDF per course in tai-lieu-giao-vien/duyet-bai/.

Usage (from the academy folder):  python scripts/build-review-pdf.py   (or npm run build:review)
Each lesson shows everything a learner sees on the website (walkthrough, lab with the answer key,
quiz with answers) followed by a review box: four criteria, Đạt / Cần sửa, and a notes field.
Fields are real PDF form fields, so teachers can tick and type in any PDF reader, or print and
write by hand. The folder is NOT copied into dist/: answer keys stay off the public site.
"""
import json
import os
import re
import subprocess
import sys
from datetime import date

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (CondPageBreak, Flowable, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate,
                                Spacer, Table, TableStyle)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib.util  # noqa: E402

_spec = importlib.util.spec_from_file_location('build_pdf', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-pdf.py'))
B = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(B)  # fonts, colours, logo and gradient helpers

ROOT = B.ROOT
OUT_DIR = os.path.join(ROOT, 'tai-lieu-giao-vien', 'duyet-bai')
S = dict(B.S)
S.update({
    'h1': ParagraphStyle('rh1', fontName='Body-Bold', fontSize=15, leading=19, textColor=B.PURPLE, spaceAfter=2),
    'meta': ParagraphStyle('rmeta', fontName='Body', fontSize=8.6, leading=11.5, textColor=B.MUTED, spaceAfter=4),
    'label': ParagraphStyle('rlabel', fontName='Body-Bold', fontSize=9.6, leading=12.5, textColor=B.PINK, spaceBefore=6, spaceAfter=2),
    'step': ParagraphStyle('rstep', fontName='Body-Bold', fontSize=9.2, leading=12, textColor=B.TEXT, spaceBefore=4),
    'p': ParagraphStyle('rp', fontName='Body', fontSize=9, leading=12.6, textColor=B.TEXT),
    'li': ParagraphStyle('rli', fontName='Body', fontSize=8.8, leading=12, textColor=B.TEXT, leftIndent=10, bulletIndent=2),
    'code': ParagraphStyle('rcode', fontName='Body', fontSize=8.2, leading=11, textColor=B.TEXT, backColor=B.SOFT,
                           borderPadding=4, leftIndent=6, spaceBefore=3, spaceAfter=3),
    'tip': ParagraphStyle('rtip', fontName='Body', fontSize=8.6, leading=11.6, textColor=B.VIOLET, leftIndent=6),
    'ans': ParagraphStyle('rans', fontName='Body', fontSize=8.6, leading=11.6, textColor=colors.HexColor('#166534')),
})
for mono in ('C:/Windows/Fonts/consola.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'):
    if os.path.exists(mono):
        from reportlab.pdfbase import pdfmetrics
        from reportlab.pdfbase.ttfonts import TTFont
        pdfmetrics.registerFont(TTFont('Mono', mono))
        S['code'].fontName = 'Mono'
        break

clean = B.clean
WHO = {'you': 'Em', 'claude': 'Claude', 'gemini': 'Gemini', 'chatgpt': 'ChatGPT', 'agent': 'Tác tử', 'ai': 'AI', 'tool': 'Công cụ'}
LAB_NAMES = B.LAB_NAMES
CRITERIA = ['Đúng kiến thức, cập nhật', 'Hợp lứa tuổi', 'Dễ hiểu với học sinh', 'An toàn, phù hợp giáo dục']
OK_LABEL = {'keep': 'Giữ', 'ask': 'Hỏi lại', 'remove': 'Bỏ'}


def pre(text):
    return clean(text).replace('\n', '<br/>').replace('  ', '&nbsp; ')


class ReviewBox(Flowable):
    """Four criteria checkboxes, Đạt / Cần sửa, and a multi-line notes field (real AcroForm fields)."""

    H = 47 * mm

    def __init__(self, lesson_id, width=180 * mm):
        super().__init__()
        self.lid = lesson_id.replace('-', '_')
        self.width = width

    def wrap(self, aw, ah):
        return self.width, self.H

    def draw(self):
        c, w, h = self.canv, self.width, self.H
        c.saveState()
        c.setFillColor(B.SOFT2)
        c.setStrokeColor(B.PINK)
        c.setLineWidth(0.8)
        c.roundRect(0, 0, w, h, 3 * mm, stroke=1, fill=1)
        c.setFillColor(B.PINK)
        c.setFont('Body-Bold', 9.5)
        c.drawString(4 * mm, h - 6 * mm, 'Ý KIẾN GIÁO VIÊN')
        form = c.acroForm
        box = 3.8 * mm
        c.setFont('Body', 8.6)
        c.setFillColor(B.TEXT)
        for k, name in enumerate(CRITERIA):
            x = 4 * mm + (k % 2) * 88 * mm
            y = h - 13 * mm - (k // 2) * 6 * mm
            ax, ay = c.absolutePosition(x, y)
            form.checkbox(name=f'{self.lid}_tieuchi{k + 1}', x=ax, y=ay, size=box, borderColor=B.PURPLE,
                          fillColor=colors.white, buttonStyle='check', tooltip=name)
            c.drawString(x + box + 2 * mm, y + 1 * mm, name)
        y = h - 26 * mm
        c.setFont('Body-Bold', 9)
        for k, (name, label) in enumerate([('dat', 'ĐẠT'), ('cansua', 'CẦN SỬA')]):
            x = 4 * mm + k * 40 * mm
            ax, ay = c.absolutePosition(x, y)
            form.checkbox(name=f'{self.lid}_{name}', x=ax, y=ay, size=box + 0.6 * mm, borderColor=B.PINK,
                          fillColor=colors.white, buttonStyle='check', tooltip=label)
            c.drawString(x + box + 2.6 * mm, y + 1.2 * mm, label)
        c.setFont('Body', 8.3)
        c.setFillColor(B.MUTED)
        c.drawString(4 * mm, y - 5 * mm, 'Nhận xét / cần sửa gì (gõ trực tiếp, hoặc in ra viết tay):')
        ax, ay = c.absolutePosition(4 * mm, 3 * mm)
        form.textfield(name=f'{self.lid}_nhanxet', x=ax, y=ay, width=w - 8 * mm, height=11 * mm,
                       fieldFlags='multiline', fontName='Helvetica', fontSize=9, borderColor=B.LINE,
                       fillColor=colors.white, textColor=B.TEXT, tooltip='Nhận xét của giáo viên')
        c.restoreState()


def walk_story(steps):
    out = []
    for n, s in enumerate(steps, 1):
        out.append(Paragraph(f'Bước {n}. {clean(s["title"])}', S['step']))
        for t in ([s['text']] if isinstance(s['text'], str) else s['text']):
            out.append(Paragraph(clean(t), S['p']))
        for line in s.get('chat') or []:
            out.append(Paragraph(f'<b>{WHO.get(line.get("who"), "AI")}:</b> {clean(line.get("text", ""))}', S['li']))
        if s.get('cc'):
            for line in s['cc'].get('lines', []):
                out.append(Paragraph(f'<b>{WHO.get(line.get("who"), "AI")}:</b> {clean(line.get("text", ""))}', S['li']))
        if s.get('term'):
            lines = [('$ ' + x['cmd']) if 'cmd' in x else x.get('out', '') for x in s['term'].get('lines', [])]
            out.append(Paragraph(pre('\n'.join(lines)), S['code']))
        for d in ([s['diff']] if isinstance(s.get('diff'), dict) else s.get('diff') or []):
            out.append(Paragraph(pre(d.get('file', '') + '\n' + '\n'.join(f'{a} {b}' for a, b in d.get('lines', []))), S['code']))
        if s.get('code'):
            out.append(Paragraph(pre(s['code']), S['code']))
        pics = []
        if s.get('screen'): pics.append(s['screen'].get('caption', 'màn hình ứng dụng'))
        if s.get('design'): pics.append(s['design'].get('caption', 'màn hình thiết kế'))
        if s.get('ribbon'): pics.append(f'thanh công cụ {s["ribbon"].get("app", "")}: {s["ribbon"].get("tab", "")} › {s["ribbon"].get("press", "")}')
        if s.get('posters'): pics.append('so sánh poster: ' + ' / '.join(p.get('label', '') for p in s['posters']))
        if s.get('sheet'): pics.append('bảng tính mini')
        if pics:
            out.append(Paragraph('<i>[Hình minh họa trên web: ' + clean('; '.join(pics)) + ']</i>', S['small']))
        if s.get('terms'):
            out.append(Paragraph('Từ mới: ' + '; '.join(f'<b>{clean(k)}</b>: {clean(v)}' for k, v in s['terms'].items()), S['li']))
        if s.get('tip'):
            out.append(Paragraph('Lưu ý: ' + clean(s['tip']), S['tip']))
    return out


def lab_story(lab):
    kind = LAB_NAMES.get(lab['type'], 'Thực hành')
    out = [Paragraph(f'Thực hành trên trang · {kind}', S['label']), Paragraph(clean(lab.get('intro') or lab.get('task') or ''), S['p'])]
    t = lab['type']
    if t == 'sort':
        rows = [[Paragraph(h, S['head']) for h in ('Mục', 'Đáp án', 'Vì sao')]]
        rows += [[Paragraph(clean(i['text']), S['cell']), Paragraph(clean(i['group']), S['cellb']), Paragraph(clean(i.get('why', '')), S['cell'])]
                 for i in lab['items']]
        out.append(B.table(rows, [80 * mm, 45 * mm, 55 * mm], header_bg=B.VIOLET))
    elif t == 'order':
        out.append(Paragraph('Thứ tự đúng:', S['ans']))
        out += [Paragraph(f'{n}. {clean(x)}', S['li']) for n, x in enumerate(lab['items'], 1)]
        if lab.get('explain'):
            out.append(Paragraph('Giải thích: ' + clean(lab['explain']), S['tip']))
    elif t == 'plan':
        if lab.get('task'):
            out.append(Paragraph('Việc: ' + clean(lab['task']), S['p']))
        rows = [[Paragraph(h, S['head']) for h in ('Dòng kế hoạch', 'Đáp án', 'Vì sao')]]
        rows += [[Paragraph(clean(st['text']), S['cell']), Paragraph(' / '.join(OK_LABEL.get(o, o) for o in st['ok']), S['cellb']),
                  Paragraph(clean(st.get('why', '')), S['cell'])] for st in lab['steps']]
        out.append(B.table(rows, [90 * mm, 25 * mm, 65 * mm], header_bg=B.VIOLET))
    elif t == 'brief':
        rows = [[Paragraph(h, S['head']) for h in ('Ô học sinh phải điền', 'Bài mẫu')]]
        rows += [[Paragraph(clean(f['label']), S['cellb']), Paragraph(clean(lab['example'].get(f['key'], '')), S['cell'])] for f in lab['fields']]
        out.append(B.table(rows, [70 * mm, 110 * mm], header_bg=B.VIOLET))
    elif t == 'terminal':
        out += [Paragraph(f'{n}. {clean(x.get("prompt", ""))} <font color="#166534">→ {clean(x.get("hint", ""))}</font>', S['li'])
                for n, x in enumerate(lab.get('tasks', []), 1)]
    elif t == 'sheet':
        out += [Paragraph(f'{n}. {clean(x.get("prompt", ""))} <font color="#166534">→ {clean(x.get("answer", ""))}</font>'
                          + (f' ({clean(x["explain"])})' if x.get('explain') else ''), S['li'])
                for n, x in enumerate(lab['sheet'].get('tasks', []), 1)]
    elif t == 'styles':
        out += [Paragraph(f'{clean(p["text"])} <font color="#166534">→ {clean(p.get("want", ""))}</font>', S['li']) for p in lab.get('paragraphs', [])]
    return out


def quiz_story(quiz):
    out = [Paragraph('Kiểm tra hiểu bài (đáp án đúng in đậm màu xanh)', S['label'])]
    for n, q in enumerate(quiz, 1):
        opts = '   '.join((f'<font color="#166534"><b>● {clean(o)} (đúng)</b></font>' if k == q['answer'] else f'○ {clean(o)}')
                           for k, o in enumerate(q['options']))
        out += [Paragraph(f'<b>Câu {n}.</b> {clean(q["q"])}', S['p']), Paragraph(opts, S['li']),
                Paragraph('Giải thích: ' + clean(q.get('why', '')), S['small'])]
    return out


def on_page_factory(title):
    def on_page(canvas, doc):
        canvas.saveState()
        B.gradient_bar(canvas, 15 * mm, A4[1] - 12 * mm, A4[0] - 30 * mm, 1.4 * mm)
        B.draw_logo(canvas, 15 * mm, 6.5 * mm, 5.5 * mm)
        canvas.setFont('Body', 8)
        canvas.setFillColor(B.MUTED)
        canvas.drawString(22.5 * mm, 8.3 * mm, f'Bộ duyệt bài · {B.EMOJI.sub("", title).strip()}')
        canvas.drawRightString(A4[0] - 15 * mm, 8.3 * mm, f'Trang {doc.page}')
        canvas.restoreState()
    return on_page


def on_cover(canvas, doc):
    canvas.saveState()
    B.draw_logo(canvas, 15 * mm, A4[1] - 40 * mm, 22 * mm)
    B.gradient_bar(canvas, 0, 0, A4[0], 5 * mm)
    canvas.restoreState()


def build_course(n, c):
    name = clean(c['name'])
    meta = c.get('meta') or {}
    story = [Spacer(1, 22 * mm), Paragraph('BỘ TÀI LIỆU DUYỆT BÀI', S['kicker'].clone('k2', alignment=0)),
             Paragraph(name, ParagraphStyle('ct', parent=S['h1'], fontSize=20, leading=25)),
             Paragraph(f'{len(c["lessons"])} bài · {clean(meta.get("level", ""))} · bản ngày {date.today().strftime("%d/%m/%Y")}', S['meta']),
             Spacer(1, 4 * mm),
             Paragraph('Kính gửi thầy cô,', S['p']), Spacer(1, 2 * mm),
             Paragraph('Tài liệu này chứa toàn bộ nội dung học sinh thấy trên website Học viện Thực Chiến '
                       '(hoc-vien-thuc-chien.netlify.app) cho môn này, kèm <b>đáp án</b> của bài thực hành và câu hỏi. '
                       'Nội dung do AI hỗ trợ biên soạn, nên rất cần thầy cô kiểm tra trước khi dùng chính thức với học sinh 10–15 tuổi.', S['p']),
             Spacer(1, 3 * mm), Paragraph('Cách duyệt', S['label'])]
    for t in ['Đọc từng bài. Cuối mỗi bài có khung <b>Ý KIẾN GIÁO VIÊN</b>.',
              'Đánh dấu các tiêu chí đạt: đúng kiến thức, hợp lứa tuổi, dễ hiểu, an toàn.',
              'Chọn <b>ĐẠT</b> hoặc <b>CẦN SỬA</b>. Nếu cần sửa, ghi rõ câu nào, sửa thành gì.',
              'Có thể bấm chọn và gõ ngay trong tệp PDF này (Adobe Acrobat Reader, Microsoft Edge, Chrome…), '
              'rồi lưu và gửi lại tệp. Hoặc in ra, viết tay, chụp ảnh gửi lại.',
              'Không cần duyệt hết một lần: mỗi bài khoảng 5–10 phút. Có thể duyệt các bài đồ án trước '
              '(bài 7, 14, 21, 28) vì chúng tổng hợp cả chặng.']:
        story.append(Paragraph(t, S['li'], bulletText='•'))
    story += [Spacer(1, 3 * mm), Paragraph('Danh sách bài', S['label'])]
    rows = [[Paragraph(h, S['head']) for h in ('#', 'Bài học', 'Chặng', 'Thời lượng')]]
    for l in c['lessons']:
        rows.append([Paragraph(l['id'].split('-')[-1], S['cell']),
                     Paragraph(clean(l['title']) + (' <font color="#be185d">[Đồ án]</font>' if l['checkpoint'] else ''), S['cellb']),
                     Paragraph(clean(re.sub(r'\s*·\s*7 nhiệm vụ$', '', l['stage'])), S['cell']), Paragraph(clean(l['minutes']), S['cell'])])
    story.append(B.table(rows, [9 * mm, 95 * mm, 46 * mm, 30 * mm]))

    for l in c['lessons']:
        g = l['guided'] or {}
        num = l['id'].split('-')[-1]
        story += [PageBreak(),
                  Paragraph(f'Bài {num}. {clean(l["title"])}' + (' [Đồ án]' if l['checkpoint'] else ''), S['h1']),
                  Paragraph(f'{clean(re.sub(r"[·].*$", "", l["stage"]))} · {clean(l["minutes"])} · mã bài {l["id"]}', S['meta']),
                  Paragraph('Học xong em làm được', S['label']), Paragraph(clean(g.get('outcome', '')), S['p']),
                  Paragraph('Hiểu nhanh (so sánh đời thường)', S['label']), Paragraph(clean(g.get('analogy', '')), S['p'])]
        if l['steps']:
            story.append(Paragraph('Các bước của bài', S['label']))
            story += [Paragraph(clean(x), S['li'], bulletText='•') for x in l['steps']]
        story.append(Paragraph('Học từng bước', S['label']))
        story += walk_story(g.get('walkthrough', []))
        if g.get('lab'):
            story += lab_story(g['lab'])
        story += quiz_story(l['quiz'])
        story += [Spacer(1, 3 * mm), CondPageBreak(ReviewBox.H + 2 * mm), ReviewBox(l['id'])]

    # Summary sheet to return quickly
    story += [PageBreak(), Paragraph('Phiếu tổng hợp', S['h1']),
              Paragraph('Nếu không tiện điền từng bài, thầy cô có thể chỉ điền phiếu này.', S['meta'])]
    rows = [[Paragraph(h, S['head']) for h in ('#', 'Bài học', 'Đạt', 'Cần sửa', 'Ghi chú ngắn')]]
    for l in c['lessons']:
        rows.append([Paragraph(l['id'].split('-')[-1], S['cell']), Paragraph(clean(l['title']), S['cell']), '', '', ''])
    t = B.table(rows, [9 * mm, 78 * mm, 13 * mm, 15 * mm, 65 * mm], zebra=None)
    t.setStyle(TableStyle([('GRID', (0, 0), (-1, -1), 0.4, B.LINE), ('ROWHEIGHT', (0, 1), (-1, -1), 8 * mm)]))
    story += [t, Spacer(1, 6 * mm), Paragraph('Người duyệt (không bắt buộc ghi tên): ............................  Môn dạy: ............................  Ngày: ....../....../......', S['p'])]

    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, f'{n:02d}-{c["id"]}.pdf')
    doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm, topMargin=17 * mm, bottomMargin=17 * mm,
                            title=f'Duyệt bài · {name}', author='Học viện Thực Chiến', subject='Bộ tài liệu duyệt bài cho giáo viên')
    doc.build(story, onFirstPage=on_cover, onLaterPages=on_page_factory(c['name']))
    return out


def main():
    data = json.loads(subprocess.run(['node', os.path.join('scripts', 'export-review.mjs')], cwd=ROOT, capture_output=True,
                                     text=True, encoding='utf-8', check=True).stdout)
    order = [cid for _, ids in B.TRACKS for cid in ids]
    data.sort(key=lambda c: order.index(c['id']) if c['id'] in order else 99)
    only = set(sys.argv[1:])
    for n, c in enumerate(data, 1):
        if only and c['id'] not in only:
            continue
        print('Đã tạo', os.path.relpath(build_course(n, c), ROOT))


if __name__ == '__main__':
    main()
