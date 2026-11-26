// Guided lessons 1–14 for “Tự động hóa quy trình với AI – n8n, Make, Zapier, Power Automate”. Beginner format.
// Tool-neutral: every lesson works with any automation tool the school allows, or on paper.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const AUTOMATION_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết việc nào nên tự động hóa.', 'Biết việc nào không nên.', 'Làm rõ quy trình trước khi tự động.', 'Ước lượng thời gian tiết kiệm.'],
    guided: {
      outcome: 'Chọn đúng việc nên tự động hóa: lặp lại, có quy tắc rõ, đầu vào ổn định, sai sót dễ phát hiện.',
      analogy: 'Tự động hóa giống máy rửa bát: rất hợp với bát đĩa ngày nào cũng rửa. Nhưng ai lại cho chiếc bình gốm quý hiếm của bà vào máy.',
      walkthrough: [
        {title: 'Nên tự động hóa', text: ['Việc lặp lại thường xuyên, có quy tắc rõ, đầu vào ổn định, sai dễ thấy. Ví dụ: chép đăng ký từ biểu mẫu sang bảng tính rồi gửi thư xác nhận, mỗi tuần mất 2 giờ.'], terms: {'Tự động hóa': 'để máy tự làm một chuỗi việc theo quy tắc', 'Quy trình': 'các bước làm một việc theo thứ tự'}},
        {title: 'Không nên tự động hóa', text: ['Việc hiếm khi làm, cần phán đoán tinh tế (an ủi bạn buồn), hoặc khi quy trình làm tay còn chưa rõ.']},
        {title: 'Làm rõ trước', text: ['Nếu mỗi người làm một kiểu thì tự động hóa chỉ làm sự lộn xộn chạy nhanh hơn. Thống nhất quy trình trước.'], tip: 'Tự động hóa một quy trình lộn xộn chỉ làm sự lộn xộn chạy nhanh hơn.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào của CLB nên tự động hóa, việc nào không?', groups: ['Nên tự động hóa', 'Không nên'],
        items: [
          {text: 'Chép đăng ký từ biểu mẫu sang bảng tính mỗi tuần.', group: 'Nên tự động hóa', why: 'Lặp lại, quy tắc rõ.'},
          {text: 'Gửi thư xác nhận cho mỗi người đăng ký.', group: 'Nên tự động hóa', why: 'Lặp lại, giống nhau.'},
          {text: 'Chọn ai làm chủ nhiệm CLB năm sau.', group: 'Không nên', why: 'Cần con người quyết định.'},
          {text: 'Nói chuyện với một thành viên đang buồn.', group: 'Không nên', why: 'Cần sự tinh tế của người thật.'},
          {text: 'Nhắc lịch họp trước mỗi buổi 1 ngày.', group: 'Nên tự động hóa', why: 'Định kỳ, rõ ràng.'},
          {text: 'Tổ chức sự kiện lớn duy nhất một lần trong năm.', group: 'Không nên', why: 'Hiếm, nhiều tình huống riêng.'},
        ]},
    },
    quiz: [
      q('Việc nào hợp để tự động hóa nhất?', ['Lặp lại thường xuyên, quy tắc rõ', 'Làm một lần duy nhất', 'Cần cảm xúc tinh tế'], 0, 'Như máy rửa bát.'),
      q('Quy trình làm tay còn lộn xộn thì?', ['Làm rõ trước rồi mới tự động hóa', 'Tự động hóa ngay', 'Bỏ luôn'], 0, 'Kẻo lộn xộn chạy nhanh hơn.'),
      q('Việc chọn chủ nhiệm CLB nên giao máy tự làm không?', ['Không, cần con người quyết định', 'Có', 'Tùy hôm'], 0, 'Quyết định về con người.'),
    ],
  },
  2: {
    minutes: '25–35 phút',
    steps: ['Liệt kê người tham gia.', 'Vẽ các bước và dữ liệu đi qua.', 'Đánh dấu chỗ rẽ nhánh và cần người duyệt.', 'Ghi các ngoại lệ.'],
    guided: {
      outcome: 'Vẽ sơ đồ quy trình có bước, dữ liệu, rẽ nhánh và ngoại lệ trước khi xây bất cứ luồng tự động nào.',
      analogy: 'Vẽ quy trình trước giống vẽ đường đi trước chuyến dã ngoại: ghi chỗ rẽ, chỗ nghỉ, và “nếu mưa thì đi đường nào”. Không có bản đồ thì gặp ngã ba là lúng túng.',
      walkthrough: [
        {title: 'Sơ đồ quy trình', text: ['Đăng ký ngoại khóa: học sinh điền biểu mẫu → thư ký kiểm tra → thêm vào bảng → gửi thư xác nhận. Ghi người làm từng bước, dữ liệu đi qua.'], code: 'Học sinh: điền biểu mẫu (tên, lớp, email, hoạt động)\n   ↓\nThư ký: kiểm tra đủ thông tin? ──không──→ nhắn bổ sung\n   ↓ có\nBảng tính: thêm dòng\n   ↓\nEmail: gửi xác nhận', terms: {'Ngoại lệ': 'trường hợp không theo đường bình thường'}},
        {title: 'Rẽ nhánh và người duyệt', text: ['Hoạt động đã đủ chỗ thì sao? Đăng ký trùng thì sao? Những chỗ này cần nhánh riêng hoặc người duyệt.']},
        {title: 'Ngoại lệ', text: ['Thiếu email, email sai, đăng ký hai lần, đăng ký hoạt động đã hủy.'], tip: 'Bỏ qua ngoại lệ khi vẽ sơ đồ khiến luồng tự động gãy ngay lần đầu gặp dữ liệu lạ.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước quy trình đăng ký ngoại khóa theo đúng thứ tự.', items: ['Học sinh điền biểu mẫu đăng ký', 'Kiểm tra đủ tên, lớp, email', 'Kiểm tra hoạt động còn chỗ', 'Thêm dòng vào bảng tính', 'Gửi thư xác nhận'], explain: 'Kiểm tra trước khi ghi và gửi.'},
    },
    quiz: [
      q('Vẽ sơ đồ quy trình giúp gì?', ['Thấy bước thừa, chỗ cần duyệt, ngoại lệ', 'Cho đẹp', 'Không giúp gì'], 0, 'Như bản đồ.'),
      q('Đăng ký trùng hai lần là?', ['Một ngoại lệ cần xử lý', 'Trường hợp bình thường', 'Không bao giờ xảy ra'], 0, 'Phải có nhánh riêng.'),
      q('Bỏ qua ngoại lệ khi thiết kế thì?', ['Luồng gãy khi gặp dữ liệu lạ', 'Luồng chạy nhanh hơn', 'Không sao'], 0, 'Người thật điền đủ kiểu.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Biết trigger là sự kiện khởi động.', 'Biết action là việc luồng làm.', 'Ánh xạ dữ liệu đúng trường.', 'Kiểm tra trường email, tên.'],
    guided: {
      outcome: 'Hiểu trigger, action và cách nối dữ liệu từ bước trước sang bước sau mà không nhầm trường.',
      analogy: 'Trigger giống chuông cửa reo, action giống việc em làm khi nghe chuông: ra mở cửa, nhận hàng, ký tên. Ký nhầm tên người khác vào phiếu là lỗi “ánh xạ nhầm trường”.',
      walkthrough: [
        {title: 'Trigger và action', text: ['Trigger: có biểu mẫu mới, đến giờ hẹn, có email đến. Action: thêm dòng, gửi thư, gọi AI.'], terms: {'Trigger': 'sự kiện làm luồng bắt đầu chạy', 'Action': 'việc luồng làm', 'Luồng (workflow)': 'chuỗi trigger và action nối với nhau'}},
        {title: 'Ánh xạ dữ liệu', text: ['Bước gửi thư cần biết gửi tới đâu: chọn đúng cột Email từ biểu mẫu.'], code: 'Biểu mẫu mới (trigger)\n  Tên: Nguyễn An   Email: an@truong.edu.vn   Lớp: 8A\n      ↓ ánh xạ\nGửi thư (action)\n  Đến:      {{Email}}          ✓\n  Tiêu đề:  Chào mừng {{Tên}}  ✓\n  (lỗi hay gặp: Đến: {{Tên}} ✗)'},
        {title: 'Thử với 1 bản ghi', text: ['Chạy thử với một bản ghi giả, xem thư gửi tới đâu, nội dung có đúng tên không.'], tip: 'Ánh xạ nhầm một trường (gửi thư tới cột Tên thay vì cột Email) là lỗi phổ biến nhất của người mới.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi thành phần là trigger hay action?', groups: ['Trigger (khởi động)', 'Action (việc làm)'],
        items: [
          {text: 'Có người vừa nộp biểu mẫu đăng ký.', group: 'Trigger (khởi động)', why: 'Sự kiện bắt đầu luồng.'},
          {text: 'Thêm một dòng vào bảng tính.', group: 'Action (việc làm)', why: 'Việc luồng làm.'},
          {text: 'Đến 7h sáng thứ Hai.', group: 'Trigger (khởi động)', why: 'Hẹn giờ.'},
          {text: 'Gửi thư chào mừng.', group: 'Action (việc làm)', why: 'Việc luồng làm.'},
          {text: 'Nhờ AI tóm tắt góp ý.', group: 'Action (việc làm)', why: 'Một bước trong luồng.'},
          {text: 'Có email mới đến hộp thư CLB.', group: 'Trigger (khởi động)', why: 'Sự kiện.'},
        ]},
    },
    quiz: [
      q('Trigger là gì?', ['Sự kiện làm luồng bắt đầu', 'Việc gửi thư', 'Một bảng tính'], 0, 'Như chuông cửa.'),
      q('Lỗi phổ biến nhất của người mới khi nối dữ liệu?', ['Ánh xạ nhầm trường', 'Chọn màu sai', 'Đặt tên luồng dài'], 0, 'Kiểm tra từng trường.'),
      q('“Thêm dòng vào bảng tính” là?', ['Action', 'Trigger', 'Bộ lọc'], 0, 'Việc luồng làm.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Biết 5 công cụ phổ biến.', 'Xem dữ liệu của em nằm ở đâu.', 'Xem giới hạn gói miễn phí.', 'Chọn theo ai bảo trì.'],
    guided: {
      outcome: 'Chọn công cụ tự động hóa phù hợp dựa trên nơi chứa dữ liệu, ngân sách và người bảo trì.',
      analogy: 'Chọn công cụ giống chọn phương tiện đi học: nhà gần trường thì đi bộ, có tuyến xe buýt thì đi xe buýt. Xe đắt nhất chưa chắc hợp đường của em.',
      walkthrough: [
        {title: '5 công cụ', text: ['Zapier: dễ dùng, nhiều ứng dụng. Make: trực quan với luồng phức tạp. n8n: mã nguồn mở, tự cài được. Power Automate: gắn Microsoft 365. Google Apps Script, Workspace Studio: gắn Google.'], terms: {'Mã nguồn mở': 'phần mềm công khai mã, tự cài được'}},
        {title: 'Dữ liệu ở đâu?', text: ['Trường dùng Microsoft 365 thì Power Automate hợp. CLB dùng Google Forms, Sheets thì Apps Script hoặc công cụ có kết nối Google.'], code: 'Dữ liệu ở…        | Gợi ý công cụ\nMicrosoft 365      | Power Automate\nGoogle Workspace   | Apps Script / Workspace Studio\nNhiều ứng dụng     | Zapier, Make\nCần tự cài, riêng tư | n8n'},
        {title: 'Gói miễn phí có giới hạn', text: ['Gói miễn phí giới hạn số lần chạy mỗi tháng. Ước lượng số lần chạy trước khi chọn.'], tip: 'Công cụ nhiều tích hợp nhất chưa chắc hợp nhất; quan trọng là dữ liệu ở đâu và ai bảo trì.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi tình huống nên dùng công cụ nào?', groups: ['Power Automate', 'Google Apps Script / Workspace', 'n8n'],
        items: [
          {text: 'Trường dùng Outlook, Excel của Microsoft 365.', group: 'Power Automate', why: 'Cùng hệ sinh thái.'},
          {text: 'CLB nhận đăng ký bằng Google Forms, lưu Google Sheets.', group: 'Google Apps Script / Workspace', why: 'Dữ liệu ở Google.'},
          {text: 'Trường muốn dữ liệu không qua máy chủ bên ngoài, có người IT tự cài.', group: 'n8n', why: 'Tự cài được.'},
          {text: 'Gửi nhắc lịch từ Outlook Calendar của giáo viên.', group: 'Power Automate', why: 'Microsoft 365.'},
          {text: 'Tự gửi thư cảm ơn từ Gmail khi có góp ý trên Google Forms.', group: 'Google Apps Script / Workspace', why: 'Hệ Google.'},
        ]},
    },
    quiz: [
      q('Trường dùng Microsoft 365 nên chọn?', ['Power Automate', 'Một công cụ lạ', 'Không tự động hóa'], 0, 'Cùng hệ sinh thái.'),
      q('n8n có điểm gì đặc biệt?', ['Mã nguồn mở, tự cài được', 'Chỉ chạy trên điện thoại', 'Không có giới hạn gì'], 0, 'Kiểm soát dữ liệu.'),
      q('Chọn công cụ nên dựa vào?', ['Dữ liệu ở đâu, ngân sách, ai bảo trì', 'Công cụ nổi tiếng nhất', 'Màu logo'], 0, 'Hợp đường của em.'),
    ],
  },
  5: {
    minutes: '20–30 phút',
    steps: ['Biết luồng chạy bằng tài khoản em kết nối.', 'Dùng tài khoản tổ chức, không phải cá nhân.', 'Cấp quyền tối thiểu.', 'Ghi rõ ai sở hữu luồng.'],
    guided: {
      outcome: 'Kết nối luồng bằng tài khoản của tổ chức với quyền tối thiểu, để luồng không “chết” khi một người rời đi.',
      analogy: 'Luồng chạy bằng tài khoản cá nhân giống CLB thuê phòng bằng tên một bạn: bạn ấy ra trường là CLB mất phòng.',
      walkthrough: [
        {title: 'Luồng dùng tài khoản nào?', text: ['Khi kết nối Gmail, Sheets, luồng chạy bằng tài khoản em đăng nhập (OAuth). Mọi thư gửi đi đứng tên tài khoản đó.'], terms: {'Tài khoản tổ chức': 'tài khoản của CLB, trường, không phải của riêng ai'}},
        {title: 'Chuyện có thật', text: ['Luồng gửi thư của CLB ngừng chạy khi bạn tạo luồng ra trường và tài khoản bị khóa.']},
        {title: 'Ghi chủ sở hữu', text: ['Ghi trong tài liệu: luồng nào, chạy bằng tài khoản nào, ai phụ trách, ai thay khi người đó bận.'], code: 'Luồng: Xác nhận đăng ký\nTài khoản: clb.tinhoc@truong.edu.vn (của CLB)\nQuyền: gửi thư, đọc Sheets đăng ký (không xóa)\nPhụ trách: thầy X; dự phòng: bạn Y', tip: 'Dùng tài khoản cá nhân cho luồng chung là rủi ro: lộ dữ liệu cá nhân và mất luồng khi người đó rời đi.'},
      ],
      lab: {type: 'sort', intro: 'Cách kết nối tài khoản nào tốt cho luồng của CLB?', groups: ['Tốt', 'Rủi ro'],
        items: [
          {text: 'Dùng email chung của CLB do thầy phụ trách quản lý.', group: 'Tốt', why: 'Không phụ thuộc một bạn.'},
          {text: 'Dùng Gmail cá nhân của bạn chủ nhiệm lớp 12.', group: 'Rủi ro', why: 'Bạn ra trường là mất luồng.'},
          {text: 'Chỉ cấp quyền đọc bảng đăng ký và gửi thư.', group: 'Tốt', why: 'Quyền tối thiểu.'},
          {text: 'Cấp toàn quyền Drive “cho tiện”.', group: 'Rủi ro', why: 'Thừa quyền.'},
          {text: 'Ghi tài liệu ai phụ trách, ai dự phòng.', group: 'Tốt', why: 'Người khác tiếp quản được.'},
        ]},
    },
    quiz: [
      q('Luồng chung của CLB nên chạy bằng tài khoản nào?', ['Tài khoản của tổ chức', 'Tài khoản cá nhân một bạn', 'Không cần tài khoản'], 0, 'Không mất khi người rời đi.'),
      q('Cấp quyền cho luồng nên?', ['Tối thiểu, đúng việc', 'Toàn quyền cho tiện', 'Không cấp gì'], 0, 'Giảm rủi ro.'),
      q('Vì sao ghi rõ ai sở hữu luồng?', ['Để có người phụ trách, tiếp quản', 'Cho đẹp', 'Không cần'], 0, 'Tránh luồng “mồ côi”.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['Biết mỗi lần chạy tốn hạn mức.', 'Gọi AI tốn thêm tiền.', 'Biết dữ liệu đi qua máy chủ công cụ.', 'Chọn trigger theo sự kiện thay vì hẹn giờ dày.'],
    guided: {
      outcome: 'Ước lượng chi phí luồng, tránh chạy thừa, và biết dữ liệu đi qua đâu.',
      analogy: 'Luồng chạy mỗi 5 phút “cho chắc” giống bật vòi nước chảy cả ngày để lúc nào cần là có nước: tiện, nhưng hóa đơn cuối tháng rất đau.',
      walkthrough: [
        {title: 'Hạn mức và chi phí', text: ['Mỗi lần chạy, mỗi bước tốn hạn mức. Bước gọi AI tốn thêm theo lượng chữ (token).'], code: 'Luồng chạy mỗi 5 phút: 12 lần/giờ × 24 × 30 = 8.640 lần/tháng\nGói miễn phí: ~1.000 lần/tháng → hết sau 4 ngày\nTrigger “khi có email mới”: chỉ chạy khi cần (~200 lần/tháng)', terms: {'Hạn mức': 'số lần chạy gói cho phép'}},
        {title: 'Dữ liệu đi đâu?', text: ['Dữ liệu đi qua máy chủ của công cụ. Biết nó lưu ở đâu, bao lâu. Không đưa dữ liệu nhạy cảm (điểm, sức khỏe học sinh) qua công cụ chưa được trường cho phép.']},
        {title: 'Theo sự kiện, không hẹn giờ dày', text: ['Thay “kiểm tra mỗi 5 phút” bằng “chạy khi có email mới”.'], tip: 'Chạy luồng liên tục “cho chắc” lãng phí; trigger theo sự kiện thường hiệu quả hơn.'},
      ],
      lab: {type: 'sort', intro: 'Thói quen nào tiết kiệm hạn mức, thói quen nào lãng phí?', groups: ['Tiết kiệm', 'Lãng phí'],
        items: [
          {text: 'Trigger “khi có biểu mẫu mới”.', group: 'Tiết kiệm', why: 'Chỉ chạy khi cần.'},
          {text: 'Kiểm tra hộp thư mỗi phút.', group: 'Lãng phí', why: 'Hơn 40.000 lần một tháng.'},
          {text: 'Lọc bỏ bản ghi trùng trước bước gọi AI.', group: 'Tiết kiệm', why: 'Bớt lần gọi AI.'},
          {text: 'Gọi AI tóm tắt cả những email rỗng.', group: 'Lãng phí', why: 'Tốn tiền vô ích.'},
          {text: 'Gom báo cáo một lần mỗi tuần.', group: 'Tiết kiệm', why: 'Ít lần chạy.'},
        ]},
    },
    quiz: [
      q('Luồng chạy mỗi 5 phút một tháng khoảng bao nhiêu lần?', ['Khoảng 8.640 lần', 'Khoảng 30 lần', 'Khoảng 100 lần'], 0, '12 × 24 × 30.'),
      q('Cách tiết kiệm hạn mức tốt?', ['Trigger theo sự kiện', 'Hẹn giờ thật dày', 'Gọi AI mọi bước'], 0, 'Chỉ chạy khi cần.'),
      q('Dữ liệu điểm số học sinh nên?', ['Chỉ qua công cụ trường cho phép', 'Gửi qua mọi công cụ', 'Đăng công khai'], 0, 'Dữ liệu nhạy cảm.'),
    ],
  },
  7: {
    minutes: '60–90 phút',
    steps: ['Chọn một quy trình, vẽ trước và sau.', 'Chọn công cụ, liệt kê quyền.', 'Ước tính chi phí, rủi ro.', 'Trình bày trước khi xây.'],
    guided: {
      outcome: 'Hoàn thành bản thiết kế tự động hóa cho CLB trước khi xây: sơ đồ, công cụ, quyền, chi phí, rủi ro.',
      analogy: 'Bản thiết kế giống bản vẽ nhà: sửa trên giấy thì bằng cục tẩy, sửa khi đã xây thì phải đập tường.',
      walkthrough: [
        {title: 'Trước và sau', text: ['CLB Tình nguyện: trước, thư ký nhận đăng ký qua tin nhắn, chép tay, nhắn nhắc từng người. Sau: biểu mẫu → bảng → thư xác nhận → nhắc lịch tự động.']},
        {title: 'Bản thiết kế 1 trang', text: ['Gọn trong một trang nhưng đủ ý để quyết định.'], code: 'Quy trình: nhận đăng ký + nhắc lịch\nCông cụ: Google Forms + Apps Script (CLB dùng Google)\nQuyền: đọc Forms, ghi Sheets, gửi Gmail (tài khoản CLB)\nChi phí: 0 đồng, ~300 lần chạy/tháng\nRủi ro: email sai → thư lỗi; gửi trùng → có kiểm tra trùng\nNgười duyệt: thư gửi toàn CLB phải được chủ nhiệm duyệt'},
        {title: 'Trình bày trước khi xây', text: ['Trình bày với thầy phụ trách và 2 thành viên, sửa thiết kế theo góp ý.'], tip: 'Bản thiết kế tốt tiết kiệm nhiều thời gian hơn việc xây nhanh rồi sửa đi sửa lại.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm bản thiết kế tự động hóa.', items: ['Chọn một quy trình lặp lại của CLB', 'Vẽ sơ đồ quy trình hiện tại', 'Vẽ sơ đồ sau khi tự động hóa', 'Chọn công cụ và liệt kê quyền cần', 'Ước tính chi phí, rủi ro, điểm duyệt', 'Trình bày, sửa theo góp ý'], explain: 'Thiết kế trên giấy trước khi xây.'},
    },
    quiz: [
      q('Vì sao thiết kế trước khi xây luồng?', ['Sửa trên giấy rẻ hơn sửa khi đã xây', 'Cho dài', 'Không cần'], 0, 'Như bản vẽ nhà.'),
      q('Bản thiết kế cần có phần nào?', ['Quyền, chi phí, rủi ro, điểm duyệt', 'Chỉ tên công cụ', 'Màu sắc'], 0, 'Đủ để quyết định.'),
      q('Thư gửi toàn CLB trong thiết kế nên?', ['Có người duyệt', 'Tự gửi luôn', 'Không gửi'], 0, 'Gửi nhiều người cần duyệt.'),
    ],
  },
  8: {
    minutes: '40–60 phút',
    steps: ['Trigger: biểu mẫu mới.', 'Làm sạch dữ liệu: email, số điện thoại, trùng.', 'Thêm dòng vào bảng.', 'Gửi thư xác nhận.'],
    guided: {
      outcome: 'Xây luồng kinh điển biểu mẫu → bảng tính → email, có bước làm sạch dữ liệu để chịu được người thật điền sai.',
      analogy: 'Bước làm sạch dữ liệu giống rửa rau trước khi nấu: rau mua về có đất, có lá úa. Bỏ qua bước này thì món ăn vẫn ra, nhưng ăn thì sạn.',
      walkthrough: [
        {title: 'Luồng 4 bước', text: ['Biểu mẫu mới → làm sạch → thêm dòng → gửi thư.'], code: '1. Trigger: biểu mẫu đăng ký giải bóng đá mới\n2. Làm sạch: cắt khoảng trắng, viết thường email,\n   kiểm tra email có @, số điện thoại đủ 10 số,\n   kiểm tra tên đội đã có chưa\n3. Thêm dòng vào bảng “Đội đăng ký”\n4. Gửi thư xác nhận tới email đội trưởng', terms: {'Làm sạch dữ liệu': 'sửa, chuẩn hóa, loại dữ liệu sai trước khi dùng'}},
        {title: 'Người thật điền đủ kiểu', text: ['60 đội trong 2 ngày: có đội điền email thiếu @, có đội đăng ký 2 lần, có đội ghi số điện thoại 9 số.']},
        {title: 'Xử lý bản ghi lỗi', text: ['Bản ghi không hợp lệ không ghi vào bảng chính, mà đưa vào bảng “Cần kiểm tra” cho người xử lý.'], tip: 'Luồng chạy đúng với dữ liệu đẹp chưa đủ; người thật điền sai, điền thiếu, điền hai lần.'},
      ],
      lab: {type: 'sort', intro: 'Bản đăng ký nào ghi thẳng vào bảng, bản nào đưa vào “Cần kiểm tra”?', groups: ['Ghi vào bảng chính', 'Đưa vào “Cần kiểm tra”'],
        items: [
          {text: 'Đội Sao Vàng, email doitruong@gmail.com, số 0912345678.', group: 'Ghi vào bảng chính', why: 'Hợp lệ.'},
          {text: 'Email “doitruonggmail.com” (thiếu @).', group: 'Đưa vào “Cần kiểm tra”', why: 'Email sai.'},
          {text: 'Đội Sao Vàng đăng ký lần thứ hai.', group: 'Đưa vào “Cần kiểm tra”', why: 'Trùng.'},
          {text: 'Số điện thoại chỉ có 9 chữ số.', group: 'Đưa vào “Cần kiểm tra”', why: 'Thiếu số.'},
          {text: 'Đội Mặt Trời, email hợp lệ, số đủ 10 chữ số.', group: 'Ghi vào bảng chính', why: 'Hợp lệ.'},
        ]},
    },
    quiz: [
      q('Bước làm sạch dữ liệu đặt ở đâu?', ['Trước khi ghi vào bảng và gửi thư', 'Sau khi gửi thư', 'Không cần'], 0, 'Rửa rau trước khi nấu.'),
      q('Email thiếu @ thì luồng nên?', ['Đưa vào danh sách cần kiểm tra', 'Gửi thư luôn', 'Xóa im lặng'], 0, 'Người xử lý tiếp.'),
      q('Đội đăng ký hai lần thì?', ['Phát hiện trùng, không ghi lần hai', 'Ghi cả hai', 'Không quan trọng'], 0, 'Kiểm tra trùng.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Bộ lọc cho luồng dừng khi không thỏa.', 'Rẽ nhánh gửi theo nhiều đường.', 'Luôn có nhánh “không khớp”.', 'Thử mỗi nhánh với dữ liệu giả.'],
    guided: {
      outcome: 'Dùng bộ lọc và rẽ nhánh để gửi thư khác nhau cho thành viên mới, thành viên cũ, và không làm mất bản ghi nào.',
      analogy: 'Rẽ nhánh giống bưu cục chia thư theo tỉnh: thư Hà Nội một túi, Huế một túi. Thư ghi tỉnh lạ phải có túi “chưa rõ”, không được vứt đi.',
      walkthrough: [
        {title: 'Bộ lọc và rẽ nhánh', text: ['Bộ lọc (filter): chỉ đi tiếp khi thỏa điều kiện. Rẽ nhánh (router, switch): chia dữ liệu theo nhiều đường.'], terms: {'Bộ lọc (filter)': 'cho luồng dừng nếu không thỏa điều kiện', 'Rẽ nhánh (router)': 'chia dữ liệu ra nhiều đường'}},
        {title: 'Thư cho thành viên mới và cũ', text: ['Rẽ theo cột “Đã là thành viên?”.'], code: '                 ┌─ “Mới”  → thư chào mừng + nội quy\nĐăng ký → Router ┼─ “Cũ”   → thư xác nhận ngắn\n                 └─ (khác) → bảng “Cần kiểm tra” + báo thư ký'},
        {title: 'Nhánh “không khớp”', text: ['Ai điền “chưa chắc” hoặc để trống thì đi nhánh “khác”, không biến mất.'], tip: 'Thiếu nhánh “không khớp điều kiện nào” khiến một số bản ghi biến mất lặng lẽ.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi bản đăng ký đi vào nhánh nào?', groups: ['Nhánh “Thành viên mới”', 'Nhánh “Thành viên cũ”', 'Nhánh “Không khớp”'],
        items: [
          {text: 'Cột “Đã là thành viên?” ghi “Chưa”.', group: 'Nhánh “Thành viên mới”', why: 'Mới.'},
          {text: 'Cột ghi “Rồi, từ năm ngoái”.', group: 'Nhánh “Thành viên cũ”', why: 'Cũ.'},
          {text: 'Cột để trống.', group: 'Nhánh “Không khớp”', why: 'Không rõ, cần người xem.'},
          {text: 'Cột ghi “Không nhớ”.', group: 'Nhánh “Không khớp”', why: 'Không khớp điều kiện.'},
          {text: 'Cột ghi “Chưa, lần đầu”.', group: 'Nhánh “Thành viên mới”', why: 'Mới.'},
        ]},
    },
    quiz: [
      q('Bộ lọc (filter) làm gì?', ['Cho luồng dừng khi không thỏa điều kiện', 'Tô màu', 'Gửi thư'], 0, 'Chặn bản ghi không phù hợp.'),
      q('Vì sao cần nhánh “không khớp”?', ['Để bản ghi lạ không biến mất', 'Cho đẹp', 'Không cần'], 0, 'Như túi thư “chưa rõ”.'),
      q('Thư khác nhau cho thành viên mới và cũ dùng?', ['Rẽ nhánh', 'Xóa bản ghi', 'Gửi cùng một thư'], 0, 'Router.'),
    ],
  },
  10: {
    minutes: '25–35 phút',
    steps: ['Trigger theo lịch hẹn giờ.', 'Đặt đúng múi giờ.', 'Bỏ qua ngày nghỉ.', 'Thử với ngày giả.'],
    guided: {
      outcome: 'Tạo luồng nhắc lịch trước buổi sinh hoạt 24 giờ, đúng múi giờ Việt Nam và không nhắc vào ngày nghỉ.',
      analogy: 'Đồng hồ báo thức để sai múi giờ giống đặt báo thức theo giờ London: 6h sáng London là 1h chiều ở Việt Nam, đi học thì muộn mất rồi.',
      walkthrough: [
        {title: 'Trigger theo lịch', text: ['Mỗi sáng gửi danh sách việc; trước sự kiện 1 ngày gửi lời nhắc.'], terms: {'Múi giờ': 'giờ địa phương, Việt Nam là UTC+7 (Asia/Ho_Chi_Minh)'}},
        {title: 'Múi giờ', text: ['Nhiều công cụ mặc định UTC. 7h sáng UTC là 14h ở Việt Nam; 17h UTC là 0h đêm ở Việt Nam.'], code: 'Muốn gửi lúc 7h sáng Việt Nam:\n✓ Múi giờ luồng: Asia/Ho_Chi_Minh, giờ 07:00\n✗ Để mặc định UTC, giờ 07:00 → thư đến lúc 14:00'},
        {title: 'Ngày nghỉ', text: ['Thêm điều kiện: không gửi nhắc vào ngày Tết, ngày nghỉ lễ, khi buổi sinh hoạt bị hủy.'], tip: 'Sai múi giờ (thường mặc định UTC) làm thư nhắc đến lúc nửa đêm.'},
      ],
      lab: {type: 'plan', intro: 'Duyệt thiết kế luồng nhắc lịch sinh hoạt CLB.', task: 'Nhắc thành viên trước mỗi buổi sinh hoạt 24 giờ.',
        labels: {item: 'Điểm thiết kế', approve: 'Duyệt luồng'},
        steps: [
          {text: 'Múi giờ luồng đặt Asia/Ho_Chi_Minh.', ok: ['keep'], why: 'Đúng giờ Việt Nam.'},
          {text: 'Để múi giờ mặc định UTC.', ok: ['remove'], why: 'Thư đến lệch 7 tiếng.'},
          {text: 'Kiểm tra buổi sinh hoạt có bị hủy trước khi gửi.', ok: ['keep'], why: 'Tránh nhắc sai.'},
          {text: 'Gửi nhắc mỗi giờ một lần cho chắc.', ok: ['remove'], why: 'Làm phiền, tốn hạn mức.'},
          {text: 'Thử với một buổi sinh hoạt giả gửi tới hộp thư thử.', ok: ['keep'], why: 'Kiểm thử trước.'},
        ], result: 'Luồng nhắc lịch đã duyệt: giờ Việt Nam, kiểm tra hủy, nhắc 1 lần trước 24 giờ, đã thử với dữ liệu giả.'},
    },
    quiz: [
      q('Nhiều công cụ tự động hóa mặc định múi giờ nào?', ['UTC', 'Giờ Hà Nội', 'Giờ Tokyo'], 0, 'Phải đổi sang Asia/Ho_Chi_Minh.'),
      q('7h sáng UTC là mấy giờ ở Việt Nam?', ['14h', '7h', '0h'], 0, 'Việt Nam là UTC+7.'),
      q('Luồng nhắc lịch nên kiểm tra gì trước khi gửi?', ['Buổi sinh hoạt có bị hủy không', 'Màu thư', 'Tên người tạo luồng'], 0, 'Tránh nhắc sai.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Biết webhook là địa chỉ nhận dữ liệu.', 'Giữ địa chỉ webhook bí mật.', 'Kiểm tra dữ liệu nhận được.', 'Đổi địa chỉ khi bị lộ.'],
    guided: {
      outcome: 'Dùng webhook để nối trang web với luồng tự động, và giữ địa chỉ webhook như một bí mật.',
      analogy: 'Webhook giống hộp thư riêng của CLB: ai biết địa chỉ hộp thư đều bỏ thư vào được, kể cả thư giả. Không dán địa chỉ hộp thư lên mạng.',
      walkthrough: [
        {title: 'Webhook là gì?', text: ['Webhook là một địa chỉ web. Khi có sự kiện (ai đó đăng ký trên trang web CLB), ứng dụng gửi dữ liệu tới địa chỉ này và luồng bắt đầu chạy.'], terms: {'Webhook': 'địa chỉ nhận dữ liệu khi có sự kiện từ ứng dụng khác'}},
        {title: 'Địa chỉ là bí mật', text: ['Ai biết địa chỉ webhook có thể gửi dữ liệu giả vào luồng: 1.000 đăng ký giả, nội dung độc hại.'], code: 'https://hooks.example.com/abc123xyz-bi-mat\n✗ Đăng lên nhóm công khai\n✓ Chỉ cấu hình trong trang web của CLB, cất trong biến môi trường'},
        {title: 'Kiểm tra dữ liệu nhận', text: ['Luồng vẫn kiểm tra dữ liệu như từ biểu mẫu: đủ trường, đúng định dạng. Lộ địa chỉ thì tạo webhook mới, xóa cái cũ.'], tip: 'Đăng địa chỉ webhook lên nhóm công khai là mời người lạ ghi dữ liệu vào hệ thống.'},
      ],
      lab: {type: 'sort', intro: 'Cách xử lý địa chỉ webhook nào an toàn?', groups: ['An toàn', 'Nguy hiểm'],
        items: [
          {text: 'Cất địa chỉ webhook trong biến môi trường của trang web.', group: 'An toàn', why: 'Không lộ.'},
          {text: 'Đăng địa chỉ webhook lên nhóm chat công khai.', group: 'Nguy hiểm', why: 'Ai cũng gửi dữ liệu giả được.'},
          {text: 'Kiểm tra dữ liệu nhận được có đủ trường không.', group: 'An toàn', why: 'Chặn dữ liệu lạ.'},
          {text: 'Lộ địa chỉ thì tạo webhook mới, xóa cái cũ.', group: 'An toàn', why: 'Đổi khóa.'},
          {text: 'Tin mọi dữ liệu gửi tới webhook là thật.', group: 'Nguy hiểm', why: 'Có thể là dữ liệu giả.'},
        ]},
    },
    quiz: [
      q('Webhook là gì?', ['Địa chỉ nhận dữ liệu khi có sự kiện', 'Một loại email', 'Một bảng tính'], 0, 'Như hộp thư.'),
      q('Lộ địa chỉ webhook thì?', ['Tạo webhook mới, xóa cái cũ', 'Không sao', 'Đổi tên luồng'], 0, 'Người lạ có thể gửi dữ liệu giả.'),
      q('Dữ liệu từ webhook có cần kiểm tra không?', ['Có, như mọi dữ liệu đầu vào', 'Không, chắc chắn đúng', 'Chỉ ngày lẻ'], 0, 'Có thể bị giả.'),
    ],
  },
  12: {
    minutes: '25–35 phút',
    steps: ['Biết bước có thể lỗi.', 'Thử lại có giới hạn.', 'Ghi lỗi, báo người phụ trách.', 'Không gửi trùng khi chạy lại.'],
    guided: {
      outcome: 'Thiết kế xử lý lỗi cho luồng: thử lại có giới hạn, báo người phụ trách, và không gửi thư trùng.',
      analogy: 'Không xử lý lỗi giống người đưa thư bị mưa giữa đường quay về phát lại từ đầu: nhà nào đã nhận thư rồi lại nhận thêm lần nữa.',
      walkthrough: [
        {title: 'Chuyện có thật', text: ['Dịch vụ email lỗi giữa chừng, luồng chạy lại từ đầu và gửi thư trùng cho 30 người.']},
        {title: 'Xử lý lỗi đúng cách', text: ['Thử lại tối đa 3 lần, chờ lâu dần. Ghi đã gửi cho ai (cột “Đã gửi”), chạy lại chỉ gửi người chưa nhận. Vẫn lỗi thì báo người phụ trách.'], code: 'Trước khi gửi: cột “Đã gửi” = ✓ ? → bỏ qua\nGửi thất bại: thử lại sau 1 phút, 5 phút, 15 phút\nVẫn lỗi: ghi vào bảng lỗi + nhắn thầy phụ trách', terms: {'Lịch sử chạy': 'danh sách các lần luồng chạy và kết quả'}},
        {title: 'Đừng tắt thông báo lỗi', text: ['Tắt thông báo lỗi cho đỡ phiền thì luồng hỏng nhiều ngày không ai biết.'], tip: 'Tắt thông báo lỗi cho đỡ phiền nghĩa là luồng có thể hỏng nhiều ngày mà không ai biết.'},
      ],
      lab: {type: 'order', intro: 'Xếp cách luồng xử lý khi bước gửi thư bị lỗi.', items: ['Kiểm tra cột “Đã gửi” để bỏ qua người đã nhận', 'Thử gửi lại sau 1 phút', 'Vẫn lỗi thì thử lại sau 15 phút', 'Vẫn lỗi thì ghi vào bảng lỗi', 'Nhắn người phụ trách xử lý'], explain: 'Không gửi trùng, thử lại có giới hạn, báo người.'},
    },
    quiz: [
      q('Làm sao để chạy lại luồng không gửi thư trùng?', ['Ghi lại đã gửi cho ai, bỏ qua người đã nhận', 'Gửi lại cho tất cả', 'Không chạy lại'], 0, 'Cột “Đã gửi”.'),
      q('Thử lại khi lỗi nên?', ['Có giới hạn số lần', 'Thử mãi', 'Không bao giờ thử'], 0, 'Tránh lặp vô hạn.'),
      q('Tắt thông báo lỗi của luồng thì?', ['Luồng hỏng mà không ai biết', 'Luồng chạy tốt hơn', 'Không ảnh hưởng'], 0, 'Phải có người nhận lỗi.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Thử với dữ liệu giả.', 'Gửi thư tới hộp thư thử.', 'Chạy từng bước, xem lịch sử.', 'Chỉ bật khi ca chính và ca lỗi đều đúng.'],
    guided: {
      outcome: 'Kiểm thử luồng với dữ liệu giả và hộp thư thử trước khi bật cho người thật.',
      analogy: 'Thử luồng giống tổng duyệt văn nghệ: diễn thử với khán phòng trống, sai thì sửa. Lên sân khấu thật rồi mới sai thì cả trường đều thấy.',
      walkthrough: [
        {title: 'Chuyện có thật', text: ['Một bạn bật luồng ngay và 200 phụ huynh nhận thư có chữ “TEST ABC”.']},
        {title: 'Cách thử', text: ['Dữ liệu giả, hộp thư thử, chạy từng bước, xem lịch sử chạy.'], code: 'Ca thử:\n1. Đăng ký hợp lệ → thư tới hộp thư thử, đúng tên    ✓\n2. Email sai → vào “Cần kiểm tra”                    ✓\n3. Đăng ký trùng → không gửi lần 2                   ✓\n4. Dịch vụ email lỗi → thử lại, báo phụ trách          ✓\n→ Đủ ✓ mới bật cho người thật', terms: {'Hộp thư thử': 'email riêng chỉ dùng để nhận thư thử'}},
        {title: 'Không thử trên dữ liệu thật', text: ['Dùng danh sách giả: “Học sinh A, test1@…”. Không lấy danh sách phụ huynh thật để thử.'], tip: 'Thử trên dữ liệu thật để “cho giống thật” dễ gây sự cố với người thật.'},
      ],
      lab: {type: 'sort', intro: 'Cách thử nào an toàn trước khi bật luồng?', groups: ['An toàn', 'Nguy hiểm'],
        items: [
          {text: 'Dùng danh sách học sinh giả, email thử.', group: 'An toàn', why: 'Không ảnh hưởng người thật.'},
          {text: 'Thử luôn với danh sách 200 phụ huynh thật.', group: 'Nguy hiểm', why: 'Thư lỗi đến người thật.'},
          {text: 'Chạy từng bước, xem lịch sử chạy.', group: 'An toàn', why: 'Thấy lỗi ở đâu.'},
          {text: 'Bật luồng ngay vì “chắc đúng rồi”.', group: 'Nguy hiểm', why: 'Chưa kiểm thử.'},
          {text: 'Thử cả ca email sai, đăng ký trùng.', group: 'An toàn', why: 'Thử ca lỗi.'},
        ]},
    },
    quiz: [
      q('Thử luồng nên dùng dữ liệu nào?', ['Dữ liệu giả, hộp thư thử', 'Danh sách phụ huynh thật', 'Không cần thử'], 0, 'Như tổng duyệt.'),
      q('Khi nào bật luồng cho người thật?', ['Khi ca chính và ca lỗi đều đúng', 'Ngay khi xây xong', 'Không bao giờ'], 0, 'Kiểm thử đủ.'),
      q('200 phụ huynh nhận thư “TEST ABC” là do?', ['Bật luồng khi chưa thử kỹ', 'Máy chủ hỏng', 'Phụ huynh bấm nhầm'], 0, 'Thiếu kiểm thử.'),
    ],
  },
  14: {
    minutes: '2–3 buổi',
    steps: ['Luồng biểu mẫu → bảng → email.', 'Làm sạch, rẽ nhánh, nhắc lịch.', 'Xử lý lỗi, kiểm thử.', 'Hướng dẫn cho người bảo trì.'],
    guided: {
      outcome: 'Hoàn thành luồng đăng ký Hội trại cho 12 lớp: đủ làm sạch, rẽ nhánh, nhắc lịch, xử lý lỗi, kiểm thử và hướng dẫn bảo trì.',
      analogy: 'Luồng hoàn chỉnh giống dây chuyền đóng gói có công nhân kiểm hàng: hàng lỗi bị tách ra, máy kẹt thì có chuông báo, và có sổ hướng dẫn cho ca sau.',
      walkthrough: [
        {title: 'Các phần', text: ['Biểu mẫu → làm sạch → rẽ nhánh theo lớp → bảng → thư xác nhận → nhắc lịch trước Hội trại → xử lý lỗi.']},
        {title: 'Hướng dẫn bảo trì', text: ['Người khác tiếp quản được.'], code: 'HƯỚNG DẪN BẢO TRÌ – LUỒNG ĐĂNG KÝ HỘI TRẠI\nTài khoản: lienđoi@truong.edu.vn\nXem lỗi: bảng “Cần kiểm tra”, lịch sử chạy\nSửa luồng: nhân bản → sửa bản sao → thử → thay\nNgười phụ trách: thầy Tổng phụ trách; dự phòng: bạn Bí thư'},
        {title: 'Kiểm thử trước khi bật', text: ['Ít nhất 6 ca: hợp lệ, email sai, trùng, lớp lạ, dịch vụ lỗi, hủy đăng ký.'], tip: 'Luồng chỉ người tạo hiểu được thì sẽ bị bỏ khi người đó bận hoặc rời CLB.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm luồng đăng ký Hội trại.', items: ['Vẽ sơ đồ quy trình và ngoại lệ', 'Tạo biểu mẫu và bảng tính', 'Xây luồng: làm sạch, rẽ nhánh, gửi thư', 'Thêm nhắc lịch và xử lý lỗi', 'Kiểm thử 6 ca với dữ liệu giả', 'Viết hướng dẫn bảo trì rồi mới bật'], explain: 'Thiết kế, xây, thử, tài liệu, bật.'},
    },
    quiz: [
      q('Luồng hoàn chỉnh cần tài liệu gì?', ['Hướng dẫn bảo trì cho người khác', 'Không cần', 'Chỉ tên luồng'], 0, 'Người khác tiếp quản được.'),
      q('Sửa luồng đang chạy nên?', ['Nhân bản, sửa bản sao, thử rồi thay', 'Sửa thẳng', 'Xóa làm lại'], 0, 'Không làm gián đoạn.'),
      q('Kiểm thử luồng đăng ký cần ca nào?', ['Hợp lệ, sai, trùng, lỗi dịch vụ', 'Chỉ ca hợp lệ', 'Không cần ca nào'], 0, 'Thử đủ loại.'),
    ],
  },
};
