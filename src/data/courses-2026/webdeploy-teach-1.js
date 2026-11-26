// Guided lessons 1–14 for “Xuất bản web – Git, GitHub và Hostinger”: how the web works, Git, GitHub.
// Lessons 2 and 12 reuse the mini terminal labs (games/guided-terminal.js, data in aicode-terminal.js).
import {TERMINAL_LABS} from './aicode-terminal.js';

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const WEBDEPLOY_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết đường đi từ tên miền đến trang web.', 'Biết DNS đổi tên miền thành địa chỉ máy chủ.', 'Phân biệt web tĩnh và web động.', 'Biết localhost chỉ là máy của em.'],
    guided: {
      outcome: 'Giải thích được trang web đi từ máy chủ đến trình duyệt thế nào, và phân biệt web tĩnh với web động.',
      analogy: 'Mở một trang web giống gửi thư hỏi mua sách: em ghi tên cửa hàng (tên miền), bưu điện tra danh bạ ra số nhà (DNS), cửa hàng (máy chủ) gửi sách (tệp HTML, CSS, JS) về tận tay.',
      walkthrough: [
        {title: 'Đường đi của một trang web', text: ['Em gõ tên miền → DNS tra ra địa chỉ máy chủ → máy chủ gửi về tệp HTML, CSS, JS → trình duyệt ghép lại thành trang.'], code: 'Em gõ: hoc-vien-thuc-chien.netlify.app\n   ↓ DNS: “tên này ở máy chủ địa chỉ 75.2.60.5”\n   ↓ Máy chủ gửi: index.html, styles.css, app.js\n   ↓ Trình duyệt vẽ thành trang', terms: {'Tên miền': 'địa chỉ dễ nhớ của trang web', 'DNS': '“danh bạ” đổi tên miền thành địa chỉ máy chủ', 'Máy chủ (hosting)': 'máy tính luôn bật, chứa và gửi trang web'}},
        {title: 'Web tĩnh và web động', text: ['Web tĩnh: máy chủ chỉ gửi tệp có sẵn (trang giới thiệu CLB, Học viện này). Web động: máy chủ chạy chương trình, thường có cơ sở dữ liệu (mạng xã hội, ngân hàng, trang đăng nhập).']},
        {title: 'Localhost chỉ là máy của em', text: ['Chạy web trên máy, địa chỉ là localhost:8080. Chỉ máy em mở được. Muốn bạn bè mở được, phải đưa lên máy chủ trên mạng.'], tip: 'Mở được web trên máy mình không có nghĩa người khác mở được.'},
      ],
      lab: {type: 'sort', intro: 'Trang web nào là web tĩnh, trang nào là web động?', groups: ['Web tĩnh', 'Web động'],
        items: [
          {text: 'Trang giới thiệu CLB: vài trang chữ và ảnh.', group: 'Web tĩnh', why: 'Chỉ cần gửi tệp có sẵn.'},
          {text: 'Mạng xã hội có đăng nhập, đăng bài, bình luận.', group: 'Web động', why: 'Cần máy chủ chạy chương trình, lưu dữ liệu.'},
          {text: 'Trang thực đơn của quán bánh mì.', group: 'Web tĩnh', why: 'Nội dung cố định.'},
          {text: 'Ứng dụng ngân hàng xem số dư.', group: 'Web động', why: 'Dữ liệu riêng từng người.'},
          {text: 'Trang portfolio ảnh của em.', group: 'Web tĩnh', why: 'Tệp có sẵn.'},
          {text: 'Trang thi trắc nghiệm trực tuyến lưu điểm trên máy chủ.', group: 'Web động', why: 'Lưu điểm cho nhiều người.'},
        ]},
    },
    quiz: [
      q('DNS làm nhiệm vụ gì?', ['Đổi tên miền thành địa chỉ máy chủ', 'Vẽ trang web', 'Lưu mật khẩu'], 0, 'Như danh bạ.'),
      q('Web tĩnh là?', ['Máy chủ chỉ gửi tệp có sẵn', 'Web có cơ sở dữ liệu', 'Web không có chữ'], 0, 'Ví dụ trang giới thiệu CLB.'),
      q('Địa chỉ localhost mở được ở đâu?', ['Chỉ trên máy của em', 'Mọi máy trên thế giới', 'Mọi máy cùng trường'], 0, 'Phải đưa lên mạng.'),
    ],
  },
  2: {
    minutes: '30–40 phút',
    steps: ['Biết Git lưu lịch sử thành các commit.', 'Kiểm tra máy đã có Git.', 'Tạo kho, commit lần đầu.', 'Quay lại bản đã lưu khi sửa hỏng.'],
    guided: {
      outcome: 'Hiểu Git lưu lịch sử dự án thế nào và tự gõ lệnh tạo kho, lưu, quay lại bản cũ.',
      analogy: 'Git giống cuốn album chụp lại dự án sau mỗi lần sửa, kèm ghi chú “hôm nay làm gì”. Hỏng thì lật lại trang trước, khỏi phải đặt tên thư mục “final-2”, “final-that-su”.',
      walkthrough: [
        {title: 'Git là gì?', text: ['Git lưu mỗi lần thay đổi thành một commit: ảnh chụp cả thư mục kèm lời nhắn. Biết ai sửa gì, khi nào, và quay lại được bất kỳ bản nào.'], terms: {'Git': 'phần mềm lưu lịch sử thay đổi của dự án', 'Commit': 'một lần lưu, có lời nhắn'}},
        {title: 'Git khác GitHub', text: ['Git chạy trên máy em. GitHub là trang web lưu kho Git trên mạng để sao lưu, chia sẻ, làm việc nhóm.']},
        {title: 'Ba lệnh đầu tiên', text: ['git init tạo kho; git add chọn tệp; git commit -m "…" lưu lại kèm lời nhắn.'], term: {lines: [{cmd: 'git init'}, {out: 'Initialized empty Git repository'}, {cmd: 'git add .'}, {cmd: 'git commit -m "Add club homepage"'}, {out: '[main 1a2b3c4] Add club homepage'}]}, tip: 'Nhóm có “web-final”, “web-final-2”, “web-final-that-su” là dấu hiệu cần Git.'},
      ],
      lab: TERMINAL_LABS[2],
    },
    quiz: [
      q('Git khác GitHub thế nào?', ['Git chạy trên máy, GitHub lưu kho trên mạng', 'Giống hệt nhau', 'GitHub chạy trên máy'], 0, 'Hai thứ khác nhau.'),
      q('Lệnh nào tạo kho Git mới?', ['git init', 'git push', 'git delete'], 0, 'Khởi tạo kho.'),
      q('Commit giống điều gì?', ['Một lần chụp lại dự án kèm ghi chú', 'Một tệp ảnh', 'Một lỗi'], 0, 'Lật lại được.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['git status xem tệp nào đổi.', 'git diff xem dòng nào đổi.', 'git add chỉ những tệp đã xong.', 'git commit với lời nhắn rõ ràng.'],
    guided: {
      outcome: 'Dùng vòng làm việc status, diff, add, commit để chỉ lưu đúng phần đã xong, với lời nhắn rõ ràng.',
      analogy: 'Commit giống đóng gói hàng gửi đi: chỉ cho vào thùng những món đã sẵn sàng (add), dán nhãn ghi rõ trong thùng có gì (lời nhắn). Thùng ghi “đồ linh tinh” thì người nhận chịu.',
      walkthrough: [
        {title: 'status và diff', text: ['git status cho biết tệp nào đã đổi. git diff cho biết đổi những dòng nào.'], term: {lines: [{cmd: 'git status --short'}, {out: ' M index.html\n M styles.css\n M about.html\n M contact.html\n M menu.html'}, {cmd: 'git diff index.html'}, {out: '- <h1>CLB Tin hoc</h1>\n+ <h1>CLB Tin học</h1>'}]}},
        {title: 'Chỉ add phần đã xong', text: ['Sửa 5 tệp nhưng mới xong 2: chỉ add 2 tệp đó, 3 tệp còn lại để lần sau.'], term: {lines: [{cmd: 'git add index.html styles.css'}, {cmd: 'git commit -m "Fix Vietnamese title and header colours"'}]}},
        {title: 'Lời nhắn tốt', text: ['Nói làm gì và vì sao: “Fix broken contact link so members can email the club” tốt hơn “update”.'], code: '✓ Add club event calendar page\n✓ Fix contact link that opened the wrong email\n✗ update\n✗ sửa\n✗ asdf', tip: 'Commit một lần thật to cuối ngày với lời nhắn “update” làm mất khả năng tìm lại thay đổi gây lỗi.'},
      ],
      lab: {type: 'sort', intro: 'Lời nhắn commit nào tốt, lời nhắn nào kém?', groups: ['Tốt', 'Kém'],
        items: [
          {text: 'Add event calendar page for the reading club', group: 'Tốt', why: 'Nói rõ làm gì.'},
          {text: 'update', group: 'Kém', why: 'Không biết đã làm gì.'},
          {text: 'Fix contact link that opened the wrong email', group: 'Tốt', why: 'Rõ việc và lý do.'},
          {text: 'sửa linh tinh', group: 'Kém', why: 'Mơ hồ.'},
          {text: 'Compress homepage photos so the page loads faster', group: 'Tốt', why: 'Có cả lý do.'},
          {text: 'asdf', group: 'Kém', why: 'Vô nghĩa.'},
        ]},
    },
    quiz: [
      q('Lệnh nào cho biết những dòng nào đã đổi?', ['git diff', 'git init', 'git clone'], 0, 'Xem chi tiết thay đổi.'),
      q('Sửa 5 tệp nhưng mới xong 2, nên?', ['Chỉ add 2 tệp đã xong rồi commit', 'Add hết', 'Không commit'], 0, 'Commit đúng phần xong.'),
      q('Lời nhắn commit tốt nói gì?', ['Làm gì và vì sao', 'Ngày giờ', 'Tên máy tính'], 0, 'Dễ tìm lại sau này.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Viết .gitignore trước commit đầu tiên.', 'Bỏ node_modules, thư mục build, tệp .env.', 'Biết lịch sử Git giữ mọi thứ đã commit.', 'Lộ khóa thì thu hồi, tạo khóa mới.'],
    guided: {
      outcome: 'Viết tệp .gitignore đúng và biết phải làm gì ngay khi lỡ commit khóa bí mật.',
      analogy: 'Lịch sử Git giống cuốn nhật ký viết bằng bút mực: xé trang sau không xóa được chữ trang trước. Đã lỡ ghi mật khẩu vào thì phải đổi mật khẩu, không phải tẩy trang.',
      walkthrough: [
        {title: '.gitignore', text: ['Tệp .gitignore liệt kê thứ Git bỏ qua: node_modules (thư viện tải về), dist (bản dựng), .env (khóa bí mật), tệp tạm.'], diff: {file: '.gitignore', lines: [['+', 'node_modules/'], ['+', 'dist/'], ['+', '.env'], ['+', '*.log']]}, terms: {'.gitignore': 'danh sách tệp Git không lưu'}},
        {title: 'Xóa ở commit sau chưa đủ', text: ['Một bạn commit .env có khóa, rồi xóa ở commit sau và nghĩ đã an toàn. Nhưng commit cũ vẫn còn khóa, ai xem lịch sử cũng thấy.']},
        {title: '3 bước khi lộ khóa', text: ['1) Vào trang dịch vụ thu hồi (xóa) khóa cũ ngay. 2) Tạo khóa mới, cất trong .env. 3) Thêm .env vào .gitignore.'], tip: 'Khóa đã lộ phải thu hồi và tạo khóa mới; xóa tệp không xóa khỏi lịch sử.'},
      ],
      lab: {type: 'sort', intro: 'Tệp nào nên đưa vào Git, tệp nào phải ghi vào .gitignore?', groups: ['Đưa vào Git', 'Ghi vào .gitignore'],
        items: [
          {text: 'index.html', group: 'Đưa vào Git', why: 'Mã nguồn trang.'},
          {text: '.env có khóa API', group: 'Ghi vào .gitignore', why: 'Bí mật.'},
          {text: 'node_modules/ (thư viện tải về)', group: 'Ghi vào .gitignore', why: 'Tải lại được, rất nặng.'},
          {text: 'README.md', group: 'Đưa vào Git', why: 'Hướng dẫn dự án.'},
          {text: 'dist/ (bản dựng)', group: 'Ghi vào .gitignore', why: 'Tạo lại được từ mã nguồn.'},
          {text: 'styles.css', group: 'Đưa vào Git', why: 'Mã nguồn.'},
        ]},
    },
    quiz: [
      q('Lỡ commit khóa API rồi xóa ở commit sau thì?', ['Khóa vẫn còn trong lịch sử, phải thu hồi khóa', 'Đã an toàn', 'Git tự xóa'], 0, 'Lịch sử giữ mọi thứ.'),
      q('node_modules nên?', ['Ghi vào .gitignore', 'Commit lên', 'Xóa khỏi máy'], 0, 'Tải lại bằng npm install.'),
      q('Nên viết .gitignore khi nào?', ['Trước commit đầu tiên', 'Sau khi đăng web', 'Không cần'], 0, 'Tránh lỡ commit bí mật.'),
    ],
  },
  5: {
    minutes: '25–35 phút',
    steps: ['Tạo nhánh mới cho tính năng.', 'Commit trên nhánh đó.', 'Về main kiểm tra bản cũ còn nguyên.', 'Gộp nhánh khi đã xong.'],
    guided: {
      outcome: 'Dùng nhánh để thử tính năng mới mà không làm hỏng bản web đang chạy.',
      analogy: 'Nhánh giống bản nháp của bài văn: em thoải mái gạch xóa trên giấy nháp, bản chép sạch (main) vẫn nguyên. Nháp ổn rồi mới chép vào bản sạch.',
      walkthrough: [
        {title: 'Nhánh là gì?', text: ['main là bản chính đang dùng. Nhánh là bản sao để thử nghiệm. Hỏng thì bỏ nhánh, main không sao.'], terms: {'Nhánh (branch)': 'bản làm việc riêng tách ra từ bản chính', 'Gộp (merge)': 'đưa thay đổi từ nhánh vào bản chính'}},
        {title: 'Tạo và chuyển nhánh', text: ['Tạo nhánh doi-giao-dien, sửa, commit. Chuyển về main: bản cũ còn nguyên.'], term: {lines: [{cmd: 'git switch -c doi-giao-dien'}, {out: "Switched to a new branch 'doi-giao-dien'"}, {cmd: 'git commit -am "Try a darker homepage theme"'}, {cmd: 'git switch main'}, {out: "Switched to branch 'main'  (trang chủ vẫn như cũ)"}]}},
        {title: 'Gộp khi đã ổn', text: ['Kiểm tra kỹ trên nhánh, rồi gộp vào main.'], code: 'main:          A ── B ──────────── M\n                     \\            /\ndoi-giao-dien:        C ── D ────', tip: 'Làm mọi thứ trên main cho nhanh khiến một thay đổi dở dang có thể làm hỏng bản đang chạy.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước thử đổi giao diện trang chủ an toàn.', items: ['Tạo nhánh doi-giao-dien từ main', 'Sửa giao diện và commit trên nhánh', 'Chuyển về main xem bản cũ còn nguyên', 'Quay lại nhánh, kiểm tra kỹ giao diện mới', 'Gộp nhánh vào main'], explain: 'Thử trên nhánh, main luôn an toàn.'},
    },
    quiz: [
      q('Nhánh dùng để?', ['Thử thay đổi mà không ảnh hưởng bản chính', 'Xóa lịch sử', 'Đẩy web lên mạng'], 0, 'Như giấy nháp.'),
      q('Lệnh tạo và chuyển sang nhánh mới?', ['git switch -c ten-nhanh', 'git init', 'git log'], 0, 'Tạo nhánh mới.'),
      q('Thử nghiệm hỏng trên nhánh thì?', ['Bỏ nhánh, main vẫn nguyên', 'Main hỏng theo', 'Phải làm lại từ đầu'], 0, 'An toàn.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['git restore bỏ thay đổi chưa commit.', 'git revert đảo ngược commit cũ, giữ lịch sử.', 'Hiểu lệnh trước khi chạy.', 'Cẩn thận với reset --hard.'],
    guided: {
      outcome: 'Chọn đúng lệnh hoàn tác an toàn cho từng tình huống, tránh mất việc vì lệnh phá hủy.',
      analogy: 'revert giống viết thêm dòng “đính chính” trong nhật ký: lỗi cũ vẫn còn ghi, nhưng có dòng sửa. reset --hard giống xé hẳn trang: nhanh, nhưng xé nhầm là mất luôn.',
      walkthrough: [
        {title: 'Ba tình huống', text: ['Sửa hỏng mà chưa commit: git restore. Commit hôm qua gây lỗi: git revert (tạo commit đảo ngược). Muốn xem bản cũ: git log rồi git switch --detach mã-commit.'], code: 'Tình huống                          | Lệnh an toàn\nSửa hỏng, chưa commit                | git restore tep.html\nCommit cũ gây lỗi, muốn giữ commit khác | git revert ma-commit\nXem lại bản cũ                      | git log, rồi git switch --detach ma-commit', terms: {'git revert': 'tạo commit mới đảo ngược một commit cũ'}},
        {title: 'revert một commit lỗi', text: ['Commit hôm qua làm hỏng trang đăng ký.'], term: {lines: [{cmd: 'git log --oneline'}, {out: 'c3d4e5f Change form layout   ← gây lỗi\nb2c3d4e Add news page\na1b2c3d Add homepage'}, {cmd: 'git revert c3d4e5f'}, {out: '[main f6a7b8c] Revert "Change form layout"'}]}},
        {title: 'Lệnh phá hủy', text: ['reset --hard xóa mọi thay đổi chưa commit, không lấy lại được. Lệnh “sửa nhanh” chép trên mạng: hiểu rồi mới chạy.'], tip: 'reset --hard có thể xóa vĩnh viễn công việc chưa commit.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi tình huống nên dùng lệnh nào?', groups: ['git restore', 'git revert'],
        items: [
          {text: 'Vừa sửa hỏng tệp, chưa commit, muốn bỏ.', group: 'git restore', why: 'Thay đổi chưa commit.'},
          {text: 'Commit hôm qua gây lỗi, các commit sau vẫn cần giữ.', group: 'git revert', why: 'Đảo ngược đúng commit đó.'},
          {text: 'Lỡ xóa nội dung tệp styles.css, chưa commit.', group: 'git restore', why: 'Lấy lại bản đã lưu.'},
          {text: 'Commit đã đẩy lên GitHub làm trang trắng.', group: 'git revert', why: 'Giữ lịch sử, an toàn khi làm nhóm.'},
          {text: 'Thử đổi màu cả trang thấy xấu, chưa commit.', group: 'git restore', why: 'Bỏ thay đổi chưa lưu.'},
        ]},
    },
    quiz: [
      q('Commit cũ gây lỗi, muốn giữ lịch sử, dùng?', ['git revert', 'reset --hard', 'Xóa thư mục'], 0, 'Đảo ngược an toàn.'),
      q('git restore dùng khi nào?', ['Bỏ thay đổi chưa commit', 'Đẩy lên GitHub', 'Tạo nhánh'], 0, 'Về bản đã lưu.'),
      q('Gặp lệnh lạ trên mạng có reset --hard thì?', ['Hiểu nó làm gì rồi mới chạy', 'Chạy ngay', 'Chạy hai lần'], 0, 'Có thể mất việc vĩnh viễn.'),
    ],
  },
  7: {
    minutes: '60–90 phút',
    steps: ['Đưa dự án web vào Git với .gitignore đúng.', 'Ít nhất 8 commit có nghĩa.', 'Một nhánh tính năng đã gộp.', 'Một lần hoàn tác có ghi chú.'],
    guided: {
      outcome: 'Hoàn thành kho Git cho web CLB với lịch sử rõ ràng, có nhánh, có hoàn tác, thay cho việc gửi tệp zip.',
      analogy: 'Kho Git tốt giống sổ ghi chép của phòng thí nghiệm: ai làm gì, ngày nào, kết quả ra sao, chỗ nào sai đã sửa. Người sau đọc là hiểu.',
      walkthrough: [
        {title: 'Hồ sơ đồ án', text: ['git log ít nhất 8 commit có nghĩa, .gitignore, sơ đồ nhánh, bảng 3 sự cố giả lập và cách xử lý.']},
        {title: 'Lịch sử mẫu', text: ['Mỗi dòng là một bước có ý nghĩa.'], term: {lines: [{cmd: 'git log --oneline'}, {out: 'h8 Revert "Change menu colour" (menu khó đọc trên điện thoại)\ng7 Merge branch add-events-page\nf6 Add events page\ne5 Add .gitignore for node_modules and .env\nd4 Add contact page\nc3 Compress homepage photos\nb2 Add club logo\na1 Add homepage'}]}},
        {title: 'Bảng sự cố', text: ['Ghi 3 sự cố giả lập: sửa hỏng chưa commit, commit lỗi, lỡ commit tệp tạm. Mỗi sự cố: lệnh đã dùng, kết quả.'], tip: 'Có Git nhưng không commit thường xuyên thì khi hỏng vẫn mất nhiều giờ làm việc.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm đồ án kho Git cho web CLB.', items: ['Viết .gitignore trước', 'git init và commit lần đầu', 'Commit sau mỗi phần làm xong', 'Tạo nhánh cho trang mới, gộp khi xong', 'Thử revert một commit lỗi', 'Ghi bảng sự cố và nộp git log'], explain: '.gitignore trước, commit thường xuyên, thử nhánh và hoàn tác.'},
    },
    quiz: [
      q('Đồ án kho Git cần ít nhất bao nhiêu commit có nghĩa?', ['8', '1', '100'], 0, 'Lịch sử rõ ràng.'),
      q('Vì sao dùng Git thay gửi tệp zip?', ['Biết ai sửa gì, quay lại được', 'Zip nặng hơn', 'Không có lý do'], 0, 'Có lịch sử.'),
      q('Commit thưa thớt có hại gì?', ['Khi hỏng mất nhiều việc', 'Không hại gì', 'Máy chạy chậm'], 0, 'Commit thường xuyên.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Tạo kho trên GitHub.', 'Nối kho trên máy với GitHub.', 'Đẩy code lên bằng git push.', 'Chọn công khai hay riêng tư, kiểm tra bí mật.'],
    guided: {
      outcome: 'Đưa kho Git từ máy lên GitHub và chọn đúng chế độ công khai hay riêng tư.',
      analogy: 'GitHub giống tủ khóa ở trường: em cất bản sao bài làm vào đó, ở nhà hay ở trường đều lấy được. Tủ để mở (công khai) thì ai đi qua cũng xem được.',
      walkthrough: [
        {title: 'Tạo và nối kho', text: ['Tạo kho trên GitHub, rồi nối kho trên máy và đẩy lên.'], term: {lines: [{cmd: 'git remote add origin https://github.com/ten-em/web-clb.git'}, {cmd: 'git push -u origin main'}, {out: 'To https://github.com/ten-em/web-clb.git\n * [new branch]  main -> main'}]}, terms: {'remote origin': 'địa chỉ kho trên GitHub mà kho trên máy nối tới', 'git push': 'đẩy commit từ máy lên GitHub'}},
        {title: 'Công khai hay riêng tư?', text: ['Công khai: ai cũng xem toàn bộ mã và lịch sử. Riêng tư: chỉ người được mời. Đổi trong Settings của kho.']},
        {title: 'Đổi tên kho', text: ['Settings → đổi tên → cập nhật địa chỉ trên máy bằng git remote set-url origin địa-chỉ-mới.'], tip: 'Trước khi để công khai, kiểm tra không có khóa, mật khẩu, số điện thoại trong cả lịch sử.'},
      ],
      lab: {type: 'sort', intro: 'Kho nào nên để công khai, kho nào nên riêng tư?', groups: ['Công khai được', 'Nên riêng tư'],
        items: [
          {text: 'Web giới thiệu CLB, không có bí mật.', group: 'Công khai được', why: 'Ai xem cũng được.'},
          {text: 'Kho có danh sách thành viên kèm số điện thoại.', group: 'Nên riêng tư', why: 'Thông tin cá nhân.'},
          {text: 'Bài tập mẫu muốn chia sẻ cho cả lớp học theo.', group: 'Công khai được', why: 'Mục đích chia sẻ.'},
          {text: 'Dự án có tệp cấu hình chứa khóa API (chưa dọn).', group: 'Nên riêng tư', why: 'Lộ khóa; phải dọn và thu hồi trước.'},
          {text: 'Bài thi cá nhân thầy yêu cầu tự làm.', group: 'Nên riêng tư', why: 'Tránh bị chép.'},
        ]},
    },
    quiz: [
      q('Lệnh nào đẩy code từ máy lên GitHub?', ['git push', 'git pull', 'git init'], 0, 'Đẩy lên.'),
      q('Kho công khai thì?', ['Ai cũng xem được mã và lịch sử', 'Chỉ em xem', 'Không ai xem'], 0, 'Kiểm tra bí mật trước.'),
      q('Đổi tên kho trên GitHub xong cần?', ['Cập nhật địa chỉ bằng git remote set-url', 'Xóa kho trên máy', 'Không làm gì'], 0, 'Để push đúng chỗ.'),
    ],
  },
  9: {
    minutes: '20–30 phút',
    steps: ['Biết GitHub không nhận mật khẩu khi push.', 'Dùng đăng nhập qua trình duyệt, token hoặc SSH.', 'Token có hạn và quyền tối thiểu.', 'Bật xác thực hai lớp.'],
    guided: {
      outcome: 'Đăng nhập GitHub an toàn khi push code, và giữ token như giữ chìa khóa nhà.',
      analogy: 'Token GitHub giống chìa khóa nhà: chìa chỉ mở cổng (quyền tối thiểu) và hết hạn sau 1 tháng thì mất cũng ít hại. Chìa vạn năng không hạn dùng mà dán lên cửa thì ai cũng vào được.',
      walkthrough: [
        {title: 'Ba cách đăng nhập', text: ['Đăng nhập qua trình duyệt (Git Credential Manager mở cửa sổ đăng nhập). Token cá nhân có hạn và quyền tối thiểu. Khóa SSH.'], terms: {'Token': 'chuỗi bí mật thay mật khẩu, có thể giới hạn quyền và thời hạn', 'Xác thực hai lớp': 'ngoài mật khẩu còn cần mã từ điện thoại'}},
        {title: 'Máy cá nhân và máy phòng tin học', text: ['Máy cá nhân: đăng nhập qua trình duyệt hoặc SSH. Máy dùng chung ở trường: đăng nhập rồi nhớ đăng xuất, không lưu token trên máy.']},
        {title: 'Quy tắc 5 điều về token', text: ['Không dán vào đường dẫn kho, không gửi qua chat, có hạn dùng, quyền tối thiểu, lộ thì thu hồi ngay.'], tip: 'Một trang hướng dẫn bảo dán token vào đường dẫn kho cho nhanh: đừng làm, token sẽ nằm lộ trong cấu hình.'},
      ],
      lab: {type: 'sort', intro: 'Cách làm nào an toàn với tài khoản GitHub?', groups: ['An toàn', 'Nguy hiểm'],
        items: [
          {text: 'Bật xác thực hai lớp bằng ứng dụng trên điện thoại.', group: 'An toàn', why: 'Thêm lớp bảo vệ.'},
          {text: 'Dán token vào đường dẫn kho để khỏi đăng nhập.', group: 'Nguy hiểm', why: 'Token lộ trong cấu hình.'},
          {text: 'Tạo token hết hạn sau 30 ngày, chỉ quyền đọc ghi một kho.', group: 'An toàn', why: 'Quyền và thời hạn tối thiểu.'},
          {text: 'Gửi token cho bạn qua nhóm chat.', group: 'Nguy hiểm', why: 'Lộ bí mật.'},
          {text: 'Đăng xuất GitHub trên máy phòng tin học sau khi dùng.', group: 'An toàn', why: 'Máy dùng chung.'},
        ]},
    },
    quiz: [
      q('Token GitHub tốt nên có?', ['Thời hạn và quyền tối thiểu', 'Toàn quyền, không hạn', 'Mật khẩu ghi bên trong'], 0, 'Lộ cũng ít hại.'),
      q('Lỡ để lộ token thì?', ['Thu hồi ngay, tạo token mới', 'Đổi tên kho', 'Không sao'], 0, 'Như đổi khóa nhà.'),
      q('Máy dùng chung ở phòng tin học nên?', ['Đăng xuất sau khi dùng', 'Lưu token trên máy', 'Ghi mật khẩu lên bàn phím'], 0, 'Tránh người sau dùng.'),
    ],
  },
  10: {
    minutes: '25–35 phút',
    steps: ['git clone tải kho về máy mới.', 'Đọc README, cài phụ thuộc (npm install).', 'Chạy kiểm thử, chạy web.', 'Ghi bước README còn thiếu.'],
    guided: {
      outcome: 'Tải dự án về máy mới, cài theo README và chạy được, đồng thời tìm chỗ README còn thiếu.',
      analogy: 'Clone giống mượn bộ lego về nhà: hộp có đủ mảnh nhưng phải đọc sách hướng dẫn (README) và lắp (npm install) mới thành mô hình.',
      walkthrough: [
        {title: 'Clone và cài đặt', text: ['Máy phòng tin học chưa có gì: clone kho, rồi cài phụ thuộc theo README.'], term: {lines: [{cmd: 'git clone https://github.com/ten-em/web-clb.git'}, {cmd: 'cd web-clb'}, {cmd: 'npm install'}, {out: 'added 152 packages'}, {cmd: 'npm test'}, {out: '12 đạt'}, {cmd: 'npm start'}, {out: 'Server running at http://localhost:8080'}]}, terms: {'git clone': 'tải cả kho từ GitHub về máy', 'Phụ thuộc': 'thư viện dự án cần, cài bằng npm install'}},
        {title: 'git pull lấy bản mới', text: ['Bạn cùng nhóm vừa push. Em gõ git pull để lấy thay đổi mới nhất về.']},
        {title: 'Nhờ AI cài giúp, nhưng đọc lệnh trước', text: ['Có thể nhờ Claude Code đọc README và cài giúp. Nó sẽ hỏi trước khi chạy lệnh; đọc kỹ lệnh rồi mới cho phép.'], tip: 'Clone xong chưa chạy được ngay; thiếu bước cài phụ thuộc là lỗi phổ biến nhất của người mới.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước chạy web CLB trên máy phòng tin học mới.', items: ['git clone kho từ GitHub', 'Vào thư mục dự án (cd)', 'Đọc README', 'Cài phụ thuộc bằng npm install', 'Chạy kiểm thử npm test', 'Chạy web npm start, mở localhost'], explain: 'Tải về, đọc hướng dẫn, cài, kiểm thử, chạy.'},
    },
    quiz: [
      q('Lệnh tải cả kho từ GitHub về máy?', ['git clone', 'git push', 'git commit'], 0, 'Clone.'),
      q('Clone xong chạy không được, lỗi phổ biến nhất?', ['Chưa cài phụ thuộc (npm install)', 'Màn hình nhỏ', 'Mạng nhanh'], 0, 'Đọc README.'),
      q('Bạn vừa push, em muốn lấy bản mới?', ['git pull', 'git init', 'git revert'], 0, 'Kéo về.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Làm trên nhánh, mở Pull Request.', 'Mô tả rõ, có ảnh chụp thay đổi giao diện.', 'Người khác review, em sửa theo góp ý.', 'Gộp khi đã được duyệt.'],
    guided: {
      outcome: 'Mở Pull Request nhỏ, mô tả rõ để bạn cùng nhóm review trước khi gộp vào main.',
      analogy: 'Pull Request giống nộp bài cho bạn cùng bàn soát trước khi nộp thầy: bạn chỉ chỗ sai, em sửa, rồi mới nộp. Tự chấm bài mình thì dễ bỏ sót.',
      walkthrough: [
        {title: 'Pull Request (PR)', text: ['PR đề nghị gộp nhánh vào main. Người khác xem diff, bình luận, duyệt.'], terms: {'Pull Request (PR)': 'đề nghị gộp thay đổi, có chỗ để người khác xem và góp ý', 'Review': 'xem xét, góp ý thay đổi của người khác'}},
        {title: 'Mẫu mô tả PR', text: ['PR nhỏ, mô tả rõ thì review nhanh.'], code: 'Tiêu đề: Add events page\nLàm gì: thêm trang Sự kiện, liên kết từ menu\nVì sao: CLB cần chỗ đăng lịch hoạt động\nĐã kiểm tra: máy tính và điện thoại, không tràn ngang\nẢnh chụp: (trước / sau)'},
        {title: 'Review và sửa', text: ['Bạn góp ý 2 điểm: chữ nhỏ trên điện thoại, thiếu liên kết về trang chủ. Em sửa, push thêm, bạn duyệt, rồi mới gộp.'], tip: 'Tự gộp PR của mình không ai xem là bỏ mất lớp kiểm tra quan trọng nhất của làm việc nhóm.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình Pull Request khi thêm trang Sự kiện.', items: ['Tạo nhánh add-events-page', 'Làm và commit trên nhánh', 'Push nhánh lên GitHub, mở PR có mô tả', 'Bạn cùng nhóm review, góp ý', 'Sửa theo góp ý, push thêm', 'Bạn duyệt rồi mới gộp vào main'], explain: 'Có người khác xem trước khi gộp.'},
    },
    quiz: [
      q('Pull Request dùng để?', ['Cho người khác xem và duyệt trước khi gộp', 'Xóa nhánh', 'Tải kho về'], 0, 'Lớp kiểm tra của nhóm.'),
      q('PR dễ review khi?', ['Nhỏ, mô tả rõ, có ảnh chụp', 'Thật to, không mô tả', 'Gộp sẵn rồi'], 0, 'Người xem hiểu nhanh.'),
      q('Tự gộp PR của mình không ai xem là?', ['Bỏ mất lớp kiểm tra', 'Cách làm tốt', 'Bắt buộc'], 0, 'Cần người review.'),
    ],
  },
  12: {
    minutes: '30–40 phút',
    steps: ['Biết vì sao xung đột xảy ra.', 'Đọc dấu <<<<<<< ======= >>>>>>>.', 'Chọn hoặc kết hợp, rồi add và commit.', 'Chia việc để giảm xung đột.'],
    guided: {
      outcome: 'Bình tĩnh giải quyết xung đột khi gộp nhánh và biết cách chia việc để ít xung đột.',
      analogy: 'Xung đột giống hai bạn cùng sửa một câu trong bài thuyết trình chung: một bạn viết “thứ Bảy”, bạn kia viết “Chủ nhật”. Máy không biết chọn ai, nên hỏi người.',
      walkthrough: [
        {title: 'Vì sao xung đột?', text: ['Hai nhánh sửa cùng một chỗ trong cùng tệp. Git không tự chọn được, nên đánh dấu để người quyết định.'], terms: {'Xung đột gộp (merge conflict)': 'hai thay đổi chạm cùng chỗ, Git cần người chọn'}},
        {title: 'Đọc dấu xung đột', text: ['Giữa <<<<<<< và ======= là bản của em; giữa ======= và >>>>>>> là bản của nhánh kia.'], diff: {file: 'lich.js', lines: [[' ', '<<<<<<< nhánh của em'], [' ', "const ngayHop = 'Thứ Sáu';"], [' ', '======='], [' ', "const ngayHop = 'Chủ nhật';"], [' ', '>>>>>>> nhánh của bạn Lan']]}},
        {title: 'Giảm xung đột', text: ['Chia việc theo tệp, kéo main về thường xuyên, PR nhỏ. Hoảng mà xóa cả nhánh là mất công việc.'], tip: 'Chọn đại “giữ bản của tôi” cho mọi xung đột có thể xóa mất công việc của bạn cùng nhóm.'},
      ],
      lab: TERMINAL_LABS[22],
    },
    quiz: [
      q('Xung đột gộp xảy ra khi nào?', ['Hai nhánh sửa cùng một chỗ', 'Mạng yếu', 'Tệp quá lớn'], 0, 'Git cần người chọn.'),
      q('Phần giữa ======= và >>>>>>> là?', ['Bản của nhánh kia', 'Bản của em', 'Lời nhắn commit'], 0, 'Đọc kỹ trước khi chọn.'),
      q('Cách giảm xung đột tốt nhất?', ['Chia việc theo tệp, kéo main thường xuyên', 'Cả nhóm sửa cùng một tệp', 'Không dùng nhánh'], 0, 'Phân chia rõ ràng.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Bật GitHub Pages trong Settings → Pages.', 'Chọn nhánh và thư mục.', 'Dùng đường dẫn tương đối.', 'Mở link kiểm tra, sửa trang trắng.'],
    guided: {
      outcome: 'Đưa web tĩnh lên mạng miễn phí bằng GitHub Pages và sửa lỗi trang trắng do đường dẫn sai.',
      analogy: 'GitHub Pages giống bảng tin miễn phí ở sảnh trường: dán gì lên là mọi người xem được, nhưng chỉ dán giấy (web tĩnh), không đặt máy móc chạy được.',
      walkthrough: [
        {title: 'Bật GitHub Pages', text: ['Vào kho → Settings → Pages → chọn nhánh main, thư mục / (root). Vài phút sau có địa chỉ ten-nguoi-dung.github.io/ten-kho.'], terms: {'GitHub Pages': 'dịch vụ miễn phí đưa web tĩnh từ kho GitHub lên mạng'}},
        {title: 'Lỗi trang trắng', text: ['Web chạy trên máy nhưng lên Pages thì trắng: đường dẫn tuyệt đối /app.js trỏ về gốc tên miền, trong khi web nằm trong thư mục con /ten-kho/.'], diff: {file: 'index.html', lines: [['-', '<script src="/app.js"></script>'], ['+', '<script src="./app.js"></script>']], caption: 'Đổi sang đường dẫn tương đối.'}},
        {title: 'Giới hạn', text: ['Pages chỉ chạy web tĩnh, không chạy máy chủ Node hay PHP. Web cần bước dựng trang thì dùng Netlify, Vercel tiện hơn (bài 20).'], tip: 'Mở bằng F12 → Console để xem tệp nào báo 404.'},
      ],
      lab: {type: 'sort', intro: 'Dự án nào đưa lên GitHub Pages được, dự án nào không?', groups: ['Đưa lên Pages được', 'Không chạy được trên Pages'],
        items: [
          {text: 'Web giới thiệu CLB bằng HTML, CSS, JS.', group: 'Đưa lên Pages được', why: 'Web tĩnh.'},
          {text: 'Web có máy chủ Node.js lưu điểm thi.', group: 'Không chạy được trên Pages', why: 'Cần máy chủ chạy chương trình.'},
          {text: 'Trang portfolio ảnh.', group: 'Đưa lên Pages được', why: 'Tệp có sẵn.'},
          {text: 'Web PHP có trang đăng nhập.', group: 'Không chạy được trên Pages', why: 'Pages không chạy PHP.'},
          {text: 'Trò chơi đố vui chạy hoàn toàn trong trình duyệt.', group: 'Đưa lên Pages được', why: 'Chỉ cần tệp tĩnh.'},
        ]},
    },
    quiz: [
      q('GitHub Pages chạy được loại web nào?', ['Web tĩnh', 'Web có máy chủ Node', 'Web PHP'], 0, 'Chỉ gửi tệp.'),
      q('Trang trắng trên Pages thường do?', ['Đường dẫn tuyệt đối sai thư mục', 'Mạng yếu', 'Màn hình bẩn'], 0, 'Dùng đường dẫn tương đối.'),
      q('Bật GitHub Pages ở đâu?', ['Settings → Pages của kho', 'Trong Word', 'Trên điện thoại'], 0, 'Chọn nhánh và thư mục.'),
    ],
  },
  14: {
    minutes: '2–3 buổi',
    steps: ['Kho có README, .gitignore.', 'Quy trình nhánh, PR, review.', 'Ít nhất 3 PR đã gộp.', 'Web xuất bản trên GitHub Pages.'],
    guided: {
      outcome: 'Hoàn thành web giới thiệu các CLB của lớp trên GitHub, làm nhóm bằng nhánh và Pull Request, xuất bản bằng GitHub Pages.',
      analogy: 'Kho nhóm tốt giống bếp ăn tập thể ngăn nắp: mỗi người một khu, có lịch trực, món nào xong thì bếp trưởng nếm trước khi bưng ra.',
      walkthrough: [
        {title: 'Chia việc', text: ['Mỗi bạn phụ trách một trang CLB, một nhánh riêng. Ghi bảng phân công và quy ước làm việc nhóm 1 trang.']},
        {title: 'Quy ước nhóm', text: ['Ngắn gọn, ai cũng làm theo được.'], code: 'QUY ƯỚC NHÓM\n1. Không sửa trực tiếp trên main\n2. Mỗi trang một nhánh, tên: trang-ten-clb\n3. PR có mô tả + ảnh chụp\n4. Ít nhất 1 bạn review trước khi gộp\n5. Kéo main về mỗi ngày trước khi làm'},
        {title: 'Xuất bản', text: ['Bật GitHub Pages, kiểm tra trên máy tính và điện thoại, gửi link cho lớp.'], tip: 'Web lên mạng được chưa phải đích; kho rõ ràng giúp năm sau lớp khác tiếp tục được.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình đồ án web nhóm trên GitHub.', items: ['Tạo kho, README, .gitignore', 'Viết quy ước nhóm và bảng phân công', 'Mỗi bạn làm trang của mình trên nhánh riêng', 'Mở PR, review chéo, gộp', 'Bật GitHub Pages', 'Kiểm tra trên máy tính và điện thoại, gửi link'], explain: 'Chuẩn bị, làm song song, review, xuất bản.'},
    },
    quiz: [
      q('Đồ án web nhóm cần ít nhất bao nhiêu PR đã gộp?', ['3', '0', '50'], 0, 'Thể hiện làm việc nhóm.'),
      q('Quy ước nhóm tốt có điều gì?', ['Không sửa trực tiếp trên main', 'Ai cũng sửa main', 'Không cần review'], 0, 'Giữ main an toàn.'),
      q('Vì sao kho cần rõ ràng?', ['Năm sau lớp khác tiếp tục được', 'Cho đẹp', 'Không cần'], 0, 'Người sau hiểu được.'),
    ],
  },
};
