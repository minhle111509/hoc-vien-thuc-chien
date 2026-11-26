"""Build the downloadable curriculum PDF (tai-lieu/chuong-trinh-hoc-vien-thuc-chien.pdf).

Usage (from the academy folder):  python scripts/build-pdf.py   (or npm run build:pdf)
Needs: Node.js 22+, Python 3 with reportlab, and a Unicode TTF font with Vietnamese
(Segoe UI / Arial on Windows, DejaVu Sans on Linux).

Content comes from the website data (scripts/export-catalog.mjs): every lesson's guided
outcome, duration and in-page lab, plus each course's level and outcome from the home page.
"""
import json
import os
import re
import subprocess
import sys
from datetime import date

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (CondPageBreak, Flowable, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate,
                                Spacer, Table, TableStyle)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'tai-lieu')
OUT = os.path.join(OUT_DIR, 'chuong-trinh-hoc-vien-thuc-chien.pdf')

FONT_CANDIDATES = [
    ('C:/Windows/Fonts/segoeui.ttf', 'C:/Windows/Fonts/segoeuib.ttf'),
    ('C:/Windows/Fonts/arial.ttf', 'C:/Windows/Fonts/arialbd.ttf'),
    ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'),
]
for regular, bold in FONT_CANDIDATES:
    if os.path.exists(regular) and os.path.exists(bold):
        pdfmetrics.registerFont(TTFont('Body', regular))
        pdfmetrics.registerFont(TTFont('Body-Bold', bold))
        pdfmetrics.registerFontFamily('Body', normal='Body', bold='Body-Bold', italic='Body', boldItalic='Body-Bold')
        break
else:
    sys.exit('Không tìm thấy phông chữ hỗ trợ tiếng Việt.')

# Brand colours (same as src/ui/logo.svg and the home page).
PURPLE = colors.HexColor('#4c1d95')
PINK = colors.HexColor('#be185d')
AMBER = colors.HexColor('#f59e0b')
VIOLET = colors.HexColor('#6d28d9')
SOFT = colors.HexColor('#f5f3ff')
SOFT2 = colors.HexColor('#fdf2f8')
LINE = colors.HexColor('#e4dcf0')
TEXT = colors.HexColor('#1f1b2e')
MUTED = colors.HexColor('#5b5570')

S = {
    'title': ParagraphStyle('title', fontName='Body-Bold', fontSize=30, leading=36, textColor=PURPLE, alignment=TA_CENTER),
    'kicker': ParagraphStyle('kicker', fontName='Body-Bold', fontSize=11, leading=14, textColor=MUTED, alignment=TA_CENTER),
    'subtitle': ParagraphStyle('subtitle', fontName='Body', fontSize=13, leading=18, textColor=MUTED, alignment=TA_CENTER),
    'h1': ParagraphStyle('h1', fontName='Body-Bold', fontSize=18, leading=23, textColor=colors.white),
    'h1dark': ParagraphStyle('h1dark', fontName='Body-Bold', fontSize=17, leading=22, textColor=PURPLE, spaceAfter=6),
    'h2': ParagraphStyle('h2', fontName='Body-Bold', fontSize=12.5, leading=16, textColor=PINK, spaceBefore=10, spaceAfter=4),
    'lead': ParagraphStyle('lead', fontName='Body', fontSize=10.5, leading=14.5, textColor=colors.white),
    'body': ParagraphStyle('body', fontName='Body', fontSize=9.8, leading=14, textColor=TEXT),
    'small': ParagraphStyle('small', fontName='Body', fontSize=8.5, leading=11.5, textColor=MUTED),
    'cell': ParagraphStyle('cell', fontName='Body', fontSize=8.6, leading=11.4, textColor=TEXT),
    'cellb': ParagraphStyle('cellb', fontName='Body-Bold', fontSize=8.9, leading=11.6, textColor=TEXT),
    'head': ParagraphStyle('head', fontName='Body-Bold', fontSize=8.8, leading=11, textColor=colors.white),
    'note': ParagraphStyle('note', fontName='Body', fontSize=8.6, leading=11.8, textColor=VIOLET),
}

EMOJI = re.compile('[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200d]')
LAB_NAMES = {'sort': 'Phân loại', 'order': 'Xếp thứ tự', 'plan': 'Duyệt kế hoạch', 'brief': 'Viết yêu cầu',
             'sheet': 'Bảng tính mini', 'styles': 'Word mini', 'terminal': 'Gõ lệnh mô phỏng'}


