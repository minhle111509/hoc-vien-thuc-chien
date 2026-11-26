// Guided Claude Code lessons 15–28 (part 4 of the Claude learning path). Beginner format.
// Facts: Claude Code, VS Code / GitHub Copilot, Cursor, GitHub Pages and Vercel docs, November 2026.

import {TERMINAL_LABS} from './aicode-terminal.js';

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const AICODE_TEACH_2 = {
  15: {
    minutes: '30–40 phút',
    steps: ['Mở Copilot Chat để hỏi về một tệp.', 'Dùng chế độ Agent cho việc nhiều tệp.', 'Đọc từng thay đổi trước khi bấm Keep.', 'Ghi quy ước trong copilot-instructions.md.'],
    guided: {
      outcome: 'Dùng GitHub Copilot trong VS Code ở cả hai cách (chat hỏi đáp và Agent tự sửa) và kiểm soát được thay đổi.',
      analogy: 'Copilot Chat như hỏi bạn ngồi cạnh; chế độ Agent như nhờ bạn ấy cầm bàn phím sửa giúp. Bạn sửa xong, em vẫn phải đọc lại trước khi nộp.',
      walkthrough: [
        {title: 'VS Code và Copilot', text: ['VS Code là trình soạn thảo miễn phí. GitHub Copilot gắn vào VS Code: gợi ý khi gõ, khung chat, và chế độ Agent. Học sinh, sinh viên được xác minh qua GitHub Education có thể dùng Copilot miễn phí.'], terms: {'Trình soạn thảo (editor)': 'phần mềm để mở và sửa tệp code'}},
        {title: 'Chat: giải thích một tệp', text: ['Mở khung chat, chọn tệp, hỏi “Giải thích tệp này cho người mới”. Không có tệp nào bị sửa.']},
        {title: 'Agent: tự sửa nhiều tệp', text: ['Chọn chế độ Agent trong khung chat. Agent tự sửa tệp, chạy lệnh (hỏi xác nhận trước). Mỗi thay đổi có nút Keep (giữ) hoặc Undo (bỏ).'], diff: {file: 'src/danh-sach.js', lines: [['-', 'const ds = docSach();'], ['+', 'const ds = docSach().sort((a, b) => a.ten.localeCompare(b.ten));']], caption: 'Thay đổi của Agent hiện dạng diff, kèm nút Keep / Undo.'}, tip: 'Bấm Keep cho mọi thay đổi mà không đọc giống ký vào văn bản không đọc.'},
        {title: 'Ghi quy ước cho Copilot', text: ['Tệp .github/copilot-instructions.md (hoặc AGENTS.md) ghi quy ước dự án, giống CLAUDE.md. Cấu hình MCP để trong .vscode/mcp.json.']},
      ],
      lab: {type: 'sort', intro: 'Việc nào dùng Copilot Chat (hỏi), việc nào dùng chế độ Agent (tự sửa)?', groups: ['Chat (chỉ hỏi)', 'Agent (tự sửa tệp)'],
        items: [
          {text: 'Hỏi tệp store.js lưu dữ liệu thế nào.', group: 'Chat (chỉ hỏi)', why: 'Chỉ cần hiểu.'},
          {text: 'Thêm sắp xếp sách theo tên ở 2 tệp và chạy kiểm thử.', group: 'Agent (tự sửa tệp)', why: 'Sửa nhiều tệp, chạy lệnh.'},
          {text: 'Hỏi vì sao kiểm thử báo lỗi ở dòng 14.', group: 'Chat (chỉ hỏi)', why: 'Cần giải thích trước.'},
          {text: 'Đổi tên hàm docSach thành layDanhSach ở mọi tệp.', group: 'Agent (tự sửa tệp)', why: 'Sửa hàng loạt.'},
          {text: 'So sánh hai cách viết vòng lặp, cách nào dễ hiểu hơn.', group: 'Chat (chỉ hỏi)', why: 'Câu hỏi, không sửa.'},
        ]},
    },
    quiz: [
      q('Trong VS Code, chế độ nào của Copilot tự sửa nhiều tệp?', ['Agent', 'Chỉ gợi ý', 'Không có'], 0, 'Agent sửa tệp, chạy lệnh có xác nhận.'),
      q('Nút Keep trên thay đổi của Agent nghĩa là?', ['Giữ thay đổi đó', 'Xóa tệp', 'Đẩy lên mạng'], 0, 'Đọc kỹ trước khi Keep.'),
      q('Quy ước dự án cho Copilot ghi ở?', ['.github/copilot-instructions.md hoặc AGENTS.md', '.env', 'package-lock.json'], 0, 'Giống CLAUDE.md.'),
    ],
  },
  16: {
    minutes: '30–40 phút',
    steps: ['Biết Cursor dựa trên VS Code.', 'Dùng Agent và Tab của Cursor.', 'Viết quy ước chung trong AGENTS.md.', 'Vẫn review vì Rules không bắt buộc 100%.'],
    guided: {
      outcome: 'Dùng Cursor và viết một bộ quy ước chung để Cursor, VS Code và Claude Code cùng đọc.',
      analogy: 'AGENTS.md giống bảng nội quy chung của cả dãy phòng: dù em dùng phòng nào (Cursor, VS Code hay Claude Code), nội quy vẫn là một. Không phải dán ba bản khác nhau.',
      walkthrough: [
        {title: 'Cursor là gì?', text: ['Cursor là trình soạn thảo dựa trên VS Code, có sẵn AI: Tab gợi ý khi gõ, Agent sửa nhiều tệp, Cloud Agents chạy việc trên máy chủ.'], terms: {'Rules': 'quy ước cho AI trong Cursor, đặt ở .cursor/rules'}},
        {title: 'Một nhóm, nhiều công cụ', text: ['Hai bạn dùng Cursor, hai bạn dùng VS Code. Viết quy ước một lần trong AGENTS.md ở thư mục gốc: Cursor, Copilot và nhiều công cụ khác đều đọc. Claude Code đọc CLAUDE.md; có thể ghi trong CLAUDE.md một dòng @AGENTS.md để nó đọc luôn tệp chung.'], diff: {file: 'AGENTS.md', lines: [['+', '# Quy ước dự án CLB Sách'], ['+', '- Kiểm thử: pnpm test (phải qua trước khi báo xong)'], ['+', '- Chữ hiển thị tiếng Việt có dấu'], ['+', '- Không thêm thư viện khi chưa hỏi nhóm']]}},
        {title: 'Quy ước không phải luật thép', text: ['AI có thể bỏ qua quy ước, nhất là khi yêu cầu mâu thuẫn. Vẫn cần đọc diff và chạy kiểm thử để phát hiện chỗ AI làm sai quy ước.'], tip: 'Thử cùng một yêu cầu trên 2 công cụ và so sánh: công cụ nào tuân quy ước tốt hơn với dự án của em.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi quy ước nên để ở đâu?', groups: ['AGENTS.md (dùng chung mọi công cụ)', 'Chỉ cấu hình riêng của một công cụ'],
        items: [
          {text: 'Lệnh kiểm thử của dự án.', group: 'AGENTS.md (dùng chung mọi công cụ)', why: 'Ai cũng cần.'},
          {text: 'Phím tắt riêng em thích trong Cursor.', group: 'Chỉ cấu hình riêng của một công cụ', why: 'Sở thích cá nhân của một công cụ.'},
          {text: 'Chữ hiển thị bằng tiếng Việt có dấu.', group: 'AGENTS.md (dùng chung mọi công cụ)', why: 'Quy ước cả dự án.'},
          {text: 'Giao diện tối hay sáng của VS Code.', group: 'Chỉ cấu hình riêng của một công cụ', why: 'Không liên quan code.'},
          {text: 'Không commit tệp .env.', group: 'AGENTS.md (dùng chung mọi công cụ)', why: 'Quy tắc an toàn chung.'},
        ]},
    },
    quiz: [
      q('Cursor dựa trên trình soạn thảo nào?', ['VS Code', 'Word', 'Excel'], 0, 'Nên giao diện rất giống VS Code.'),
      q('Nhóm dùng nhiều công cụ AI nên ghi quy ước chung ở?', ['AGENTS.md', 'Mỗi người nhớ trong đầu', 'Tin nhắn nhóm'], 0, 'Nhiều công cụ cùng đọc.'),
      q('Đã có Rules thì còn cần review không?', ['Có, AI vẫn có thể bỏ qua quy ước', 'Không cần', 'Chỉ review ngày lẻ'], 0, 'Rules không bắt buộc 100%.'),
    ],
  },
  17: {
    minutes: '40–60 phút',
    steps: ['Chọn 3 việc giống nhau để thử.', 'Đặt tiêu chí chấm trước.', 'Chạy trên 2–3 công cụ được phép.', 'Ghi giới hạn của phép so sánh.'],
    guided: {
      outcome: 'So sánh công bằng Claude Code, Copilot và Cursor bằng cùng việc, cùng tiêu chí, và biết kết quả chỉ đúng trong phạm vi đã thử.',
      analogy: 'Giống thử 3 quán phở: muốn so công bằng thì gọi cùng một món, cùng giờ, chấm cùng tiêu chí (nước dùng, giá, thời gian chờ). Ăn một lần thì chưa đủ để kết luận quán nào ngon nhất mãi mãi.',
      walkthrough: [
        {title: 'Khác nhau ở đâu?', text: ['Claude Code: mạnh trong terminal và ứng dụng, chạy được cả trên web. Copilot: gắn chặt VS Code và GitHub. Cursor: trình soạn thảo có AI sẵn. Khác nhau ở giao diện, cách hỏi quyền, giá, mô hình hỗ trợ.']},
        {title: 'Cùng việc, cùng tiêu chí', text: ['3 việc: giải thích một tệp, sửa một lỗi có kiểm thử, thêm một tính năng nhỏ. Tiêu chí: đúng không, số tệp bị đổi, thời gian, có tuân quy ước không, em có hiểu kết quả không.'], code: 'Việc 2 – Sửa lỗi có kiểm thử\nClaude Code: đúng · đổi 1 tệp · 4 phút · tuân quy ước\nCopilot Agent: đúng · đổi 3 tệp · 3 phút · thêm thư viện không cần\nGhi chú: thử 1 lần, mô hình mặc định, ngày 20/11.'},
        {title: 'Giới hạn của phép thử', text: ['Kết quả phụ thuộc yêu cầu, mô hình, phiên bản và ngày thử. Một lần thử không đủ kết luận chung. Hãy chọn theo việc, nhóm và chính sách của trường.'], tip: 'Chỉ dùng công cụ trường hoặc giáo viên cho phép.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào giúp so sánh công bằng, cách nào không?', groups: ['So sánh công bằng', 'Không công bằng'],
        items: [
          {text: 'Giao cùng một yêu cầu cho cả 3 công cụ.', group: 'So sánh công bằng', why: 'Cùng đầu vào.'},
          {text: 'Công cụ A được yêu cầu chi tiết, công cụ B chỉ một câu ngắn.', group: 'Không công bằng', why: 'Đầu vào khác nhau.'},
          {text: 'Đặt tiêu chí chấm trước khi thử.', group: 'So sánh công bằng', why: 'Không bị kết quả dẫn dắt.'},
          {text: 'Kết luận “công cụ X mạnh nhất” sau một lần thử.', group: 'Không công bằng', why: 'Một lần thử không đủ.'},
          {text: 'Ghi rõ mô hình, phiên bản, ngày thử.', group: 'So sánh công bằng', why: 'Người khác hiểu giới hạn.'},
        ]},
    },
    quiz: [
      q('So sánh công cụ AI công bằng cần?', ['Cùng việc, cùng tiêu chí đặt trước', 'Thử mỗi công cụ một việc khác', 'Hỏi bạn bè thích cái nào'], 0, 'Cùng đầu vào mới so được.'),
      q('Một lần thử cho kết quả tốt nghĩa là?', ['Chỉ đúng với việc và phiên bản đã thử', 'Công cụ đó luôn tốt nhất', 'Không cần thử thêm'], 0, 'Kết quả có giới hạn.'),
      q('Chọn công cụ cho dự án cuối kỳ dựa vào?', ['Việc cần làm, nhóm, chính sách trường', 'Trào lưu trên mạng', 'Công cụ đắt nhất'], 0, 'Chọn theo việc.'),
    ],
  },
  18: {
    minutes: '30–40 phút',
    steps: ['Tái hiện lỗi.', 'Đọc thông báo lỗi và khoanh vùng.', 'Đưa AI đủ ngữ cảnh, xin giả thuyết trước.', 'Viết kiểm thử bắt lỗi rồi mới sửa.'],
    guided: {
      outcome: 'Gỡ lỗi cùng AI theo 5 bước để sửa đúng nguyên nhân, không chỉ che triệu chứng.',
      analogy: 'Giống đi khám bệnh: bác sĩ hỏi triệu chứng, khám, đoán nguyên nhân rồi mới kê thuốc. Chỉ uống thuốc hạ sốt thì hết sốt nhưng bệnh vẫn còn.',
      walkthrough: [
        {title: 'Bước 1–2: tái hiện và đọc lỗi', text: ['Làm lại đúng các bước gây lỗi: mở trang, bấm Lưu khi chưa nhập tên. Đọc thông báo: lỗi gì, ở tệp nào, dòng nào.'], term: {lines: [{out: 'TypeError: Cannot read properties of undefined (reading \'trim\')\n    at luuSach (src/form-sach.js:14)'}], caption: 'Lỗi ở dòng 14 tệp form-sach.js: một giá trị đang là undefined (chưa có).'}, terms: {'undefined': 'giá trị “chưa có gì”', 'Tái hiện lỗi': 'làm lại đúng các bước để lỗi xuất hiện lần nữa'}},
        {title: 'Bước 3: đưa AI đủ ngữ cảnh', text: ['Đưa: thông báo lỗi, các bước tái hiện, tệp liên quan. Xin giả thuyết trước, chưa sửa.'], cc: {highlight: 'answer', mode: 'plan', lines: [{who: 'you', text: 'Bấm Lưu khi ô tên trống thì lỗi dưới. Tệp src/form-sach.js. Đưa giả thuyết trước, chưa sửa.'}, {who: 'claude', text: 'Giả thuyết: dòng 14 gọi sach.ten.trim() nhưng khi ô trống thì sach.ten là undefined. Nên kiểm tra rỗng trước khi lưu.'}]}},
        {title: 'Bước 4–5: kiểm thử bắt lỗi, rồi sửa', text: ['Viết kiểm thử “lưu khi tên trống thì báo cần nhập tên” — chạy thấy chưa đạt. Sửa code. Chạy lại thấy đạt: đó là bằng chứng lỗi đã hết.'], diff: {file: 'src/form-sach.js', lines: [['+', "  if (!sach.ten) return baoLoi('Hãy nhập tên sách');"], [' ', '  const ten = sach.ten.trim();']]}, tip: 'Dán lỗi và nói “sửa đi” thường cho bản vá che triệu chứng, không sửa nguyên nhân.'},
      ],
      lab: TERMINAL_LABS[18],
    },
    quiz: [
      q('Bước đầu tiên khi gỡ lỗi?', ['Tái hiện lỗi', 'Xóa tệp', 'Cài thêm thư viện'], 0, 'Phải thấy lỗi lặp lại được.'),
      q('Vì sao xin AI giả thuyết trước khi sửa?', ['Để hiểu nguyên nhân, tránh vá che triệu chứng', 'Cho nhanh', 'Không cần'], 0, 'Sửa đúng gốc.'),
      q('Bằng chứng lỗi đã hết là?', ['Kiểm thử bắt lỗi chuyển từ chưa đạt sang đạt', 'AI nói đã sửa', 'Trang không đỏ nữa một lần'], 0, 'Có kiểm thử mới chắc.'),
    ],
  },
  19: {
    minutes: '30–40 phút',
    steps: ['Hiểu Pull Request là gì.', 'Review theo danh sách mục.', 'Dùng AI review hỗ trợ, không thay người.', 'Yêu cầu chia nhỏ PR quá lớn.'],
    guided: {
      outcome: 'Review một Pull Request theo danh sách kiểm tra, kết hợp AI review và biết từ chối PR quá lớn.',
      analogy: 'Pull Request giống nộp bài cho bạn cùng nhóm đọc trước khi nộp thầy. Bài 2 trang thì đọc kỹ được; bài 80 trang mà bảo “đọc nhanh giúp” thì chắc chắn bỏ sót.',
      walkthrough: [
        {title: 'Pull Request (PR) là gì?', text: ['PR gom các thay đổi trên một nhánh, để người khác xem, bình luận, rồi mới gộp vào nhánh chính.'], terms: {'Pull Request (PR)': 'đề nghị gộp thay đổi, kèm chỗ để người khác xem và góp ý', 'Nhánh (branch)': 'bản làm việc riêng tách ra từ dự án chính'}},
        {title: 'AI review giúp gì?', text: ['Claude Code có /review, GitHub có Copilot code review, Cursor có Bugbot. Chúng bắt được lỗi hay gặp. Người review vẫn kiểm tra: đúng yêu cầu không, logic, bảo mật.'], cc: {highlight: 'slash', slash: [['/review', 'rà soát thay đổi hoặc một PR'], ['/security-review', 'tìm lỗ hổng bảo mật']]}},
        {title: 'Danh sách 8 mục', text: ['1) Đúng yêu cầu. 2) Có kiểm thử. 3) Kiểm thử qua. 4) Không lộ bí mật. 5) Không thêm thư viện lạ. 6) Tên dễ hiểu. 7) Không sửa ngoài phạm vi. 8) PR đủ nhỏ để đọc kỹ.'], tip: 'PR 800 dòng do AI viết: đề nghị chia thành vài PR nhỏ, mỗi PR một việc.'},
      ],
      lab: {type: 'plan', intro: 'Em review một PR “thêm chức năng mượn sách”. Với mỗi điểm phát hiện, em làm gì?', task: 'Review PR “thêm chức năng mượn sách”.',
        labels: {taskLabel: 'PR đang review', keep: '✓ Chấp nhận', ask: '? Hỏi lại', remove: '✗ Yêu cầu sửa', item: 'Điểm', approve: 'Gửi review', hint: 'Chọn cách xử lý cho từng điểm, rồi bấm Gửi review.', success: '✓ Review đúng: chấp nhận phần tốt, chặn phần nguy hiểm.'},
        steps: [
          {text: 'Có 4 kiểm thử mới cho mượn và trả sách, đều đạt.', ok: ['keep'], why: 'Đúng chuẩn.'},
          {text: 'Khóa API dịch vụ gửi thư nằm thẳng trong code.', ok: ['remove'], why: 'Lộ bí mật, phải sửa trước khi gộp.'},
          {text: 'Sửa luôn cả giao diện trang chủ, không liên quan mượn sách.', ok: ['remove', 'ask'], why: 'Ngoài phạm vi; tách PR riêng.'},
          {text: 'Hàm tinhHanTra cộng 14 ngày, yêu cầu ghi 7 ngày.', ok: ['remove', 'ask'], why: 'Sai yêu cầu.'},
          {text: 'Tên hàm muonSach, traSach rõ nghĩa.', ok: ['keep'], why: 'Tốt.'},
        ], result: 'Review đã gửi: cần chuyển khóa sang .env, sửa hạn trả 7 ngày, tách phần giao diện ra PR khác.'},
    },
    quiz: [
      q('Pull Request dùng để?', ['Cho người khác xem thay đổi trước khi gộp', 'Xóa nhánh chính', 'Cài thư viện'], 0, 'Xem và góp ý trước.'),
      q('Đã có AI review thì người review?', ['Vẫn kiểm tra yêu cầu, logic, bảo mật', 'Không cần xem', 'Chỉ bấm duyệt'], 0, 'AI hỗ trợ, không thay người.'),
      q('Bạn gửi PR 800 dòng nhờ “duyệt nhanh”?', ['Đề nghị chia thành PR nhỏ', 'Duyệt cho xong', 'Xóa PR'], 0, 'PR nhỏ mới review kỹ được.'),
    ],
  },
  20: {
    minutes: '25–35 phút',
    steps: ['Hiểu tác tử tốn token khi đọc nhiều.', 'Giữ việc rõ, phạm vi nhỏ.', 'Mở phiên mới cho việc mới.', 'Chọn mô hình vừa đủ cho việc.'],
    guided: {
      outcome: 'Dùng Claude Code tiết kiệm lượt dùng mà vẫn giữ chất lượng: việc nhỏ rõ ràng, phiên mới, mô hình phù hợp.',
      analogy: 'Token giống số phút gọi điện trong gói cước: kể lể cả buổi (đọc lại cả dự án nhiều lần) thì hết gói giữa tuần. Nói đúng việc, gọi ngắn thì gói dùng được lâu.',
      walkthrough: [
        {title: 'Token và ngữ cảnh', text: ['AI tính lượt dùng bằng token (mẩu chữ). Đọc dự án lớn, chạy lâu tốn nhiều token. Ngữ cảnh có giới hạn; khi quá dài, Claude Code tự tóm tắt phần cũ (có thể gõ /compact).'], terms: {'Token': 'mẩu chữ nhỏ AI dùng để đếm lượt dùng', 'Ngữ cảnh (context)': 'những gì AI đang “nhớ” trong cuộc trò chuyện'}},
        {title: 'Lệnh giúp tiết kiệm', text: ['/clear: trò chuyện mới cho việc mới (không mang theo chuyện cũ). /compact: tóm tắt cuộc trò chuyện dài. /model: đổi mô hình. /usage: xem đã dùng bao nhiêu.'], cc: {highlight: 'slash', slash: [['/clear', 'bắt đầu trò chuyện mới'], ['/compact', 'tóm tắt cho gọn'], ['/model', 'chọn mô hình'], ['/usage', 'xem mức đã dùng']]}},
        {title: 'Chọn mô hình vừa đủ', text: ['Việc đơn giản (đổi tên biến, sửa chính tả) dùng mô hình nhanh, rẻ hơn vẫn đủ tốt. Mô hình mạnh nhất để dành cho việc khó: thiết kế lớn, lỗi khó tìm.'], tip: 'Chỉ rõ tệp cần đọc (“chỉ xem src/form-sach.js”) giúp Claude không phải đọc cả dự án.'},
      ],
      lab: {type: 'sort', intro: 'Thói quen nào tiết kiệm lượt dùng, thói quen nào tốn?', groups: ['Tiết kiệm', 'Tốn lượt dùng'],
        items: [
          {text: 'Gõ /clear khi chuyển sang việc khác hẳn.', group: 'Tiết kiệm', why: 'Không mang ngữ cảnh cũ không cần.'},
          {text: 'Bảo “đọc lại toàn bộ dự án” mỗi lần hỏi.', group: 'Tốn lượt dùng', why: 'Đọc lặp lại rất tốn.'},
          {text: 'Chỉ rõ tệp liên quan trong yêu cầu.', group: 'Tiết kiệm', why: 'Đọc ít mà đúng.'},
          {text: 'Dùng mô hình mạnh nhất để sửa một lỗi chính tả.', group: 'Tốn lượt dùng', why: 'Việc dễ, mô hình nhanh là đủ.'},
          {text: 'Một phiên kéo dài cả tuần cho mọi việc.', group: 'Tốn lượt dùng', why: 'Ngữ cảnh dài, lẫn lộn.'},
          {text: 'Chia việc lớn thành nhiều việc nhỏ rõ ràng.', group: 'Tiết kiệm', why: 'Ít làm lại.'},
        ]},
    },
    quiz: [
      q('Lệnh nào bắt đầu trò chuyện mới, bỏ ngữ cảnh cũ?', ['/clear', '/delete-all', '/stop'], 0, 'Hợp khi sang việc mới.'),
      q('Sửa lỗi chính tả nên dùng?', ['Mô hình nhanh, rẻ hơn', 'Mô hình mạnh nhất', 'Ba mô hình cùng lúc'], 0, 'Việc dễ không cần mô hình mạnh nhất.'),
      q('Token là gì?', ['Mẩu chữ nhỏ AI dùng để đếm lượt dùng', 'Mật khẩu', 'Một loại tệp'], 0, 'Đọc nhiều thì tốn nhiều token.'),
    ],
  },
  21: {
    minutes: '90–120 phút',
    steps: ['Viết yêu cầu và CLAUDE.md cho ứng dụng.', 'Làm từng tính năng nhỏ, có kiểm thử.', 'Review diff và commit sau mỗi tính năng.', 'Tự giải thích 3 đoạn code quan trọng.'],
    guided: {
      outcome: 'Xây xong ứng dụng web nhỏ ghi sách đã đọc cho CLB, có kiểm thử, README, nhật ký AI, và giải thích được code.',
      analogy: 'Giống xây nhà lắp ghép từng phòng: xong phòng nào kiểm tra phòng đó (kiểm thử, commit) rồi mới làm phòng tiếp. Xây cả nhà một lúc rồi mới kiểm tra thì sai đâu cũng khó tìm.',
      walkthrough: [
        {title: 'Ứng dụng cần gì?', text: ['Trang web ghi sách đã đọc: thêm sách, chấm sao, viết nhận xét, xem danh sách. Dữ liệu lưu trong trình duyệt (localStorage), chưa cần máy chủ.'], terms: {'localStorage': 'chỗ lưu dữ liệu nhỏ ngay trong trình duyệt'}},
        {title: 'Chia thành tính năng nhỏ', text: ['1) Thêm sách. 2) Hiện danh sách. 3) Chấm sao. 4) Lưu và đọc lại sau khi tải lại trang. Mỗi tính năng: yêu cầu → kiểm thử → AI làm → review diff → commit.'], term: {lines: [{cmd: 'git log --oneline'}, {out: 'd4 Keep books after page reload\nc3 Add star rating to each book\nb2 Show book list sorted by date\na1 Add form to add a book'}], caption: 'Mỗi tính năng một commit rõ ràng.'}},
        {title: 'Chấm điểm thế nào?', text: ['Ít tính năng nhưng giải thích và kiểm thử được hết ghi điểm cao hơn nhiều tính năng mà em không hiểu. Chọn 3 đoạn code quan trọng, giải thích bằng lời của mình.'], tip: 'Thử trên điện thoại: chữ đủ to, không tràn ngang.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình làm một tính năng (ví dụ: chấm sao).', items: ['Viết yêu cầu có phạm vi và tiêu chí xong', 'Viết kiểm thử cho chấm sao', 'Dùng Plan mode xem kế hoạch', 'Cho Claude Code làm', 'Đọc diff và chạy kiểm thử', 'Commit với lời nhắn rõ ràng', 'Ghi một dòng vào nhật ký AI'], explain: 'Mỗi tính năng đi trọn một vòng nhỏ rồi mới sang tính năng sau.'},
    },
    quiz: [
      q('Ứng dụng CLB lưu dữ liệu ở đâu cho đơn giản?', ['localStorage trong trình duyệt', 'Gửi qua email', 'Không lưu'], 0, 'Chưa cần máy chủ.'),
      q('Làm ứng dụng nên chia thế nào?', ['Từng tính năng nhỏ, mỗi tính năng một commit', 'Làm hết một lần', 'Không chia'], 0, 'Dễ kiểm tra, dễ quay lại.'),
      q('Đồ án ghi điểm cao khi?', ['Giải thích và kiểm thử được hết', 'Nhiều tính năng nhất', 'AI làm hết'], 0, 'Hiểu quan trọng hơn số lượng.'),
    ],
  },
  22: {
    minutes: '40–50 phút',
    steps: ['Mỗi người làm trên nhánh riêng.', 'Gửi PR nhỏ, review chéo.', 'Giải quyết xung đột khi gộp.', 'Chia tệp rõ ràng để tránh xung đột.'],
    guided: {
      outcome: 'Làm việc nhóm với Git: nhánh riêng, PR nhỏ, review chéo và giải quyết được xung đột gộp.',
      analogy: 'Xung đột gộp giống hai bạn cùng sửa một câu trong bài thuyết trình chung: một bạn viết “thứ Bảy”, bạn kia viết “Chủ nhật”. Máy không biết chọn ai, nên hỏi người.',
      walkthrough: [
        {title: 'Nhánh riêng cho từng người', text: ['Mỗi bạn tạo nhánh cho việc của mình, làm xong gửi PR. Nhánh chính (main) luôn chạy được.'], term: {lines: [{cmd: 'git switch -c them-cham-sao'}, {out: "Switched to a new branch 'them-cham-sao'"}]}},
        {title: 'Xung đột trông thế nào?', text: ['Khi hai nhánh sửa cùng dòng, Git đánh dấu hai phiên bản. Em đọc, chọn hoặc kết hợp, xóa các dấu <<<<<<< ======= >>>>>>>, rồi commit.'], diff: {file: 'src/lich.js', lines: [[' ', '<<<<<<< nhánh của em'], [' ', "const ngayHop = 'Thứ Bảy';"], [' ', '======='], [' ', "const ngayHop = 'Chủ nhật';"], [' ', '>>>>>>> nhánh của bạn Lan']], caption: 'Hai cách sửa cùng một dòng; người phải chọn.'}, terms: {'Xung đột gộp (merge conflict)': 'hai thay đổi chạm cùng chỗ, Git cần người chọn'}},
        {title: 'Tránh xung đột từ đầu', text: ['Chia việc theo tệp: bạn A làm giao diện, bạn B làm dữ liệu. PR nhỏ, gộp thường xuyên. Tệp quy ước AI và .mcp.json commit chung; không commit bí mật.'], tip: 'AI không biết bạn cùng nhóm đang sửa gì. Chia việc và báo nhau vẫn là việc của người. Worktree cho phép chạy nhiều tác tử song song, mỗi tác tử trên một nhánh riêng.'},
      ],
      lab: TERMINAL_LABS[22],
    },
    quiz: [
      q('Vì sao mỗi người nên làm trên nhánh riêng?', ['Để main luôn chạy được và dễ review', 'Cho đẹp', 'Không cần'], 0, 'Thay đổi được xem trước khi gộp.'),
      q('Gặp xung đột gộp thì?', ['Đọc hai phiên bản, chọn hoặc kết hợp, rồi commit', 'Xóa cả kho', 'Bỏ nhánh bạn'], 0, 'Người quyết định.'),
      q('Cách tránh xung đột tốt nhất?', ['Chia việc theo tệp, PR nhỏ, gộp thường xuyên', 'Cùng sửa một tệp', 'Không nói chuyện với nhau'], 0, 'Phân chia rõ ràng.'),
    ],
  },
  23: {
    minutes: '40–60 phút',
    steps: ['Dùng đường dẫn tương đối.', 'Không để khóa bí mật trong mã trình duyệt.', 'Đưa lên dịch vụ miễn phí.', 'Kiểm tra trang trên máy tính và điện thoại.'],
    guided: {
      outcome: 'Đưa ứng dụng web tĩnh lên mạng (GitHub Pages, Netlify, Vercel…) và sửa được lỗi trắng trang hay gặp.',
      analogy: 'Triển khai web giống chuyển nhà: đồ đạc (tệp) phải đóng thùng đúng nhãn (đường dẫn đúng). Ghi “để ở C:\\Nhà-cũ” thì đến nhà mới không ai tìm thấy.',
      walkthrough: [
        {title: 'Chọn nơi đưa lên', text: ['Web tĩnh (HTML, CSS, JS) đưa miễn phí lên GitHub Pages, Netlify, Vercel, Cloudflare Pages. Kết nối kho GitHub: mỗi lần push là web tự cập nhật sau khoảng 1–2 phút.'], terms: {'Web tĩnh': 'trang chỉ gồm tệp HTML, CSS, JS, không cần máy chủ riêng', 'Triển khai (deploy)': 'đưa web lên mạng cho mọi người xem'}},
        {title: 'Lỗi trắng trang hay gặp', text: ['Đường dẫn tuyệt đối /app.js chạy ở máy, nhưng trên GitHub Pages trang nằm trong thư mục con /ten-kho/ nên không tìm thấy. Sửa thành đường dẫn tương đối.'], diff: {file: 'index.html', lines: [['-', '<script src="/app.js"></script>'], ['+', '<script src="./app.js"></script>']], caption: 'Thêm dấu chấm: tìm tệp ngay cạnh trang.'}},
        {title: 'Khóa bí mật trong trình duyệt là công khai', text: ['Ai mở trang cũng xem được toàn bộ JavaScript. Khóa API đặt ở đó là lộ cho mọi người.'], tip: 'Danh sách kiểm tra: đường dẫn tương đối, không có khóa, có trang 404, chạy được trên điện thoại, mọi nút bấm thử, ảnh tải được, chữ tiếng Việt đúng, link đúng.'},
      ],
      lab: {type: 'sort', intro: 'Trước khi đưa web lên mạng, điều nào đúng, điều nào sai?', groups: ['Đúng, nên làm', 'Sai, phải sửa'],
        items: [
          {text: 'Dùng đường dẫn tương đối ./app.js.', group: 'Đúng, nên làm', why: 'Chạy được trong thư mục con.'},
          {text: 'Đặt khóa API trong app.js chạy trên trình duyệt.', group: 'Sai, phải sửa', why: 'Ai xem trang cũng lấy được.'},
          {text: 'Mở trang trên điện thoại để thử.', group: 'Đúng, nên làm', why: 'Nhiều người xem bằng điện thoại.'},
          {text: 'Đường dẫn ảnh C:\\Users\\em\\anh.png.', group: 'Sai, phải sửa', why: 'Đường dẫn trên máy em, máy khác không có.'},
          {text: 'Có trang 404 thân thiện khi gõ sai địa chỉ.', group: 'Đúng, nên làm', why: 'Người xem không bị lạc.'},
        ]},
    },
    quiz: [
      q('Trang trắng trên GitHub Pages thường do?', ['Đường dẫn tuyệt đối không đúng thư mục con', 'Màn hình bẩn', 'Mạng chậm'], 0, 'Đổi sang đường dẫn tương đối.'),
      q('Khóa API trong JavaScript chạy trên trình duyệt?', ['Ai xem trang cũng lấy được', 'An toàn tuyệt đối', 'Chỉ AI thấy'], 0, 'Mã phía trình duyệt là công khai.'),
      q('Kết nối kho GitHub với Vercel thì?', ['Mỗi lần push web tự cập nhật', 'Phải tải tay mỗi lần', 'Không cập nhật được'], 0, 'Thường mất khoảng 1–2 phút.'),
    ],
  },
  24: {
    minutes: '40–60 phút',
    steps: ['Nhờ AI tóm tắt cấu trúc dự án lạ.', 'Tự chạy dự án và kiểm thử.', 'Đọc CONTRIBUTING và chính sách dùng AI.', 'Chọn một đóng góp nhỏ.'],
    guided: {
      outcome: 'Đọc hiểu một dự án mã nguồn mở bằng AI, tự chạy kiểm chứng và lên kế hoạch một đóng góp nhỏ đúng quy định.',
      analogy: 'Đóng góp mã nguồn mở giống xin vào giúp một thư viện cộng đồng: trước hết đọc nội quy, hỏi việc nhỏ, làm cẩn thận. Mang 50 thùng sách lạ đến mà không hỏi thì người giữ thư viện rất mệt.',
      walkthrough: [
        {title: 'Nhờ AI làm bản đồ', text: ['Hỏi Claude Code: cấu trúc thư mục, luồng chính, cách chạy kiểm thử. Rồi tự chạy theo lời nó để kiểm chứng.'], cc: {highlight: 'answer', lines: [{who: 'you', text: 'Tóm tắt cấu trúc dự án và cách chạy kiểm thử. Chưa sửa gì.'}, {who: 'claude', text: 'Mã chính ở src/, bản dịch ở locales/vi.json. Chạy kiểm thử: npm test.'}, {who: 'tool', text: 'npm test · 214 đạt'}]}, terms: {'Mã nguồn mở': 'dự án công khai code, ai cũng xem và góp sức được'}},
        {title: 'Đọc nội quy dự án', text: ['Tệp CONTRIBUTING.md ghi cách đóng góp. Nhiều dự án có quy định riêng về code do AI viết (phải ghi rõ, hoặc không nhận). Tìm issue nhỏ có nhãn “good first issue”.'], terms: {'CONTRIBUTING.md': 'tệp hướng dẫn cách đóng góp cho dự án'}},
        {title: 'Một đóng góp nhỏ', text: ['Ví dụ: sửa lỗi chính tả tiếng Việt trong locales/vi.json. Một PR, một việc, mô tả rõ, ghi phần AI hỗ trợ nếu dự án yêu cầu.'], tip: 'Gửi hàng loạt PR do AI viết mà không hiểu dự án gây phiền cho người duy trì.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước đóng góp sửa lỗi chính tả tiếng Việt cho một dự án mã nguồn mở.', items: ['Đọc README và CONTRIBUTING.md', 'Đọc chính sách dùng AI của dự án', 'Nhờ AI tóm tắt cấu trúc, rồi tự chạy dự án và kiểm thử', 'Tìm hoặc mở một issue nhỏ về lỗi chính tả', 'Sửa trên nhánh riêng, chạy lại kiểm thử', 'Gửi một PR nhỏ, mô tả rõ và ghi phần AI hỗ trợ'], explain: 'Đọc nội quy trước, đóng góp nhỏ và minh bạch.'},
    },
    quiz: [
      q('Trước khi đóng góp cho dự án mã nguồn mở nên đọc?', ['CONTRIBUTING.md và chính sách dùng AI', 'Chỉ tên dự án', 'Không cần đọc gì'], 0, 'Mỗi dự án có quy định riêng.'),
      q('AI tóm tắt cấu trúc dự án rồi thì?', ['Tự chạy dự án và kiểm thử để kiểm chứng', 'Tin ngay', 'Gửi PR luôn'], 0, 'Kiểm chứng bằng chạy thật.'),
      q('Issue “good first issue” là?', ['Việc nhỏ dành cho người mới góp sức', 'Lỗi nghiêm trọng nhất', 'Issue đã đóng'], 0, 'Điểm bắt đầu tốt.'),
    ],
  },
  25: {
    minutes: '30–40 phút',
    steps: ['Nhờ AI viết nháp README.', 'Chạy thử từng lệnh trong đó.', 'Sửa mọi chỗ sai.', 'Thêm mục “Giới hạn hiện tại”.'],
    guided: {
      outcome: 'Viết README cùng AI rồi kiểm chứng từng lệnh để tài liệu đúng với dự án thật.',
      analogy: 'README giống tờ hướng dẫn lắp tủ: ghi sai một bước là người lắp làm theo và hỏng. Tài liệu sai còn tệ hơn không có, vì người đọc tin nó.',
      walkthrough: [
        {title: 'AI viết nhanh nhưng hay “bịa”', text: ['README AI viết có thể hướng dẫn lệnh npm run deploy mà dự án không có. Nó đoán theo dự án phổ biến, không phải dự án của em.'], diff: {file: 'README.md', lines: [[' ', '## Cách chạy'], [' ', 'npm install'], ['-', 'npm run deploy'], ['+', 'npm start   (mở http://localhost:3000)']], caption: 'Bỏ lệnh không tồn tại, thay bằng lệnh thật.'}},
        {title: 'Chạy thử từng lệnh', text: ['Mở terminal mới, làm đúng theo README từ đầu. Lệnh nào báo lỗi là chỗ cần sửa.'], term: {lines: [{cmd: 'npm run deploy'}, {out: 'npm error Missing script: "deploy"'}], caption: 'Lỗi này cho thấy README ghi sai.'}},
        {title: 'Mục “Giới hạn hiện tại”', text: ['Ghi thật: “Dữ liệu chỉ lưu trên trình duyệt này; xóa lịch sử là mất”, “Chưa có đăng nhập”. Người dùng biết trước, không bị bất ngờ.'], tip: 'So từng tính năng README nói với code thật; xóa tính năng chưa có.'},
      ],
      lab: {type: 'plan', intro: 'Claude viết nháp README cho ứng dụng CLB Sách. Duyệt từng dòng.', task: 'README cho ứng dụng ghi sách đã đọc.',
        labels: {taskLabel: 'Tài liệu', keep: '✓ Giữ', ask: '? Chạy thử để kiểm', remove: '✗ Sửa hoặc xóa', item: 'Dòng', approve: 'Xác nhận README', hint: 'Quyết định cho từng dòng README, rồi bấm Xác nhận.', success: '✓ README giờ khớp với dự án thật.'},
        steps: [
          {text: 'Cài đặt: npm install.', ok: ['keep', 'ask'], why: 'Lệnh có thật; chạy thử cho chắc.'},
          {text: 'Đưa lên mạng: npm run deploy.', ok: ['remove'], why: 'Dự án không có lệnh này.'},
          {text: 'Tính năng: đồng bộ dữ liệu giữa nhiều máy.', ok: ['remove'], why: 'Chưa có; dữ liệu chỉ ở một trình duyệt.'},
          {text: 'Kiểm thử: npm test.', ok: ['keep', 'ask'], why: 'Có thật, chạy thử để xác nhận.'},
          {text: 'Giới hạn: dữ liệu lưu trên trình duyệt, xóa lịch sử là mất.', ok: ['keep'], why: 'Đúng và giúp người dùng.'},
        ], result: 'README đã sửa: bỏ lệnh deploy và tính năng đồng bộ không có, giữ mục Giới hạn hiện tại.'},
    },
    quiz: [
      q('README do AI viết thì?', ['Chạy thử từng lệnh trước khi tin', 'Dùng ngay', 'Không cần đọc'], 0, 'AI có thể ghi lệnh không tồn tại.'),
      q('“Missing script: deploy” cho thấy?', ['Dự án không có lệnh đó, README ghi sai', 'Máy hỏng', 'Mạng yếu'], 0, 'Sửa README.'),
      q('Vì sao nên có mục “Giới hạn hiện tại”?', ['Người dùng biết trước điều chưa làm được', 'Cho dài', 'Không nên có'], 0, 'Trung thực, tránh bất ngờ.'),
    ],
  },
  26: {
    minutes: '30–40 phút',
    steps: ['Đọc quy định dùng AI của môn học.', 'Ghi rõ phần AI hỗ trợ.', 'Tôn trọng giấy phép mã nguồn.', 'Không dùng AI khi bài yêu cầu tự làm.'],
    guided: {
      outcome: 'Dùng AI đúng quy định học tập: biết khi nào được dùng, khi nào phải ghi chú, khi nào không được dùng.',
      analogy: 'Giống thi đấu thể thao: có trận được mang huấn luyện viên vào sân, có trận thì không. Dùng sai luật thì thắng cũng bị hủy kết quả.',
      walkthrough: [
        {title: 'Ba mức trong quy định', text: ['Được phép tự do (ví dụ hỏi giải thích khái niệm). Được phép nhưng phải ghi rõ (AI viết một phần code). Không được phép (bài kiểm tra kỹ năng tự làm).']},
        {title: 'Tuyên bố sử dụng AI', text: ['Ghi ngắn ở cuối bài hoặc README: dùng công cụ gì, cho phần nào, em đã kiểm tra và sửa gì.'], code: 'Tuyên bố sử dụng AI: Em dùng Claude Code để viết bản nháp hàm chiaNhom và 3 kiểm thử. Em đã đọc từng dòng, sửa cách xáo trộn và tự viết thêm 2 kiểm thử. Phần giao diện em tự làm.', terms: {'Tuyên bố sử dụng AI': 'đoạn ghi rõ AI giúp phần nào'}},
        {title: 'Giấy phép mã nguồn', text: ['Code AI tạo có thể giống mã có giấy phép (yêu cầu ghi tên tác giả hoặc giữ cùng giấy phép). Dự án công khai cần kiểm tra nguồn gốc đoạn code dài, lạ.'], terms: {'Giấy phép (license)': 'điều kiện tác giả đặt ra khi người khác dùng code của họ'}, tip: 'Không chắc được dùng AI hay không thì hỏi giáo viên trước, không đoán.'},
      ],
      lab: {type: 'sort', intro: 'Phân loại 6 tình huống dùng AI theo quy định thông thường của môn học.', groups: ['Được phép', 'Được nhưng phải ghi chú', 'Không được phép'],
        items: [
          {text: 'Hỏi AI giải thích vòng lặp for là gì.', group: 'Được phép', why: 'Học khái niệm.'},
          {text: 'Dùng Copilot trong bài kiểm tra mà đề ghi không dùng AI.', group: 'Không được phép', why: 'Vi phạm quy định bài kiểm tra.'},
          {text: 'Claude Code viết hàm xếp loại cho đồ án, em sửa lại.', group: 'Được nhưng phải ghi chú', why: 'Phải ghi rõ phần AI làm.'},
          {text: 'Nhờ AI sửa lỗi chính tả trong README.', group: 'Được phép', why: 'Hỗ trợ nhỏ, thường được phép.'},
          {text: 'Nộp nguyên đồ án AI làm hết như bài tự làm.', group: 'Không được phép', why: 'Không trung thực.'},
          {text: 'AI gợi ý cấu trúc thư mục cho đồ án nhóm.', group: 'Được nhưng phải ghi chú', why: 'Đóng góp vào sản phẩm, nên ghi.'},
        ]},
    },
    quiz: [
      q('Đề bài ghi “không dùng AI” mà bạn định dùng Copilot?', ['Không được, đó là vi phạm', 'Được nếu không ai biết', 'Được nếu dùng ít'], 0, 'Tuân thủ quy định bài.'),
      q('Tuyên bố sử dụng AI cần ghi?', ['Công cụ, phần AI giúp, em đã kiểm tra và sửa gì', 'Chỉ chữ “có dùng AI”', 'Không cần'], 0, 'Rõ ràng, trung thực.'),
      q('Không chắc có được dùng AI không thì?', ['Hỏi giáo viên trước', 'Cứ dùng', 'Đoán'], 0, 'Hỏi trước an toàn hơn.'),
    ],
  },
  27: {
    minutes: '30–40 phút',
    steps: ['Biết tác tử có thể chạy nền trên máy chủ.', 'Viết issue chuẩn: bối cảnh, tiêu chí xong, kiểm thử.', 'Chọn việc nào hợp để giao.', 'Review PR như code của người.'],
    guided: {
      outcome: 'Giao việc cho tác tử chạy nền (Claude Code trên web, Copilot coding agent, Cursor Cloud Agents) bằng issue rõ ràng và review kết quả.',
      analogy: 'Giống nhờ cửa hàng giặt là giặt qua đêm: ghi rõ phiếu (đồ gì, giặt kiểu gì, cái nào không được tẩy). Sáng ra vẫn phải kiểm tra từng món trước khi mặc.',
      walkthrough: [
        {title: 'Tác tử chạy nền', text: ['Claude Code trên web (claude.ai/code) chạy trên máy chủ, làm việc trên kho GitHub và mở PR. Copilot coding agent nhận issue được giao và mở PR. Cursor có Cloud Agents. Em tắt máy đi ngủ, việc vẫn chạy.'], terms: {'Chạy nền': 'chạy trên máy chủ, không cần máy em bật'}},
        {title: 'Issue chuẩn cho tác tử', text: ['Bối cảnh, việc cần làm, tệp liên quan, tiêu chí xong, kiểm thử phải qua, điều không được đổi.'], code: 'Issue #31: Thêm bộ lọc theo số sao\nBối cảnh: thành viên muốn xem sách 4 sao trở lên.\nTệp: src/danh-sach.js\nXong khi: chọn “≥ 4 sao” chỉ hiện sách 4–5 sao; kiểm thử locSao qua.\nKhông đổi: giao diện form, dữ liệu đã lưu.'},
        {title: 'Việc không nên giao chạy nền', text: ['Việc cần quyết định thiết kế lớn, đụng dữ liệu thật, cần khóa bí mật, hoặc mô tả chưa rõ. Tác tử mở PR không có nghĩa PR sẵn sàng gộp.'], tip: 'Chạy trong môi trường thử riêng, quyền giới hạn, và review PR như code của người.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào hợp để giao tác tử chạy nền qua đêm?', groups: ['Hợp để giao', 'Không nên giao'],
        items: [
          {text: 'Thêm bộ lọc theo số sao, có tiêu chí xong và kiểm thử.', group: 'Hợp để giao', why: 'Rõ ràng, kiểm chứng được.'},
          {text: '“Làm lại toàn bộ thiết kế cho hiện đại hơn.”', group: 'Không nên giao', why: 'Mơ hồ, cần người quyết định.'},
          {text: 'Sửa lỗi chính tả trong 5 tệp giao diện.', group: 'Hợp để giao', why: 'Nhỏ, dễ review.'},
          {text: 'Chạy lệnh xóa dữ liệu cũ trên cơ sở dữ liệu thật của trường.', group: 'Không nên giao', why: 'Đụng dữ liệu thật, khó hoàn tác.'},
          {text: 'Thêm kiểm thử cho hàm tinhHanTra đã có.', group: 'Hợp để giao', why: 'Việc độc lập, rõ ràng.'},
          {text: 'Cấu hình khóa API thanh toán thật.', group: 'Không nên giao', why: 'Bí mật, rủi ro tiền.'},
        ]},
    },
    quiz: [
      q('Tác tử chạy nền mở PR thì?', ['Vẫn review như code của người', 'Gộp ngay', 'Xóa PR'], 0, 'Mở PR chưa có nghĩa là sẵn sàng.'),
      q('Issue chuẩn cho tác tử cần có?', ['Bối cảnh, tiêu chí xong, kiểm thử, điều không được đổi', 'Chỉ một câu ngắn', 'Không cần gì'], 0, 'Rõ thì tác tử làm đúng.'),
      q('Việc nào KHÔNG nên giao tác tử chạy nền?', ['Xóa dữ liệu trên cơ sở dữ liệu thật', 'Thêm kiểm thử', 'Sửa chính tả'], 0, 'Khó hoàn tác, rủi ro cao.'),
    ],
  },
  28: {
    minutes: '3–5 buổi',
    steps: ['Chọn dự án thật cho trường hoặc CLB.', 'Làm theo quy trình: yêu cầu, kiểm thử, review, commit.', 'Triển khai và kiểm tra trên điện thoại.', 'Báo cáo, demo và tự giải thích code.'],
    guided: {
      outcome: 'Hoàn thành đồ án cuối khóa: trang tra cứu và đặt giữ sách cho thư viện, có kiểm thử, triển khai, nhật ký AI và tự giải thích code.',
      analogy: 'Đồ án cuối khóa giống trận chung kết: dùng mọi kỹ năng đã tập (yêu cầu rõ, kiểm thử, Git, review, triển khai). Huấn luyện viên (AI) giúp được nhiều, nhưng người ra sân và trả lời phỏng vấn là em.',
      walkthrough: [
        {title: 'Sản phẩm cần nộp', text: ['1) Mã nguồn trên GitHub. 2) Kiểm thử. 3) Link web đã triển khai. 4) Nhật ký AI. 5) Báo cáo 2 trang. 6) Demo 7 phút có phần tự giải thích code.']},
        {title: 'Dự án mẫu: tra cứu và giữ sách', text: ['Tìm sách theo tên, tác giả; bấm “Đặt giữ”; thủ thư duyệt. Dữ liệu giả lập, không dùng thông tin thật của học sinh.'], cc: {highlight: 'plan', mode: 'plan', lines: [{who: 'you', text: 'Lập kế hoạch trang tra cứu và đặt giữ sách, dữ liệu giả lập, thủ thư duyệt.'}], plan: ['Tạo dữ liệu 30 sách giả lập', 'Ô tìm theo tên và tác giả + kiểm thử', 'Nút Đặt giữ, trạng thái “chờ duyệt”', 'Trang thủ thư duyệt hoặc từ chối', 'Kiểm tra giao diện điện thoại, triển khai']}},
        {title: 'Phần vấn đáp', text: ['Giáo viên sẽ chỉ vào một đoạn code và hỏi “đoạn này làm gì, vì sao viết vậy?”. Dự án “AI làm hết” mà em không giải thích được sẽ không qua.'], tip: 'Mỗi tuần tự giải thích lại 1–2 đoạn code bằng lời; đến lúc vấn đáp sẽ rất nhẹ nhàng.'},
      ],
      lab: {type: 'order', intro: 'Xếp các giai đoạn của đồ án cuối khóa.', items: ['Chọn dự án và người dùng thật (thư viện trường)', 'Viết yêu cầu, AGENTS.md hoặc CLAUDE.md', 'Làm từng tính năng có kiểm thử và commit', 'Review PR và sửa lỗi', 'Triển khai, kiểm tra trên máy tính và điện thoại', 'Viết báo cáo, nhật ký AI, chuẩn bị demo', 'Demo và tự giải thích code'], explain: 'Đi đủ vòng: từ yêu cầu đến sản phẩm thật và tự giải thích được.'},
    },
    quiz: [
      q('Dự án tra cứu sách nên dùng dữ liệu nào?', ['Dữ liệu giả lập, không dùng thông tin thật của học sinh', 'Danh sách thật có số điện thoại', 'Không cần dữ liệu'], 0, 'Bảo vệ dữ liệu cá nhân.'),
      q('Phần vấn đáp đồ án kiểm tra điều gì?', ['Em giải thích được code', 'Màu áo của em', 'Số tệp nhiều hay ít'], 0, 'Hiểu là điều quan trọng nhất.'),
      q('Trước khi demo nên kiểm tra web trên?', ['Cả máy tính và điện thoại', 'Chỉ máy của em', 'Không cần'], 0, 'Người xem dùng đủ loại thiết bị.'),
    ],
  },
};
