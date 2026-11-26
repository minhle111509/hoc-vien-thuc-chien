// Guided lessons 15–28 for “Xuất bản web”: domains, hosting, Hostinger, Netlify (lesson 20, new Nov 2026,
// based on deploying this academy to Netlify), HTTPS, checks, backups, security, speed, privacy, operations.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const WEBDEPLOY_TEACH_2 = {
  15: {
    minutes: '25–35 phút',
    steps: ['Biết tên miền mua theo năm.', 'Đọc bản ghi A và CNAME.', 'Trỏ tên miền đến hosting.', 'Chờ DNS lan truyền, kiểm tra lại.'],
    guided: {
      outcome: 'Đọc bảng DNS và biết cần thêm bản ghi nào để tên miền trỏ đến nơi chứa web.',
      analogy: 'Mua tên miền giống đăng ký số điện thoại: có số rồi nhưng chưa gắn vào máy nào thì gọi đến chẳng ai nghe. Bản ghi DNS là bước gắn số vào máy.',
      walkthrough: [
        {title: 'Tên miền', text: ['Mua theo năm từ nhà đăng ký (ví dụ clbtinhoc.com, hoặc .vn qua nhà đăng ký Việt Nam). Phải gia hạn hằng năm.'], terms: {'Nhà đăng ký tên miền': 'nơi bán và quản lý tên miền'}},
        {title: 'Bản ghi DNS', text: ['A: trỏ tên miền đến địa chỉ IP máy chủ. CNAME: trỏ tên miền phụ đến một tên khác (ví dụ www → web-clb.netlify.app).'], code: 'Loại  | Tên | Giá trị\nA     | @   | 75.2.60.5            (máy chủ)\nCNAME | www | web-clb.netlify.app  (tên khác)', terms: {'Bản ghi A': 'tên miền → địa chỉ IP', 'Bản ghi CNAME': 'tên miền phụ → một tên miền khác'}},
        {title: 'Chờ lan truyền', text: ['Đổi DNS cần thời gian lan truyền, thường vài phút đến vài giờ. Gõ vào vẫn ra trang “domain parked” là chưa trỏ hoặc chưa lan truyền xong.'], tip: 'Mua tên miền xong chưa có web; tên miền chỉ là địa chỉ, còn phải trỏ đến nơi chứa web.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi việc cần bản ghi DNS loại nào?', groups: ['Bản ghi A', 'Bản ghi CNAME'],
        items: [
          {text: 'Trỏ clbtinhoc.com đến máy chủ có IP 75.2.60.5.', group: 'Bản ghi A', why: 'Trỏ tới địa chỉ IP.'},
          {text: 'Trỏ www.clbtinhoc.com đến web-clb.netlify.app.', group: 'Bản ghi CNAME', why: 'Trỏ tới một tên khác.'},
          {text: 'Trỏ blog.clbtinhoc.com đến ten-em.github.io.', group: 'Bản ghi CNAME', why: 'Tên miền phụ sang tên khác.'},
          {text: 'Trỏ tên miền chính đến IP hosting Hostinger.', group: 'Bản ghi A', why: 'Địa chỉ IP.'},
        ]},
    },
    quiz: [
      q('Bản ghi A trỏ tên miền tới đâu?', ['Địa chỉ IP máy chủ', 'Một tên miền khác', 'Email'], 0, 'A = Address.'),
      q('Vừa đổi DNS mà chưa thấy web mới?', ['Chờ lan truyền vài phút đến vài giờ', 'Mua tên miền khác', 'Xóa web'], 0, 'DNS cần thời gian.'),
      q('Tên miền phải làm gì hằng năm?', ['Gia hạn', 'Đổi tên', 'Không cần gì'], 0, 'Quên gia hạn là mất.'),
    ],
  },
  16: {
    minutes: '25–35 phút',
    steps: ['Biết 4 loại hosting.', 'So sánh chi phí, loại web, người bảo trì.', 'Chú ý giá gia hạn và điều khoản gói miễn phí.', 'Chọn theo tình huống.'],
    guided: {
      outcome: 'Chọn loại hosting phù hợp với loại web, ngân sách và người bảo trì.',
      analogy: 'Chọn hosting giống chọn chỗ bán hàng: bày miễn phí ở chợ phiên (Pages, Netlify), thuê sạp nhỏ (shared hosting), hay thuê cả cửa hàng tự quản (VPS). Hàng nhiều, khách đông mới cần thuê lớn.',
      walkthrough: [
        {title: '4 loại hosting', text: ['Web tĩnh miễn phí: GitHub Pages, Netlify, Vercel, Cloudflare Pages. Shared hosting: Hostinger và nhiều nhà cung cấp Việt Nam, chạy web tĩnh và PHP. Hosting Node.js, cloud: cho web có máy chủ. VPS: tự quản trị máy chủ, cần biết nhiều.'], terms: {'Shared hosting': 'nhiều web dùng chung một máy chủ, rẻ', 'VPS': 'máy chủ ảo riêng, tự quản trị'}},
        {title: 'Bảng so sánh', text: ['So sánh theo cùng tiêu chí.'], code: 'Loại              | Chi phí năm | Chạy được        | Ai bảo trì\nNetlify / Pages   | miễn phí*   | web tĩnh          | dịch vụ lo\nShared (Hostinger)| thấp        | tĩnh, PHP, email  | dịch vụ lo phần lớn\nHosting Node/cloud| vừa         | web có máy chủ    | em cấu hình\nVPS               | vừa–cao     | mọi thứ           | em lo hết\n*Netlify miễn phí dùng được cả cho kinh doanh; Vercel miễn phí chỉ cho dự án phi thương mại'},
        {title: 'Đừng chỉ nhìn giá năm đầu', text: ['Gói rẻ năm đầu nhưng giá gia hạn có thể cao gấp mấy lần. Đọc điều khoản gói miễn phí (có được dùng để kinh doanh không).'], tip: 'Gói rẻ nhất chưa chắc tiết kiệm nếu không chạy được loại web em cần.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi tình huống nên dùng loại hosting nào?', groups: ['Web tĩnh miễn phí', 'Shared hosting', 'Hosting có máy chủ (Node/cloud)'],
        items: [
          {text: 'Web giới thiệu CLB, không kinh phí.', group: 'Web tĩnh miễn phí', why: 'Web tĩnh, miễn phí là đủ.'},
          {text: 'Web trường cần email tên miền riêng và trang PHP có sẵn.', group: 'Shared hosting', why: 'Có email, chạy PHP.'},
          {text: 'Ứng dụng AI chấm bài cần máy chủ Node và khóa API.', group: 'Hosting có máy chủ (Node/cloud)', why: 'Cần chạy chương trình phía máy chủ.'},
          {text: 'Học viện học AI này (web tĩnh, tự cập nhật từ GitHub).', group: 'Web tĩnh miễn phí', why: 'Đang chạy trên Netlify.'},
          {text: 'Trang thi trực tuyến lưu điểm cho cả trường.', group: 'Hosting có máy chủ (Node/cloud)', why: 'Cần máy chủ và dữ liệu.'},
        ]},
    },
    quiz: [
      q('Web tĩnh không kinh phí nên dùng?', ['Netlify, GitHub Pages, Cloudflare Pages', 'VPS', 'Mua máy chủ riêng'], 0, 'Miễn phí và đủ dùng.'),
      q('Khi chọn gói hosting, ngoài giá năm đầu cần xem?', ['Giá gia hạn và điều khoản', 'Màu logo', 'Không cần gì'], 0, 'Gia hạn có thể cao.'),
      q('Gói miễn phí của Netlify có được dùng cho kinh doanh không?', ['Có', 'Không', 'Chỉ ngày lẻ'], 0, 'Vercel miễn phí thì chỉ phi thương mại.'),
    ],
  },
  17: {
    minutes: '20–30 phút',
    steps: ['Biết các mục chính của hPanel.', 'Biết web tĩnh nằm trong public_html.', 'Tìm mục cần cho việc đưa web lên.', 'Đọc tài liệu chính thức khi chưa chắc.'],
    guided: {
      outcome: 'Biết đường đi trong hPanel của Hostinger và thư mục public_html dùng để làm gì.',
      analogy: 'hPanel giống bảng điều khiển của một căn hộ thuê: công tắc điện (SSL), hộp thư (Email), kho chứa đồ (File Manager). Đồ để ngoài hành lang (ngoài public_html) thì khách không thấy.',
      walkthrough: [
        {title: 'Các mục chính', text: ['Websites (danh sách web), File Manager (quản lý tệp), Domains (tên miền, DNS), Security (SSL), Emails, Advanced (Git, SSH).'], terms: {'hPanel': 'trang quản lý của Hostinger', 'File Manager': 'trình quản lý tệp trên hosting'}},
        {title: 'public_html', text: ['Web tĩnh phải nằm trong thư mục public_html; tệp index.html ở ngay trong đó là trang chủ.'], code: 'public_html/\n├── index.html   ← trang chủ\n├── styles.css\n└── src/'},
        {title: 'Đưa web tĩnh lên cần mục nào?', text: ['File Manager (tải tệp lên), Domains (trỏ tên miền), Security (bật SSL). Không chắc thì đọc hướng dẫn chính thức của Hostinger.'], tip: 'Tải tệp ra ngoài public_html thì web không hiển thị.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi việc làm ở mục nào của hPanel?', groups: ['File Manager', 'Domains', 'Security'],
        items: [
          {text: 'Tải tệp web lên public_html.', group: 'File Manager', why: 'Quản lý tệp.'},
          {text: 'Thêm bản ghi DNS cho tên miền.', group: 'Domains', why: 'Quản lý tên miền.'},
          {text: 'Bật chứng chỉ SSL cho HTTPS.', group: 'Security', why: 'Bảo mật.'},
          {text: 'Giải nén tệp zip ngay trên hosting.', group: 'File Manager', why: 'Thao tác với tệp.'},
          {text: 'Kiểm tra tên miền đã trỏ đúng chưa.', group: 'Domains', why: 'DNS.'},
        ]},
    },
    quiz: [
      q('Web tĩnh trên Hostinger phải nằm trong thư mục nào?', ['public_html', 'Desktop', 'Downloads'], 0, 'Thư mục gốc của web.'),
      q('Bật HTTPS trong hPanel ở mục nào?', ['Security (SSL)', 'Emails', 'Billing'], 0, 'Chứng chỉ SSL.'),
      q('Tải tệp lên hosting dùng mục nào?', ['File Manager', 'Domains', 'Security'], 0, 'Quản lý tệp.'),
    ],
  },
  18: {
    minutes: '30–40 phút',
    steps: ['Dựng bản web tĩnh (thư mục dist).', 'Nén nội dung bên trong dist, không nén cả thư mục.', 'Tải lên public_html, giải nén.', 'Xóa trang mặc định, mở tên miền kiểm tra.'],
    guided: {
      outcome: 'Đưa web tĩnh lên Hostinger bằng File Manager và tự chẩn đoán 3 lỗi hay gặp.',
      analogy: 'Nén cả thư mục dist giống gửi quà trong hộp lồng hộp: người nhận mở hộp ngoài thấy thêm một hộp nữa. Web cũng vậy: trang chủ nằm sâu trong public_html/dist nên không hiện.',
      walkthrough: [
        {title: '6 bước', text: ['Dựng web (npm run build:site ra dist) → nén NỘI DUNG trong dist thành zip → File Manager → public_html → tải zip lên, giải nén → xóa trang mặc định → mở tên miền.']},
        {title: 'Nén đúng cách', text: ['Mở thư mục dist, chọn tất cả tệp bên trong rồi nén.'], code: '✓ Đúng: public_html/index.html\n✗ Sai:  public_html/dist/index.html   (nén cả thư mục dist)'},
        {title: '3 lỗi hay gặp', text: ['Vẫn thấy trang mặc định của Hostinger: còn tệp default.php/index cũ. Trang trắng: đường dẫn sai. Trang chủ không hiện: index.html nằm trong thư mục con.'], tip: 'Mở F12 → Console để xem tệp nào báo 404.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi triệu chứng do nguyên nhân nào?', groups: ['index.html nằm sai thư mục', 'Còn tệp mặc định', 'Đường dẫn sai'],
        items: [
          {text: 'Mở tên miền thấy trang mặc định của Hostinger.', group: 'Còn tệp mặc định', why: 'Chưa xóa tệp cũ.'},
          {text: 'Phải gõ thêm /dist mới thấy web.', group: 'index.html nằm sai thư mục', why: 'Nén cả thư mục dist.'},
          {text: 'Trang trắng, Console báo không tìm thấy /src/app.js.', group: 'Đường dẫn sai', why: 'Đường dẫn trỏ sai.'},
          {text: 'Danh sách tệp hiện ra thay vì trang chủ.', group: 'index.html nằm sai thư mục', why: 'Không có index.html ở gốc.'},
        ]},
    },
    quiz: [
      q('Khi nén web để tải lên, nên nén?', ['Nội dung bên trong dist', 'Cả thư mục dist', 'Cả máy tính'], 0, 'index.html phải ở gốc.'),
      q('Mở tên miền vẫn thấy trang mặc định của Hostinger vì?', ['Còn tệp mặc định cũ', 'Chưa mua máy tính', 'Mạng yếu'], 0, 'Xóa tệp mặc định.'),
      q('Trang trắng thì xem lỗi ở đâu?', ['F12 → Console', 'Trong Word', 'Hỏi bạn'], 0, 'Console báo tệp lỗi.'),
    ],
  },
  19: {
    minutes: '25–35 phút',
    steps: ['Kết nối kho GitHub trong hPanel → Advanced → Git.', 'Chọn nhánh và thư mục đích.', 'Sửa trên nhánh, PR, gộp vào main.', 'Không để tệp bí mật trong kho.'],
    guided: {
      outcome: 'Thiết lập để mỗi lần gộp vào main, Hostinger tự cập nhật web, không phải tải tệp bằng tay.',
      analogy: 'Tự triển khai từ GitHub giống nhà in nhận bài thẳng từ ban biên tập: bài nào đã duyệt (gộp vào main) là in ngay. Duyệt sai thì in sai hàng loạt.',
      walkthrough: [
        {title: 'Kết nối Git', text: ['hPanel → Advanced → Git: nhập địa chỉ kho, chọn nhánh main, thư mục public_html. Mỗi lần push lên main, Hostinger kéo bản mới về.'], terms: {'Tự triển khai (auto deploy)': 'web tự cập nhật mỗi khi mã mới được đẩy lên'}},
        {title: 'Quy trình nhóm', text: ['Sửa trên nhánh → PR → review → gộp vào main → web tự cập nhật.'], code: 'nhánh sua-menu → PR → review → gộp main → Hostinger tự lấy bản mới'},
        {title: 'Thứ không được nằm trong kho', text: ['Vì cả kho bị đưa lên web: không để .env, mật khẩu, tệp nháp, dữ liệu cá nhân trong kho.'], tip: 'Tự triển khai từ main nghĩa là commit lỗi lên main cũng lên mạng ngay; review trước khi gộp càng quan trọng.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình cập nhật web CLB khi đã kết nối Hostinger với GitHub.', items: ['Tạo nhánh sua-menu', 'Sửa và commit trên nhánh', 'Mở Pull Request', 'Bạn khác review', 'Gộp vào main', 'Hostinger tự cập nhật, mở web kiểm tra'], explain: 'Review trước khi gộp, vì gộp là lên mạng ngay.'},
    },
    quiz: [
      q('Kết nối Git với Hostinger thì khi nào web cập nhật?', ['Khi có commit mới trên nhánh đã chọn', 'Mỗi năm một lần', 'Không bao giờ'], 0, 'Tự triển khai.'),
      q('Vì sao không để .env trong kho đã kết nối hosting?', ['Có thể bị đưa lên web, lộ khóa', 'Kho quá nặng', 'Không sao'], 0, 'Cả kho lên web.'),
      q('Tự triển khai từ main làm điều gì quan trọng hơn?', ['Review trước khi gộp', 'Commit thật to', 'Bỏ review'], 0, 'Lỗi lên mạng ngay.'),
    ],
  },
  20: {
    minutes: '30–40 phút',
    steps: ['Viết tệp netlify.toml: Build command, Publish directory.', 'Kết nối Netlify với kho GitHub.', 'Đổi chế độ hiển thị sang Public.', 'Mở bằng trình duyệt ẩn danh, chẩn đoán lỗi.'],
    guided: {
      outcome: 'Đưa web lên Netlify, tự cập nhật sau mỗi lần push, và xử lý 3 lỗi hay gặp: trang trắng, trang bắt đăng nhập, web không cập nhật.',
      analogy: 'Tệp netlify.toml giống tờ công thức dán trong bếp: Netlify đọc là biết phải “nấu” gì (lệnh dựng trang) và “bày” món ở đĩa nào (thư mục xuất bản), không cần ai đứng chỉ.',
      walkthrough: [
        {title: 'Tệp netlify.toml', text: ['Đặt trong kho để Netlify tự điền ô cài đặt. Web có bước dựng trang (ví dụ tải thư viện, gom tệp vào dist) mới cần; web HTML thuần chỉ cần chọn thư mục.'], code: '[build]\n  command = "npm run setup:phaser && npm run build:site"\n  publish = "dist"\n\n[build.environment]\n  NODE_VERSION = "22"', terms: {'Build command': 'lệnh “nấu” ra bản web hoàn chỉnh', 'Publish directory': 'thư mục chứa bản web để đưa lên mạng'}},
        {title: 'Kết nối 6 bước', text: ['1) Đăng nhập app.netlify.com bằng GitHub. 2) Add new project → Import an existing project. 3) Chọn GitHub, cho Netlify xem đúng kho cần. 4) Chọn kho. 5) Kiểm tra ô Build command, Publish directory đã tự điền. 6) Bấm Deploy, chờ chữ Published màu xanh (1–2 phút).']},
        {title: 'Trang bắt đăng nhập “Team protection”', text: ['Một số tài khoản để dự án mới ở chế độ Private. Vào Project configuration → Access & security → Visitor access → Edit visibility → chọn Public → Save. Mở link bằng trình duyệt ẩn danh để chắc người ngoài xem được.'], tip: 'Bấm Deploy thành công chưa có nghĩa người khác xem được; kiểm tra chế độ hiển thị.'},
        {title: 'Tự cập nhật', text: ['Từ nay mỗi lần push lên main, Netlify tự dựng lại và cập nhật web sau khoảng 1–2 phút. Bị lỗi thì mở mục Deploys, bấm bản báo Failed để đọc dòng lỗi.']},
      ],
      lab: {type: 'sort', intro: 'Mỗi triệu chứng trên Netlify do nguyên nhân nào?', groups: ['Chế độ hiển thị Private', 'Sai cài đặt build hoặc thư mục', 'Bản dựng bị lỗi (Failed)'],
        items: [
          {text: 'Mở link bị chuyển sang trang đăng nhập “Team protection”.', group: 'Chế độ hiển thị Private', why: 'Đổi Visitor access sang Public.'},
          {text: 'Web lên được nhưng trắng trang, thiếu tệp vì Publish directory để sai.', group: 'Sai cài đặt build hoặc thư mục', why: 'Chọn đúng thư mục dist.'},
          {text: 'Push code mới nhưng web vẫn là bản cũ, mục Deploys báo Failed màu đỏ.', group: 'Bản dựng bị lỗi (Failed)', why: 'Đọc dòng lỗi trong bản dựng.'},
          {text: 'Bạn mở được nhưng người ngoài nhóm bị bắt đăng nhập.', group: 'Chế độ hiển thị Private', why: 'Chỉ thành viên nhóm xem được.'},
          {text: 'Ô Build command trống nên thiếu thư viện trò chơi.', group: 'Sai cài đặt build hoặc thư mục', why: 'Thêm lệnh dựng trang hoặc tệp netlify.toml.'},
        ]},
    },
    quiz: [
      q('Tệp netlify.toml dùng để?', ['Cho Netlify biết lệnh dựng trang và thư mục xuất bản', 'Lưu mật khẩu', 'Đổi tên miền'], 0, 'Như tờ công thức.'),
      q('Mở web Netlify bị bắt đăng nhập “Team protection” thì?', ['Đổi Visitor access sang Public', 'Xóa dự án', 'Mua gói trả phí'], 0, 'Dự án đang Private.'),
      q('Push lên main xong, web Netlify cập nhật sau khoảng?', ['1–2 phút', '1 tháng', 'Không bao giờ'], 0, 'Tự dựng lại.'),
    ],
  },
  21: {
    minutes: '2–3 buổi',
    steps: ['Đưa web CLB lên hosting.', 'Gắn tên miền riêng hoặc tên miền tạm.', 'Thiết lập cập nhật từ GitHub.', 'Viết tài liệu bàn giao, ghi ngày gia hạn.'],
    guided: {
      outcome: 'Đưa web CLB lên mạng với địa chỉ riêng, cập nhật từ GitHub và có tài liệu bàn giao cho người tiếp quản.',
      analogy: 'Có web mà không ai biết gia hạn giống thuê nhà mà không ai nhớ ngày đóng tiền: một ngày đẹp trời bị khóa cửa.',
      walkthrough: [
        {title: 'Địa chỉ cho poster', text: ['Tên miền riêng (clbtinhoc.com) hoặc tên miền tạm miễn phí (web-clb.netlify.app). Đặt tên dự án Netlify cho dễ nhớ.']},
        {title: 'Danh sách kiểm tra sau triển khai', text: ['Mở trên máy tính và điện thoại, thử mọi trang, kiểm tra HTTPS, liên kết, tải tệp.']},
        {title: 'Tài liệu bàn giao', text: ['Người tiếp quản cần biết: tài khoản nào, ai giữ, ngày gia hạn, cách cập nhật.'], code: 'BÀN GIAO WEB CLB\nĐịa chỉ: web-clb.netlify.app\nKho: github.com/clb-tin-hoc/web-clb\nCập nhật: sửa nhánh → PR → gộp main → tự lên web\nTài khoản: Netlify, GitHub (thầy phụ trách giữ quyền chủ)\nGia hạn tên miền: 15/9 hằng năm', tip: 'Web chạy hôm nay nhưng không ai biết gia hạn tên miền và hosting thì năm sau sẽ tắt.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước đồ án đưa web CLB lên tên miền riêng.', items: ['Chọn hosting phù hợp', 'Kết nối hosting với kho GitHub', 'Trỏ tên miền bằng bản ghi DNS', 'Bật HTTPS', 'Chạy danh sách kiểm tra sau triển khai', 'Viết tài liệu bàn giao, ghi ngày gia hạn'], explain: 'Lên mạng, an toàn, kiểm tra, bàn giao.'},
    },
    quiz: [
      q('Tài liệu bàn giao web cần ghi gì?', ['Tài khoản, người giữ quyền, ngày gia hạn, cách cập nhật', 'Màu logo', 'Không cần'], 0, 'Người sau tiếp quản được.'),
      q('Quên gia hạn tên miền thì?', ['Web có thể tắt, mất tên miền', 'Không sao', 'Tự gia hạn miễn phí'], 0, 'Ghi ngày gia hạn.'),
      q('Ai nên giữ quyền chủ tài khoản web của CLB?', ['Người phụ trách lâu dài (thầy cô)', 'Bạn sắp ra trường', 'Không ai'], 0, 'Tránh mất quyền khi người cũ rời đi.'),
    ],
  },
  22: {
    minutes: '20–30 phút',
    steps: ['Hiểu HTTPS mã hóa dữ liệu.', 'Bật chứng chỉ SSL (thường miễn phí).', 'Chuyển hướng http sang https.', 'Sửa tài nguyên còn tải bằng http.'],
    guided: {
      outcome: 'Bật HTTPS cho web và hiểu ổ khóa chỉ bảo vệ đường truyền, không chứng minh web đáng tin.',
      analogy: 'HTTPS giống gửi thư trong phong bì dán kín thay vì bưu thiếp: người chuyển thư không đọc được. Nhưng phong bì kín không có nghĩa người gửi là người tốt.',
      walkthrough: [
        {title: 'HTTPS là gì?', text: ['HTTPS mã hóa dữ liệu giữa trình duyệt và máy chủ, cần chứng chỉ SSL. Netlify, Hostinger và nhiều dịch vụ cấp miễn phí.'], terms: {'HTTPS': 'kết nối web được mã hóa', 'Chứng chỉ SSL': 'giấy tờ số giúp bật HTTPS'}},
        {title: 'Trang có biểu mẫu bắt buộc HTTPS', text: ['Trang đăng ký có tên, lớp: không có HTTPS thì trình duyệt báo “Không an toàn”, dữ liệu có thể bị đọc trộm trên đường truyền.']},
        {title: 'Sửa tài nguyên http', text: ['Bật chuyển hướng http → https. Tìm ảnh, tệp còn dùng http:// trong mã và đổi sang https://.'], diff: {file: 'index.html', lines: [['-', '<img src="http://example.com/logo.png">'], ['+', '<img src="https://example.com/logo.png">']]}, tip: 'Có ổ khóa HTTPS không có nghĩa web đáng tin; trang lừa đảo cũng có HTTPS.'},
      ],
      lab: {type: 'sort', intro: 'Câu nào đúng về HTTPS, câu nào hiểu nhầm?', groups: ['Đúng', 'Hiểu nhầm'],
        items: [
          {text: 'HTTPS mã hóa dữ liệu trên đường truyền.', group: 'Đúng', why: 'Đúng chức năng.'},
          {text: 'Có ổ khóa là web chắc chắn không lừa đảo.', group: 'Hiểu nhầm', why: 'Trang lừa đảo cũng có HTTPS.'},
          {text: 'Trang có biểu mẫu đăng ký nên dùng HTTPS.', group: 'Đúng', why: 'Bảo vệ dữ liệu gửi đi.'},
          {text: 'Chứng chỉ SSL luôn rất đắt.', group: 'Hiểu nhầm', why: 'Nhiều dịch vụ cấp miễn phí.'},
          {text: 'Nên chuyển hướng http sang https.', group: 'Đúng', why: 'Ai gõ http cũng vào bản an toàn.'},
        ]},
    },
    quiz: [
      q('HTTPS bảo vệ điều gì?', ['Dữ liệu trên đường truyền', 'Nội dung web là thật', 'Máy tính khỏi virus'], 0, 'Mã hóa kết nối.'),
      q('Trang lừa đảo có thể có ổ khóa HTTPS không?', ['Có', 'Không bao giờ', 'Chỉ ban đêm'], 0, 'Ổ khóa không chứng minh đáng tin.'),
      q('Chứng chỉ SSL trên Netlify, Hostinger thường?', ['Được cấp miễn phí', 'Rất đắt', 'Không có'], 0, 'Bật được dễ dàng.'),
    ],
  },
  23: {
    minutes: '25–35 phút',
    steps: ['Mở trên máy tính và điện thoại.', 'Thử các trang con và tính năng ít dùng.', 'Xem Console tìm lỗi JavaScript.', 'Kiểm tra liên kết hỏng, trang 404, tải tệp.'],
    guided: {
      outcome: 'Chạy danh sách kiểm tra sau mỗi lần triển khai để bắt lỗi trước người dùng.',
      analogy: 'Kiểm tra sau triển khai giống kiểm tra xe trước chuyến đi xa: không chỉ nổ máy được là đi, mà xem phanh, đèn, lốp. Hỏng giữa đường thì muộn rồi.',
      walkthrough: [
        {title: 'Chuyện có thật', text: ['Web lên mạng được 2 tuần mới phát hiện nút tải PDF không hoạt động, vì ai cũng chỉ mở trang chủ.']},
        {title: 'Danh sách 12 mục', text: ['Dùng mỗi lần triển khai.'], code: '☐ Trang chủ trên máy tính\n☐ Trang chủ trên điện thoại, không tràn ngang\n☐ Mọi trang trong menu\n☐ Console không có lỗi đỏ\n☐ Nút tải tệp hoạt động\n☐ Liên kết ra ngoài đúng\n☐ Gõ địa chỉ sai ra trang 404 thân thiện\n☐ HTTPS có ổ khóa\n☐ Ảnh hiện đủ\n☐ Chữ tiếng Việt đúng dấu\n☐ Tốc độ trên mạng 4G\n☐ Mở bằng trình duyệt ẩn danh (người ngoài xem được)', terms: {'Console': 'bảng ghi lỗi của trình duyệt, mở bằng F12'}},
        {title: 'Ghi lỗi theo mức độ', text: ['Nghiêm trọng (không dùng được), vừa (khó dùng), nhẹ (xấu, lệch).'], tip: 'Mở trang chủ thấy hiện là chưa đủ; lỗi thường nằm ở trang con, điện thoại và tính năng ít dùng.'},
      ],
      lab: {type: 'sort', intro: 'Xếp mức độ cho từng lỗi tìm được sau triển khai.', groups: ['Nghiêm trọng', 'Nhẹ'],
        items: [
          {text: 'Nút đăng ký không gửi được.', group: 'Nghiêm trọng', why: 'Không dùng được tính năng chính.'},
          {text: 'Ảnh logo lệch 2 điểm ảnh.', group: 'Nhẹ', why: 'Không ảnh hưởng sử dụng.'},
          {text: 'Trang trắng trên điện thoại.', group: 'Nghiêm trọng', why: 'Nhiều người dùng điện thoại.'},
          {text: 'Màu nút hơi khác màu thiết kế.', group: 'Nhẹ', why: 'Thẩm mỹ.'},
          {text: 'Người ngoài mở link bị bắt đăng nhập.', group: 'Nghiêm trọng', why: 'Không ai xem được.'},
        ]},
    },
    quiz: [
      q('Sau khi triển khai, chỉ mở trang chủ đã đủ chưa?', ['Chưa, phải thử trang con, điện thoại, tính năng', 'Đủ rồi', 'Không cần mở'], 0, 'Lỗi hay ở chỗ ít dùng.'),
      q('Mở Console của trình duyệt bằng phím nào?', ['F12', 'F1', 'Esc'], 0, 'Xem lỗi JavaScript.'),
      q('Vì sao mở bằng trình duyệt ẩn danh?', ['Xem web như người ngoài chưa đăng nhập', 'Cho nhanh', 'Không có lý do'], 0, 'Phát hiện web bị khóa riêng tư.'),
    ],
  },
  24: {
    minutes: '25–35 phút',
    steps: ['Có ít nhất 2 lớp sao lưu.', 'Áp dụng quy tắc 3-2-1.', 'Viết quy trình khôi phục.', 'Diễn tập khôi phục định kỳ.'],
    guided: {
      outcome: 'Lập kế hoạch sao lưu và khôi phục web CLB, và diễn tập để chắc bản sao lưu dùng được.',
      analogy: 'Sao lưu mà chưa thử khôi phục giống mua bình cứu hỏa mà chưa từng kiểm tra: đến lúc cháy mới biết bình hết hạn.',
      walkthrough: [
        {title: 'Quy tắc 3-2-1', text: ['3 bản sao, trên 2 loại nơi lưu khác nhau, 1 bản ở nơi khác (ngoài nhà, ngoài trường).'], code: 'Bản 1: kho GitHub (mã nguồn)\nBản 2: máy tính của thầy phụ trách\nBản 3: ổ cứng ngoài / Google Drive của CLB\n+ sao lưu tự động của hosting (nếu có)', terms: {'Sao lưu': 'bản sao để lấy lại khi mất dữ liệu', 'Khôi phục': 'lấy lại dữ liệu từ bản sao lưu'}},
        {title: 'Xóa nhầm public_html', text: ['Một thành viên xóa nhầm thư mục web. Có kho GitHub và tự triển khai: chỉ cần triển khai lại là web về như cũ trong vài phút.']},
        {title: 'Diễn tập', text: ['Mỗi học kỳ thử khôi phục web mẫu từ GitHub, bấm giờ, ghi các bước.'], tip: 'Hosting có sao lưu tự động không có nghĩa luôn khôi phục được bản em cần; kiểm tra tần suất và thời hạn lưu.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình khôi phục web CLB khi lỡ xóa nhầm thư mục trên hosting.', items: ['Bình tĩnh, không sửa thêm gì', 'Kiểm tra kho GitHub còn bản mới nhất', 'Triển khai lại từ GitHub', 'Mở web kiểm tra theo danh sách', 'Ghi lại sự cố và cách đã khôi phục'], explain: 'Có GitHub thì khôi phục nhanh.'},
    },
    quiz: [
      q('Quy tắc 3-2-1 là?', ['3 bản sao, 2 loại nơi lưu, 1 bản ở nơi khác', '3 người, 2 máy, 1 mật khẩu', 'Sao lưu 3 năm một lần'], 0, 'An toàn hơn.'),
      q('Vì sao phải diễn tập khôi phục?', ['Để chắc bản sao lưu dùng được', 'Cho vui', 'Không cần'], 0, 'Như kiểm tra bình cứu hỏa.'),
      q('Web có kho GitHub, lỡ xóa trên hosting thì?', ['Triển khai lại từ GitHub', 'Mất hết', 'Làm lại từ đầu'], 0, 'GitHub là bản sao lưu mã.'),
    ],
  },
  25: {
    minutes: '25–35 phút',
    steps: ['Mật khẩu mạnh, xác thực hai lớp cho mọi tài khoản.', 'Phân quyền thay vì mật khẩu chung.', 'Không để lộ tệp cấu hình, thư mục .git.', 'Thu hồi phiên đăng nhập, token cũ khi có người rời nhóm.'],
    guided: {
      outcome: 'Lập bảng tài khoản web của CLB, phân quyền đúng người và bỏ thói quen dùng chung mật khẩu.',
      analogy: 'Mật khẩu chung dán trong nhóm chat giống treo chìa khóa phòng CLB ở cổng trường: tiện cho thành viên, tiện cả cho người lạ.',
      walkthrough: [
        {title: 'Bảng tài khoản', text: ['Ghi mọi tài khoản liên quan đến web.'], code: 'Tài khoản  | Chủ sở hữu      | Ai có quyền gì          | Xác thực 2 lớp\nGitHub     | thầy phụ trách  | 3 bạn: ghi vào kho      | ✓\nNetlify    | thầy phụ trách  | 1 bạn: thành viên       | ✓\nTên miền   | nhà trường      | thầy: quản lý DNS       | ✓\nEmail CLB  | thầy phụ trách  | 2 bạn: đọc, gửi         | ✗ → cần bật'},
        {title: 'Phân quyền thay mật khẩu chung', text: ['GitHub, Netlify, Hostinger đều cho mời thành viên với quyền riêng. Bạn rời CLB: gỡ quyền, không phải đổi mật khẩu cho cả nhóm.'], terms: {'Phân quyền': 'mỗi người một tài khoản, mỗi người một mức quyền'}},
        {title: 'Đổi mật khẩu chưa đủ', text: ['Khi lộ, ngoài đổi mật khẩu còn phải đăng xuất mọi phiên đăng nhập và thu hồi token cũ.'], tip: 'Đổi mật khẩu sau khi lộ chưa đủ nếu phiên đăng nhập cũ và token vẫn còn hiệu lực.'},
      ],
      lab: {type: 'sort', intro: 'Cách quản lý tài khoản nào an toàn?', groups: ['An toàn', 'Không an toàn'],
        items: [
          {text: 'Mời từng bạn vào Netlify bằng tài khoản riêng.', group: 'An toàn', why: 'Phân quyền rõ.'},
          {text: 'Dán mật khẩu hosting vào nhóm chat CLB.', group: 'Không an toàn', why: 'Ai trong nhóm (và người ngoài) đều thấy.'},
          {text: 'Bật xác thực hai lớp cho GitHub.', group: 'An toàn', why: 'Thêm lớp bảo vệ.'},
          {text: 'Bạn đã ra trường vẫn giữ quyền chủ kho.', group: 'Không an toàn', why: 'Gỡ quyền khi rời nhóm.'},
          {text: 'Thầy phụ trách giữ quyền chủ các tài khoản.', group: 'An toàn', why: 'Người lâu dài giữ quyền.'},
        ]},
    },
    quiz: [
      q('Bạn rời CLB thì nên?', ['Gỡ quyền tài khoản của bạn đó', 'Đổi mật khẩu chung', 'Không làm gì'], 0, 'Phân quyền dễ gỡ.'),
      q('Lộ mật khẩu, ngoài đổi mật khẩu còn phải?', ['Đăng xuất mọi phiên, thu hồi token cũ', 'Đổi tên web', 'Không cần gì'], 0, 'Phiên cũ vẫn có hiệu lực.'),
      q('Vì sao không dùng chung mật khẩu?', ['Không biết ai làm gì, khó gỡ khi có người rời đi', 'Mật khẩu quá dài', 'Không có lý do'], 0, 'Mỗi người một tài khoản.'),
    ],
  },
  26: {
    minutes: '25–35 phút',
    steps: ['Nén và đổi kích thước ảnh.', 'Đo tốc độ bằng PageSpeed Insights.', 'Viết tiêu đề và mô tả trang.', 'Thử trên điện thoại mạng 4G.'],
    guided: {
      outcome: 'Làm web tải nhanh trên điện thoại và dễ tìm thấy trên Google nhờ ảnh nhẹ, tiêu đề và mô tả rõ.',
      analogy: 'Trang web 25 MB giống ba lô nhét đầy sách cả năm: đi học được nhưng chậm và mệt. Chỉ mang sách cần cho hôm nay thì đi nhanh.',
      walkthrough: [
        {title: 'Ảnh là thủ phạm', text: ['Trang chủ CLB nặng 25 MB vì ảnh chụp điện thoại để nguyên 4000 điểm ảnh. Đổi về 1200 điểm ảnh và nén: còn vài trăm KB mỗi ảnh.'], code: 'Trước: 8 ảnh × 3 MB = 24 MB → tải 30 giây trên 4G\nSau:   8 ảnh × 150 KB = 1,2 MB → tải 2 giây'},
        {title: 'Đo tốc độ', text: ['Dùng PageSpeed Insights của Google, đo trước và sau khi sửa.'], terms: {'PageSpeed Insights': 'công cụ miễn phí của Google đo tốc độ trang'}},
        {title: 'Dễ tìm trên Google', text: ['Mỗi trang có tiêu đề rõ (thẻ title), mô tả ngắn (meta description), tiêu đề h1, h2 đúng thứ bậc, đường dẫn dễ đọc.'], code: '<title>CLB Tin học – Trường THCS Nguyễn Trãi</title>\n<meta name="description" content="Lịch sinh hoạt, dự án và cách tham gia CLB Tin học.">', tip: 'Điểm tốc độ 100 không quan trọng bằng người dùng thật trên điện thoại 4G mở trang nhanh.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào giúp web nhanh hơn hoặc dễ tìm hơn?', groups: ['Giúp ích', 'Không giúp'],
        items: [
          {text: 'Đổi ảnh 4000 điểm ảnh về 1200 và nén.', group: 'Giúp ích', why: 'Giảm dung lượng nhiều.'},
          {text: 'Thêm video 4K tự phát ở trang chủ.', group: 'Không giúp', why: 'Rất nặng.'},
          {text: 'Viết tiêu đề trang rõ ràng cho từng trang.', group: 'Giúp ích', why: 'Dễ tìm trên Google.'},
          {text: 'Mọi trang đều có tiêu đề “Trang chủ”.', group: 'Không giúp', why: 'Không phân biệt được.'},
          {text: 'Viết mô tả ngắn cho trang.', group: 'Giúp ích', why: 'Hiện trên kết quả tìm kiếm.'},
        ]},
    },
    quiz: [
      q('Cách nhanh nhất làm nhẹ trang web có nhiều ảnh?', ['Đổi kích thước và nén ảnh', 'Thêm hiệu ứng', 'Thêm video'], 0, 'Ảnh thường nặng nhất.'),
      q('Công cụ đo tốc độ trang miễn phí của Google?', ['PageSpeed Insights', 'Google Docs', 'Gmail'], 0, 'Đo trước và sau.'),
      q('Điều quan trọng nhất về tốc độ là?', ['Người dùng thật mở trang nhanh trên điện thoại', 'Điểm số 100', 'Ảnh to'], 0, 'Đo trên điện thoại thật.'),
    ],
  },
  27: {
    minutes: '25–35 phút',
    steps: ['Không đăng thông tin cá nhân khi chưa đồng ý.', 'Có chính sách quyền riêng tư nếu thu thập dữ liệu.', 'Tôn trọng bản quyền ảnh, nội dung.', 'Tuân thủ Luật Bảo vệ dữ liệu cá nhân.'],
    guided: {
      outcome: 'Rà web CLB theo tiêu chí quyền riêng tư và bản quyền, và viết chính sách quyền riêng tư ngắn cho trang đăng ký.',
      analogy: 'Đăng thông tin lên web công khai giống dán lên bảng tin ở chợ: ai đi qua cũng chụp lại được. Gỡ xuống sau đó không thu hồi được những tấm ảnh người ta đã chụp.',
      walkthrough: [
        {title: 'Thông tin cá nhân', text: ['Trang CLB đăng danh sách thành viên kèm số điện thoại và ảnh “để dễ liên hệ”: sai. Chỉ đăng khi có đồng ý, tốt hơn là dùng một email chung của CLB.'], terms: {'Chính sách quyền riêng tư': 'đoạn giải thích web thu thập gì, dùng làm gì, giữ bao lâu'}},
        {title: 'Luật Bảo vệ dữ liệu cá nhân', text: ['Luật số 91/2025/QH15 có hiệu lực từ 1/1/2026: người dùng có quyền được biết, đồng ý, rút lại đồng ý, xem, sửa, yêu cầu xóa dữ liệu. Trang đăng ký phải nói rõ thu gì, dùng làm gì.'], code: 'CHÍNH SÁCH QUYỀN RIÊNG TƯ (trang đăng ký CLB)\nChúng mình thu: họ tên, lớp.\nĐể làm gì: lập danh sách thành viên CLB.\nAi xem: ban chủ nhiệm CLB và thầy phụ trách.\nGiữ bao lâu: hết năm học thì xóa.\nMuốn sửa hoặc xóa: nhắn email clb@...'},
        {title: 'Bản quyền', text: ['Ảnh, nhạc, bài viết của người khác cần giấy phép. Ghi nguồn đúng cách.'], tip: 'Thông tin đã đăng công khai có thể bị sao chép nơi khác; gỡ xuống sau đó không xóa được hết.'},
      ],
      lab: {type: 'sort', intro: 'Nội dung nào được đăng lên web CLB, nội dung nào không?', groups: ['Được đăng', 'Không nên đăng'],
        items: [
          {text: 'Email chung của CLB để liên hệ.', group: 'Được đăng', why: 'Không lộ thông tin cá nhân.'},
          {text: 'Danh sách thành viên kèm số điện thoại riêng.', group: 'Không nên đăng', why: 'Thông tin cá nhân chưa đồng ý.'},
          {text: 'Ảnh hoạt động đã được các bạn đồng ý.', group: 'Được đăng', why: 'Có sự đồng ý.'},
          {text: 'Ảnh tải trên mạng không rõ nguồn.', group: 'Không nên đăng', why: 'Không rõ bản quyền.'},
          {text: 'Địa chỉ nhà của bạn chủ nhiệm CLB.', group: 'Không nên đăng', why: 'Thông tin cá nhân nhạy cảm.'},
        ]},
    },
    quiz: [
      q('Trang đăng ký thu họ tên, lớp thì cần?', ['Chính sách quyền riêng tư ngắn', 'Không cần gì', 'Đăng công khai danh sách'], 0, 'Nói rõ thu gì, dùng làm gì.'),
      q('Gỡ thông tin cá nhân khỏi web sau khi đã đăng thì?', ['Không xóa được các bản đã bị sao chép', 'Mất hết hoàn toàn', 'Không sao'], 0, 'Cẩn thận trước khi đăng.'),
      q('Liên hệ CLB nên dùng?', ['Email chung của CLB', 'Số điện thoại riêng của thành viên', 'Địa chỉ nhà'], 0, 'Bảo vệ thông tin cá nhân.'),
    ],
  },
  28: {
    minutes: '1 tháng',
    steps: ['Web thật trên hosting, HTTPS, tên miền.', 'Cập nhật từ GitHub, sao lưu, phân quyền.', 'Kiểm tra sau mỗi lần triển khai.', 'Sổ tay vận hành và báo cáo 1 tháng.'],
    guided: {
      outcome: 'Vận hành web thật trong 1 tháng với sổ tay vận hành đầy đủ: cập nhật, sao lưu, xử lý sự cố, gia hạn.',
      analogy: 'Xuất bản web giống khai trương một cửa hàng: cắt băng chỉ là bắt đầu; còn phải mở cửa mỗi ngày, nhập hàng, dọn dẹp, đóng tiền thuê.',
      walkthrough: [
        {title: 'Sản phẩm cần nộp', text: ['Link web, link kho, sổ tay vận hành, bảng tài khoản và quyền, báo cáo 1 tháng vận hành (thật hoặc giả lập).']},
        {title: 'Sổ tay vận hành', text: ['Viết để người khác làm theo được.'], code: 'SỔ TAY VẬN HÀNH – WEB NGÀY HỘI HƯỚNG NGHIỆP\n1. Cập nhật: nhánh → PR → review → gộp main → tự lên web\n2. Kiểm tra sau triển khai: danh sách 12 mục\n3. Sao lưu: GitHub + Drive CLB, thử khôi phục mỗi tháng\n4. Sự cố: web trắng → xem Deploys/Console → revert commit lỗi\n5. Gia hạn: tên miền 15/9; người phụ trách: thầy X'},
        {title: 'Báo cáo 1 tháng', text: ['Số lần cập nhật, sự cố và cách xử lý, phản hồi người dùng, việc cần cải thiện.'], tip: 'Xuất bản là bắt đầu chứ không phải kết thúc; web cần người chịu trách nhiệm cập nhật, sao lưu và gia hạn.'},
      ],
      lab: {type: 'order', intro: 'Xếp các giai đoạn đồ án vận hành web Ngày hội Hướng nghiệp.', items: ['Đưa web lên hosting có HTTPS', 'Kết nối GitHub để tự cập nhật', 'Lập bảng tài khoản và phân quyền', 'Viết sổ tay vận hành', 'Vận hành 1 tháng, ghi sự cố', 'Viết báo cáo và bàn giao'], explain: 'Lên mạng, an toàn, có quy trình, vận hành, bàn giao.'},
    },
    quiz: [
      q('Sổ tay vận hành web cần có gì?', ['Cập nhật, sao lưu, xử lý sự cố, gia hạn', 'Chỉ tên web', 'Màu sắc'], 0, 'Người khác làm theo được.'),
      q('Web trắng sau một lần cập nhật, bước đầu?', ['Xem Deploys/Console, revert commit lỗi', 'Xóa cả web', 'Mua hosting mới'], 0, 'Tìm nguyên nhân, hoàn tác.'),
      q('Xuất bản web xong là?', ['Bắt đầu việc vận hành', 'Kết thúc mọi việc', 'Không cần làm gì nữa'], 0, 'Cần người chịu trách nhiệm.'),
    ],
  },
};