def clean(text):
    text = EMOJI.sub('', str(text)).strip()
    return text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


# Learning paths shown on the overview page; the first is one subject made of 4 courses.
TRACKS = [
    ('Lộ trình Claude (một môn, 4 phần)', ['claude', 'cowork', 'claudedesign', 'aicode']),
    ('Nền tảng AI và các trợ lý AI', ['aibasics', 'chatgpt', 'gemini', 'agent']),
    ('Kỹ năng số và sáng tạo', ['office', 'photo', 'design', 'webdeploy']),
    ('Nâng cao: kết nối, tự động hóa, tự xây AI', ['mcp', 'automation', 'agentdev', 'localai']),
]


def load_catalog():
    node = subprocess.run(['node', os.path.join('scripts', 'export-catalog.mjs')], cwd=ROOT,
                          capture_output=True, text=True, encoding='utf-8', check=True)
    return json.loads(node.stdout)


def draw_logo(c, x, y, size):
    """The TC logo from src/ui/logo.svg, drawn with reportlab shapes (64-unit grid, y up)."""
    k = size / 64
    c.saveState()
    p = c.beginPath()
    p.roundRect(x, y, size, size, 16 * k)
    c.clipPath(p, stroke=0, fill=0)
    c.linearGradient(x, y + size, x + size, y, (PURPLE, PINK, AMBER), (0, .55, 1), extend=True)
    c.restoreState()
    c.saveState()
    c.setFillColor(colors.white)
    t = c.beginPath()  # T: bar 9..30 x 19..26, stem 16..23 x 26..49 (svg y down)
    for i, (px, py) in enumerate([(9, 19), (30, 19), (30, 26), (23, 26), (23, 49), (16, 49), (16, 26), (9, 26)]):
        (t.moveTo if i == 0 else t.lineTo)(x + px * k, y + size - py * k)
    t.close()
    c.drawPath(t, stroke=0, fill=1)
    c.setStrokeColor(colors.white)
    c.setLineWidth(7 * k)
    c.setLineCap(1)
    # C: circle centre (45.3, 34.25), r 11, opening on the right (about ±38°).
    c.arc(x + (45.3 - 11) * k, y + size - (34.25 + 11) * k, x + (45.3 + 11) * k, y + size - (34.25 - 11) * k, 38, 284)
    c.setFillColor(colors.HexColor('#fde68a'))
    s = c.beginPath()
    for i, (px, py) in enumerate([(54, 4), (55.9, 9.1), (61, 11), (55.9, 12.9), (54, 18), (52.1, 12.9), (47, 11), (52.1, 9.1)]):
        (s.moveTo if i == 0 else s.lineTo)(x + px * k, y + size - py * k)
    s.close()
    c.drawPath(s, stroke=0, fill=1)
    c.restoreState()


def gradient_bar(c, x, y, w, h):
    c.saveState()
    p = c.beginPath()
    p.rect(x, y, w, h)
    c.clipPath(p, stroke=0, fill=0)
    c.linearGradient(x, y, x + w, y, (PURPLE, PINK, AMBER), (0, .55, 1), extend=True)
    c.restoreState()


def on_cover(canvas, doc):
    canvas.saveState()
    size = 46 * mm
    draw_logo(canvas, (A4[0] - size) / 2, A4[1] - 92 * mm, size)
    gradient_bar(canvas, 0, 0, A4[0], 6 * mm)
    canvas.restoreState()


