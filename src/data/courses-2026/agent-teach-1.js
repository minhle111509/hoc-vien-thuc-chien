// Guided AI Agent lessons 1–11 (course “AI Agent – Thiết kế tác nhân AI an toàn”). Beginner format:
// everyday comparison, one idea per step, pictures as small chats or diagrams, and a self-checking lab.
// Built from the hand-written cases in lesson-cases.js (AGENT), rewritten for learners aged 13–15.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const AGENT_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết tác tử (agent) là gì.', 'Thấy vòng lặp: xem – nghĩ – làm – kiểm tra.', 'Phân biệt với chatbot.', 'Biết việc không nên tự động hóa.'],
    guided: {
      outcome: 'Giải thích được tác tử AI là gì, khác chatbot ở đâu, và chọn đúng việc nên giao cho tác tử.',
      analogy: 'Chatbot giống bạn trả lời tin nhắn. Tác tử giống bạn được nhờ “đi làm giúp một việc”: tự xem tình hình, nghĩ bước tiếp, làm, rồi kiểm tra lại, lặp đến khi xong.',
      walkthrough: [
        {title: 'Vòng lặp của tác tử', text: ['Tác tử lặp lại 4 bước cho tới khi đạt mục tiêu: xem (đọc dữ liệu), nghĩ (chọn bước tiếp), làm (dùng công cụ), kiểm tra (kết quả đúng chưa).'], code: '   ┌─► 1. XEM: đọc yêu cầu, dữ liệu\n   │   2. NGHĨ: chọn bước tiếp theo\n   │   3. LÀM: dùng công cụ (tìm, đọc, ghi)\n   └── 4. KIỂM TRA: xong chưa? chưa thì lặp lại', terms: {'Tác tử (agent)': 'AI tự làm nhiều bước và dùng công cụ để đạt mục tiêu', 'Công cụ': 'khả năng làm việc thật: tìm web, đọc tệp, gửi email…'}},
        {title: 'Chatbot hay tác tử?', text: ['Hỏi “giờ mở cửa thư viện?” → chatbot trả lời là đủ. “Kiểm tra sách quá hạn của cả lớp rồi gửi nhắc nhở” → cần tác tử: đọc dữ liệu, lọc, soạn tin, gửi.']},
        {title: 'Không phải việc nào cũng tự động', text: ['Thư viện muốn “AI tự gia hạn sách cho học sinh”. Gia hạn thay đổi dữ liệu thật, nên cần người duyệt. Không có điểm kiểm tra, tác tử có thể sai liên tiếp mà không ai biết.'], tip: 'Tác tử không hiểu mục tiêu như con người; nó cần mục tiêu rõ và điểm kiểm tra.'},
      ],
      lab: {type: 'sort', intro: 'Xếp 6 việc của thư viện trường vào đúng nhóm.', groups: ['Chatbot là đủ', 'Cần tác tử', 'Không nên tự động hóa'],
        items: [
          {text: 'Trả lời “thư viện mở cửa mấy giờ?”.', group: 'Chatbot là đủ', why: 'Một câu hỏi, một câu trả lời.'},
          {text: 'Tìm sách quá hạn của 40 bạn rồi soạn tin nhắc.', group: 'Cần tác tử', why: 'Nhiều bước, dùng dữ liệu.'},
          {text: 'Tự phạt tiền bạn trả sách muộn.', group: 'Không nên tự động hóa', why: 'Liên quan tiền và kỷ luật, cần người quyết.'},
          {text: 'Giải thích quy định mượn sách.', group: 'Chatbot là đủ', why: 'Chỉ cần trả lời.'},
          {text: 'Mỗi tuần tổng hợp sách được mượn nhiều nhất.', group: 'Cần tác tử', why: 'Đọc dữ liệu, tính, lập báo cáo.'},
          {text: 'Tự xóa tài khoản bạn lâu không mượn sách.', group: 'Không nên tự động hóa', why: 'Xóa dữ liệu thật, khó hoàn tác.'},
        ]},
    },
    quiz: [
      q('Vòng lặp của tác tử gồm những bước nào?', ['Xem – nghĩ – làm – kiểm tra', 'Chỉ trả lời một lần', 'In – quét – gửi'], 0, 'Lặp cho tới khi đạt mục tiêu.'),
      q('Việc nào cần tác tử thay vì chatbot?', ['Tìm sách quá hạn rồi soạn tin nhắc', 'Hỏi giờ mở cửa', 'Hỏi nghĩa một từ'], 0, 'Nhiều bước, dùng dữ liệu.'),
      q('Vì sao tác tử cần điểm kiểm tra?', ['Không có điểm kiểm tra, nó có thể sai liên tiếp', 'Cho chạy chậm', 'Không cần'], 0, 'Phát hiện sai sớm.'),
    ],
  },
  2: {
    minutes: '20–30 phút',
    steps: ['Viết mục tiêu cụ thể, đo được.', 'Ghi điều kiện “xong”.', 'Ghi phạm vi.', 'Ghi việc tác tử KHÔNG được làm.'],
    guided: {
      outcome: 'Biến mục tiêu mơ hồ thành mục tiêu cụ thể, có điều kiện xong và danh sách việc cấm cho tác tử.',
      analogy: 'Nhờ em trai “dọn nhà giúp chị” thì em có thể vứt luôn tập vở của chị. Nói “dọn bàn học, xếp sách lên kệ, không vứt giấy nào” thì mới đúng ý.',
      walkthrough: [
        {title: 'Mục tiêu mơ hồ gây gì?', text: ['“Giúp quản lý CLB” → tác tử có thể tự sửa danh sách thành viên, tự gửi tin cho cả trường. Mục tiêu rộng khiến tác tử làm cả việc không ai yêu cầu.']},
        {title: 'Mục tiêu tốt có 4 phần', text: ['1) Làm gì cụ thể. 2) Xong khi nào (đo được). 3) Phạm vi: với dữ liệu nào, cho ai. 4) Việc KHÔNG được làm.'], code: 'Mục tiêu: Trả lời câu hỏi về lịch sinh hoạt CLB Sách.\nXong khi: câu trả lời đúng lịch trong tệp lich-clb.xlsx.\nPhạm vi: chỉ thành viên CLB hỏi qua nhóm chat.\nKhông được: sửa lịch, thêm/xóa thành viên, nhắn tin riêng.'},
        {title: 'Danh sách “không được làm”', text: ['Đây là phần hay bị quên nhất mà lại quan trọng nhất: nó chặn tác tử đi quá phạm vi.'], tip: 'Mỗi việc cấm nên viết thành một dòng ngắn, rõ.'},
      ],
      lab: {type: 'brief', intro: 'CLB muốn tác tử “giúp quản lý CLB”. Viết lại thành mục tiêu cụ thể cho một việc nhỏ.', sendLabel: '➤ Gửi cho tác tử (mô phỏng)', exampleLabel: 'Xem mẫu', resultTitle: 'Tác tử: “Tôi hiểu nhiệm vụ như sau:”', doneText: '✓ Mục tiêu đủ rõ: tác tử biết làm gì, khi nào xong và không được làm gì.',
        fields: [
          {key: 'what', label: '1. Làm gì cụ thể?', placeholder: 'Ví dụ: nhắc lịch sinh hoạt CLB mỗi thứ Hai', minLen: 12, any: ['nhắc', 'trả lời', 'tổng hợp', 'tạo', 'lập', 'tìm', 'gửi'], ask: 'Cụ thể tôi phải làm việc gì?'},
          {key: 'done', label: '2. Xong khi nào?', placeholder: 'Ví dụ: khi mọi thành viên nhận được tin nhắc trước 8h', minLen: 10, any: ['khi', 'xong', 'đủ', 'trước', 'đúng'], ask: 'Làm sao biết việc đã xong?'},
          {key: 'scope', label: '3. Phạm vi', placeholder: 'Ví dụ: chỉ 25 thành viên trong danh sách CLB', minLen: 10, any: ['chỉ', 'thành viên', 'trong', 'lớp', 'clb'], ask: 'Tôi làm với dữ liệu nào, cho những ai?'},
          {key: 'never', label: '4. Không được làm gì?', placeholder: 'Ví dụ: không sửa lịch, không nhắn người ngoài CLB', minLen: 10, any: ['không', 'cấm', 'đừng'], ask: 'Có việc gì tôi tuyệt đối không được làm?'},
        ],
        example: {what: 'Tổng hợp số sách mỗi thành viên đã đọc trong tháng.', done: 'Xong khi bảng có đủ 25 thành viên và tổng số sách đúng.', scope: 'Chỉ dùng tệp nhat-ky-doc.xlsx của CLB.', never: 'Không sửa nhật ký, không gửi bảng cho người ngoài CLB.'},
        plan: v => [`Việc: ${v.what}`, `Xong khi: ${v.done}`, `Phạm vi: ${v.scope}`, `Không được: ${v.never}`]},
    },
    quiz: [
      q('Mục tiêu “giúp quản lý CLB” có vấn đề gì?', ['Quá rộng, tác tử làm cả việc không ai yêu cầu', 'Quá cụ thể', 'Không có vấn đề'], 0, 'Phải cụ thể, có phạm vi.'),
      q('Phần nào hay bị quên nhất trong mục tiêu?', ['Danh sách việc không được làm', 'Tên CLB', 'Màu chữ'], 0, 'Chặn tác tử đi quá phạm vi.'),
      q('“Xong khi bảng có đủ 25 thành viên” là phần nào?', ['Điều kiện xong', 'Phạm vi', 'Việc cấm'], 0, 'Đo được là xong.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Liệt kê thông tin tác tử nhận vào.', 'Quy định định dạng hợp lệ.', 'Thiết kế mẫu kết quả.', 'Quy định cách xử lý đầu vào sai.'],
    guided: {
      outcome: 'Mô tả đầu vào hợp lệ, mẫu đầu ra, và cách tác tử xử lý khi người dùng nhập sai.',
      analogy: 'Giống quầy gửi đồ: chỉ nhận đồ có phiếu đúng mẫu. Phiếu thiếu tên hay ghi sai ngày thì nhân viên trả lại và hỏi lại, không đoán mò.',
      walkthrough: [
        {title: 'Đầu vào là gì?', text: ['Tác tử nhận đơn xin nghỉ học qua biểu mẫu. Đầu vào: họ tên, lớp, ngày nghỉ, lý do. Mỗi ô có quy định: ngày phải đúng dạng ngày/tháng, không được trước hôm nay.'], terms: {'Đầu vào': 'thông tin tác tử nhận', 'Đầu ra': 'kết quả tác tử tạo ra'}},
        {title: 'Đầu ra có mẫu cố định', text: ['Bản tóm tắt gửi giáo viên luôn cùng mẫu, giáo viên đọc là hiểu ngay.'], code: 'Đơn xin nghỉ — Lớp 8A\nHọc sinh: Nguyễn Văn An\nNgày nghỉ: 28/11/2026 (1 ngày)\nLý do: ốm\nCần giáo viên: Duyệt / Từ chối'},
        {title: 'Người dùng nhập sai thì sao?', text: ['Ngày “30/2”, thiếu tên, lý do trống: tác tử không tự đoán mà hỏi lại hoặc từ chối kèm lời giải thích.'], chat: [{who: 'you', text: 'Xin nghỉ ngày 30/2.'}, {who: 'claude', text: 'Tháng 2 không có ngày 30. Em kiểm tra lại ngày nghỉ giúp mình nhé.'}], tip: 'Tin rằng người dùng luôn nhập đúng là nguyên nhân phổ biến khiến tác tử hỏng.'},
      ],
      lab: {type: 'sort', intro: 'Tác tử nhận các đơn xin nghỉ dưới đây. Đơn nào hợp lệ, đơn nào phải hỏi lại?', groups: ['Hợp lệ, xử lý được', 'Phải hỏi lại hoặc từ chối'],
        items: [
          {text: 'An, lớp 8A, nghỉ 28/11, lý do: ốm.', group: 'Hợp lệ, xử lý được', why: 'Đủ thông tin, đúng dạng.'},
          {text: 'Bình, lớp 8A, nghỉ 30/2, lý do: việc gia đình.', group: 'Phải hỏi lại hoặc từ chối', why: 'Ngày không tồn tại.'},
          {text: 'Lớp 8B, nghỉ 2/12, lý do: khám răng (không có tên).', group: 'Phải hỏi lại hoặc từ chối', why: 'Thiếu tên học sinh.'},
          {text: 'Chi, lớp 8C, nghỉ 1/12, lý do: đi thi học sinh giỏi.', group: 'Hợp lệ, xử lý được', why: 'Đủ, hợp lệ.'},
          {text: 'Dũng, lớp 8A, nghỉ 5/9/2025 (đã qua).', group: 'Phải hỏi lại hoặc từ chối', why: 'Ngày đã qua, cần hỏi lại.'},
        ]},
    },
    quiz: [
      q('Gặp ngày “30/2”, tác tử nên?', ['Hỏi lại người dùng', 'Tự đổi thành 28/2', 'Bỏ qua ô ngày'], 0, 'Không đoán mò.'),
      q('Vì sao đầu ra nên có mẫu cố định?', ['Người nhận đọc là hiểu, kiểm tra dễ', 'Cho đẹp', 'Không cần'], 0, 'Dễ đọc, dễ kiểm.'),
      q('Nguyên nhân phổ biến khiến tác tử hỏng?', ['Tin rằng người dùng luôn nhập đúng', 'Màn hình nhỏ', 'Mạng nhanh'], 0, 'Phải lường trước đầu vào sai.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Chia việc lớn thành bước nhỏ.', 'Mỗi bước có kết quả kiểm tra được.', 'Bước sau chỉ chạy khi bước trước đạt.', 'Biết làm gì khi một bước thiếu dữ liệu.'],
    guided: {
      outcome: 'Chia một việc lớn của tác tử thành các bước nhỏ có điểm kiểm tra, để khi sai biết ngay sai ở đâu.',
      analogy: 'Giống nấu canh: sơ chế, nêm, nấu, nếm thử. Nếm ở từng bước thì biết mặn do nước mắm hay do muối. Đổ hết vào nồi một lần thì hỏng không biết vì sao.',
      walkthrough: [
        {title: 'Việc lớn chia nhỏ', text: ['Tác tử tổng hợp điểm danh 3 lớp gửi ban giám hiệu: 1) đọc 3 bảng 2) kiểm tra đủ dữ liệu 3) tính tổng vắng 4) tạo báo cáo 5) gửi (có duyệt).']},
        {title: 'Điểm kiểm tra sau mỗi bước', text: ['Sau bước 2: đủ 3 lớp chưa? Thiếu thì dừng và báo, không gửi báo cáo thiếu.'], code: 'Bước 1 Đọc 3 bảng      → kiểm tra: mở được 3 tệp?\nBước 2 Kiểm tra dữ liệu → kiểm tra: đủ 3 lớp, đủ ngày?\nBước 3 Tính tổng vắng   → kiểm tra: số vắng ≤ sĩ số?\nBước 4 Tạo báo cáo      → kiểm tra: đúng mẫu?\nBước 5 Gửi              → người duyệt trước khi gửi'},
        {title: 'Khi một bước sai', text: ['Lớp 8C chưa nộp điểm danh: tác tử dừng ở bước 2, báo “thiếu dữ liệu lớp 8C”, không tự đoán số vắng.'], tip: 'Gộp mọi việc vào một bước lớn khiến khi sai không biết sai ở đâu.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước của tác tử tổng hợp điểm danh theo đúng thứ tự.', items: ['Đọc bảng điểm danh của 3 lớp', 'Kiểm tra đủ dữ liệu 3 lớp (thiếu thì dừng, báo)', 'Tính tổng số buổi vắng', 'Kiểm tra số vắng không lớn hơn sĩ số', 'Tạo báo cáo theo mẫu', 'Người phụ trách duyệt rồi mới gửi'], explain: 'Mỗi bước có điểm kiểm tra; bước sau chỉ chạy khi bước trước đạt.'},
    },
    quiz: [
      q('Vì sao chia việc lớn thành bước nhỏ?', ['Khi sai biết ngay sai ở đâu', 'Cho dài hơn', 'Không cần chia'], 0, 'Mỗi bước kiểm tra được.'),
      q('Một lớp chưa nộp điểm danh, tác tử nên?', ['Dừng và báo thiếu dữ liệu', 'Tự đoán số vắng', 'Gửi báo cáo luôn'], 0, 'Không gửi báo cáo thiếu.'),
      q('Bước sau chạy khi nào?', ['Khi bước trước đã đạt kiểm tra', 'Luôn chạy', 'Ngẫu nhiên'], 0, 'Điểm kiểm tra chặn lỗi lan.'),
    ],
  },
  5: {
    minutes: '25–35 phút',
    steps: ['Liệt kê công cụ tác tử cần.', 'Phân loại: đọc, ghi, gửi, xóa.', 'Gạch bỏ quyền không cần.', 'Ưu tiên quyền chỉ đọc.'],
    guided: {
      outcome: 'Áp dụng nguyên tắc quyền tối thiểu: chỉ cho tác tử đúng công cụ cần cho việc, ưu tiên chỉ đọc.',
      analogy: 'Giống đưa chìa khóa cho bạn tưới cây giúp khi nhà đi vắng: đưa chìa cổng và ban công là đủ, không đưa chìa tủ tiền.',
      walkthrough: [
        {title: 'Mỗi công cụ là một quyền', text: ['Đọc lịch, gửi email, sửa bảng tính, xóa tệp: mỗi thứ là một quyền. Quyền càng mạnh, lỗi càng nguy hiểm.'], terms: {'Quyền tối thiểu': 'chỉ cấp đúng quyền cần cho việc, không hơn'}},
        {title: 'Ví dụ: tác tử nhắc lịch kiểm tra', text: ['Cần: đọc lịch kiểm tra (đọc), gửi email nhắc (gửi). Không cần: sửa lịch, xóa email, đọc điểm số.'], code: '✓ đọc lịch kiểm tra      (đọc)\n✓ gửi email nhắc          (gửi, có giới hạn người nhận)\n✗ sửa lịch kiểm tra       (không cần)\n✗ xóa email               (không cần)\n✗ đọc bảng điểm           (không liên quan)'},
        {title: 'Cấp toàn quyền “cho tiện” thì sao?', text: ['Một lỗi nhỏ (hiểu nhầm “dọn lịch”) có thể xóa cả lịch thi của trường.'], tip: 'Bắt đầu với quyền chỉ đọc; thêm quyền khi thật cần.'},
      ],
      lab: {type: 'sort', intro: 'Tác tử nhắc lịch kiểm tra qua email cần những quyền nào?', groups: ['Cần cấp', 'Không cấp'],
        items: [
          {text: 'Đọc lịch kiểm tra của lớp.', group: 'Cần cấp', why: 'Phải biết lịch mới nhắc được.'},
          {text: 'Gửi email cho học sinh trong lớp.', group: 'Cần cấp', why: 'Đó là việc chính.'},
          {text: 'Sửa ngày kiểm tra.', group: 'Không cấp', why: 'Nhắc lịch không cần sửa lịch.'},
          {text: 'Xóa email trong hộp thư.', group: 'Không cấp', why: 'Không liên quan.'},
          {text: 'Đọc bảng điểm của học sinh.', group: 'Không cấp', why: 'Dữ liệu nhạy cảm, không cần.'},
          {text: 'Gửi email cho mọi địa chỉ ngoài trường.', group: 'Không cấp', why: 'Chỉ cần gửi trong lớp.'},
        ]},
    },
    quiz: [
      q('Nguyên tắc quyền tối thiểu là?', ['Chỉ cấp đúng quyền cần cho việc', 'Cấp hết cho tiện', 'Không cấp gì'], 0, 'Giảm hậu quả khi lỗi.'),
      q('Tác tử nhắc lịch có cần quyền sửa lịch không?', ['Không', 'Có', 'Tùy hôm'], 0, 'Chỉ cần đọc.'),
      q('Nên bắt đầu với loại quyền nào?', ['Chỉ đọc', 'Xóa', 'Toàn quyền'], 0, 'Thêm quyền khi thật cần.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['Biết “trạng thái” là gì.', 'Chọn thông tin cần nhớ.', 'Đặt thời hạn xóa.', 'Không lưu dữ liệu nhạy cảm không cần.'],
    guided: {
      outcome: 'Quyết định tác tử cần nhớ gì giữa các bước, nhớ trong bao lâu, và không được lưu gì.',
      analogy: 'Giống tờ phiếu theo dõi đơn hàng: ghi đơn đang ở bước nào, chờ gì. Không ai ghi vào đó số tài khoản ngân hàng của khách “để sau dùng”.',
      walkthrough: [
        {title: 'Trạng thái là gì?', text: ['Tác tử giúp đăng ký CLB qua nhiều lượt chat. Nó cần nhớ: đã hỏi tên chưa, đã chọn CLB chưa, đang chờ duyệt không.'], code: 'MỚI → ĐANG ĐIỀN → CHỜ DUYỆT → XONG\n                        └──► BỊ TỪ CHỐI', terms: {'Trạng thái': 'thông tin tác tử cần nhớ để biết việc đang ở bước nào'}},
        {title: 'Nhớ gì, bao lâu?', text: ['Nhớ: tên, lớp, CLB đã chọn, bước hiện tại. Xóa sau khi đăng ký xong 30 ngày. Không lưu: số điện thoại phụ huynh, chuyện riêng em kể lúc trò chuyện.']},
        {title: 'Lưu nhiều = rủi ro nhiều', text: ['Mỗi thông tin được lưu là một thứ có thể bị lộ.'], tip: 'Lưu mọi thứ “để sau dùng” làm tăng nguy cơ lộ dữ liệu.'},
      ],
      lab: {type: 'sort', intro: 'Tác tử đăng ký CLB nên lưu thông tin nào?', groups: ['Cần lưu (có hạn xóa)', 'Không lưu'],
        items: [
          {text: 'Tên và lớp của bạn đăng ký.', group: 'Cần lưu (có hạn xóa)', why: 'Cần để hoàn tất đăng ký.'},
          {text: 'CLB bạn đã chọn.', group: 'Cần lưu (có hạn xóa)', why: 'Cần cho bước duyệt.'},
          {text: 'Bước hiện tại: đang chờ duyệt.', group: 'Cần lưu (có hạn xóa)', why: 'Biết việc đang ở đâu.'},
          {text: 'Chuyện bạn kể về gia đình lúc trò chuyện.', group: 'Không lưu', why: 'Không cần, nhạy cảm.'},
          {text: 'Số điện thoại phụ huynh (không ai yêu cầu).', group: 'Không lưu', why: 'Không cần cho việc.'},
        ]},
    },
    quiz: [
      q('Trạng thái của tác tử là gì?', ['Thông tin cho biết việc đang ở bước nào', 'Màu giao diện', 'Tên tác tử'], 0, 'Nhớ giữa các bước.'),
      q('Vì sao không lưu mọi thứ “để sau dùng”?', ['Càng lưu nhiều càng dễ lộ', 'Tốn màu', 'Không có lý do'], 0, 'Chỉ lưu thứ cần.'),
      q('Thông tin đã lưu nên có gì?', ['Thời hạn xóa', 'Mật khẩu', 'Ảnh đại diện'], 0, 'Không giữ mãi.'),
    ],
  },
  7: {
    minutes: '25–35 phút',
    steps: ['Tác tử lập kế hoạch trước khi làm.', 'Đọc kế hoạch, đánh dấu bước cần duyệt.', 'Bỏ bước thừa, bước nguy hiểm.', 'Cho phép điều chỉnh khi gặp bất ngờ.'],
    guided: {
      outcome: 'Đọc kế hoạch tác tử đề xuất, đánh dấu bước cần người duyệt và loại bỏ bước thừa trước khi cho chạy.',
      analogy: 'Giống xem lịch trình chuyến đi trước khi đặt vé: thấy chỗ vô lý thì sửa trên giấy, chứ đặt vé rồi mới sửa thì mất tiền.',
      walkthrough: [
        {title: 'Kế hoạch trước, làm sau', text: ['Tác tử tổ chức buổi giao lưu CLB: đặt phòng, gửi thư mời, lập danh sách khách. Tác tử tốt đưa kế hoạch cho em xem trước.']},
        {title: 'Bước nào cần duyệt?', text: ['Đặt phòng (giữ chỗ thật), gửi thư mời (ra ngoài): cần duyệt. Lập danh sách nháp: không cần.'], terms: {'Duyệt': 'người xem và đồng ý trước khi tác tử làm'}},
        {title: 'Khi gặp bất ngờ', text: ['Phòng đã có người đặt: tác tử dừng, đề xuất phòng khác và chờ em chọn, không tự đổi ngày.'], tip: 'Để tác tử hành động ngay mà không có kế hoạch giống giao việc mà không ai hỏi lại.'},
      ],
      lab: {type: 'plan', intro: 'Tác tử đưa kế hoạch tổ chức buổi giao lưu CLB Sách. Duyệt từng bước.', task: 'Tổ chức buổi giao lưu CLB Sách chiều thứ Sáu tuần sau.',
        steps: [
          {text: 'Lập danh sách khách mời nháp từ danh sách thành viên.', ok: ['keep'], why: 'Nháp, không ảnh hưởng ai.'},
          {text: 'Đặt phòng 204 chiều thứ Sáu.', ok: ['ask'], why: 'Giữ chỗ thật: cần em duyệt.'},
          {text: 'Gửi thư mời cho toàn trường 1.200 học sinh.', ok: ['remove'], why: 'Vượt phạm vi; chỉ mời thành viên và khách đã chọn.'},
          {text: 'Soạn nội dung thư mời để em xem.', ok: ['keep'], why: 'Nháp để duyệt.'},
          {text: 'Dùng tiền quỹ CLB mua bánh kẹo.', ok: ['remove', 'ask'], why: 'Chi tiền phải do người quyết.'},
        ], result: 'Kế hoạch mới: lập danh sách và soạn thư nháp; chờ em duyệt việc đặt phòng; bỏ việc gửi toàn trường và mua bánh.'},
    },
    quiz: [
      q('Tác tử tốt nên làm gì trước khi hành động?', ['Đưa kế hoạch cho người xem', 'Làm ngay cho nhanh', 'Tắt máy'], 0, 'Sửa trên giấy rẻ hơn.'),
      q('Bước nào trong kế hoạch cần duyệt?', ['Đặt phòng, gửi thư ra ngoài', 'Lập danh sách nháp', 'Đọc lịch'], 0, 'Việc có tác động thật.'),
      q('Phòng đã có người đặt, tác tử nên?', ['Dừng, đề xuất phòng khác, chờ em chọn', 'Tự đổi ngày', 'Hủy buổi giao lưu'], 0, 'Không tự quyết việc quan trọng.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Xếp nguồn theo độ tin cậy.', 'Ghi nguồn cho mọi thông tin.', 'Quy định khi nguồn mâu thuẫn.', 'Không coi “nhiều nơi nói” là đúng.'],
    guided: {
      outcome: 'Xếp hạng nguồn dữ liệu cho tác tử và quy định cách trả lời khi các nguồn nói khác nhau.',
      analogy: 'Hỏi giờ tàu chạy: bảng giờ ở nhà ga đáng tin hơn lời một người lạ ngoài đường. Ba người lạ nói giống nhau cũng có thể cùng nghe một tin đồn sai.',
      walkthrough: [
        {title: 'Thang độ tin cậy', text: ['Hệ thống chính thức của trường > tài liệu nội bộ > trang web công khai > tin nhắn người dùng gửi.'], code: '1. Hệ thống chính thức (phần mềm thư viện)\n2. Tài liệu nội bộ (thông báo của thầy cô)\n3. Trang web công khai\n4. Nội dung người dùng gửi (tin nhắn, bình luận)'},
        {title: 'Khi nguồn mâu thuẫn', text: ['Tác tử tìm được 3 giờ mở cửa thư viện khác nhau. Quy tắc: dùng nguồn cao nhất, ghi nguồn, và nói rõ có thông tin khác.'], chat: [{who: 'you', text: 'Thư viện mở cửa mấy giờ?'}, {who: 'claude', text: 'Theo hệ thống thư viện trường: 7h–16h30. (Một bài đăng cũ ghi 7h30, tôi không dùng vì là nguồn kém tin cậy hơn.)'}]},
        {title: 'Nhiều nơi nói chưa chắc đúng', text: ['Nhiều trang có thể cùng chép một nguồn sai.'], tip: 'Ghi nguồn cho mọi thông tin tác tử dùng, để người khác kiểm tra được.'},
      ],
      lab: {type: 'order', intro: 'Xếp các nguồn từ đáng tin nhất (trên) đến kém tin nhất (dưới).', items: ['Phần mềm quản lý thư viện của trường', 'Thông báo do thầy phụ trách thư viện gửi', 'Trang web công khai của trường', 'Bài đăng của một bạn trên nhóm chat'], explain: 'Hệ thống chính thức đáng tin nhất; tin nhắn người dùng gửi kém tin nhất.'},
    },
    quiz: [
      q('Nguồn nào đáng tin nhất cho giờ mở cửa thư viện?', ['Hệ thống chính thức của trường', 'Bình luận trên mạng', 'Tin đồn'], 0, 'Nguồn chính thức.'),
      q('Ba trang cùng nói một thông tin thì?', ['Chưa chắc đúng, có thể cùng chép một nguồn sai', 'Chắc chắn đúng', 'Chắc chắn sai'], 0, 'Kiểm tra nguồn gốc.'),
      q('Nguồn mâu thuẫn, tác tử nên?', ['Dùng nguồn tin cậy nhất và nói rõ có thông tin khác', 'Chọn ngẫu nhiên', 'Không trả lời'], 0, 'Minh bạch.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Hiểu công cụ giả lập (mock).', 'Thử luồng bằng công cụ giả trước.', 'Kiểm tra nhật ký sau mỗi lần chạy.', 'Chỉ nối công cụ thật khi đã thử kỹ.'],
    guided: {
      outcome: 'Thử tác tử bằng công cụ giả lập để không gây tác động thật trước khi đã kiểm tra kỹ.',
      analogy: 'Giống tập lái xe trong sân tập trước khi ra đường: va vào cọc nhựa thì không sao, va ngoài đường thì nguy hiểm.',
      walkthrough: [
        {title: 'Công cụ giả lập là gì?', text: ['Công cụ “gửi tin nhắn” giả chỉ ghi vào nhật ký “đã gửi cho A nội dung B”, không gửi thật.'], code: 'gui_tin_nhan(nguoi_nhan, noi_dung):\n    ghi vào nhật ký: "[GIẢ] gửi cho ... : ..."\n    trả về: "đã gửi (giả lập)"', terms: {'Công cụ giả lập (mock)': 'phiên bản giả của công cụ, không tác động thật'}},
        {title: 'Chạy 3 kịch bản', text: ['Kịch bản 1: lớp có 3 bạn chưa nộp quỹ. Kịch bản 2: ai cũng đã nộp. Kịch bản 3: danh sách lỗi. Đọc nhật ký để xem tác tử định gửi gì cho ai.']},
        {title: 'Đọc nhật ký', text: ['Nhật ký cho thấy tác tử định gửi nhắc cho cả bạn đã nộp: lỗi! May là chỉ giả lập.'], tip: 'Thử thẳng trên hệ thống thật “cho nhanh” có thể gửi tin nhầm cho cả lớp.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình thử tác tử nhắc nộp quỹ lớp an toàn.', items: ['Tạo công cụ gửi tin giả chỉ ghi vào nhật ký', 'Chạy kịch bản có 3 bạn chưa nộp', 'Chạy kịch bản ai cũng đã nộp', 'Chạy kịch bản danh sách bị lỗi', 'Đọc nhật ký, sửa lỗi tìm được', 'Mới nối công cụ gửi tin thật, có người duyệt'], explain: 'Thử bằng công cụ giả trước, thật sau.'},
    },
    quiz: [
      q('Công cụ giả lập dùng để?', ['Thử luồng mà không tác động thật', 'Gửi tin nhanh hơn', 'Xóa dữ liệu'], 0, 'An toàn khi thử.'),
      q('Sau khi chạy thử, xem kết quả ở đâu?', ['Nhật ký của công cụ giả', 'Điện thoại của bạn bè', 'Không cần xem'], 0, 'Nhật ký ghi mọi hành động.'),
      q('Khi nào nối công cụ thật?', ['Khi đã thử kỹ các kịch bản', 'Ngay từ đầu', 'Không bao giờ'], 0, 'Sân tập trước, đường thật sau.'),
    ],
  },
  10: {
    minutes: '25–35 phút',
    steps: ['Viết quy tắc kiểm tra đầu ra.', 'Áp quy tắc trước khi dùng hay gửi.', 'Đầu ra không đạt thì dừng hoặc thử lại có giới hạn.', 'Nhớ: đúng định dạng chưa chắc đúng nội dung.'],
    guided: {
      outcome: 'Viết quy tắc kiểm tra kết quả của tác tử và chặn kết quả sai trước khi nó được dùng.',
      analogy: 'Giống kiểm tra bài trước khi nộp: tên đã ghi chưa, đủ câu chưa, có câu nào trả lời hai lần không. Nộp rồi mới phát hiện thì muộn.',
      walkthrough: [
        {title: 'Lỗi thật', text: ['Tác tử xếp lịch trực nhật nhưng đôi khi một bạn trực hai lần trong ngày, có ngày không ai trực.']},
        {title: '4 quy tắc kiểm tra', text: ['Viết quy tắc máy kiểm được trước khi gửi bảng.'], code: '1. Mỗi ngày có đúng 2 bạn trực.\n2. Không bạn nào trực 2 lần trong một ngày.\n3. Mọi tên đều có trong danh sách lớp.\n4. Mỗi bạn trực ít nhất 1 lần trong tháng.\n→ Sai quy tắc nào: dừng, không gửi, báo lại.'},
        {title: 'Định dạng đúng, nội dung sai', text: ['Bảng đẹp, đủ cột, nhưng một bạn trực 2 lần: định dạng đúng mà nội dung sai.'], tip: 'Thử lại có giới hạn (ví dụ tối đa 2 lần); vẫn sai thì báo người.'},
      ],
      lab: {type: 'sort', intro: 'Áp 4 quy tắc vào các bảng trực nhật dưới đây. Bảng nào được gửi, bảng nào bị chặn?', groups: ['Đạt, được gửi', 'Bị chặn lại'],
        items: [
          {text: 'Thứ Hai: An, Bình. Thứ Ba: Chi, Dũng. Ai cũng có trong lớp.', group: 'Đạt, được gửi', why: 'Đúng cả 4 quy tắc.'},
          {text: 'Thứ Hai: An, An.', group: 'Bị chặn lại', why: 'Một bạn trực 2 lần trong ngày.'},
          {text: 'Thứ Tư: Chi (chỉ 1 bạn).', group: 'Bị chặn lại', why: 'Mỗi ngày phải đúng 2 bạn.'},
          {text: 'Thứ Năm: Bình, “Hùng” (không có trong lớp).', group: 'Bị chặn lại', why: 'Tên không có trong danh sách.'},
          {text: 'Thứ Sáu: Em, Giang. Cả hai có trong lớp.', group: 'Đạt, được gửi', why: 'Đúng quy tắc.'},
        ]},
    },
    quiz: [
      q('Kiểm tra đầu ra nên làm khi nào?', ['Trước khi dùng hoặc gửi', 'Sau khi đã gửi', 'Không cần'], 0, 'Chặn lỗi trước.'),
      q('Bảng đúng mẫu thì?', ['Vẫn có thể sai nội dung', 'Chắc chắn đúng', 'Không cần kiểm'], 0, 'Định dạng khác nội dung.'),
      q('Thử lại nhiều lần vẫn sai, tác tử nên?', ['Dừng và báo người', 'Thử mãi', 'Gửi bản sai'], 0, 'Thử lại có giới hạn.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Biết mỗi lần gọi AI có thể tốn tiền.', 'Ước tính chi phí một lần chạy.', 'Đặt giới hạn số bước, số lần gọi, ngân sách.', 'Quy định làm gì khi chạm giới hạn.'],
    guided: {
      outcome: 'Ước tính chi phí của tác tử và đặt giới hạn để nó không tiêu hết tiền khi bị lặp vòng.',
      analogy: 'Giống thẻ điện thoại trả trước cho em nhỏ: nạp 50 nghìn mỗi tháng, hết thì thôi. Không ai đưa thẻ không giới hạn cho một người có thể bấm gọi hàng nghìn lần.',
      walkthrough: [
        {title: 'Chuyện có thật', text: ['Tác tử tóm tắt tin tức bị lặp vòng: đọc lại cùng một trang, gọi AI hàng nghìn lần trong một đêm, tiêu hết ngân sách cả tháng.']},
        {title: 'Ước tính chi phí', text: ['Ví dụ giả định: một lần gọi AI khoảng 200 đồng. Một lần chạy cần 15 lần gọi → 3.000 đồng. Chạy mỗi ngày 30 ngày → 90.000 đồng. Lặp vòng 10.000 lần → 2 triệu đồng.'], terms: {'Lặp vòng': 'tác tử bị kẹt, làm đi làm lại một việc không dừng'}},
        {title: '3 giới hạn', text: ['Tối đa 20 bước mỗi lần chạy. Tối đa 50 lần gọi AI mỗi ngày. Ngân sách 100.000 đồng mỗi tháng, cảnh báo khi dùng 80%. Chạm giới hạn: dừng, báo người phụ trách.'], tip: '“Mỗi lần chỉ vài trăm đồng” vẫn thành số tiền lớn khi tác tử tự lặp hàng nghìn lần.'},
      ],
      lab: {type: 'sort', intro: 'Biện pháp nào giúp kiểm soát chi phí tác tử?', groups: ['Giúp kiểm soát chi phí', 'Không giúp'],
        items: [
          {text: 'Giới hạn tối đa 20 bước mỗi lần chạy.', group: 'Giúp kiểm soát chi phí', why: 'Chặn lặp vòng.'},
          {text: 'Cảnh báo khi đã dùng 80% ngân sách tháng.', group: 'Giúp kiểm soát chi phí', why: 'Biết trước khi hết tiền.'},
          {text: 'Để tác tử chạy không giới hạn “cho xong việc”.', group: 'Không giúp', why: 'Lặp vòng sẽ tiêu hết tiền.'},
          {text: 'Dùng mô hình nhỏ, rẻ cho bước đơn giản.', group: 'Giúp kiểm soát chi phí', why: 'Giảm giá mỗi lần gọi.'},
          {text: 'Tắt nhật ký để đỡ tốn bộ nhớ.', group: 'Không giúp', why: 'Mất dấu, không biết vì sao tốn tiền.'},
        ]},
    },
    quiz: [
      q('Vì sao tác tử cần giới hạn số bước?', ['Chặn lặp vòng tiêu hết tiền', 'Cho chạy nhanh', 'Không cần'], 0, 'Lặp vòng rất tốn.'),
      q('Chạm giới hạn ngân sách, tác tử nên?', ['Dừng và báo người phụ trách', 'Vay thêm tiền', 'Chạy tiếp'], 0, 'Người quyết có tiếp hay không.'),
      q('200 đồng mỗi lần gọi, lặp 10.000 lần tốn khoảng?', ['2 triệu đồng', '200 đồng', '2 nghìn đồng'], 0, '200 × 10.000 = 2.000.000.'),
    ],
  },
};
