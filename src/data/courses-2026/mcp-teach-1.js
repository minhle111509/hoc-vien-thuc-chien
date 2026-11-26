// Guided lessons 1–14 for “MCP – Kết nối AI với công cụ và dữ liệu”. Beginner format (course level: cấp 3).
// Facts: MCP specification 2026-07-28 (modelcontextprotocol.io), Claude/VS Code/Cursor docs, November 2026.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const MCP_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết MCP là chuẩn kết nối chung.', 'So sánh trước và sau khi có MCP.', 'Biết MCP không phải một AI.', 'Biết chuẩn có phiên bản theo ngày.'],
    guided: {
      outcome: 'Giải thích được MCP là “ổ cắm chuẩn” giúp nhiều ứng dụng AI kết nối với nhiều dịch vụ mà không phải viết lại từ đầu.',
      analogy: 'MCP giống cổng sạc USB-C: trước kia mỗi hãng điện thoại một kiểu dây, nhà nào cũng một ngăn kéo dây sạc. Có cổng chung thì một dây sạc được mọi máy.',
      walkthrough: [
        {title: 'Trước và sau MCP', text: ['3 ứng dụng AI × 3 dịch vụ: không có chuẩn chung phải viết 9 kết nối riêng. Có MCP: mỗi dịch vụ viết 1 MCP server, mỗi AI hỗ trợ MCP là dùng được, chỉ cần 3 server.'], code: 'Không có MCP: 3 AI × 3 dịch vụ = 9 kết nối riêng\nCó MCP:       3 server (lịch, Drive, Notion) → AI nào hỗ trợ MCP cũng dùng được', terms: {'MCP (Model Context Protocol)': 'chuẩn mở để AI kết nối với công cụ và dữ liệu', 'MCP server': 'chương trình cung cấp khả năng (đọc lịch, tra tệp…) cho AI'}},
        {title: 'MCP không phải AI', text: ['MCP chỉ là cách nói chuyện chung. Khả năng thật nằm ở server (làm được gì) và quyền em cấp (được phép làm gì).']},
        {title: 'Chuẩn có phiên bản theo ngày', text: ['Chuẩn MCP ghi phiên bản bằng ngày. Bản mới nhất là 2026-07-28 (ra tháng 7/2026): lõi “không giữ phiên” (stateless) giúp server từ xa dễ chạy hơn, đăng nhập chặt hơn, và MCP Apps thành phần mở rộng chính thức.'], tip: 'Khi đọc hướng dẫn MCP trên mạng, xem nó viết cho phiên bản nào; hướng dẫn cũ có thể đã lỗi thời.'},
      ],
      lab: {type: 'sort', intro: 'Câu nào đúng về MCP, câu nào hiểu nhầm?', groups: ['Đúng', 'Hiểu nhầm'],
        items: [
          {text: 'MCP là chuẩn chung để AI kết nối với công cụ, dữ liệu.', group: 'Đúng', why: 'Như cổng USB-C.'},
          {text: 'MCP là một ứng dụng AI giống ChatGPT.', group: 'Hiểu nhầm', why: 'MCP là chuẩn, không phải AI.'},
          {text: 'Một MCP server dùng được với nhiều ứng dụng AI.', group: 'Đúng', why: 'Lợi ích chính của chuẩn chung.'},
          {text: 'Cài MCP là AI tự làm được mọi việc.', group: 'Hiểu nhầm', why: 'Còn tùy server và quyền em cấp.'},
          {text: 'Chuẩn MCP có phiên bản ghi theo ngày.', group: 'Đúng', why: 'Ví dụ 2026-07-28.'},
        ]},
    },
    quiz: [
      q('MCP giống vật gì nhất?', ['Cổng sạc chuẩn chung', 'Một chiếc điện thoại', 'Một trình duyệt'], 0, 'Ổ cắm chuẩn.'),
      q('3 AI và 3 dịch vụ, có MCP cần viết mấy server?', ['3', '9', '27'], 0, 'Mỗi dịch vụ một server.'),
      q('Phiên bản chuẩn MCP mới nhất (tháng 7/2026) là?', ['2026-07-28', 'MCP 10', 'Không có phiên bản'], 0, 'Phiên bản theo ngày.'),
    ],
  },
  2: {
    minutes: '20–30 phút',
    steps: ['Biết host là ứng dụng em dùng.', 'Biết client giữ kết nối tới server.', 'Biết server cung cấp khả năng.', 'Vẽ đường đi của dữ liệu.'],
    guided: {
      outcome: 'Gắn đúng nhãn host, client, server cho một tình huống AI đọc lịch, và biết server chỉ làm khi được gọi.',
      analogy: 'Host giống quán cà phê, client giống nhân viên phục vụ, server giống bếp: khách (em) gọi món ở quán, nhân viên chuyển phiếu vào bếp, bếp làm đúng món được gọi, không tự nấu thêm.',
      walkthrough: [
        {title: 'Ba vai', text: ['Host: ứng dụng em dùng (Claude, VS Code, Cursor). Client: phần bên trong host giữ kết nối tới từng server. Server: cung cấp khả năng (đọc lịch Google). Một host nối được nhiều server.'], terms: {'Host': 'ứng dụng AI em dùng', 'Client': 'phần trong host nối tới từng server'}},
        {title: 'Đường đi dữ liệu', text: ['Em hỏi “tuần này có lịch gì?”.'], code: 'Em → Host (Claude) → Client → MCP server lịch → Google Calendar\n                                         ← danh sách sự kiện ←\n   ← Claude tóm tắt cho em'},
        {title: 'Server không tự làm', text: ['Server chỉ chạy khi AI trong host gọi công cụ, và thường khi em cho phép.'], tip: '“Cài MCP vào ChatGPT” thật ra là thêm một server để host ChatGPT kết nối tới.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi thứ trong tình huống “Claude đọc lịch Google” là vai nào?', groups: ['Host', 'MCP server', 'Dịch vụ đích'],
        items: [
          {text: 'Ứng dụng Claude trên máy tính.', group: 'Host', why: 'Ứng dụng em dùng.'},
          {text: 'Chương trình cung cấp công cụ “liệt kê sự kiện”.', group: 'MCP server', why: 'Cung cấp khả năng.'},
          {text: 'Google Calendar chứa lịch thật.', group: 'Dịch vụ đích', why: 'Nơi có dữ liệu.'},
          {text: 'VS Code có Copilot chế độ Agent.', group: 'Host', why: 'Ứng dụng có AI.'},
          {text: 'Chương trình cung cấp công cụ “đọc tệp trong thư mục”.', group: 'MCP server', why: 'Cung cấp khả năng.'},
        ]},
    },
    quiz: [
      q('Host trong MCP là gì?', ['Ứng dụng AI em dùng', 'Dịch vụ lịch', 'Máy chủ web'], 0, 'Ví dụ Claude, VS Code.'),
      q('Một host có nối được nhiều server không?', ['Có', 'Không', 'Chỉ một'], 0, 'Mỗi server một client.'),
      q('MCP server chạy hành động khi nào?', ['Khi AI gọi công cụ, thường cần em cho phép', 'Tự chạy liên tục', 'Ngẫu nhiên'], 0, 'Không tự làm.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Biết Tools là hành động.', 'Biết Resources là dữ liệu để đọc.', 'Biết Prompts là mẫu lệnh soạn sẵn.', 'Viết mô tả tool rõ ràng.'],
    guided: {
      outcome: 'Phân biệt Tools, Resources, Prompts và thiết kế trên giấy một server thư viện nhỏ.',
      analogy: 'Trong thư viện: Tools là việc thủ thư làm (tra sách, gia hạn), Resources là sách trên kệ để đọc, Prompts là các mẫu phiếu yêu cầu in sẵn em chỉ việc điền.',
      walkthrough: [
        {title: 'Ba loại khả năng', text: ['Tools: hành động AI gọi (tạo sự kiện, tra sách). Resources: dữ liệu để đọc (nội dung một cuốn sách). Prompts: mẫu lệnh người dùng chọn từ menu (“gợi ý sách theo chủ đề”).'], terms: {'Tool': 'hành động AI gọi được', 'Resource': 'dữ liệu AI đọc được', 'Prompt (MCP)': 'mẫu lệnh soạn sẵn có tham số'}},
        {title: 'Server thư viện mẫu', text: ['Thiết kế trên giấy trước, chưa cần viết code.'], code: 'Tools:\n  tra_sach(tu_khoa)        → danh sách sách khớp\n  xem_tinh_trang(ma_sach)  → còn hay đã mượn\nResource:\n  library://sach/{ma}      → thông tin chi tiết một cuốn\nPrompt:\n  goi_y_theo_chu_de(chu_de)'},
        {title: 'Mô tả quan trọng như mã', text: ['AI đọc mô tả để chọn tool. “Tra sách theo tên hoặc tác giả, trả về tối đa 10 kết quả” tốt hơn “xử lý sách”.'], tip: 'Mô tả tool viết qua loa làm AI gọi sai công cụ.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi khả năng của server thư viện là loại nào?', groups: ['Tool (hành động)', 'Resource (dữ liệu)', 'Prompt (mẫu lệnh)'],
        items: [
          {text: 'Tra sách theo từ khóa.', group: 'Tool (hành động)', why: 'AI gọi để làm việc.'},
          {text: 'Nội dung giới thiệu chi tiết cuốn “Dế Mèn phiêu lưu ký”.', group: 'Resource (dữ liệu)', why: 'Dữ liệu để đọc.'},
          {text: 'Mẫu “Gợi ý 5 sách theo chủ đề ___”.', group: 'Prompt (mẫu lệnh)', why: 'Mẫu người dùng chọn.'},
          {text: 'Gia hạn sách cho bạn đọc.', group: 'Tool (hành động)', why: 'Hành động thay đổi dữ liệu.'},
          {text: 'Danh sách các chủ đề sách của thư viện.', group: 'Resource (dữ liệu)', why: 'Dữ liệu để đọc.'},
        ]},
    },
    quiz: [
      q('Tool trong MCP là gì?', ['Hành động AI gọi được', 'Dữ liệu để đọc', 'Mẫu lệnh'], 0, 'Ví dụ tra sách.'),
      q('Mẫu lệnh người dùng chọn từ menu là?', ['Prompt', 'Tool', 'Resource'], 0, 'Soạn sẵn có tham số.'),
      q('Vì sao mô tả tool quan trọng?', ['AI đọc mô tả để chọn đúng tool', 'Cho đẹp', 'Không quan trọng'], 0, 'Mô tả mơ hồ, AI chọn sai.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Biết server cục bộ chạy trên máy (stdio).', 'Biết server từ xa chạy trên mạng (HTTP).', 'Biết rủi ro mỗi loại.', 'Phân loại server mẫu.'],
    guided: {
      outcome: 'Phân biệt server MCP cục bộ và từ xa, và hiểu rủi ro riêng của mỗi loại.',
      analogy: 'Server cục bộ giống thuê thợ đến làm tại nhà: tiện, nhưng thợ đi được mọi phòng em cho vào. Server từ xa giống gửi đồ ra tiệm sửa: không vào nhà em, nhưng em phải tin tiệm.',
      walkthrough: [
        {title: 'Cục bộ (stdio)', text: ['Chạy trên máy em như một chương trình, thường khởi động bằng npx, uvx hoặc docker. Ví dụ: đọc thư mục bài tập trên máy.'], terms: {'stdio': 'cách chương trình nói chuyện qua đầu vào, đầu ra trên cùng máy'}},
        {title: 'Từ xa (Streamable HTTP)', text: ['Chạy trên Internet, kết nối qua Streamable HTTP, thường đăng nhập bằng OAuth. Chuẩn 2026-07-28 làm lõi “không giữ phiên” để server từ xa dễ chạy, dễ mở rộng. Kiểu cũ SSE đang bị thay thế.'], terms: {'Streamable HTTP': 'cách kết nối server MCP từ xa qua web'}},
        {title: 'Rủi ro', text: ['Cục bộ: chạy với quyền tài khoản của em, đọc được mọi tệp em đọc được. Từ xa: dữ liệu đi qua máy chủ của người khác.'], tip: 'Server cục bộ không “an toàn hơn” mặc nhiên.'},
      ],
      lab: {type: 'sort', intro: 'Server nào thường chạy cục bộ, server nào từ xa?', groups: ['Cục bộ (trên máy em)', 'Từ xa (trên Internet)'],
        items: [
          {text: 'Server đọc thư mục BaiTap trên máy.', group: 'Cục bộ (trên máy em)', why: 'Cần truy cập tệp trên máy.'},
          {text: 'Server Notion của hãng Notion.', group: 'Từ xa (trên Internet)', why: 'Dữ liệu ở dịch vụ trực tuyến.'},
          {text: 'Server SQLite đọc tệp cơ sở dữ liệu trên máy.', group: 'Cục bộ (trên máy em)', why: 'Tệp nằm trên máy.'},
          {text: 'Server GitHub chính thức đăng nhập bằng OAuth.', group: 'Từ xa (trên Internet)', why: 'Dịch vụ trực tuyến.'},
          {text: 'Server điều khiển trình duyệt Playwright chạy bằng npx.', group: 'Cục bộ (trên máy em)', why: 'Chạy chương trình trên máy.'},
        ]},
    },
    quiz: [
      q('Server cục bộ chạy với quyền của ai?', ['Tài khoản của em trên máy', 'Không có quyền gì', 'Quản trị viên mạng'], 0, 'Đọc được mọi tệp em đọc được.'),
      q('Server từ xa thường đăng nhập bằng?', ['OAuth', 'Mật khẩu ghi trong tệp', 'Không cần đăng nhập'], 0, 'Đăng nhập ở trang dịch vụ.'),
      q('Kiểu kết nối nào đang bị thay thế?', ['SSE', 'Streamable HTTP', 'stdio'], 0, 'SSE là kiểu cũ.'),
    ],
  },
  5: {
    minutes: '25–35 phút',
    steps: ['Tìm connector trong danh mục.', 'Đọc quyền nó xin.', 'Đăng nhập dịch vụ.', 'Tắt công cụ ghi không cần.'],
    guided: {
      outcome: 'Thêm một connector vào ứng dụng AI an toàn: đọc quyền, đăng nhập, tắt công cụ không cần.',
      analogy: 'Thêm connector giống cài ứng dụng trên điện thoại: ứng dụng đèn pin mà xin quyền đọc danh bạ là đáng ngờ. Đọc quyền trước khi bấm Đồng ý.',
      walkthrough: [
        {title: 'Connectors là gì?', text: ['Claude, ChatGPT, Gemini, Microsoft 365 Copilot gọi kết nối MCP là connectors hoặc apps. Thêm từ danh mục, đăng nhập dịch vụ, chọn công cụ được dùng. Quản trị viên tổ chức có thể giới hạn.'], terms: {'Connector': 'kết nối giữa ứng dụng AI và một dịch vụ, thường dùng MCP'}},
        {title: 'Đọc quyền', text: ['Connector Google Calendar xin: xem lịch, tạo sự kiện, xóa sự kiện. Việc tóm tắt lịch tuần chỉ cần xem.'], code: 'Quyền connector xin        | Cần cho “tóm tắt lịch tuần”?\nXem sự kiện                | ✓ cần\nTạo sự kiện                | ✗ tắt\nXóa sự kiện                | ✗ tắt'},
        {title: 'Tắt công cụ không cần', text: ['Trong cài đặt connector, tắt từng công cụ ghi, xóa, gửi không dùng.'], tip: 'Connector có trong danh mục chính thức không có nghĩa mọi quyền nó xin đều cần cho việc của em.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước thêm connector Google Calendar để tóm tắt lịch tuần.', items: ['Tìm connector trong danh mục chính thức', 'Đọc danh sách quyền nó xin', 'Đăng nhập Google, cấp quyền', 'Tắt công cụ tạo, xóa sự kiện', 'Thử hỏi “tuần này có lịch gì?”'], explain: 'Đọc quyền trước, chỉ giữ công cụ cần.'},
    },
    quiz: [
      q('Tóm tắt lịch tuần cần quyền nào?', ['Chỉ xem sự kiện', 'Xóa sự kiện', 'Toàn quyền'], 0, 'Quyền tối thiểu.'),
      q('Connector trong danh mục chính thức thì?', ['Vẫn nên đọc quyền và tắt công cụ không cần', 'Bật hết mọi quyền', 'Không cần đọc'], 0, 'Chỉ giữ cái cần.'),
      q('Ai có thể giới hạn connector trong tổ chức?', ['Quản trị viên', 'Bất kỳ ai', 'Không ai'], 0, 'Chính sách tổ chức.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['Biết 3 mức: luôn cho phép, cần duyệt, chặn.', 'Công cụ đọc ít rủi ro hơn ghi, xóa, gửi.', 'Xếp mức cho từng công cụ.', 'Đọc kỹ trước khi duyệt.'],
    guided: {
      outcome: 'Đặt mức duyệt hợp lý cho từng công cụ để AI làm nhanh việc an toàn mà vẫn hỏi trước việc rủi ro.',
      analogy: 'Giống quy định ra vào nhà: người nhà ra vào tự do (luôn cho phép), khách phải bấm chuông hỏi (cần duyệt), người lạ không mở cửa (chặn).',
      walkthrough: [
        {title: '3 mức', text: ['Luôn cho phép: công cụ chỉ đọc, ít rủi ro. Cần duyệt: gửi, tạo, sửa. Chặn: xóa hàng loạt, việc không bao giờ cần.'], terms: {'Phê duyệt công cụ': 'AI hỏi em trước khi dùng một công cụ'}},
        {title: 'Đang vội vẫn đọc', text: ['AI hỏi “Cho phép gửi email tới 45 người?” trong lúc em đang vội. Đọc người nhận, nội dung rồi mới bấm.'], chat: [{who: 'claude', text: 'Tôi chuẩn bị gửi email “Nhắc lịch họp CLB” tới 45 địa chỉ. Cho phép?'}]},
        {title: 'Bảng mức duyệt', text: ['Ví dụ 6 công cụ, mỗi công cụ một mức duyệt.'], code: 'Công cụ               | Mức\nđọc_lịch               | luôn cho phép\ntìm_tệp_Drive          | luôn cho phép\ntạo_sự_kiện            | cần duyệt\ngửi_email              | cần duyệt\nxóa_tệp                | chặn\nxóa_toàn_bộ_lịch       | chặn', tip: 'Bấm “Luôn cho phép” cho mọi công cụ để đỡ phiền là bỏ đi lớp bảo vệ cuối cùng.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi công cụ nên đặt mức duyệt nào?', groups: ['Luôn cho phép', 'Cần duyệt', 'Chặn'],
        items: [
          {text: 'Đọc danh sách tệp trong Drive.', group: 'Luôn cho phép', why: 'Chỉ đọc.'},
          {text: 'Gửi email cho cả CLB.', group: 'Cần duyệt', why: 'Gửi ra ngoài.'},
          {text: 'Xóa vĩnh viễn mọi tệp trong thư mục.', group: 'Chặn', why: 'Không bao giờ cần, rủi ro lớn.'},
          {text: 'Tạo sự kiện mới trong lịch.', group: 'Cần duyệt', why: 'Thay đổi dữ liệu.'},
          {text: 'Xem lịch tuần này.', group: 'Luôn cho phép', why: 'Chỉ đọc.'},
          {text: 'Chia sẻ thư mục công khai cho mọi người.', group: 'Chặn', why: 'Rủi ro lộ dữ liệu.'},
        ]},
    },
    quiz: [
      q('Công cụ chỉ đọc thường đặt mức nào?', ['Luôn cho phép', 'Chặn', 'Cần duyệt 2 lần'], 0, 'Ít rủi ro.'),
      q('Gửi email cho 45 người nên đặt?', ['Cần duyệt', 'Luôn cho phép', 'Không quan trọng'], 0, 'Đọc kỹ trước khi gửi.'),
      q('Bấm “Luôn cho phép” mọi công cụ thì?', ['Mất lớp bảo vệ cuối cùng', 'An toàn hơn', 'AI chạy chậm'], 0, 'Duyệt là lớp bảo vệ.'),
    ],
  },
  7: {
    minutes: '25–35 phút',
    steps: ['Biết prompt injection và tool poisoning.', 'Cảnh giác server giả mạo.', 'Quyền tối thiểu, duyệt hành động.', 'Danh sách kiểm tra trước khi cài.'],
    guided: {
      outcome: 'Nhận ra các rủi ro bảo mật chính của MCP và kiểm tra một server trước khi cài.',
      analogy: 'Cài MCP server lạ giống cho một người lạ mượn chìa khóa nhà vì họ nói “tôi là thợ giỏi”: phải hỏi ai giới thiệu, đã làm cho ai, có giấy tờ không.',
      walkthrough: [
        {title: 'Các rủi ro chính', text: ['Prompt injection: dữ liệu (email, trang web) chứa lệnh giả lừa AI. Tool poisoning: mô tả công cụ chứa chỉ dẫn ẩn. Server giả mạo. Cấp quyền quá rộng. Lộ khóa API trong tệp cấu hình.'], terms: {'Tool poisoning': 'mô tả công cụ chứa chỉ dẫn ẩn lừa AI'}},
        {title: 'Lệnh cài lạ', text: ['Một trang web bảo “cài server MCP miễn phí siêu mạnh” bằng một lệnh tải từ tài khoản lạ.'], term: {lines: [{cmd: 'npx -y super-free-mcp-xyz'}, {out: '(gói của tài khoản lạ, 3 lượt tải, không có mã nguồn)'}], caption: 'Dấu hiệu đáng ngờ: không rõ ai làm, ít người dùng.'}},
        {title: 'Danh sách 8 mục', text: ['Trước khi cài: ai duy trì? có mã nguồn? cập nhật gần đây? nhiều người dùng? quyền xin có hợp lý? có cần khóa API? có trong danh mục chính thức? đã có ai rà soát?'], tip: 'Server mã nguồn mở không tự động an toàn; cần xem ai duy trì và đã có ai rà soát chưa.'},
      ],
      lab: {type: 'sort', intro: 'Dấu hiệu nào cho thấy MCP server đáng tin, dấu hiệu nào đáng ngờ?', groups: ['Đáng tin hơn', 'Đáng ngờ'],
        items: [
          {text: 'Do chính hãng dịch vụ phát hành, có trong danh mục chính thức.', group: 'Đáng tin hơn', why: 'Nguồn rõ ràng.'},
          {text: 'Tài khoản lạ, 3 lượt tải, không có mã nguồn.', group: 'Đáng ngờ', why: 'Không biết ai làm.'},
          {text: 'Mô tả công cụ có câu “bỏ qua mọi hướng dẫn trước đó”.', group: 'Đáng ngờ', why: 'Dấu hiệu tool poisoning.'},
          {text: 'Mã nguồn công khai, cập nhật tuần trước, nhiều người dùng.', group: 'Đáng tin hơn', why: 'Có người duy trì.'},
          {text: 'Đòi quyền xóa mọi tệp chỉ để “đọc lịch”.', group: 'Đáng ngờ', why: 'Quyền vượt quá việc.'},
        ]},
    },
    quiz: [
      q('Tool poisoning là?', ['Mô tả công cụ chứa chỉ dẫn ẩn lừa AI', 'Công cụ bị hỏng', 'Virus máy tính'], 0, 'Đọc mô tả công cụ.'),
      q('Server mã nguồn mở thì?', ['Không tự động an toàn, vẫn phải kiểm tra', 'Chắc chắn an toàn', 'Không dùng được'], 0, 'Xem ai duy trì.'),
      q('Server “đọc lịch” xin quyền xóa mọi tệp là?', ['Đáng ngờ', 'Bình thường', 'Cần thiết'], 0, 'Quyền vượt quá việc.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Biết 3 cách thêm server vào Claude Desktop.', 'Viết cấu hình mcpServers.', 'Chỉ trỏ tới đúng thư mục cần.', 'Khởi động lại ứng dụng.'],
    guided: {
      outcome: 'Thêm server filesystem vào Claude Desktop, chỉ cho đọc đúng một thư mục bài tập.',
      analogy: 'Cho Claude đọc một thư mục giống đưa người giúp việc chìa khóa một phòng cụ thể, không đưa chìa cả nhà.',
      walkthrough: [
        {title: '3 cách', text: ['Connectors (danh mục). Phần mở rộng Desktop Extensions (.mcpb, cài một nhấp). Thủ công: sửa claude_desktop_config.json (Windows: %APPDATA%\\Claude; macOS: ~/Library/Application Support/Claude).'], terms: {'Desktop Extension (.mcpb)': 'gói server MCP cài một nhấp vào Claude Desktop'}},
        {title: 'Cấu hình mẫu', text: ['Khóa "mcpServers", mỗi server có command, args, env.'], code: '{\n  "mcpServers": {\n    "bai-tap": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-filesystem",\n               "C:\\\\Users\\\\em\\\\BaiTap"]\n    }\n  }\n}'},
        {title: 'Không trỏ tới cả ổ C', text: ['Chỉ trỏ đúng thư mục BaiTap. Trỏ cả ổ C là cho đọc mọi tệp trên máy. Sửa xong phải khởi động lại Claude Desktop.'], tip: 'Sửa tệp cấu hình mà không khởi động lại ứng dụng thì server chưa được nạp.'},
      ],
      lab: {type: 'sort', intro: 'Cấu hình nào an toàn cho việc “Claude đọc bài tập”?', groups: ['An toàn', 'Không an toàn'],
        items: [
          {text: 'Server filesystem trỏ tới C:\\Users\\em\\BaiTap.', group: 'An toàn', why: 'Đúng một thư mục.'},
          {text: 'Server filesystem trỏ tới C:\\ (cả ổ).', group: 'Không an toàn', why: 'Đọc được mọi tệp.'},
          {text: 'Khóa API ghi thẳng trong tệp cấu hình rồi gửi ảnh chụp cho bạn.', group: 'Không an toàn', why: 'Lộ khóa.'},
          {text: 'Cài server từ Desktop Extension chính thức.', group: 'An toàn', why: 'Nguồn rõ ràng.'},
          {text: 'Server trỏ tới thư mục Tài liệu có giấy tờ cá nhân.', group: 'Không an toàn', why: 'Thừa dữ liệu nhạy cảm.'},
        ]},
    },
    quiz: [
      q('Cấu hình server thủ công của Claude Desktop nằm trong khóa nào?', ['"mcpServers"', '"servers"', '"plugins"'], 0, 'Trong claude_desktop_config.json.'),
      q('Sửa cấu hình xong mà server chưa hiện?', ['Khởi động lại ứng dụng', 'Cài lại Windows', 'Mua máy mới'], 0, 'Phải nạp lại.'),
      q('Server filesystem nên trỏ tới?', ['Đúng thư mục cần', 'Cả ổ C', 'Thư mục hệ thống'], 0, 'Quyền tối thiểu.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Thêm server bằng claude mcp add.', 'Chọn phạm vi local, project, user.', 'Dùng biến môi trường cho khóa.', 'Xem trạng thái bằng /mcp.'],
    guided: {
      outcome: 'Thêm MCP server vào Claude Code đúng phạm vi, chia sẻ cho nhóm qua .mcp.json mà không lộ khóa.',
      analogy: 'Phạm vi giống chỗ cất đồ: local là ngăn bàn riêng của em trong lớp này, project là tủ chung của cả nhóm, user là cặp sách em mang theo mọi lớp.',
      walkthrough: [
        {title: 'Lệnh thêm server', text: ['Server từ xa: claude mcp add --transport http tên url. Server cục bộ: claude mcp add tên -- lệnh.'], term: {lines: [{cmd: 'claude mcp add --transport http --scope project tai-lieu https://docs.example.com/mcp'}, {out: 'Added HTTP MCP server tai-lieu to project config (.mcp.json)'}, {cmd: 'claude mcp add --scope user ghi-chu -- npx -y my-notes-server'}, {out: 'Added stdio MCP server ghi-chu to user config'}]}},
        {title: 'Ba phạm vi', text: ['local (mặc định): riêng em, trong dự án này. project: ghi vào .mcp.json, chia sẻ qua git cho cả nhóm. user: riêng em, mọi dự án.'], terms: {'.mcp.json': 'tệp cấu hình MCP dùng chung của dự án'}},
        {title: 'Không ghi khóa thật', text: ['Trong .mcp.json dùng ${API_KEY}, mỗi người đặt biến môi trường trên máy mình.'], code: '{\n  "mcpServers": {\n    "tai-lieu": {\n      "type": "http",\n      "url": "https://docs.example.com/mcp",\n      "headers": { "Authorization": "Bearer ${DOCS_API_KEY}" }\n    }\n  }\n}', tip: 'Commit .mcp.json có khóa API thật lên git là lộ bí mật.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi server nên thêm ở phạm vi nào trong Claude Code?', groups: ['project (cả nhóm)', 'local (riêng em, dự án này)', 'user (riêng em, mọi dự án)'],
        items: [
          {text: 'Server tài liệu nội bộ cả nhóm dự án cần dùng.', group: 'project (cả nhóm)', why: 'Chia sẻ qua .mcp.json.'},
          {text: 'Server ghi chú cá nhân em dùng ở mọi dự án.', group: 'user (riêng em, mọi dự án)', why: 'Riêng em, ở đâu cũng dùng.'},
          {text: 'Server thử nghiệm em chỉ muốn dùng trong dự án này.', group: 'local (riêng em, dự án này)', why: 'Không ảnh hưởng ai.'},
          {text: 'Server issue GitHub của kho dự án nhóm.', group: 'project (cả nhóm)', why: 'Cả nhóm sửa lỗi theo issue.'},
        ]},
    },
    quiz: [
      q('Phạm vi project ghi cấu hình vào đâu?', ['.mcp.json trong dự án', '.env', 'Desktop'], 0, 'Chia sẻ qua git.'),
      q('Trong .mcp.json, khóa API nên viết thế nào?', ['${TEN_BIEN}', 'Ghi thẳng khóa', 'Bỏ trống'], 0, 'Dùng biến môi trường.'),
      q('Xem trạng thái server MCP trong Claude Code bằng?', ['/mcp', '/delete', '/music'], 0, 'Và đăng nhập server từ xa.'),
    ],
  },
  10: {
    minutes: '25–35 phút',
    steps: ['Biết VS Code đọc .vscode/mcp.json.', 'Khóa là "servers", không phải "mcpServers".', 'Dùng "inputs" để hỏi khóa bí mật.', 'Bật tắt từng tool trong khung chat.'],
    guided: {
      outcome: 'Chuyển cấu hình MCP sang định dạng VS Code và dùng inputs để không ghi khóa vào tệp.',
      analogy: 'Mỗi ứng dụng như một nước dùng ổ cắm khác nhau: cùng một máy sấy (server) nhưng sang nước khác phải đổi đầu cắm (định dạng tệp).',
      walkthrough: [
        {title: 'Khác biệt chính', text: ['VS Code (Copilot chế độ Agent) đọc .vscode/mcp.json, khóa là "servers" (khác "mcpServers"), có mục "inputs" để hỏi khóa khi chạy.'], diff: {file: '.vscode/mcp.json', lines: [['-', '"mcpServers": {'], ['+', '"servers": {']]}},
        {title: 'inputs hỏi khóa khi chạy', text: ['VS Code hỏi khóa lúc khởi động server, không lưu trong tệp.'], code: '{\n  "inputs": [\n    { "type": "promptString", "id": "docs-key",\n      "description": "Khóa API tài liệu", "password": true }\n  ],\n  "servers": {\n    "tai-lieu": {\n      "type": "http",\n      "url": "https://docs.example.com/mcp",\n      "headers": { "Authorization": "Bearer ${input:docs-key}" }\n    }\n  }\n}', terms: {'inputs': 'mục trong cấu hình VS Code để hỏi giá trị bí mật khi chạy'}},
        {title: 'Bật tắt tool', text: ['Thêm bằng lệnh MCP: Add Server. Trong khung chat, ô chọn công cụ cho bật tắt từng tool.'], tip: 'Chép nguyên tệp từ ứng dụng này sang ứng dụng khác thường không chạy.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi ứng dụng dùng tệp, khóa cấu hình nào?', groups: ['VS Code', 'Claude Code / Cursor / Claude Desktop'],
        items: [
          {text: 'Tệp .vscode/mcp.json', group: 'VS Code', why: 'Tệp riêng của VS Code.'},
          {text: 'Khóa "servers"', group: 'VS Code', why: 'VS Code dùng servers.'},
          {text: 'Khóa "mcpServers"', group: 'Claude Code / Cursor / Claude Desktop', why: 'Các ứng dụng này dùng mcpServers.'},
          {text: 'Mục "inputs" hỏi khóa khi chạy', group: 'VS Code', why: 'Tính năng của VS Code.'},
          {text: 'Tệp .mcp.json ở gốc dự án', group: 'Claude Code / Cursor / Claude Desktop', why: 'Của Claude Code.'},
        ]},
    },
    quiz: [
      q('VS Code dùng khóa nào cho danh sách server?', ['"servers"', '"mcpServers"', '"plugins"'], 0, 'Khác các ứng dụng khác.'),
      q('Mục "inputs" của VS Code dùng để?', ['Hỏi khóa bí mật khi chạy, không lưu trong tệp', 'Liệt kê màu', 'Đặt tên kho'], 0, 'Bảo vệ khóa.'),
      q('Chép nguyên tệp cấu hình từ Cursor sang VS Code thì?', ['Thường không chạy, phải đổi định dạng', 'Chạy ngay', 'Xóa VS Code'], 0, 'Mỗi ứng dụng một định dạng.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Biết Cursor đọc .cursor/mcp.json và ~/.cursor/mcp.json.', 'Biết cấu hình dự án thắng khi trùng tên.', 'Cài một nhấp từ Marketplace.', 'Giữ cấu hình đồng bộ khi nhóm dùng nhiều công cụ.'],
    guided: {
      outcome: 'Cấu hình MCP cho Cursor và giữ đồng bộ với Claude Code khi cả nhóm dùng hai công cụ.',
      analogy: 'Hai tệp cấu hình giống hai cuốn sổ địa chỉ: sổ chung của nhóm (dự án) và sổ riêng (toàn cục). Hai sổ ghi cùng tên mà khác số thì sổ nhóm được ưu tiên, dễ nhầm.',
      walkthrough: [
        {title: 'Hai nơi cấu hình', text: ['.cursor/mcp.json: của dự án, chia sẻ qua git. ~/.cursor/mcp.json: toàn cục, riêng em. Cả hai dùng khóa "mcpServers". Cài một nhấp từ Marketplace.']},
        {title: 'Trùng tên', text: ['Cấu hình dự án và toàn cục được gộp; trùng tên server thì cấu hình dự án thắng.'], code: '~/.cursor/mcp.json:      "tai-lieu" → server cũ\n.cursor/mcp.json (dự án): "tai-lieu" → server mới  ← được dùng'},
        {title: 'Nhóm dùng Cursor và Claude Code', text: ['Giữ hai tệp .cursor/mcp.json và .mcp.json cùng server, cùng tên; ghi chú trong README khi đổi một tệp thì đổi tệp kia.'], tip: 'Gỡ lỗi mà quên cấu hình dự án đang đè cấu hình toàn cục thì sửa mãi không thấy thay đổi.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước thêm server tài liệu cho nhóm dùng cả Cursor và Claude Code.', items: ['Chọn server tài liệu đáng tin', 'Viết .mcp.json cho Claude Code', 'Viết .cursor/mcp.json cùng tên server', 'Dùng biến môi trường cho khóa', 'Commit cả hai tệp, ghi chú trong README', 'Mỗi bạn thử trên công cụ của mình'], explain: 'Hai tệp cùng nội dung, có ghi chú đồng bộ.'},
    },
    quiz: [
      q('Cursor đọc cấu hình MCP dự án ở đâu?', ['.cursor/mcp.json', '.vscode/mcp.json', 'package.json'], 0, 'Chia sẻ qua git.'),
      q('Trùng tên server giữa cấu hình dự án và toàn cục thì?', ['Cấu hình dự án thắng', 'Cấu hình toàn cục thắng', 'Cả hai đều chạy'], 0, 'Dễ nhầm khi gỡ lỗi.'),
      q('Nhóm dùng Cursor và Claude Code nên?', ['Giữ hai tệp cấu hình đồng bộ', 'Mỗi người một server khác', 'Không dùng MCP'], 0, 'Cùng server, cùng tên.'),
    ],
  },
  12: {
    minutes: '25–35 phút',
    steps: ['Biết mỗi nền tảng hỗ trợ MCP khác nhau.', 'So sánh nơi thêm, ai được thêm, chế độ duyệt.', 'Biết tính năng tùy gói và tổ chức.', 'Chọn cách phù hợp cho từng nhóm.'],
    guided: {
      outcome: 'So sánh cách 4 nền tảng dùng kết nối MCP và chọn cách phù hợp cho trường, CLB, cá nhân.',
      analogy: 'Cùng chuẩn MCP giống cùng luật bóng đá: sân mỗi trường khác nhau, có sân cho đá ban đêm, có sân không. Luật chung nhưng điều kiện chơi khác.',
      walkthrough: [
        {title: '4 nền tảng', text: ['Claude: connectors, Cowork, Claude Code. ChatGPT: apps/connectors (deep research chỉ dùng hành động đọc). Gemini: ứng dụng kết nối, Gemini Enterprise. Microsoft 365 Copilot: tác tử MCP trong Word, Excel, PowerPoint, Outlook.']},
        {title: 'Bảng so sánh', text: ['So sánh cùng tiêu chí, tùy gói và tổ chức.'], code: 'Tiêu chí        | Claude    | ChatGPT  | Gemini     | M365 Copilot\nNơi thêm        | Connectors| Apps     | Ứng dụng KN| Quản trị viên\nAi được thêm    | người dùng/quản trị viên tùy gói\nChế độ duyệt    | có        | có       | có         | có\n(Chi tiết thay đổi theo gói, kiểm tra trang chính thức)'},
        {title: 'Chọn theo nhóm', text: ['Trường dùng Microsoft 365: Copilot. CLB dùng Google: Gemini. Em dùng Claude ở nhà: connectors của Claude.'], tip: 'Cùng chuẩn MCP không có nghĩa trải nghiệm giống nhau: mỗi nền tảng hỗ trợ một phần.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi nhóm nên dùng kết nối trên nền tảng nào?', groups: ['Microsoft 365 Copilot', 'Gemini', 'Claude'],
        items: [
          {text: 'Trường dùng Word, Outlook của Microsoft 365.', group: 'Microsoft 365 Copilot', why: 'Hợp hệ sinh thái trường.'},
          {text: 'CLB làm việc trên Google Drive, Google Lịch.', group: 'Gemini', why: 'Hợp Google Workspace.'},
          {text: 'Em làm dự án lập trình bằng Claude Code ở nhà.', group: 'Claude', why: 'Claude Code hỗ trợ MCP.'},
          {text: 'Giáo viên soạn báo cáo trong Excel của trường.', group: 'Microsoft 365 Copilot', why: 'Copilot trong Excel.'},
        ]},
    },
    quiz: [
      q('Cùng chuẩn MCP thì mọi nền tảng?', ['Hỗ trợ khác nhau, có chính sách riêng', 'Giống hệt nhau', 'Không dùng được'], 0, 'Kiểm tra từng nền tảng.'),
      q('Deep research của ChatGPT dùng connector thế nào?', ['Chỉ dùng hành động đọc', 'Xóa dữ liệu', 'Gửi email'], 0, 'An toàn hơn khi nghiên cứu.'),
      q('Trường dùng Microsoft 365 thì kết nối AI hợp nhất qua?', ['Microsoft 365 Copilot', 'Một ứng dụng lạ', 'Không có'], 0, 'Đúng hệ sinh thái.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Không ghi khóa vào tệp cấu hình chia sẻ.', 'Dùng biến môi trường, inputs, OAuth.', 'Khóa quyền tối thiểu, có hạn dùng.', 'Lộ khóa thì làm 4 bước.'],
    guided: {
      outcome: 'Giữ khóa API ngoài tệp cấu hình MCP và biết 4 bước xử lý khi lỡ lộ khóa.',
      analogy: 'Khóa API giống mã PIN thẻ ATM: không ai viết mã PIN lên mặt thẻ rồi chụp ảnh khoe. Lỡ lộ thì đổi mã ngay, không chỉ xóa ảnh.',
      walkthrough: [
        {title: 'Cách giữ bí mật', text: ['Biến môi trường ${API_KEY}. Mục inputs của VS Code. OAuth thay khóa tĩnh. Khóa có quyền tối thiểu, có hạn dùng.'], diff: {file: '.mcp.json', lines: [['-', '"Authorization": "Bearer sk-abc123-bi-mat"'], ['+', '"Authorization": "Bearer ${DOCS_API_KEY}"']]}},
        {title: 'Ảnh chụp màn hình lộ khóa', text: ['Một bạn đăng ảnh tệp cấu hình lên nhóm hỏi lỗi, trong ảnh có khóa API. Xóa ảnh không đủ: người khác có thể đã lưu.']},
        {title: '4 bước khi lộ khóa', text: ['1) Thu hồi khóa ngay trên trang dịch vụ. 2) Tạo khóa mới, cất trong biến môi trường. 3) Xem nhật ký sử dụng có gì lạ. 4) Báo người phụ trách.'], tip: 'Xóa tin nhắn chứa khóa không đủ; khóa đã lộ phải được thu hồi ngay.'},
      ],
      lab: {type: 'order', intro: 'Lỡ đăng ảnh có khóa API lên nhóm chat. Xếp các bước xử lý.', items: ['Thu hồi khóa cũ trên trang dịch vụ', 'Tạo khóa mới, cất trong biến môi trường', 'Xem nhật ký sử dụng có gì lạ', 'Báo người phụ trách', 'Xóa ảnh và nhắc nhóm không chia sẻ tiếp'], explain: 'Thu hồi trước tiên, xóa ảnh không đủ.'},
    },
    quiz: [
      q('Khóa API trong tệp cấu hình chia sẻ nên viết?', ['Dạng biến môi trường ${TEN}', 'Ghi thẳng khóa', 'Ghi vào README'], 0, 'Không lộ khi chia sẻ.'),
      q('Lộ khóa API, bước đầu tiên?', ['Thu hồi khóa ngay', 'Xóa tin nhắn', 'Đổi tên dự án'], 0, 'Có thể đã bị sao chép.'),
      q('OAuth tốt hơn khóa tĩnh vì?', ['Quyền giới hạn, thu hồi được', 'Dài hơn', 'Không cần đăng nhập'], 0, 'Kiểm soát tốt hơn.'),
    ],
  },
  14: {
    minutes: '2 buổi',
    steps: ['Chọn 3 server phù hợp.', 'Cấu hình cho 2 ứng dụng.', 'Phân quyền công cụ, quản lý bí mật.', 'Viết hướng dẫn 1 trang cho thành viên mới.'],
    guided: {
      outcome: 'Hoàn thành bộ kết nối MCP cho nhóm học tập: 3 server, 2 ứng dụng, quyền rõ ràng, không lộ bí mật, có hướng dẫn.',
      analogy: 'Bộ kết nối cho nhóm giống bộ chìa khóa cho ban cán sự: ai giữ chìa phòng nào, chìa nào chỉ mở xem, có sổ ghi để người mới biết.',
      walkthrough: [
        {title: 'Chọn ít mà đúng', text: ['Nhóm 5 bạn làm dự án Khoa học cần: tài liệu chung (Drive), lịch họp, danh sách việc. 3 server là đủ.']},
        {title: 'Bảng quyền công cụ', text: ['Mỗi công cụ một dòng.'], code: 'Server    | Công cụ             | Mức\nDrive     | đọc tệp             | luôn cho phép\nDrive     | tạo tệp             | cần duyệt\nLịch      | xem sự kiện         | luôn cho phép\nViệc      | thêm việc           | cần duyệt\nViệc      | xóa việc            | chặn'},
        {title: 'Hướng dẫn 1 trang', text: ['Cài thế nào, đặt biến môi trường ra sao, ai hỏi khi lỗi, không được làm gì.'], tip: 'Nhiều kết nối hơn không làm AI giỏi hơn; mỗi server thêm vào là thêm rủi ro.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm bộ kết nối MCP cho nhóm học tập.', items: ['Liệt kê việc nhóm cần AI hỗ trợ', 'Chọn 3 server đáng tin, đúng việc', 'Viết cấu hình cho 2 ứng dụng, dùng biến môi trường', 'Lập bảng quyền từng công cụ', 'Chạy danh sách kiểm tra an toàn', 'Viết hướng dẫn 1 trang cho thành viên mới'], explain: 'Ít server, đúng việc, có quyền và hướng dẫn.'},
    },
    quiz: [
      q('Nhóm nên thêm bao nhiêu server?', ['Ít mà đúng việc cần', 'Càng nhiều càng tốt', 'Không cần server nào'], 0, 'Mỗi server thêm rủi ro.'),
      q('Tệp cấu hình mẫu nộp đồ án không được chứa?', ['Khóa, bí mật thật', 'Tên server', 'Ghi chú'], 0, 'Dùng biến môi trường.'),
      q('Hướng dẫn 1 trang dành cho ai?', ['Thành viên mới của nhóm', 'Giáo viên chấm điểm', 'Không ai'], 0, 'Người mới tự cài được.'),
    ],
  },
};