def on_page(canvas, doc):
    canvas.saveState()
    gradient_bar(canvas, 15 * mm, A4[1] - 12 * mm, A4[0] - 30 * mm, 1.4 * mm)
    draw_logo(canvas, 15 * mm, 6.5 * mm, 5.5 * mm)
    canvas.setFont('Body', 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(22.5 * mm, 8.3 * mm, 'Học viện Thực Chiến · Chương trình học')
    canvas.drawRightString(A4[0] - 15 * mm, 8.3 * mm, f'Trang {doc.page}')
    canvas.restoreState()


class Banner(Flowable):
    """Course title band filled with the course's own two-colour gradient."""

    def __init__(self, title, lead, grad, width=180 * mm):
        super().__init__()
        self.grad = [colors.HexColor(g) for g in grad]
        self.width = width
        self.title = Paragraph(title, S['h1'])
        self.lead = Paragraph(lead, S['lead'])

    def wrap(self, aw, ah):
        inner = self.width - 16 * mm
        self.th = self.title.wrap(inner, ah)[1]
        self.lh = self.lead.wrap(inner, ah)[1]
        self.height = self.th + self.lh + 14 * mm
        return self.width, self.height

    def draw(self):
        c = self.canv
        c.saveState()
        p = c.beginPath()
        p.roundRect(0, 0, self.width, self.height, 5 * mm)
        c.clipPath(p, stroke=0, fill=0)
        c.linearGradient(0, self.height, self.width, 0, tuple(self.grad), (0, 1), extend=True)
        c.restoreState()
        self.title.drawOn(c, 8 * mm, self.height - 6 * mm - self.th)
        self.lead.drawOn(c, 8 * mm, 6 * mm)


def table(rows, widths, header_bg=PURPLE, zebra=SOFT):
    t = Table(rows, colWidths=widths, repeatRows=1)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), header_bg),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LINEBELOW', (0, 0), (-1, -1), 0.4, LINE),
        ('BOX', (0, 0), (-1, -1), 0.4, LINE),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 5),
        ('RIGHTPADDING', (0, 0), (-1, -1), 5),
    ]
    if zebra:
        style += [('BACKGROUND', (0, i), (-1, i), zebra) for i in range(2, len(rows), 2)]
    t.setStyle(TableStyle(style))
    return t


def meta_for(meta, cid):
    if cid in TRACKS[0][1]:
        return meta.get('claude-path', {})
    return meta.get(cid, {})


