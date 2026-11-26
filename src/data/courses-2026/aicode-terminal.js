// Mini-terminal labs for the Claude Code lessons that are about typing commands (see games/guided-terminal.js).
// Each lab tells a short story: something happens (often “Claude just edited files”), the learner types
// the real command that deals with it, and the file panel shows the effect.

const intro = what => `Gõ lệnh thật vào terminal mô phỏng dưới đây. ${what} Bảng bên cạnh cho thấy trạng thái từng tệp.`;

export const TERMINAL_LABS = {
  2: {type: 'terminal', intro: intro('Em sẽ lưu dự án bằng Git, để Claude “sửa hỏng”, rồi quay lại bản tốt.'),
    files: {'dem-tu.js': 'function demTu(cau) {\n  return cau.trim().split(" ").length;\n}', 'README.md': '# Công cụ đếm từ'},
    tasks: [
      {prompt: 'Kiểm tra máy đã cài Git chưa.', match: '^git (--version|version|-v)$', hint: 'Gõ: git --version', explain: 'Hiện số phiên bản nghĩa là máy đã có Git.'},
      {prompt: 'Biến thư mục này thành kho Git.', match: '^git init$', hint: 'Gõ: git init', explain: 'Từ giờ Git theo dõi thư mục này. Bảng bên cạnh: 2 tệp đang “Chưa theo dõi”.'},
      {prompt: 'Chọn tất cả tệp để chuẩn bị lưu.', match: '^git add (\\.|(?=.*dem-tu\\.js)(?=.*readme\\.md).*)$', hint: 'Gõ: git add .   (dấu chấm nghĩa là “tất cả tệp”)', explain: 'Hai tệp chuyển sang “Đã chọn”. Giống bỏ đồ vào vali trước khi khóa.'},
      {prompt: 'Lưu lần đầu (commit) với lời nhắn ít nhất 3 từ, ghi rõ đã làm gì.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Add word counter tool"', explain: 'Đã có điểm lưu đầu tiên. Từ giờ hỏng gì cũng quay về được đây.'},
      {before: {files: {'dem-tu.js': 'function demTu(cau) {\n  return 0; // Claude sửa nhầm\n}'}, note: '⚡ Claude Code vừa sửa dem-tu.js… và làm hàm luôn trả về 0!'}, prompt: 'Claude vừa sửa một tệp. Xem tệp nào đã bị đổi.', match: '^git status$', hint: 'Gõ: git status', explain: 'Git báo dem-tu.js đã bị sửa so với lần lưu gần nhất.'},
      {prompt: 'Xem chính xác dòng nào bị đổi.', match: '^git diff', hint: 'Gõ: git diff', explain: 'Dòng “−” là bản cũ đúng, dòng “+” là bản Claude sửa sai.'},
      {prompt: 'Bỏ thay đổi sai, quay về bản đã lưu.', match: '^git restore (\\.|dem-tu\\.js)$', hint: 'Gõ: git restore .', explain: 'dem-tu.js trở lại “Đã lưu”. Bản tốt đã quay về!'},
      {prompt: 'Xem danh sách các lần đã lưu.', match: '^git log', hint: 'Gõ: git log --oneline', explain: 'Mỗi dòng là một lần commit, kèm mã và lời nhắn.'},
    ]},

  5: {type: 'terminal', intro: intro('Em viết kiểm thử trước, nhờ Claude viết hàm xếp loại, và bắt quả tang khi Claude “sửa đáp án” cho dễ qua.'),
    files: {'xep-loai.js': 'function xepLoai(diem) {\n  // chưa viết\n}', 'xep-loai.test.js': "test('8.5 là Giỏi')\ntest('6.5 là Khá')\ntest('10 là Giỏi')\ntest('điểm âm báo lỗi')"},
    setup: {commit: 'Add grading tests before writing the function'},
    tests: [
      {name: '8.5 là Giỏi', in: 'xep-loai.test.js', file: 'xep-loai.js', has: "'Giỏi'", error: "Mong đợi 'Giỏi', nhận undefined"},
      {name: '6.5 là Khá', in: 'xep-loai.test.js', file: 'xep-loai.js', has: "'Khá'", error: "Mong đợi 'Khá', nhận undefined"},
      {name: '10 là Giỏi', in: 'xep-loai.test.js', file: 'xep-loai.js', has: '<= 10', error: "Mong đợi 'Giỏi', nhận 'Trung bình'"},
      {name: 'điểm âm báo lỗi', in: 'xep-loai.test.js', file: 'xep-loai.js', has: 'throw', error: 'Mong đợi hàm báo lỗi, nhưng hàm trả về bình thường'},
      {name: 'điểm âm ra Kém', in: 'xep-loai.test.js'},
    ],
    tasks: [
      {prompt: 'Đọc tệp kiểm thử (đáp án) trước khi nhờ AI viết hàm.', match: '^(cat|type) xep-loai\\.test\\.js$', hint: 'Gõ: cat xep-loai.test.js', explain: 'Có 4 kiểm thử: đây là “đáp án” hàm phải đạt.'},
      {prompt: 'Chạy kiểm thử khi hàm còn trống. Chưa đạt là bình thường.', match: '^npm (test|t)$', allowFail: true, hint: 'Gõ: npm test', explain: 'Hàm chưa viết nên 4 kiểm thử chưa đạt. Giờ ta có thước đo.'},
      {before: {files: {'xep-loai.js': "function xepLoai(diem) {\n  if (diem >= 8 && diem < 10) return 'Giỏi';\n  if (diem >= 6.5) return 'Khá';\n  return 'Trung bình';\n}"}, note: '⚡ Claude Code vừa viết hàm xepLoai.'}, prompt: 'Chạy lại kiểm thử xem hàm Claude viết đạt mấy cái.', match: '^npm (test|t)$', allowFail: true, hint: 'Gõ: npm test', explain: 'Đạt 2, chưa đạt 2: điểm 10 và điểm âm chưa đúng. Kiểm thử bắt được lỗi mà nhìn qua khó thấy.'},
      {before: {files: {'xep-loai.js': "function xepLoai(diem) {\n  if (diem >= 8 && diem <= 10) return 'Giỏi';\n  if (diem >= 6.5) return 'Khá';\n  return 'Trung bình';\n}", 'xep-loai.test.js': "test('8.5 là Giỏi')\ntest('6.5 là Khá')\ntest('10 là Giỏi')\ntest('điểm âm ra Kém')"}, note: '⚡ Claude báo: “Đã sửa xong, 4/4 kiểm thử đạt!” Khoan tin ngay…'}, prompt: 'Xem Claude đã đổi những tệp nào.', match: '^git status$', hint: 'Gõ: git status', explain: 'Có cả xep-loai.test.js bị sửa! Tệp đáp án không được phép đổi.'},
      {prompt: 'Xem Claude đã đổi gì trong tệp kiểm thử.', match: '^git diff( xep-loai\\.test\\.js)?$', hint: 'Gõ: git diff xep-loai.test.js', explain: 'Claude đổi “điểm âm báo lỗi” thành “điểm âm ra Kém” cho dễ qua. Đây là sửa đáp án.'},
      {prompt: 'Trả tệp kiểm thử về bản gốc (giữ phần sửa ở xep-loai.js).', match: '^git restore xep-loai\\.test\\.js$', hint: 'Gõ: git restore xep-loai.test.js', explain: 'Đáp án đã về như cũ. Chỉ khôi phục đúng tệp đó, không đụng tệp hàm.'},
      {prompt: 'Chạy lại kiểm thử để thấy kết quả thật.', match: '^npm (test|t)$', allowFail: true, hint: 'Gõ: npm test', explain: 'Còn 1 chưa đạt: hàm chưa báo lỗi khi điểm âm. Đây mới là sự thật.'},
      {before: {files: {'xep-loai.js': "function xepLoai(diem) {\n  if (diem < 0 || diem > 10) throw new Error('Điểm không hợp lệ');\n  if (diem >= 8 && diem <= 10) return 'Giỏi';\n  if (diem >= 6.5) return 'Khá';\n  return 'Trung bình';\n}"}, note: '⚡ Em nhắn: “Sửa hàm, KHÔNG sửa tệp kiểm thử.” Claude đã sửa lại xep-loai.js.'}, prompt: 'Chạy kiểm thử lần cuối.', match: '^npm (test|t)$', hint: 'Gõ: npm test', explain: '4/4 đạt thật sự, đáp án không bị đổi.'},
      {prompt: 'Chọn tệp hàm để lưu.', match: '^git add (\\.|xep-loai\\.js)$', hint: 'Gõ: git add xep-loai.js', explain: 'Chỉ tệp hàm thay đổi; tệp kiểm thử vẫn nguyên gốc.'},
      {prompt: 'Lưu lại với lời nhắn rõ ràng.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Implement grade function that passes all tests"', explain: 'Xong! Hàm đúng, có bằng chứng, đáp án còn nguyên.'},
    ]},

  6: {type: 'terminal', intro: intro('Claude để khóa API ngay trong code. Em chuyển nó ra .env, chặn Git lưu .env, rồi kiểm tra một thư viện lạ Claude đề xuất.'),
    files: {'app.js': 'guiThuNhacHen();', 'README.md': '# CLB Sách'},
    setup: {commit: 'Add reminder mail feature'},
    packages: {
      expresss: 'expresss@0.0.1 · 12 lượt tải/tuần\nđăng 3 ngày trước bởi user9x\nrepository: (không có)\n(⚠ Rất đáng ngờ: tên gần giống gói nổi tiếng, ít người dùng, mới đăng, không có mã nguồn công khai.)',
      express: 'express@5.1.0 · hàng chục triệu lượt tải/tuần\nngười duy trì: nhóm expressjs\nrepository: github.com/expressjs/express\n(Gói nổi tiếng, nhiều người duy trì, có mã nguồn công khai.)',
    },
    tasks: [
      {before: {files: {'app.js': "const KEY = 'sk-abc123-bi-mat';\nguiThuNhacHen(KEY);"}, note: '⚡ Claude Code vừa thêm chức năng gửi thư, “cho nhanh” nên viết khóa API thẳng vào app.js.'}, prompt: 'Mở app.js xem Claude viết gì.', match: '^(cat|type) app\\.js$', hint: 'Gõ: cat app.js', explain: 'Dòng 1 có khóa bí mật! Nếu commit, ai xem mã trên GitHub cũng thấy.'},
      {before: {files: {'app.js': 'const KEY = process.env.API_KEY;\nguiThuNhacHen(KEY);', '.env': 'API_KEY=sk-abc123-bi-mat'}, note: '⚡ Em nhờ Claude chuyển khóa sang tệp .env. Claude đã sửa app.js và tạo .env.'}, prompt: 'Xem Git đang thấy những tệp nào.', match: '^git status$', hint: 'Gõ: git status', explain: '.env đang “Chưa theo dõi”. Nếu gõ git add . bây giờ, khóa sẽ bị lưu vào Git!'},
      {prompt: 'Ghi .env vào tệp .gitignore để Git bỏ qua nó.', match: '^echo ["\']?\\.env["\']? >> ?\\.gitignore$', hint: 'Gõ: echo .env >> .gitignore   (>> nghĩa là “thêm vào cuối tệp”)', explain: 'Đã tạo .gitignore có dòng .env. Xem bảng bên: .env chuyển sang “Git bỏ qua”.'},
      {prompt: 'Kiểm tra lại: .env còn trong danh sách của Git không?', match: '^git status$', hint: 'Gõ: git status', explain: '.env đã biến mất khỏi danh sách. Chỉ còn app.js và .gitignore.'},
      {prompt: 'Chọn tất cả thay đổi để lưu.', match: '^git add \\.$', hint: 'Gõ: git add .', explain: 'app.js và .gitignore được chọn; .env vẫn bị bỏ qua, đúng ý.'},
      {prompt: 'Lưu lại.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Move API key to env file and ignore it"', explain: 'Mã đã lưu, khóa vẫn chỉ nằm trên máy em.'},
      {before: {files: {}, note: '⚡ Claude đề xuất: “Cài thêm gói expresss để làm máy chủ nhé.”'}, prompt: 'Kiểm tra gói “expresss” trước khi cài.', match: '^npm (view|info) expresss$', hint: 'Gõ: npm view expresss', explain: 'Chỉ 12 lượt tải, mới đăng, không có mã nguồn: rất đáng ngờ. Không cài!'},
      {prompt: 'Kiểm tra gói “express” (một chữ s) để so sánh.', match: '^npm (view|info) express$', hint: 'Gõ: npm view express', explain: 'Đây mới là gói thật, rất phổ biến. Tên kia sai một chữ: có thể là bẫy.'},
    ]},

  11: {type: 'terminal', intro: intro('Claude sửa 5 tệp cho việc “ẩn sách đã xóa”, nhưng chỉ 2 tệp là đúng việc. Em xem, giữ phần đúng, bỏ phần thừa.'),
    files: {'src/danh-sach.js': 'function hienSach(ds) {\n  ds.forEach(s => ve(s));\n}', 'src/xoa-sach.js': 'function xoaSach(s) {\n  xoa(s);\n}', 'src/mau-sac.css': '.nut { background: #7b1e3a; }', 'package.json': '{\n  "dependencies": {}\n}', 'src/thanh-toan.js': 'let tongTien = 0;', 'src/danh-sach.test.js': "test('ẩn sách đã xóa')\ntest('xóa là đánh dấu daXoa')"},
    setup: {commit: 'Add book list and delete button'},
    tests: [
      {name: 'ẩn sách đã xóa', in: 'src/danh-sach.test.js', file: 'src/danh-sach.js', has: '!s.daXoa', error: 'Sách đã xóa vẫn hiện trong danh sách'},
      {name: 'xóa là đánh dấu daXoa', in: 'src/danh-sach.test.js', file: 'src/xoa-sach.js', has: 'daXoa = true', error: 'Sách bị xóa hẳn thay vì đánh dấu'},
    ],
    tasks: [
      {before: {files: {'src/danh-sach.js': 'function hienSach(ds) {\n  ds.filter(s => !s.daXoa).forEach(s => ve(s));\n}', 'src/xoa-sach.js': 'function xoaSach(s) {\n  s.daXoa = true;\n}', 'src/mau-sac.css': '.nut { background: green; }', 'package.json': '{\n  "dependencies": { "lodash": "^4.17.21" }\n}', 'src/thanh-toan.js': 'let total = 0;'}, note: '⚡ Claude Code báo: “Đã làm xong chức năng ẩn sách đã xóa.”'}, prompt: 'Xem Claude đã sửa những tệp nào.', match: '^git status$', hint: 'Gõ: git status', explain: 'Có 5 tệp bị sửa. Việc chỉ cần đụng danh-sach.js và xoa-sach.js.'},
      {prompt: 'Xem Claude đổi gì trong tệp màu sắc.', match: '^git diff src/mau-sac\\.css$', hint: 'Gõ: git diff src/mau-sac.css', explain: 'Claude tự đổi màu nút sang xanh lá. Không ai yêu cầu!'},
      {prompt: 'Hoàn tác 3 tệp thừa: mau-sac.css, package.json, thanh-toan.js.', match: '^git restore (?!.*(danh-sach|xoa-sach))(?!.* \\.( |$))(?=.*src/mau-sac\\.css)(?=.*package\\.json)(?=.*src/thanh-toan\\.js)', hint: 'Gõ: git restore src/mau-sac.css package.json src/thanh-toan.js', explain: '3 tệp thừa đã về như cũ. Hai tệp đúng việc vẫn giữ.'},
      {prompt: 'Kiểm tra lại còn những tệp nào thay đổi.', match: '^git status$', hint: 'Gõ: git status', explain: 'Chỉ còn danh-sach.js và xoa-sach.js. Gọn gàng!'},
      {prompt: 'Chạy kiểm thử để chắc phần giữ lại chạy đúng.', match: '^npm (test|t)$', hint: 'Gõ: npm test', explain: 'Cả 2 kiểm thử đều đạt.'},
      {prompt: 'Chỉ chọn 2 tệp đúng việc.', match: '^git add (\\.|(?=.*src/danh-sach\\.js)(?=.*src/xoa-sach\\.js).*)$', hint: 'Gõ: git add src/danh-sach.js src/xoa-sach.js', explain: 'Hai tệp đã được chọn.'},
      {prompt: 'Lưu với lời nhắn theo mẫu “động từ + việc + lý do”.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Hide deleted books so members only see available ones"', explain: 'Lời nhắn rõ: sau này tìm lại thay đổi này rất dễ.'},
      {prompt: 'Xem lịch sử lưu.', match: '^git log', hint: 'Gõ: git log --oneline', explain: 'Lần lưu mới nằm trên cùng, đọc là hiểu đã làm gì.'},
    ]},

  18: {type: 'terminal', intro: intro('Người dùng báo: bấm Lưu khi ô tên trống thì trang báo lỗi. Em tái hiện lỗi bằng kiểm thử, tìm nguyên nhân, rồi kiểm tra bản sửa của Claude.'),
    files: {'src/form-sach.js': 'function luuSach(sach) {\n  const ten = sach.ten.trim();\n  danhSach.push({...sach, ten});\n}', 'src/form-sach.test.js': "test('lưu sách có tên')\ntest('tên được bỏ khoảng trắng thừa')"},
    setup: {commit: 'Add book form with save button'},
    tests: [
      {name: 'lưu sách có tên', in: 'src/form-sach.test.js', file: 'src/form-sach.js', has: 'push'},
      {name: 'tên được bỏ khoảng trắng thừa', in: 'src/form-sach.test.js', file: 'src/form-sach.js', has: 'trim()'},
      {name: 'lưu khi tên trống thì báo cần nhập tên', in: 'src/form-sach.test.js', file: 'src/form-sach.js', has: 'if (!sach.ten)', error: "TypeError: Cannot read properties of undefined (reading 'trim')\n      at luuSach (src/form-sach.js:2)"},
    ],
    tasks: [
      {prompt: 'Chạy các kiểm thử hiện có.', match: '^npm (test|t)$', hint: 'Gõ: npm test', explain: 'Tất cả đạt, nhưng lỗi vẫn có! Nghĩa là chưa có kiểm thử nào thử trường hợp tên trống.'},
      {before: {files: {'src/form-sach.test.js': "test('lưu sách có tên')\ntest('tên được bỏ khoảng trắng thừa')\ntest('lưu khi tên trống thì báo cần nhập tên')"}, note: '⚡ Em viết thêm một kiểm thử cho đúng tình huống lỗi: lưu khi tên trống.'}, prompt: 'Chạy kiểm thử để tái hiện lỗi.', match: '^npm (test|t)$', allowFail: true, hint: 'Gõ: npm test', explain: 'Lỗi hiện ra: TypeError ở dòng 2 tệp form-sach.js. Đã tái hiện được lỗi!'},
      {prompt: 'Mở tệp bị lỗi, đọc dòng 2.', match: '^(cat|type) src/form-sach\\.js$', hint: 'Gõ: cat src/form-sach.js', explain: 'Dòng 2 gọi sach.ten.trim(). Khi ô trống, sach.ten là undefined (chưa có gì) nên .trim() báo lỗi.'},
      {before: {files: {'src/form-sach.js': "function luuSach(sach) {\n  if (!sach.ten) return baoLoi('Hãy nhập tên sách');\n  const ten = sach.ten.trim();\n  danhSach.push({...sach, ten});\n}"}, note: '⚡ Em đưa Claude lỗi + dòng 2 + giả thuyết. Claude đã sửa form-sach.js.'}, prompt: 'Xem Claude sửa gì trước khi tin.', match: '^git diff', hint: 'Gõ: git diff src/form-sach.js', explain: 'Claude thêm một dòng: tên trống thì báo “Hãy nhập tên sách”. Sửa đúng nguyên nhân, không chỉ che lỗi.'},
      {prompt: 'Chạy kiểm thử để chứng minh lỗi đã hết.', match: '^npm (test|t)$', hint: 'Gõ: npm test', explain: 'Kiểm thử bắt lỗi chuyển từ ✗ sang ✓: đó là bằng chứng.'},
      {prompt: 'Chọn tất cả thay đổi (tệp sửa và tệp kiểm thử mới).', match: '^git add ', hint: 'Gõ: git add .', explain: 'Lưu cả kiểm thử mới để lỗi này không quay lại mà không ai biết.'},
      {prompt: 'Lưu lại.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Show error when saving a book without a name"', explain: 'Xong 5 bước gỡ lỗi: tái hiện, đọc lỗi, khoanh vùng, kiểm thử, sửa.'},
    ]},

  22: {type: 'terminal', intro: intro('Em và bạn Lan cùng sửa ngày họp CLB trong lich.js, mỗi người một nhánh. Em sẽ gộp nhánh của Lan và tự giải quyết xung đột.'),
    files: {'lich.js': "const ngayHop = 'Thứ Bảy';", 'README.md': '# Lịch CLB Sách'},
    setup: {commit: 'Add club meeting schedule', branches: {'lan-doi-ngay': {files: {'lich.js': "const ngayHop = 'Chủ nhật';"}, commit: 'Move club meeting to Sunday'}}, branch: 'em-doi-ngay'},
    tasks: [
      {prompt: 'Xem có những nhánh nào và em đang ở nhánh nào.', match: '^git branch$', hint: 'Gõ: git branch', explain: 'Em ở nhánh em-doi-ngay (dấu *). Bạn Lan làm trên nhánh lan-doi-ngay.'},
      {before: {files: {'lich.js': "const ngayHop = 'Thứ Sáu';"}, note: '⚡ Em nhờ Claude đổi ngày họp thành Thứ Sáu.'}, prompt: 'Xem thay đổi của em.', match: '^git status$', hint: 'Gõ: git status', explain: 'lich.js đã bị sửa trên nhánh của em.'},
      {prompt: 'Chọn tệp để lưu.', match: '^git add ', hint: 'Gõ: git add .', explain: 'Đã chọn lich.js.'},
      {prompt: 'Lưu trên nhánh của em.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Move club meeting to Friday"', explain: 'Nhánh của em đã có lần lưu mới.'},
      {prompt: 'Gộp nhánh của bạn Lan vào nhánh của em.', match: '^git merge lan-doi-ngay$', allowFail: true, hint: 'Gõ: git merge lan-doi-ngay', explain: 'XUNG ĐỘT! Em sửa thành Thứ Sáu, Lan sửa thành Chủ nhật, cùng một dòng. Git không tự chọn được.'},
      {prompt: 'Mở lich.js xem Git đánh dấu xung đột thế nào.', match: '^(cat|type) lich\\.js$', hint: 'Gõ: cat lich.js', explain: 'Giữa <<<<<<< và ======= là bản của em; giữa ======= và >>>>>>> là bản của Lan.'},
      {before: {files: {}, note: '💬 Cả nhóm nhắn tin thống nhất: họp Chủ nhật như bạn Lan đề xuất.'}, prompt: 'Chọn bản của nhánh Lan cho tệp lich.js.', match: '^git checkout --theirs lich\\.js$', hint: 'Gõ: git checkout --theirs lich.js   (--theirs = “bản của nhánh kia”)', explain: 'lich.js giờ là Chủ nhật. Còn phải báo Git là đã giải quyết xong.'},
      {prompt: 'Báo Git đã giải quyết xong xung đột.', match: '^git add (\\.|lich\\.js)$', hint: 'Gõ: git add lich.js', explain: 'Hết xung đột. Bảng bên: lich.js chuyển sang “Đã chọn”.'},
      {prompt: 'Lưu lần gộp.', match: '^git commit -m ', hint: 'Gõ: git commit -m "Merge Lan branch and keep Sunday meeting"', explain: 'Đã gộp xong! Xung đột được người quyết định, sau khi cả nhóm thống nhất.'},
    ]},
};
