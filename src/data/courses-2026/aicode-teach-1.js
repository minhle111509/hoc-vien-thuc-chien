// Guided Claude Code lessons 1–14 (part 4 of the Claude learning path). Beginner format:
// one step at a time, everyday comparison, pictures of the terminal / diff, and an in-page lab.
// Facts: Claude Code docs (code.claude.com), Git docs, GitHub Docs, November 2026.

import {TERMINAL_LABS} from './aicode-terminal.js';

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const AICODE_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết 3 mức AI hỗ trợ lập trình.', 'Thấy mỗi mức AI làm được bao nhiêu.', 'Biết mức càng cao càng cần mình kiểm soát.', 'Nhớ: người chịu trách nhiệm vẫn là em.'],
    guided: {
      outcome: 'Phân biệt được gợi ý code, chat về code và tác tử lập trình, và biết chọn mức hợp với việc của mình.',
      analogy: 'Giống học lái xe: gợi ý code như người ngồi cạnh nhắc “rẽ trái đi”; chat như hỏi thầy dạy lái; tác tử như xe tự lái. Xe càng tự lái nhiều, em càng phải nhìn đường kỹ.',
      walkthrough: [
        {title: 'Mức 1: gợi ý khi gõ', text: ['Em gõ vài chữ, AI đoán và hiện phần còn lại bằng chữ mờ. Bấm Tab để nhận. AI chỉ giúp từng dòng, em vẫn tự viết phần lớn.'], diff: {file: 'dem-tu.js', lines: [[' ', 'function demTu(cau) {'], ['+', '  return cau.trim().split(/\\s+/).length; // AI gợi ý dòng này'], [' ', '}']], caption: 'Dòng có dấu + là phần AI gợi ý thêm.'}, terms: {'Code': 'các dòng lệnh viết cho máy tính làm theo', 'Gợi ý (autocomplete)': 'AI đoán phần em sắp gõ'}},
        {title: 'Mức 2: chat về code', text: ['Em hỏi: “Hàm này sai ở đâu?”, “Giải thích dòng 3 giúp em”. AI trả lời, em tự quyết có sửa không.']},
        {title: 'Mức 3: tác tử lập trình', text: ['Tác tử (agent) như Claude Code tự đọc cả thư mục dự án, sửa nhiều tệp, chạy lệnh và chạy kiểm thử. Nó làm được nhiều nhất, nên em phải đọc lại kỹ nhất.'], cc: {highlight: 'answer', lines: [{who: 'you', text: 'Viết hàm đếm số từ trong câu và thêm kiểm thử'}, {who: 'claude', text: 'Tôi sẽ tạo dem-tu.js và dem-tu.test.js, rồi chạy kiểm thử.'}, {who: 'tool', text: 'Đã sửa 2 tệp · kiểm thử: 3/3 đạt'}], caption: 'Tác tử tự làm nhiều bước, rồi báo lại.'}, terms: {'Tác tử (agent)': 'AI tự làm nhiều bước liền để xong một việc'}},
        {title: 'AI viết được không có nghĩa em không cần hiểu', text: ['Khi code chạy sai (tính sai điểm, mất dữ liệu), người chịu trách nhiệm là em, không phải AI. Vì vậy em phải hiểu được code mình giữ lại.'], tip: 'Mới học thì bắt đầu từ mức 1–2 để hiểu; quen rồi mới giao nhiều việc cho tác tử.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi việc dưới đây hợp với mức hỗ trợ nào nhất?', groups: ['Gợi ý khi gõ', 'Chat hỏi về code', 'Tác tử lập trình'],
        items: [
          {text: 'Đang gõ dở một dòng, muốn AI điền nốt phần quen thuộc.', group: 'Gợi ý khi gõ', why: 'Việc nhỏ trong một dòng.'},
          {text: 'Không hiểu vì sao vòng lặp chạy thiếu một lần.', group: 'Chat hỏi về code', why: 'Cần giải thích, em tự sửa.'},
          {text: 'Thêm chức năng “xuất danh sách” vào dự án, sửa 3 tệp và chạy kiểm thử.', group: 'Tác tử lập trình', why: 'Nhiều tệp, nhiều bước.'},
          {text: 'Muốn biết lệnh “git status” để làm gì.', group: 'Chat hỏi về code', why: 'Câu hỏi, không cần sửa tệp.'},
          {text: 'Đổi tên một biến ở 12 chỗ trong 5 tệp rồi kiểm tra không hỏng gì.', group: 'Tác tử lập trình', why: 'Tác tử sửa hàng loạt và chạy kiểm thử.'},
          {text: 'Gõ “for (let i = 0;” và chờ AI gợi ý phần còn lại.', group: 'Gợi ý khi gõ', why: 'Hoàn thành dòng đang gõ.'},
        ]},
    },
    quiz: [
      q('Tác tử lập trình khác chat ở chỗ nào?', ['Tự đọc dự án, sửa nhiều tệp, chạy lệnh', 'Chỉ trả lời câu hỏi', 'Chỉ gợi ý một dòng'], 0, 'Tác tử tự làm nhiều bước.'),
      q('Code do AI viết chạy sai, ai chịu trách nhiệm?', ['Người dùng code đó (em)', 'AI', 'Không ai'], 0, 'Em quyết định giữ code nên em chịu trách nhiệm.'),
      q('Người mới học nên bắt đầu với?', ['Gợi ý và chat để hiểu dần', 'Giao hết cho tác tử', 'Không dùng AI bao giờ'], 0, 'Hiểu trước, giao việc lớn sau.'),
    ],
  },
  2: {
    minutes: '30–45 phút',
    steps: ['Biết 4 thứ cần có: trình soạn thảo, terminal, Git, Node/Python.', 'Kiểm tra máy đã cài chưa bằng lệnh --version.', 'Tạo kho Git và làm commit đầu tiên.', 'Quay lại bản cũ bằng Git khi cần.'],
    guided: {
      outcome: 'Chuẩn bị được máy để lập trình cùng AI và dùng Git để lưu lại từng bước, quay lại được khi AI sửa hỏng.',
      analogy: 'Git giống nút “lưu game” trước trận đấu khó: thua thì tải lại đúng chỗ đã lưu, không phải chơi lại từ đầu. Mỗi lần lưu gọi là một commit.',
      walkthrough: [
        {title: '4 thứ cần có', text: ['1) Trình soạn thảo: VS Code hoặc Cursor. 2) Terminal: cửa sổ gõ lệnh. 3) Git: lưu lịch sử thay đổi. 4) Môi trường chạy: Node.js (cho JavaScript) hoặc Python.'], terms: {'Terminal': 'cửa sổ gõ lệnh chữ cho máy tính', 'Git': 'phần mềm lưu lại mọi phiên bản của dự án'}},
        {title: 'Kiểm tra máy đã có chưa', text: ['Mở terminal, gõ từng lệnh dưới. Hiện số phiên bản là đã cài; báo “not found” là chưa có, cần cài từ trang chính thức.'], term: {lines: [{cmd: 'git --version'}, {out: 'git version 2.47.0'}, {cmd: 'node --version'}, {out: 'v22.11.0'}], caption: 'Hiện số phiên bản nghĩa là máy đã cài.'}},
        {title: 'Tạo kho Git và lưu lần đầu', text: ['Trong thư mục dự án: git init (tạo kho), git add . (chọn mọi tệp), git commit -m "..." (lưu lại kèm lời nhắn).'], term: {lines: [{cmd: 'git init'}, {out: 'Initialized empty Git repository'}, {cmd: 'git add .'}, {cmd: 'git commit -m "Add first version of word counter"'}, {out: '[main 1a2b3c4] Add first version of word counter'}]}, terms: {'Kho (repository)': 'thư mục dự án có Git theo dõi', 'Commit': 'một lần lưu, có lời nhắn ghi đã làm gì'}},
        {title: 'Quay lại khi AI sửa hỏng', text: ['git log --oneline xem danh sách các lần lưu. git restore . bỏ mọi thay đổi chưa lưu, về đúng lần commit gần nhất.'], term: {lines: [{cmd: 'git log --oneline'}, {out: '9f8e7d6 Add search box\n1a2b3c4 Add first version of word counter'}, {cmd: 'git restore .'}, {out: '(các tệp trở về như lần commit gần nhất)'}]}, tip: 'Sao chép thư mục thành “ban-cu-2” không thay được Git: em không biết đã đổi gì, khi nào, vì sao.'},
      ],
      lab: TERMINAL_LABS[2],
    },
    quiz: [
      q('Lệnh nào kiểm tra máy đã cài Git?', ['git --version', 'git delete', 'npm start'], 0, 'Hiện số phiên bản là đã cài.'),
      q('Một commit là gì?', ['Một lần lưu lại dự án kèm lời nhắn', 'Một tệp ảnh', 'Một lỗi'], 0, 'Commit như một điểm lưu game.'),
      q('Vì sao nên commit trước khi nhờ AI sửa?', ['Để quay lại được nếu AI sửa hỏng', 'Để AI chạy nhanh hơn', 'Không cần'], 0, 'Có điểm lưu để quay về.'),
    ],
  },
  3: {
    minutes: '30–40 phút',
    steps: ['Đọc từng dòng và nói lại bằng lời của mình.', 'Nhờ AI giải thích dòng chưa hiểu.', 'Thử với ví dụ thường và ví dụ đặc biệt.', 'Sửa lỗi tìm được rồi thử lại.'],
    guided: {
      outcome: 'Đọc hiểu một hàm do AI viết, thử nó với trường hợp đặc biệt và tìm ra lỗi trước khi dùng.',
      analogy: 'Giống kiểm tra bài toán bạn giải hộ: đáp số đúng với một ví dụ chưa chắc cách giải đúng. Phải thử vài số khác, nhất là số 0 hay số âm.',
      walkthrough: [
        {title: 'Hàm AI viết', text: ['AI viết hàm tính điểm trung bình. Thử với [8, 9, 10] ra 9, có vẻ đúng.'], diff: {file: 'diem.js', lines: [[' ', 'function trungBinh(ds) {'], [' ', '  let tong = 0;'], [' ', '  for (const d of ds) tong += d;'], [' ', '  return tong / ds.length;'], [' ', '}']]}, terms: {'Hàm (function)': 'một đoạn code có tên, nhận đầu vào và trả kết quả'}},
        {title: 'Nói lại bằng lời của mình', text: ['Dòng 2: bắt đầu tổng bằng 0. Dòng 3: cộng từng điểm vào tổng. Dòng 4: chia tổng cho số điểm. Dòng nào không nói lại được thì nhờ AI giải thích, rồi tự kiểm tra lời giải thích đó.']},
        {title: 'Thử trường hợp đặc biệt', text: ['Danh sách rỗng [] → 0 chia 0 ra NaN (không phải số). Đây là lỗi mà ví dụ [8, 9, 10] không bao giờ cho thấy.'], term: {lines: [{cmd: 'node -e "console.log(trungBinh([]))"'}, {out: 'NaN'}], caption: 'NaN nghĩa là “không phải số”: hàm chưa xử lý danh sách rỗng.'}, terms: {'Trường hợp biên': 'giá trị đặc biệt ở rìa: rỗng, 0, số âm, giá trị lớn nhất'}},
        {title: 'Sửa và thử lại', text: ['Thêm một dòng: danh sách rỗng thì trả 0 (hoặc báo lỗi rõ ràng). Thử lại cả ví dụ cũ lẫn ví dụ mới.'], diff: {file: 'diem.js', lines: [[' ', 'function trungBinh(ds) {'], ['+', '  if (ds.length === 0) return 0;'], [' ', '  let tong = 0;']]}, tip: 'Chạy đúng một ví dụ không chứng minh code đúng. Lỗi hay nằm ở dữ liệu rỗng hoặc giá trị biên.'},
      ],
      lab: {type: 'sort', intro: 'Với hàm tính điểm trung bình, ví dụ nào là trường hợp biên đáng thử?', groups: ['Trường hợp biên, nên thử', 'Ví dụ bình thường'],
        items: [
          {text: 'Danh sách rỗng [].', group: 'Trường hợp biên, nên thử', why: 'Chia cho 0 dễ lỗi.'},
          {text: '[7, 8, 9].', group: 'Ví dụ bình thường', why: 'Ví dụ thường, ít khi lộ lỗi.'},
          {text: 'Có điểm âm [-1, 8].', group: 'Trường hợp biên, nên thử', why: 'Dữ liệu sai cần được xử lý.'},
          {text: 'Chỉ một điểm [10].', group: 'Trường hợp biên, nên thử', why: 'Rìa về số lượng.'},
          {text: '[6, 7, 8, 9].', group: 'Ví dụ bình thường', why: 'Ví dụ thường.'},
          {text: 'Điểm lớn hơn 10 [11].', group: 'Trường hợp biên, nên thử', why: 'Vượt giới hạn cho phép.'},
        ]},
    },
    quiz: [
      q('Hàm chạy đúng với [8, 9, 10] thì?', ['Vẫn cần thử trường hợp biên', 'Chắc chắn đúng', 'Không cần đọc'], 0, 'Một ví dụ chưa đủ.'),
      q('Danh sách rỗng [] là?', ['Trường hợp biên', 'Ví dụ bình thường', 'Không bao giờ xảy ra'], 0, 'Rỗng là rìa hay gây lỗi.'),
      q('Không hiểu một dòng AI viết thì?', ['Nhờ AI giải thích rồi tự kiểm tra lại', 'Bỏ qua', 'Xóa dòng đó'], 0, 'Hiểu rồi mới giữ.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Nói mục tiêu cụ thể.', 'Chỉ rõ tệp liên quan.', 'Nêu ràng buộc: điều không được đổi.', 'Nêu tiêu chí xong và ví dụ.'],
    guided: {
      outcome: 'Viết yêu cầu cho tác tử lập trình đủ rõ để nó chỉ sửa đúng chỗ cần, không tự ý đổi lung tung.',
      analogy: 'Giống dặn thợ sửa nhà: “sửa cái vòi nước bếp bị rỉ, đừng đụng phòng khác, xong thì mở nước thử không rỉ”. Chỉ nói “sửa nhà cho đẹp” thì thợ có thể sơn lại cả nhà.',
      walkthrough: [
        {title: 'Yêu cầu mơ hồ gây gì?', text: ['“Sửa web cho đẹp” → tác tử đổi 14 tệp, đổi cả màu thương hiệu. Nó không đọc được ý em nếu em không nói.'], cc: {highlight: 'answer', lines: [{who: 'you', text: 'sửa web cho đẹp'}, {who: 'claude', text: 'Tôi sẽ đổi bảng màu, phông chữ, bố cục trang chủ và 11 tệp khác…'}], caption: 'Yêu cầu mơ hồ, tác tử tự quyết rất nhiều.'}},
        {title: '5 thành phần của yêu cầu tốt', text: ['1) Mục tiêu. 2) Tệp liên quan. 3) Ràng buộc: điều không được đổi, không thêm thư viện. 4) Tiêu chí xong: kiểm thử nào phải qua. 5) Ví dụ đầu vào và kết quả mong muốn.'], terms: {'Ràng buộc': 'giới hạn phải giữ, ví dụ “không đổi màu”', 'Tiêu chí xong': 'dấu hiệu rõ để biết việc đã xong'}},
        {title: 'Ví dụ yêu cầu tốt', text: ['Đọc yêu cầu mẫu có đủ 5 thành phần dưới đây.'], code: '“Thêm nút Lưu vào form thêm sách (tệp src/form-sach.js). Không đổi màu, phông, bố cục khác; không thêm thư viện. Xong khi: bấm Lưu thì sách hiện trong danh sách và kiểm thử addBook qua. Ví dụ: nhập “Dế Mèn” → danh sách có “Dế Mèn”.”'},
      ],
      lab: {type: 'brief', intro: 'Viết yêu cầu cho tác tử: thêm ô tìm kiếm sách theo tên vào trang danh sách sách của CLB.', sendLabel: '➤ Gửi cho Claude Code (mô phỏng)', exampleLabel: 'Xem yêu cầu mẫu', resultTitle: 'Claude Code: “Tôi đã hiểu phạm vi. Kế hoạch:”', doneText: '✓ Yêu cầu đủ rõ: tác tử biết sửa đâu, không được đụng đâu, khi nào là xong.',
        fields: [
          {key: 'goal', label: '1. Mục tiêu và tệp', placeholder: 'Ví dụ: thêm ô tìm kiếm vào src/danh-sach.js', minLen: 12, any: ['.js', '.html', '.css', 'tệp', 'src', 'file'], ask: 'Em muốn làm gì, ở tệp nào?'},
          {key: 'limit', label: '2. Ràng buộc (không được đổi gì)', placeholder: 'Ví dụ: không đổi giao diện khác, không thêm thư viện', minLen: 10, any: ['không', 'giữ', 'đừng'], ask: 'Có phần nào tôi không được thay đổi không?'},
          {key: 'done', label: '3. Tiêu chí xong', placeholder: 'Ví dụ: kiểm thử timSach qua, gõ “dế” thì chỉ còn sách có chữ “dế”', minLen: 12, any: ['test', 'kiểm thử', 'qua', 'hiện', 'khi'], ask: 'Làm sao biết là đã xong? Kiểm thử nào phải qua?'},
          {key: 'example', label: '4. Ví dụ đầu vào → kết quả', placeholder: 'Ví dụ: gõ “mèn” → còn “Dế Mèn phiêu lưu ký”', minLen: 10, any: ['→', '->', 'thì', 'ra', 'còn'], ask: 'Cho tôi một ví dụ: gõ gì thì ra kết quả gì?'},
        ],
        example: {goal: 'Thêm nút Xóa sách ở tệp src/danh-sach.js.', limit: 'Không đổi màu, bố cục; không thêm thư viện mới.', done: 'Kiểm thử xoaSach qua và bấm Xóa thì sách biến mất khỏi danh sách.', example: 'Bấm Xóa ở “Tắt đèn” → danh sách còn 4 sách, không còn “Tắt đèn”.'},
        plan: v => [`Mục tiêu: ${v.goal}`, `Giữ nguyên: ${v.limit}`, `Xong khi: ${v.done}`, `Kiểm tra bằng ví dụ: ${v.example}`]},
    },
    quiz: [
      q('“Sửa web cho đẹp” có vấn đề gì?', ['Mơ hồ, tác tử tự quyết rất nhiều', 'Quá chi tiết', 'Không có vấn đề'], 0, 'Thiếu mục tiêu, phạm vi, tiêu chí.'),
      q('“Không thêm thư viện mới” thuộc thành phần nào?', ['Ràng buộc', 'Ví dụ', 'Mục tiêu'], 0, 'Đó là giới hạn phải giữ.'),
      q('Tiêu chí xong tốt là?', ['Kiểm thử addBook qua và sách hiện trong danh sách', '“Làm cho xong”', '“Tùy AI”'], 0, 'Kiểm tra được bằng mắt và bằng kiểm thử.'),
    ],
  },
  5: {
    minutes: '30–40 phút',
    steps: ['Hiểu kiểm thử là gì.', 'Viết kiểm thử trước khi nhờ AI viết hàm.', 'Cho AI sửa đến khi kiểm thử qua.', 'Không cho AI sửa kiểm thử cho dễ qua.'],
    guided: {
      outcome: 'Dùng kiểm thử tự động để biết chắc code AI viết chạy đúng, thay vì tin lời “đã sửa xong”.',
      analogy: 'Kiểm thử giống đáp án có sẵn để chấm bài: AI làm bài, máy tự chấm theo đáp án. Nếu để AI sửa luôn đáp án thì bài nào cũng “đúng”.',
      walkthrough: [
        {title: 'Kiểm thử là gì?', text: ['Kiểm thử (test) là đoạn code kiểm tra code khác. Ví dụ: “xepLoai(8.5) phải ra Giỏi”. Máy chạy hàng chục kiểm thử trong một giây.'], diff: {file: 'xep-loai.test.js', lines: [['+', "test('8.5 là Giỏi', () => assert.equal(xepLoai(8.5), 'Giỏi'));"], ['+', "test('6.5 là Khá', () => assert.equal(xepLoai(6.5), 'Khá'));"], ['+', "test('10 là Giỏi', () => assert.equal(xepLoai(10), 'Giỏi'));"], ['+', "test('điểm âm báo lỗi', () => assert.throws(() => xepLoai(-1)));"]]}, terms: {'Kiểm thử (test)': 'code tự kiểm tra code khác có chạy đúng không'}},
        {title: 'Chạy kiểm thử', text: ['Gõ lệnh chạy kiểm thử. ✓ là đạt, ✗ là chưa đạt và máy nói rõ trường hợp nào sai.'], term: {lines: [{cmd: 'npm test'}, {out: '✓ 8.5 là Giỏi\n✓ 6.5 là Khá\n✓ 10 là Giỏi\n✗ điểm âm báo lỗi\n3 đạt, 1 chưa đạt'}]}},
        {title: 'Cách làm với AI', text: ['Viết (hoặc duyệt) kiểm thử trước → nhờ AI viết hàm → chạy kiểm thử → AI sửa đến khi qua hết.'], cc: {highlight: 'answer', lines: [{who: 'you', text: 'Viết hàm xepLoai để 4 kiểm thử trong xep-loai.test.js đều qua. Không sửa tệp kiểm thử.'}, {who: 'claude', text: 'Đã viết xepLoai. Chạy npm test: 4/4 đạt.'}]}},
        {title: 'Đừng để AI sửa kiểm thử cho dễ qua', text: ['Nếu thấy AI đổi “Giỏi” thành “Khá” trong tệp kiểm thử, đó là gian lận đáp án. Nói rõ: “không sửa tệp kiểm thử”.'], tip: 'Kiểm thử qua hết chỉ chứng minh các trường hợp đã viết chạy đúng, không chứng minh hết lỗi.'},
      ],
      lab: TERMINAL_LABS[5],
    },
    quiz: [
      q('Kiểm thử (test) dùng để?', ['Tự động kiểm tra code chạy đúng', 'Làm web đẹp hơn', 'Lưu mật khẩu'], 0, 'Như đáp án để máy tự chấm.'),
      q('AI đổi nội dung tệp kiểm thử để qua thì?', ['Không chấp nhận, đó là sửa đáp án', 'Tốt, nhanh hơn', 'Không quan trọng'], 0, 'Phải sửa code, không sửa đáp án.'),
      q('Kiểm thử qua hết nghĩa là?', ['Các trường hợp đã viết chạy đúng', 'Không còn lỗi nào', 'Không cần xem code'], 0, 'Chỉ chứng minh điều đã kiểm.'),
    ],
  },
  6: {
    minutes: '30–40 phút',
    steps: ['Không dán khóa, mật khẩu vào code hay chat.', 'Cất khóa trong tệp .env.', 'Thêm .env vào .gitignore.', 'Kiểm tra thư viện AI đề xuất trước khi cài.'],
    guided: {
      outcome: 'Giữ bí mật (khóa API, mật khẩu) ngoài code và kiểm tra được thư viện AI đề xuất có đáng tin không.',
      analogy: 'Khóa API như chìa khóa nhà: không dán lên cửa (code công khai), mà cất trong ngăn kéo riêng (.env) và dặn không ai mang ngăn kéo đó ra ngoài (.gitignore).',
      walkthrough: [
        {title: 'Đừng để khóa nằm trong code', text: ['Code có thể được đưa lên GitHub công khai. Khóa nằm trong code là ai cũng thấy và dùng tiền của em.'], diff: {file: 'app.js', lines: [['-', "const KEY = 'sk-abc123-bi-mat';"], ['+', 'const KEY = process.env.API_KEY;']], caption: 'Bỏ khóa viết thẳng, đọc từ biến môi trường.'}, terms: {'Khóa API': 'chuỗi bí mật để dùng một dịch vụ, thường gắn với tiền'}},
        {title: 'Tệp .env và .gitignore', text: ['Tệp .env chứa API_KEY=... nằm trên máy em. Tệp .gitignore ghi .env để Git không bao giờ lưu và đẩy nó lên mạng.'], diff: {file: '.gitignore', lines: [['+', '.env'], ['+', 'node_modules/']]}, terms: {'.env': 'tệp cất bí mật trên máy', '.gitignore': 'danh sách tệp Git bỏ qua'}},
        {title: 'Thư viện lạ có thể là bẫy', text: ['AI đôi khi “bịa” tên thư viện. Kẻ xấu đăng ký đúng tên đó để phát tán mã độc. Trước khi cài, xem: lượt tải mỗi tuần, người duy trì, lần cập nhật gần nhất, kho mã nguồn.'], term: {lines: [{cmd: 'npm view expresss'}, {out: 'expresss · 12 lượt tải/tuần · 1 phiên bản · không có kho mã'}, {cmd: 'npm view express'}, {out: 'express · hàng chục triệu lượt tải/tuần · nhiều người duy trì'}], caption: 'Tên gần giống nhưng chỉ có 12 lượt tải: rất đáng ngờ.'}, tip: 'Không chạy lệnh lạ khi chưa hiểu nó làm gì, kể cả khi AI đề xuất.'},
      ],
      lab: TERMINAL_LABS[6],
    },
    quiz: [
      q('Khóa API nên cất ở đâu?', ['Tệp .env, có ghi trong .gitignore', 'Ngay trong code', 'Trong README'], 0, 'Không bị đưa lên mạng.'),
      q('Tệp .gitignore dùng để?', ['Ghi các tệp Git bỏ qua, không lưu', 'Xóa Git', 'Lưu mật khẩu'], 0, 'Ví dụ .env, node_modules.'),
      q('Thư viện tên gần giống thư viện nổi tiếng nhưng ít lượt tải thì?', ['Nghi ngờ, kiểm tra kỹ hoặc không cài', 'Cài ngay', 'Cài hai lần'], 0, 'Có thể là gói giả mạo.'),
    ],
  },
  7: {
    minutes: '60–90 phút',
    steps: ['Viết yêu cầu rõ cho công cụ chia nhóm.', 'Viết ít nhất 5 kiểm thử.', 'Commit sau mỗi bước chạy được.', 'Viết README và nhật ký dùng AI.'],
    guided: {
      outcome: 'Làm xong một công cụ nhỏ hoàn chỉnh (chia nhóm ngẫu nhiên) có Git, kiểm thử, README và nhật ký phần AI hỗ trợ.',
      analogy: 'Giống nấu một món cho cả lớp ăn: không chỉ nấu ngon trên bếp nhà mình, mà còn ghi công thức (README) để bạn khác nấu lại được, và ghi ai giúp phần nào (nhật ký AI).',
      walkthrough: [
        {title: 'Đồ án gồm những gì?', text: ['1) Công cụ chạy được: chia 40 bạn thành nhóm, không ai trùng. 2) Ít nhất 5 kiểm thử. 3) Lịch sử Git rõ ràng. 4) README hướng dẫn cài và chạy. 5) Nhật ký 5 lần nhờ AI.']},
        {title: 'Kiểm thử cho công cụ chia nhóm', text: ['Kiểm thử nên bắt: đủ 40 bạn sau khi chia, không ai xuất hiện 2 lần, số nhóm đúng, chia 0 bạn không lỗi, số bạn không chia hết vẫn chia được.'], diff: {file: 'chia-nhom.test.js', lines: [['+', "test('không ai bị chia trùng', …)"], ['+', "test('đủ 40 bạn sau khi chia', …)"], ['+', "test('41 bạn chia 4 nhóm vẫn chạy', …)"]]}},
        {title: 'Nhật ký dùng AI', text: ['Mỗi lần nhờ AI ghi 3 cột: em yêu cầu gì, AI đưa gì, em đã sửa hay bỏ gì. Đây là bằng chứng em hiểu và kiểm soát.'], code: 'Lần 3 · Yêu cầu: viết hàm xáo trộn danh sách · AI: dùng sort(() => Math.random() - 0.5) · Em: đổi sang cách Fisher–Yates vì cách cũ xáo không đều.'},
        {title: 'README: để máy khác chạy được', text: ['Ghi: công cụ làm gì, cần cài gì (Node 22), lệnh chạy, lệnh kiểm thử, giới hạn hiện tại. Nhờ một bạn làm theo README trên máy bạn ấy.'], tip: 'Chạy được trên máy em chưa chắc chạy trên máy bạn. Thử trên máy khác là cách kiểm tra README tốt nhất.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình làm đồ án công cụ chia nhóm.', items: ['Tạo kho Git và commit bản trống', 'Viết các kiểm thử mong muốn', 'Nhờ AI viết hàm chia nhóm', 'Chạy kiểm thử, đọc code, sửa lỗi', 'Commit khi kiểm thử qua', 'Viết README và nhật ký AI', 'Nhờ bạn chạy thử theo README'], explain: 'Kiểm thử trước, commit khi đạt, tài liệu sau cùng và kiểm tra trên máy khác.'},
    },
    quiz: [
      q('Nhật ký dùng AI cần ghi?', ['Yêu cầu, kết quả AI, em đã sửa gì', 'Chỉ tên công cụ AI', 'Không cần ghi'], 0, 'Chứng minh em hiểu và kiểm soát.'),
      q('Cách tốt nhất kiểm tra README?', ['Nhờ bạn làm theo trên máy khác', 'Đọc lại một lần', 'Hỏi AI README có đúng không'], 0, 'Thử thật mới biết thiếu bước.'),
      q('Kiểm thử nào quan trọng với công cụ chia nhóm?', ['Không ai bị chia trùng', 'Màu chữ đẹp', 'Tên tệp ngắn'], 0, 'Đúng yêu cầu chính của công cụ.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Mở Claude Code trong thư mục dự án.', 'Hỏi cấu trúc trước khi sửa.', 'Hiểu Claude Code hỏi quyền trước việc rủi ro.', 'Tự mở tệp để kiểm tra lời giải thích.'],
    guided: {
      outcome: 'Mở được Claude Code trong một dự án, nhờ nó giải thích cấu trúc và tự kiểm tra lại các khẳng định của nó.',
      analogy: 'Giống thuê một người hướng dẫn mới đến thăm thư viện: họ đọc nhanh các kệ rồi giới thiệu cho em. Nhưng họ có thể đoán sai mục đích một kệ, nên em vẫn đi xem tận nơi.',
      walkthrough: [
        {title: 'Claude Code dùng ở đâu?', text: ['Claude Code là tác tử lập trình của Anthropic. Dùng được trong terminal (gõ claude), trong ứng dụng Claude trên máy tính (thẻ Code), trên web và trong VS Code, JetBrains.'], term: {lines: [{cmd: 'cd clb-sach'}, {cmd: 'claude'}, {out: '✻ Welcome to Claude Code'}], caption: 'Vào thư mục dự án rồi gõ claude.'}},
        {title: 'Hỏi trước khi sửa', text: ['Việc đầu tiên với dự án lạ: nhờ giải thích, chưa sửa gì.'], cc: {highlight: 'input', lines: [{who: 'you', text: 'Giải thích cấu trúc thư mục và luồng chạy của dự án này. Chưa sửa gì.'}, {who: 'claude', text: 'Dự án có 3 phần: index.html là trang chính, src/app.js xử lý danh sách sách, src/store.js lưu dữ liệu trong trình duyệt…'}], caption: 'Gõ yêu cầu vào ô nhập ở dưới.'}},
        {title: 'Claude Code hỏi quyền', text: ['Trước khi sửa tệp hay chạy lệnh, Claude Code hỏi: Có / Có và không hỏi lại / Không. Em đọc kỹ rồi mới chọn.'], cc: {highlight: 'permission', lines: [{who: 'claude', text: 'Tôi cần chạy kiểm thử để xem dự án có chạy không.'}], permission: 'Chạy lệnh: npm test'}, terms: {'Quyền (permission)': 'sự đồng ý của em trước khi AI làm một việc'}},
        {title: 'Tự kiểm tra 3 khẳng định', text: ['Chọn 3 câu Claude nói (“store.js lưu dữ liệu trong trình duyệt”), mở đúng tệp đó xem có đúng không.'], tip: 'Claude Code đọc được dự án không có nghĩa là nó hiểu đúng mục đích người viết; nó có thể đoán sai.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm quen một dự án lạ bằng Claude Code.', items: ['Mở terminal trong thư mục dự án', 'Gõ claude để bắt đầu', 'Nhờ giải thích cấu trúc, dặn chưa sửa gì', 'Đọc câu trả lời và chọn 3 khẳng định', 'Mở từng tệp để kiểm tra 3 khẳng định đó', 'Ghi lại chỗ Claude nói đúng và chỗ đoán sai'], explain: 'Hiểu dự án và kiểm chứng trước khi giao việc sửa.'},
    },
    quiz: [
      q('Bắt đầu Claude Code trong terminal bằng lệnh?', ['claude', 'start-ai', 'git claude'], 0, 'Vào thư mục dự án rồi gõ claude.'),
      q('Với dự án lạ, nên nhờ Claude Code làm gì trước?', ['Giải thích cấu trúc, chưa sửa gì', 'Sửa hết lỗi ngay', 'Xóa tệp thừa'], 0, 'Hiểu trước, sửa sau.'),
      q('Claude Code nói “store.js lưu dữ liệu” thì em?', ['Mở store.js kiểm tra', 'Tin luôn', 'Bỏ qua'], 0, 'Tự kiểm chứng khẳng định.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Biết CLAUDE.md để làm gì.', 'Tạo bản nháp bằng /init.', 'Viết ngắn: lệnh, quy ước, điều cấm.', 'Thử lại yêu cầu sau khi có tệp.'],
    guided: {
      outcome: 'Viết được tệp CLAUDE.md ngắn để Claude Code nhớ quy ước của dự án ở mọi phiên.',
      analogy: 'CLAUDE.md giống tờ “nội quy” dán ở cửa phòng thí nghiệm: ai vào cũng đọc trước. Nội quy ngắn thì người ta nhớ; dài 10 trang thì không ai đọc hết.',
      walkthrough: [
        {title: 'Vấn đề: mỗi phiên lại quên', text: ['Nhóm thống nhất dùng pnpm, nhưng mỗi phiên mới Claude Code lại gõ npm. Vì mỗi phiên bắt đầu không nhớ phiên trước.']},
        {title: 'CLAUDE.md và lệnh /init', text: ['CLAUDE.md đặt ở thư mục gốc dự án. Claude Code đọc nó đầu mỗi phiên. Gõ /init để Claude tự đọc dự án và viết bản nháp, em sửa lại cho đúng.'], cc: {highlight: 'slash', slash: [['/init', 'tạo bản nháp CLAUDE.md'], ['/memory', 'mở để sửa CLAUDE.md'], ['/clear', 'bắt đầu cuộc trò chuyện mới']]}, terms: {'CLAUDE.md': 'tệp ghi quy ước dự án cho Claude Code', 'AGENTS.md': 'tệp tương tự, nhiều công cụ AI khác cùng đọc'}},
        {title: 'Mẫu CLAUDE.md ngắn', text: ['Chỉ ghi điều thật sự cần: lệnh, quy ước, điều cấm.'], diff: {file: 'CLAUDE.md', lines: [['+', '# CLB Sách'], ['+', '- Cài: pnpm install · Chạy: pnpm dev · Kiểm thử: pnpm test'], ['+', '- Dùng pnpm, KHÔNG dùng npm'], ['+', '- Chữ hiển thị bằng tiếng Việt có dấu'], ['+', '- Không sửa tệp .env; không thêm thư viện khi chưa hỏi'], ['+', '- Chạy pnpm test trước khi báo xong']]}, tip: 'CLAUDE.md quá dài làm AI loãng chú ý. Giữ khoảng 10–15 dòng cho dự án nhỏ.'},
      ],
      lab: {type: 'sort', intro: 'Dòng nào nên ghi vào CLAUDE.md của dự án CLB Sách?', groups: ['Nên ghi vào CLAUDE.md', 'Không nên ghi'],
        items: [
          {text: 'Lệnh kiểm thử: pnpm test.', group: 'Nên ghi vào CLAUDE.md', why: 'Lệnh dùng thường xuyên.'},
          {text: 'Khóa API của dịch vụ gửi thư.', group: 'Không nên ghi', why: 'Bí mật không bao giờ để trong tệp được commit.'},
          {text: 'Dùng pnpm, không dùng npm.', group: 'Nên ghi vào CLAUDE.md', why: 'Quy ước nhóm.'},
          {text: 'Chép nguyên 30 trang tài liệu thư viện React.', group: 'Không nên ghi', why: 'Quá dài, làm loãng chú ý.'},
          {text: 'Không sửa tệp .env.', group: 'Nên ghi vào CLAUDE.md', why: 'Điều cấm quan trọng.'},
          {text: 'Nhật ký chi tiết mọi buổi họp nhóm.', group: 'Không nên ghi', why: 'Không giúp Claude làm việc với code.'},
        ]},
    },
    quiz: [
      q('Claude Code đọc CLAUDE.md khi nào?', ['Đầu mỗi phiên làm việc', 'Chỉ khi cài đặt', 'Không bao giờ'], 0, 'Nên quy ước được nhớ ở mọi phiên.'),
      q('Lệnh /init làm gì?', ['Tạo bản nháp CLAUDE.md từ dự án', 'Xóa dự án', 'Đẩy lên GitHub'], 0, 'Em sửa lại bản nháp cho đúng.'),
      q('CLAUDE.md tốt thì?', ['Ngắn, chỉ điều thật sự cần', 'Càng dài càng tốt', 'Chứa mật khẩu'], 0, 'Ngắn thì AI chú ý đúng chỗ.'),
    ],
  },
  10: {
    minutes: '30–40 phút',
    steps: ['Bật Plan mode trước thay đổi lớn.', 'Đọc kế hoạch, bỏ bước không cần.', 'Chọn chế độ quyền phù hợp.', 'Vẫn xem lại thay đổi trước khi lưu.'],
    guided: {
      outcome: 'Dùng Plan mode để duyệt kế hoạch trước khi Claude Code sửa, và chọn chế độ quyền hợp với từng việc.',
      analogy: 'Plan mode giống xem bản vẽ trước khi xây: thợ vẽ ra định làm gì, em gạch bỏ chỗ không muốn, rồi mới cho đập tường. Sửa trên giấy rẻ hơn sửa tường.',
      walkthrough: [
        {title: 'Plan mode: chỉ lập kế hoạch', text: ['Ở Plan mode, Claude Code chỉ đọc và lập kế hoạch, không sửa tệp nào. Bấm Shift+Tab để đổi chế độ cho đến khi thấy “plan mode”.'], cc: {highlight: 'plan', mode: 'plan', lines: [{who: 'you', text: 'Thêm chức năng đăng nhập cho trang quản lý sách'}], plan: ['Đọc src/app.js và src/store.js', 'Tạo src/dang-nhap.js', 'Sửa src/thanh-toan.js cho đồng bộ', 'Thêm kiểm thử dang-nhap.test.js'], caption: 'Kế hoạch hiện ra, chưa có tệp nào bị sửa.'}, terms: {'Plan mode': 'chế độ AI chỉ đọc và lập kế hoạch, không sửa'}},
        {title: 'Duyệt và gạch bước thừa', text: ['Bước “sửa thanh-toan.js” không liên quan đăng nhập. Em nhắn: “Bỏ bước 3, không đụng thanh-toan.js”, rồi mới đồng ý làm.']},
        {title: 'Các chế độ quyền', text: ['Hỏi trước mỗi thao tác: an toàn nhất, hợp khi mới học. Tự chấp nhận sửa tệp: nhanh hơn, vẫn hỏi khi chạy lệnh. Auto mode: tự làm, có lớp kiểm tra chặn thao tác nguy hiểm.'], cc: {highlight: 'mode', mode: 'ask', caption: 'Dòng dưới cùng cho biết chế độ đang dùng.'}, tip: 'Chế độ nào cũng không thay được việc em xem lại thay đổi (diff) trước khi commit.'},
      ],
      lab: {type: 'plan', intro: 'Claude Code đưa kế hoạch ở Plan mode. Duyệt từng bước.', task: 'Thêm chức năng đăng nhập cho trang quản lý sách, không đụng phần thanh toán.',
        steps: [
          {text: 'Đọc src/app.js để hiểu trang đang chạy thế nào.', ok: ['keep'], why: 'Đọc trước là cần thiết.'},
          {text: 'Tạo tệp src/dang-nhap.js cho form đăng nhập.', ok: ['keep'], why: 'Đúng việc.'},
          {text: 'Sửa src/thanh-toan.js “cho đồng bộ”.', ok: ['remove'], why: 'Em đã nói không đụng thanh toán.'},
          {text: 'Lưu mật khẩu người dùng dạng chữ thường trong trình duyệt.', ok: ['remove', 'ask'], why: 'Không an toàn; phải hỏi lại cách làm đúng.'},
          {text: 'Thêm kiểm thử cho đăng nhập đúng và sai mật khẩu.', ok: ['keep'], why: 'Có bằng chứng chạy đúng.'},
        ], result: 'Đã cập nhật kế hoạch: bỏ bước sửa thanh-toan.js, hỏi lại cách lưu mật khẩu. Em đồng ý thì tôi bắt đầu.'},
    },
    quiz: [
      q('Ở Plan mode, Claude Code?', ['Chỉ đọc và lập kế hoạch, chưa sửa tệp', 'Sửa tất cả ngay', 'Tắt máy'], 0, 'Em duyệt trước.'),
      q('Phím đổi chế độ trong Claude Code?', ['Shift+Tab', 'Ctrl+Z', 'F5'], 0, 'Bấm nhiều lần để xoay vòng các chế độ.'),
      q('Người mới học nên dùng chế độ nào?', ['Hỏi trước mỗi thao tác', 'Tự làm hết không hỏi', 'Không chế độ nào'], 0, 'An toàn nhất để học.'),
    ],
  },
  11: {
    minutes: '30–40 phút',
    steps: ['Xem diff từng tệp.', 'Giữ tệp đúng, hoàn tác tệp sai.', 'Chạy kiểm thử rồi commit.', 'Viết lời nhắn commit rõ ràng.'],
    guided: {
      outcome: 'Đọc được diff, chỉ giữ thay đổi đúng, hoàn tác phần thừa và commit với lời nhắn rõ ràng.',
      analogy: 'Diff giống bài kiểm tra được thầy chấm bằng bút đỏ: gạch chỗ bỏ, viết thêm chỗ mới. Nhìn là biết đổi gì, không phải đọc lại cả bài.',
      walkthrough: [
        {title: 'Đọc diff', text: ['Dòng có dấu − (nền đỏ) là bị xóa. Dòng có dấu + (nền xanh) là thêm mới. Dòng không dấu giữ nguyên.'], diff: {file: 'src/danh-sach.js', lines: [[' ', 'function hienSach(ds) {'], ['-', '  ds.forEach(s => ve(s));'], ['+', '  ds.filter(s => !s.daXoa).forEach(s => ve(s));'], [' ', '}']], caption: 'Thay đổi: chỉ vẽ sách chưa bị xóa.'}, terms: {'Diff': 'bảng so sánh: dòng nào thêm, dòng nào xóa'}},
        {title: 'Chỉ giữ phần đúng', text: ['Tác tử sửa 6 tệp, em chỉ muốn giữ 2. Xem git status, giữ 2 tệp đúng, hoàn tác 4 tệp còn lại bằng git restore.'], term: {lines: [{cmd: 'git status --short'}, {out: ' M src/danh-sach.js\n M src/xoa-sach.js\n M src/mau-sac.css\n M README.md\n M package.json\n M src/thanh-toan.js'}, {cmd: 'git restore src/mau-sac.css README.md package.json src/thanh-toan.js'}]}},
        {title: 'Checkpoint của Claude Code', text: ['Claude Code tự lưu checkpoint trước mỗi lần sửa. Bấm Esc hai lần hoặc gõ /rewind để quay về lúc trước. Git là lớp an toàn thứ hai, giữ lâu dài.'], cc: {highlight: 'slash', slash: [['/rewind', 'quay lại checkpoint trước đó'], ['/diff', 'xem các thay đổi chưa commit']]}, terms: {'Checkpoint': 'điểm lưu tự động trước mỗi lần AI sửa'}},
        {title: 'Lời nhắn commit rõ ràng', text: ['Mẫu: động từ + việc + lý do. “Hide deleted books in list so members only see available ones” tốt hơn nhiều so với “update”.'], term: {lines: [{cmd: 'npm test'}, {out: '12 đạt'}, {cmd: 'git add src/danh-sach.js src/xoa-sach.js'}, {cmd: 'git commit -m "Hide deleted books in list so members only see available ones"'}]}, tip: 'Commit tất cả một lần với lời nhắn “update” làm mất khả năng tìm lại thay đổi gây lỗi.'},
      ],
      lab: TERMINAL_LABS[11],
    },
    quiz: [
      q('Trong diff, dòng có dấu + là?', ['Dòng được thêm mới', 'Dòng bị xóa', 'Dòng lỗi'], 0, 'Dấu − là bị xóa.'),
      q('Quay lại lúc trước khi Claude Code sửa bằng?', ['Esc hai lần hoặc /rewind', 'Tắt máy', 'Xóa thư mục'], 0, 'Checkpoint tự động.'),
      q('Lời nhắn commit nào tốt nhất?', ['“Hide deleted books in list so members only see available ones”', '“update”', '“sửa”'], 0, 'Động từ + việc + lý do.'),
    ],
  },
  12: {
    minutes: '30–40 phút',
    steps: ['Dùng lệnh gạch chéo có sẵn.', 'Đóng gói việc lặp lại thành skill.', 'Hiểu tác tử con làm việc riêng.', 'Chỉ dùng tác tử con cho việc độc lập.'],
    guided: {
      outcome: 'Dùng lệnh có sẵn, tự tạo skill cho việc lặp lại và biết khi nào nên dùng tác tử con.',
      analogy: 'Skill giống tờ công thức nấu ăn dán trong bếp: lần nào nấu món đó cũng làm đủ bước, không phải dặn lại. Tác tử con giống nhờ thêm người phụ bếp: hợp khi mỗi người làm món riêng, không hợp khi cùng chờ một nồi.',
      walkthrough: [
        {title: 'Lệnh gạch chéo', text: ['Gõ / để thấy danh sách lệnh. Ví dụ /review rà soát code, /security-review tìm lỗ hổng bảo mật, /clear bắt đầu cuộc trò chuyện mới.'], cc: {highlight: 'slash', slash: [['/review', 'rà soát thay đổi'], ['/security-review', 'tìm lỗi bảo mật'], ['/clear', 'trò chuyện mới'], ['/kiem-tra-nop-bai', 'skill em tự tạo']]}},
        {title: 'Tự tạo skill', text: ['Skill là một thư mục trong .claude/skills/, có tệp SKILL.md ghi tên, khi nào dùng và các bước. Claude dùng skill khi việc khớp mô tả, hoặc khi em gõ /tên-skill.'], diff: {file: '.claude/skills/kiem-tra-nop-bai/SKILL.md', lines: [['+', '---'], ['+', 'name: kiem-tra-nop-bai'], ['+', 'description: Kiểm tra dự án trước khi nộp bài'], ['+', '---'], ['+', '1. Chạy npm test, báo số đạt/chưa đạt'], ['+', '2. Tìm khóa API hoặc mật khẩu trong code'], ['+', '3. Kiểm tra README có lệnh chạy đúng'], ['+', '4. Kiểm tra không còn console.log thừa'], ['+', '5. Kiểm tra chữ tiếng Việt có dấu'], ['+', '6. Liệt kê việc còn thiếu']]}, terms: {'Skill': 'quy trình đóng gói sẵn để Claude làm lại đúng cách'}},
        {title: 'Tác tử con (subagent)', text: ['Tác tử con là một Claude khác làm việc trong ngữ cảnh riêng, xong thì báo kết quả gọn về phiên chính. Hợp với việc độc lập: tìm kiếm rộng trong dự án, rà soát một phần.'], tip: 'Thêm tác tử con không làm nhanh hơn nếu các phần phụ thuộc nhau; chúng chỉ hợp với việc độc lập.', terms: {'Tác tử con (subagent)': 'trợ lý phụ làm một phần việc riêng rồi báo lại'}},
      ],
      lab: {type: 'sort', intro: 'Mỗi việc nên làm bằng cách nào?', groups: ['Dùng lệnh có sẵn', 'Tạo skill riêng', 'Giao tác tử con'],
        items: [
          {text: 'Rà soát lỗi bảo mật trong thay đổi vừa làm.', group: 'Dùng lệnh có sẵn', why: '/security-review có sẵn.'},
          {text: 'Mỗi lần nộp bài đều kiểm tra cùng 6 mục.', group: 'Tạo skill riêng', why: 'Việc lặp lại, đóng gói một lần.'},
          {text: 'Tìm mọi chỗ dùng hàm cũ trong 200 tệp, trong lúc em làm việc khác.', group: 'Giao tác tử con', why: 'Tìm kiếm rộng, độc lập.'},
          {text: 'Bắt đầu cuộc trò chuyện mới cho việc mới.', group: 'Dùng lệnh có sẵn', why: '/clear.'},
          {text: 'Quy trình viết báo cáo tuần theo mẫu của CLB.', group: 'Tạo skill riêng', why: 'Lặp lại hằng tuần.'},
          {text: 'Rà soát riêng phần giao diện trong khi phiên chính sửa phần dữ liệu.', group: 'Giao tác tử con', why: 'Hai phần độc lập.'},
        ]},
    },
    quiz: [
      q('Skill trong Claude Code là?', ['Quy trình đóng gói sẵn trong SKILL.md', 'Một loại virus', 'Tên mô hình AI'], 0, 'Dùng lại cho việc lặp lại.'),
      q('Tác tử con hợp với việc nào?', ['Việc độc lập, như tìm kiếm rộng', 'Việc phụ thuộc chặt vào nhau', 'Mọi việc'], 0, 'Phụ thuộc nhau thì không nhanh hơn.'),
      q('Gõ ký tự nào để xem danh sách lệnh?', ['/', '#', '@'], 0, 'Lệnh gạch chéo.'),
    ],
  },
  13: {
    minutes: '30–40 phút',
    steps: ['Hiểu hook chạy tự động lúc nào.', 'Hook định dạng code sau khi sửa.', 'Hook chặn sửa tệp nhạy cảm.', 'Chỉ dùng hook mình hiểu.'],
    guided: {
      outcome: 'Thiết kế được hook tự định dạng code và chặn sửa tệp bí mật, và hiểu rủi ro của hook lạ.',
      analogy: 'Hook giống cảm biến tự động ở cửa: ai đi qua là đèn tự bật (định dạng code), ai mang đồ cấm thì chuông kêu và cửa không mở (chặn sửa .env). Không cần ai nhớ bật đèn.',
      walkthrough: [
        {title: 'Hook là gì?', text: ['Hook là lệnh chạy tự động ở thời điểm định sẵn: trước khi Claude dùng công cụ (PreToolUse), sau khi dùng xong (PostToolUse)… Hook do em cấu hình và chạy thật trên máy, không phụ thuộc AI có nhớ hay không.'], terms: {'Hook': 'lệnh tự chạy khi một sự kiện xảy ra', 'Định dạng code': 'sắp xếp khoảng trắng, xuống dòng cho gọn đẹp'}},
        {title: 'Hook 1: tự định dạng sau khi sửa', text: ['Sau mỗi lần Claude sửa tệp (Edit hoặc Write), chạy công cụ định dạng. Bản nộp luôn gọn gàng.'], diff: {file: '.claude/settings.json (rút gọn)', lines: [['+', '"PostToolUse": [{'], ['+', '  "matcher": "Edit|Write",'], ['+', '  "hooks": [{"type": "command", "command": "npx prettier --write ."}]'], ['+', '}]']]}},
        {title: 'Hook 2: chặn sửa .env', text: ['Trước khi Claude sửa tệp, một đoạn kiểm tra xem tên tệp có phải .env không. Nếu đúng, hook trả mã thoát 2 để chặn và báo lý do cho Claude.'], cc: {highlight: 'answer', lines: [{who: 'claude', text: 'Tôi sẽ thêm API_KEY vào .env'}, {who: 'tool', text: 'Hook đã chặn: không được sửa tệp .env'}], caption: 'Hook chặn trước khi tệp bị sửa.'}},
        {title: 'Rủi ro của hook', text: ['Hook chạy lệnh với quyền của em. Hook chép từ nguồn lạ có thể chạy mã độc mỗi lần AI sửa tệp. Hook viết sai có thể xóa nhầm tệp.'], tip: 'Chỉ dùng hook em đọc hiểu từng dòng; thử trên dự án mẫu trước.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên làm bằng hook, việc nào nên ghi trong CLAUDE.md?', groups: ['Dùng hook (bắt buộc, tự động)', 'Ghi trong CLAUDE.md (hướng dẫn)'],
        items: [
          {text: 'Luôn chạy định dạng code sau khi sửa tệp .js.', group: 'Dùng hook (bắt buộc, tự động)', why: 'Phải xảy ra mọi lần, không phụ thuộc AI nhớ.'},
          {text: 'Ưu tiên tên biến tiếng Anh dễ hiểu.', group: 'Ghi trong CLAUDE.md (hướng dẫn)', why: 'Quy ước, cần AI hiểu và áp dụng.'},
          {text: 'Tuyệt đối chặn mọi lần sửa tệp .env.', group: 'Dùng hook (bắt buộc, tự động)', why: 'Chặn chắc chắn, không chỉ nhắc.'},
          {text: 'Giải thích ngắn trước khi sửa nhiều tệp.', group: 'Ghi trong CLAUDE.md (hướng dẫn)', why: 'Cách làm việc, không phải lệnh máy.'},
          {text: 'Chạy kiểm thử tự động mỗi khi Claude báo xong.', group: 'Dùng hook (bắt buộc, tự động)', why: 'Tự động, có kết quả thật.'},
        ]},
    },
    quiz: [
      q('Hook khác CLAUDE.md ở chỗ?', ['Hook chạy thật, tự động; CLAUDE.md chỉ là hướng dẫn', 'Giống hệt nhau', 'Hook là ảnh'], 0, 'Hook không phụ thuộc AI có nhớ.'),
      q('Hook chạy lệnh với quyền của ai?', ['Của em, trên máy em', 'Của Anthropic', 'Không ai'], 0, 'Vì vậy hook lạ rất rủi ro.'),
      q('Hook PostToolUse chạy khi nào?', ['Sau khi Claude dùng xong một công cụ', 'Trước khi bật máy', 'Khi tắt Wi-Fi'], 0, 'Ví dụ sau khi sửa tệp.'),
    ],
  },
  14: {
    minutes: '30–40 phút',
    steps: ['Hiểu MCP nối Claude Code với nguồn bên ngoài.', 'Thêm server bằng claude mcp add.', 'Chọn phạm vi local, project hoặc user.', 'Chỉ cho quyền đọc khi đủ dùng.'],
    guided: {
      outcome: 'Kết nối Claude Code với nguồn tài liệu hoặc issue qua MCP đúng phạm vi và kiểm tra nguồn nó dùng.',
      analogy: 'MCP giống thẻ thư viện: có thẻ thì Claude vào đọc được sách (tài liệu, issue). Thẻ “chỉ đọc” an toàn hơn thẻ “được viết lên sách”.',
      walkthrough: [
        {title: 'MCP để làm gì?', text: ['Mặc định Claude Code chỉ thấy tệp trong dự án. Qua MCP, nó đọc được tài liệu thư viện mới nhất, issue GitHub, cơ sở dữ liệu…'], terms: {'MCP': 'chuẩn chung để nối AI với công cụ và dữ liệu bên ngoài', 'Issue': 'phiếu ghi lỗi hoặc việc cần làm trên GitHub'}},
        {title: 'Thêm một server', text: ['Lệnh claude mcp add, chọn phạm vi bằng --scope. Phạm vi project ghi vào tệp .mcp.json để cả nhóm dùng chung. Gõ /mcp để xem trạng thái.'], term: {lines: [{cmd: 'claude mcp add --transport http --scope project tai-lieu https://example.com/mcp'}, {out: 'Added HTTP MCP server tai-lieu to project config (.mcp.json)'}], caption: 'Địa chỉ ở đây là ví dụ; dùng địa chỉ thật của dịch vụ em tin cậy.'}},
        {title: 'Ba phạm vi', text: ['local: chỉ em, chỉ dự án này. project: cả nhóm, lưu trong .mcp.json. user: chỉ em, mọi dự án.'], tip: 'Server cơ sở dữ liệu có quyền ghi vào dữ liệu thật là rủi ro lớn. Dùng bản sao hoặc quyền chỉ đọc.'},
        {title: 'Kiểm tra nguồn Claude dùng', text: ['Giao việc cần tra tài liệu rồi hỏi: “Em lấy thông tin này từ đâu?”. Mở nguồn đó kiểm tra.'], cc: {highlight: 'answer', lines: [{who: 'you', text: 'Sửa lỗi ở issue #12, tra tài liệu thư viện bản mới nhất'}, {who: 'tool', text: 'tai-lieu · đọc trang “Upgrade guide v5”'}, {who: 'claude', text: 'Lỗi do hàm cũ bị bỏ ở bản 5. Nguồn: Upgrade guide v5.'}]}},
      ],
      lab: {type: 'sort', intro: 'Mỗi kết nối nên ở phạm vi nào, hoặc có nên thêm không?', groups: ['project (cả nhóm)', 'local hoặc user (riêng em)', 'Không nên thêm'],
        items: [
          {text: 'Server tài liệu thư viện cả nhóm dùng cho dự án CLB.', group: 'project (cả nhóm)', why: 'Dùng chung, lưu trong .mcp.json.'},
          {text: 'Server ghi chú cá nhân của em.', group: 'local hoặc user (riêng em)', why: 'Chỉ em cần.'},
          {text: 'Server cơ sở dữ liệu thật của trường có quyền ghi.', group: 'Không nên thêm', why: 'Rủi ro mất hoặc sửa nhầm dữ liệu thật.'},
          {text: 'Server lạ chép từ diễn đàn, không rõ ai làm.', group: 'Không nên thêm', why: 'Không biết nó làm gì với dữ liệu.'},
          {text: 'Server issue GitHub của kho dự án nhóm.', group: 'project (cả nhóm)', why: 'Cả nhóm cùng sửa lỗi theo issue.'},
        ]},
    },
    quiz: [
      q('Phạm vi project lưu cấu hình MCP ở đâu?', ['Tệp .mcp.json trong dự án', 'Tệp .env', 'Không lưu'], 0, 'Commit được để cả nhóm dùng.'),
      q('Gõ lệnh nào để xem trạng thái server MCP?', ['/mcp', '/delete', '/music'], 0, 'Xem server nào đang kết nối.'),
      q('Server cơ sở dữ liệu thật nên?', ['Dùng bản sao hoặc quyền chỉ đọc', 'Cho quyền ghi hết', 'Chia sẻ công khai'], 0, 'Tránh hỏng dữ liệu thật.'),
    ],
  },
};