def build():
    catalog = load_catalog()
    courses, meta = catalog['courses'], catalog['meta']
    by_id = {c['id']: c for c in courses}
    total = sum(len(c['lessons']) for c in courses)
    subjects = len(courses) - len(TRACKS[0][1]) + 1
    story = []

    # Cover
    story += [Spacer(1, 80 * mm), Paragraph('HỌC VIỆN', S['kicker']), Spacer(1, 2 * mm),
              Paragraph('Thực Chiến', S['title']), Spacer(1, 5 * mm),
              Paragraph('Học AI bằng cách làm thật · dành cho học sinh 10–15 tuổi', S['subtitle']), Spacer(1, 3 * mm),
              Paragraph(f'{subjects} môn học · {total} bài · cập nhật {date.today().strftime("%d/%m/%Y")}', S['subtitle']),
              Spacer(1, 16 * mm)]
    steps = [[Paragraph(h, S['head']) for h in ('1. Tìm hiểu', '2. Thực hành', '3. Kiểm tra hiểu bài', '4. Nộp sản phẩm')],
             [Paragraph(t, S['cell']) for t in (
                 'Học từng bước, mỗi bước một ý, có so sánh với đời thường và giải thích từ mới.',
                 'Làm bài thực hành ngay trên trang: phân loại, xếp thứ tự, duyệt kế hoạch, gõ lệnh mô phỏng…',
                 '3 câu hỏi riêng của bài, có giải thích vì sao đúng, sai.',
                 'Làm sản phẩm thật theo tình huống, tự kiểm tra bằng tiêu chí, lưu vào hồ sơ sản phẩm.')]]
    story += [Paragraph('Mỗi bài học có 4 bước', S['h2']), table(steps, [45 * mm] * 4, zebra=None)]
    story += [Spacer(1, 10 * mm), Paragraph(
        f'Ghi chú: tính năng của Claude, ChatGPT, Gemini, Microsoft 365 và các công cụ khác được tra cứu từ trang chính thức '
        f'tháng {catalog["toolsChecked"]}; tính năng thay đổi theo gói dịch vụ, độ tuổi và khu vực. Mỗi dịch vụ AI có giới hạn '
        f'tuổi riêng; học sinh dùng dưới sự hướng dẫn của thầy cô và phụ huynh. Nội dung do AI hỗ trợ biên soạn, cần giáo viên '
        f'chuyên môn thẩm định trước khi dùng chính thức.', S['note'])]

    # Overview
    story += [PageBreak(), Paragraph('Tổng quan chương trình', S['h1dark']), Paragraph(
        'Mỗi môn có 28 bài chia 4 chặng, mỗi chặng kết thúc bằng một đồ án. Học viên học trên website, '
        'không cần tài khoản; tiến độ lưu trên thiết bị của mình và có thể sao lưu ra tệp.', S['body'])]
    for track_name, ids in TRACKS:
        story.append(Paragraph(track_name, S['h2']))
        rows = [[Paragraph(h, S['head']) for h in ('Môn / phần', 'Học xong em làm được', 'Mức độ')]]
        for cid in ids:
            c = by_id.get(cid)
            if not c:
                continue
            m = meta_for(meta, cid)
            outcome = m.get('outcome', '') if cid not in TRACKS[0][1] or cid == 'claude' else ''
            rows.append([Paragraph(clean(c['name']), S['cellb']), Paragraph(clean(outcome) or '↑ cùng lộ trình', S['cell']),
                         Paragraph(clean(m.get('level', '')), S['cell'])])
        story.append(table(rows, [70 * mm, 80 * mm, 30 * mm]))


    # One section per course
    order = [cid for _, ids in TRACKS for cid in ids] + [c['id'] for c in courses]
    seen = set()
    for cid in order:
        if cid in seen or cid not in by_id:
            continue
        seen.add(cid)
        c = by_id[cid]
        m = meta_for(meta, cid)
        lead = f'Học xong em làm được: {clean(m.get("outcome", ""))}'
        if m.get('level'):
            lead += f'  ·  Mức độ: {clean(m["level"])}'
        story += [PageBreak(), Banner(clean(c['name']), lead, m.get('grad', ['#4c1d95', '#be185d'])), Spacer(1, 4 * mm)]
        info = [
            [Paragraph('Dụng cụ', S['cellb']), Paragraph(clean(c['materials']), S['cell'])],
            [Paragraph('Tiêu chí sản phẩm', S['cellb']), Paragraph(' · '.join(clean(q) for q in c['quality']), S['cell'])],
            [Paragraph('An toàn', S['cellb']), Paragraph(clean(c['safety']), S['cell'])],
        ]
        t = Table(info, colWidths=[32 * mm, 148 * mm])
        t.setStyle(TableStyle([('BACKGROUND', (0, 0), (0, -1), SOFT2), ('BOX', (0, 0), (-1, -1), 0.4, LINE),
                               ('LINEBELOW', (0, 0), (-1, -1), 0.4, LINE), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                               ('TOPPADDING', (0, 0), (-1, -1), 3.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5)]))
        story += [t, Spacer(1, 2 * mm)]

        stage_names = []
        for l in c['lessons']:
            if l['stage'] not in stage_names:
                stage_names.append(l['stage'])
        for stage in stage_names:
            rows = [[Paragraph(h, S['head']) for h in ('#', 'Bài học', 'Học xong em làm được · Thực hành trên trang')]]
            for l in c['lessons']:
                if l['stage'] != stage:
                    continue
                num = l['id'].split('-')[-1]
                title = clean(l['title'])
                title += f'<br/><font color="#5b5570" size="7.8">{clean(l["minutes"])}</font>'
                if l['checkpoint']:
                    title += ' <font color="#be185d">[Đồ án]</font>'
                body = clean(l['outcome'] or l['task'])
                if l['labType']:
                    body += (f'<br/><font color="#6d28d9"><b>{LAB_NAMES.get(l["labType"], "Thực hành")}:</b> '
                             f'{clean(l["labIntro"])}</font>')
                rows.append([Paragraph(num, S['cell']), Paragraph(title, S['cellb']), Paragraph(body, S['cell'])])
            story += [CondPageBreak(40 * mm), KeepTogether([Paragraph(clean(stage), S['h2'])]),
                      table(rows, [9 * mm, 55 * mm, 116 * mm], header_bg=PINK, zebra=SOFT2)]
        story.append(Paragraph('[Đồ án] = đồ án cuối chặng, tổng hợp kỹ năng của 7 bài.', S['small']))

    os.makedirs(OUT_DIR, exist_ok=True)
    doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm, topMargin=17 * mm,
                            bottomMargin=17 * mm, title='Chương trình Học viện Thực Chiến',
                            author='Học viện Thực Chiến', subject='Chương trình học AI và kỹ năng số cho học sinh 10–15 tuổi')
    doc.build(story, onFirstPage=on_cover, onLaterPages=on_page)
    print(f'Đã tạo {OUT}')


if __name__ == '__main__':
    build()
