// Guided ChatGPT lessons 15–28. Lesson 24 is new (November 2026): ChatGPT for Teens and parental controls.

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const C = 'chatgpt';

export const CHATGPT_TEACH_2 = {
  15: {
    minutes: '30–45 phút',
    steps: ['Mô tả người dùng và một chức năng.', 'Nhờ ChatGPT tạo bản nhỏ nhất chạy được.', 'Chạy thử trên 2 trình duyệt.', 'Thêm dần từng chức năng.'],
    guided: {
      outcome: 'Làm một trang web nhỏ (đếm ngược ngày thi) cùng ChatGPT, bắt đầu từ bản nhỏ nhất rồi thêm dần, và tự kiểm tra lỗi.',
      analogy: 'Làm ứng dụng giống xây nhà bằng lego: lắp xong một phòng nhỏ chắc chắn rồi mới thêm phòng. Đổ hết lego ra định xây lâu đài ngay thì chẳng bao giờ xong.',
      walkthrough: [
        {title: 'Mô tả 5 dòng', text: ['Ai dùng: cả lớp 9A. Làm gì: đếm ngược đến ngày thi vào 10. Hiện: số ngày, giờ còn lại. Trên điện thoại đọc rõ. Không cần đăng nhập.']},
        {title: 'Bản nhỏ nhất chạy được', text: ['Nhờ một tệp HTML đơn giản. ChatGPT Sites (thử nghiệm) còn tạo trang ngay trong ChatGPT; Codex hỗ trợ viết mã.'], chat: [{who: 'you', text: 'Tạo một tệp HTML đơn giản đếm ngược đến 8h ngày 10/6/2027, chữ to dễ đọc trên điện thoại, không dùng thư viện ngoài.'}, {who: C, text: 'Đây là tệp HTML… Em lưu thành dem-nguoc.html rồi mở bằng trình duyệt.'}], terms: {'HTML': 'ngôn ngữ để viết trang web'}},
        {title: 'Chạy thử, ghi lỗi', text: ['Mở trên Chrome và trình duyệt điện thoại. Ghi lỗi: chữ tràn màn hình? sai múi giờ? Sửa từng lỗi, rồi mới thêm chức năng mới (ví dụ câu động viên mỗi ngày).'], tip: 'Yêu cầu “làm app như Facebook” sẽ ra code dài, không chạy và em không học được gì.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm trang đếm ngược ngày thi.', items: ['Viết mô tả 5 dòng: ai dùng, làm gì', 'Nhờ ChatGPT tạo bản HTML nhỏ nhất', 'Mở thử trên máy tính và điện thoại', 'Ghi lỗi và sửa từng lỗi', 'Thêm một chức năng mới', 'Chạy thử lại sau mỗi lần thêm'], explain: 'Nhỏ, chạy được, rồi thêm dần.'},
    },
    quiz: [
      q('Bắt đầu làm ứng dụng với AI nên?', ['Từ bản nhỏ nhất chạy được', 'Làm hết mọi chức năng một lúc', 'Copy ứng dụng lớn'], 0, 'Như xây lego từng phòng.'),
      q('Làm xong trang web, cần thử trên đâu?', ['Cả máy tính và điện thoại', 'Chỉ máy của em', 'Không cần thử'], 0, 'Mỗi màn hình hiển thị khác.'),
      q('Yêu cầu “làm app như Facebook” dẫn đến?', ['Code dài, không chạy, không học được gì', 'App hoàn hảo', 'Học nhanh hơn'], 0, 'Quá lớn để bắt đầu.'),
    ],
  },
  16: {
    minutes: '20–30 phút',
    steps: ['Gửi ảnh rõ, không có thông tin cá nhân.', 'Nhờ đọc số liệu trên biểu đồ.', 'Đối chiếu với sách.', 'Ghi tỉ lệ và loại lỗi đọc sai.'],
    guided: {
      outcome: 'Nhờ ChatGPT đọc ảnh biểu đồ, đối chiếu từng số liệu với sách và biết loại lỗi AI hay mắc khi nhìn ảnh.',
      analogy: 'AI đọc ảnh giống người đọc biển số xe từ xa: nhìn rõ hình dáng xe, nhưng số nhỏ thì dễ đọc nhầm 6 thành 8.',
      walkthrough: [
        {title: 'Gửi ảnh và hỏi', text: ['Chụp biểu đồ trong sách Địa lý, nhờ đọc 5 giá trị.'], chat: [{who: 'you', text: '(Ảnh biểu đồ) Đọc giúp em sản lượng lúa các năm 2010, 2015, 2020.'}, {who: C, text: 'Theo biểu đồ: 2010 khoảng 40 triệu tấn, 2015 khoảng 45, 2020 khoảng 43. (Số đọc từ cột, có thể lệch nhẹ.)'}]},
        {title: 'Đối chiếu với sách', text: ['Bảng số liệu trong sách: 2015 là 45,1; 2020 là 42,8. AI đọc gần đúng nhưng làm tròn; với số nhỏ, chữ mờ có thể sai hẳn.']},
        {title: 'Không gửi ảnh có thông tin cá nhân', text: ['Ảnh chụp có tên, số điện thoại, mặt người khác: không gửi. Ảnh tài liệu học tập: được.'], tip: 'AI “nhìn thấy” ảnh không có nghĩa là đọc đúng mọi con số.'},
      ],
      lab: {type: 'sort', intro: 'ChatGPT đọc 5 giá trị trên biểu đồ. So với bảng số liệu trong sách, giá trị nào chấp nhận được?', groups: ['Chấp nhận được', 'Đọc sai, phải sửa'],
        items: [
          {text: 'AI: 2015 khoảng 45 — Sách: 45,1.', group: 'Chấp nhận được', why: 'Làm tròn hợp lý.'},
          {text: 'AI: 2018 là 48 — Sách: 43,9.', group: 'Đọc sai, phải sửa', why: 'Lệch nhiều.'},
          {text: 'AI: 2020 khoảng 43 — Sách: 42,8.', group: 'Chấp nhận được', why: 'Gần đúng.'},
          {text: 'AI đọc đơn vị “nghìn tấn” — Sách: “triệu tấn”.', group: 'Đọc sai, phải sửa', why: 'Sai đơn vị là sai hoàn toàn.'},
          {text: 'AI: năm 2005 có số liệu — Sách: không có năm 2005.', group: 'Đọc sai, phải sửa', why: 'AI tự thêm dữ liệu.'},
        ]},
    },
    quiz: [
      q('ChatGPT đọc biểu đồ, lỗi nguy hiểm nhất là?', ['Sai đơn vị', 'Làm tròn 45,1 thành 45', 'Viết chữ in hoa'], 0, 'Sai đơn vị là sai hoàn toàn.'),
      q('Sau khi AI đọc số liệu từ ảnh, cần?', ['Đối chiếu với bảng số liệu gốc', 'Dùng ngay', 'Hỏi lại AI lần nữa là đủ'], 0, 'AI có thể đọc nhầm.'),
      q('Ảnh nào không nên gửi cho ChatGPT?', ['Ảnh có tên, số điện thoại người khác', 'Ảnh biểu đồ trong sách', 'Ảnh sơ đồ tự vẽ'], 0, 'Thông tin cá nhân.'),
    ],
  },
  17: {
    minutes: '30–40 phút',
    steps: ['Xác định vấn đề cụ thể.', 'Tìm nguyên nhân bằng hỏi người thật.', 'Nhờ ChatGPT đề xuất giải pháp theo từng nguyên nhân.', 'Thử một giải pháp 2 tuần, đánh giá.'],
    guided: {
      outcome: 'Giải quyết một vấn đề của lớp theo 6 bước, dùng ChatGPT để mở rộng giải pháp sau khi đã hiểu nguyên nhân thật.',
      analogy: 'Xe đạp kêu cọt kẹt mà vội tra dầu cả xe thì có khi không hết. Tìm đúng chỗ kêu (xích hay bàn đạp) rồi mới sửa đúng chỗ.',
      walkthrough: [
        {title: '6 bước', text: ['Xác định vấn đề → tìm nguyên nhân → nhiều giải pháp → chọn theo tiêu chí → thử → đánh giá.'], code: 'Vấn đề: lớp đi học muộn sáng thứ Hai (8/40 bạn)\nNguyên nhân (hỏi 10 bạn): thức khuya Chủ nhật (5), kẹt xe (3), quên lịch (2)\nGiải pháp: …\nThử: 2 tuần\nĐo: số bạn đi muộn trước và sau'},
        {title: 'Hỏi người thật trước', text: ['Hỏi nhanh 10 bạn vì sao đi muộn. ChatGPT không biết lớp em; người trong lớp mới biết.']},
        {title: 'ChatGPT mở rộng giải pháp', text: ['Đưa nguyên nhân thật cho ChatGPT, xin giải pháp cho từng nguyên nhân.'], chat: [{who: 'you', text: 'Lớp em đi muộn thứ Hai vì: thức khuya Chủ nhật (5 bạn), kẹt xe (3), quên lịch (2). Gợi ý 2 giải pháp cho mỗi nguyên nhân, làm được ở lớp.'}, {who: C, text: 'Thức khuya: thử “Chủ nhật đi ngủ trước 22h” có nhắc nhóm lớp… Kẹt xe: rủ nhau đi chung xe đạp…'}], tip: 'Nhảy ngay vào giải pháp trước khi hiểu nguyên nhân thường là giải sai bài toán.'},
      ],
      lab: {type: 'order', intro: 'Xếp 6 bước giải quyết việc lớp hay đi học muộn sáng thứ Hai.', items: ['Xác định vấn đề: 8/40 bạn đi muộn thứ Hai', 'Hỏi 10 bạn để tìm nguyên nhân', 'Nhờ ChatGPT gợi ý giải pháp cho từng nguyên nhân', 'Chọn một giải pháp theo tiêu chí khả thi', 'Thử giải pháp trong 2 tuần', 'Đếm số bạn đi muộn trước và sau để đánh giá'], explain: 'Hiểu nguyên nhân trước, đo kết quả sau.'},
    },
    quiz: [
      q('Bước nào nên làm trước khi nhờ ChatGPT tìm giải pháp?', ['Tìm nguyên nhân thật bằng hỏi người trong cuộc', 'Thử giải pháp ngay', 'Đo kết quả'], 0, 'ChatGPT không biết lớp em.'),
      q('Làm sao biết giải pháp có hiệu quả?', ['So số liệu trước và sau khi thử', 'Hỏi ChatGPT', 'Cảm giác'], 0, 'Có số liệu mới chắc.'),
      q('Nhảy ngay vào giải pháp dễ dẫn đến?', ['Giải sai bài toán', 'Giải nhanh và đúng', 'Không ảnh hưởng'], 0, 'Phải hiểu nguyên nhân.'),
    ],
  },
  18: {
    minutes: '30–40 phút',
    steps: ['Chia quy trình thành bước.', 'Ghi bước nào dùng AI, bước nào người kiểm tra.', 'Viết mẫu câu lệnh dùng lại.', 'Chạy thử một tuần, sửa quy trình.'],
    guided: {
      outcome: 'Thiết kế quy trình soạn đề ôn tập hằng tuần có AI hỗ trợ, rõ bước nào AI làm, bước nào người kiểm tra.',
      analogy: 'Giống dây chuyền làm bánh: máy nhào bột (AI), nhưng người thợ nếm thử và kiểm tra từng mẻ trước khi bán. Không ai bán bánh chưa ai nếm.',
      walkthrough: [
        {title: 'Quy trình 5 bước', text: ['Ban học tập soạn đề ôn tuần.'], code: '1. Chọn bài trong tuần (người)\n2. ChatGPT tạo 15 câu theo mẫu câu lệnh (AI)\n3. Đối chiếu đáp án với sách (người)\n4. Sửa câu sai, câu mơ hồ (người)\n5. Gửi lớp, thu góp ý (người)'},
        {title: 'Mẫu câu lệnh dùng lại', text: ['Lưu sẵn để tuần nào cũng giống nhau.'], code: '“Tạo 15 câu trắc nghiệm môn [MÔN] bài [BÀI] cho học sinh lớp [LỚP]: 5 dễ, 7 trung bình, 3 khó; mỗi câu 4 lựa chọn, ghi đáp án và giải thích 1 câu.”'},
        {title: 'ChatGPT Work cho việc dài', text: ['ChatGPT Work làm việc dài nhiều bước: nghiên cứu, tạo tài liệu, có thể chạy theo lịch; em theo dõi và duyệt hành động quan trọng.'], tip: 'Tự động hóa toàn bộ bằng AI mà không có người kiểm tra sẽ nhân lỗi lên hàng loạt.'},
      ],
      lab: {type: 'sort', intro: 'Trong quy trình soạn đề ôn tập, bước nào AI làm được, bước nào phải là người?', groups: ['AI làm được', 'Người phải làm'],
        items: [
          {text: 'Tạo nháp 15 câu hỏi theo mẫu câu lệnh.', group: 'AI làm được', why: 'Việc soạn nháp.'},
          {text: 'Đối chiếu đáp án với sách giáo khoa.', group: 'Người phải làm', why: 'Kiểm tra độ đúng.'},
          {text: 'Quyết định bài nào cần ôn trong tuần.', group: 'Người phải làm', why: 'Biết lớp đang học gì.'},
          {text: 'Gợi ý giải thích ngắn cho mỗi câu.', group: 'AI làm được', why: 'Soạn nháp, người duyệt sau.'},
          {text: 'Gửi đề cho cả lớp.', group: 'Người phải làm', why: 'Gửi ra ngoài cần người duyệt.'},
        ]},
    },
    quiz: [
      q('Quy trình có AI tốt cần ghi rõ?', ['Bước nào AI làm, bước nào người kiểm tra', 'Chỉ tên công cụ', 'Không cần ghi'], 0, 'Rõ trách nhiệm.'),
      q('Mẫu câu lệnh dùng lại giúp gì?', ['Tuần nào cũng làm giống nhau, ít sai', 'Cho dài', 'Không có tác dụng'], 0, 'Nhất quán.'),
      q('Tự động hóa toàn bộ không người kiểm tra dẫn đến?', ['Lỗi bị nhân lên hàng loạt', 'Không lỗi', 'Nhanh và đúng'], 0, 'Cần người duyệt.'),
    ],
  },
  19: {
    minutes: '25–35 phút',
    steps: ['Lập bảng 5 tiêu chí.', 'Chấm sản phẩm AI tạo.', 'Ghi điểm phải sửa.', 'Kiểm tra trùng khẩu hiệu, bản quyền.'],
    guided: {
      outcome: 'Đánh giá poster và khẩu hiệu do AI tạo theo 5 tiêu chí, phát hiện chỗ sai thông điệp hay vi phạm bản quyền.',
      analogy: 'Sản phẩm AI giống món ăn trình bày đẹp ở nhà hàng: phải nếm mới biết mặn nhạt, và hỏi nguyên liệu có tươi không. Đẹp chưa đủ.',
      walkthrough: [
        {title: '5 tiêu chí', text: ['Đúng mục tiêu, chính xác, độc đáo, an toàn, không vi phạm bản quyền.']},
        {title: 'Chấm poster tiết kiệm điện', text: ['Nhóm dùng AI tạo poster và khẩu hiệu.'], code: 'Đúng mục tiêu: ✓ kêu gọi tắt đèn\nChính xác: ✗ “tiết kiệm 90% hóa đơn” không có nguồn\nĐộc đáo: ✗ khẩu hiệu trùng một chiến dịch đã có\nAn toàn: ✓\nBản quyền: ? ảnh nền giống ảnh của một nhiếp ảnh gia'},
        {title: 'Kiểm tra trùng và bản quyền', text: ['Tìm khẩu hiệu trên Google xem có trùng không. Ảnh AI giống ảnh của người khác thì không dùng.'], tip: 'Sản phẩm AI trông chuyên nghiệp không có nghĩa đúng thông điệp hay không vi phạm bản quyền.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi nhận xét về poster AI tạo thuộc tiêu chí nào bị vi phạm?', groups: ['Chính xác', 'Độc đáo', 'Bản quyền'],
        items: [
          {text: '“Tắt đèn giúp tiết kiệm 90% hóa đơn” không có nguồn.', group: 'Chính xác', why: 'Số liệu chưa kiểm chứng.'},
          {text: 'Khẩu hiệu giống y một chiến dịch năm ngoái.', group: 'Độc đáo', why: 'Trùng khẩu hiệu đã có.'},
          {text: 'Ảnh nền giống hệt ảnh của một nhiếp ảnh gia.', group: 'Bản quyền', why: 'Có thể vi phạm.'},
          {text: 'Nhân vật hoạt hình nổi tiếng trong poster.', group: 'Bản quyền', why: 'Nhân vật có bản quyền.'},
          {text: 'Ghi “điện mặt trời miễn phí mãi mãi”.', group: 'Chính xác', why: 'Thông tin sai.'},
        ]},
    },
    quiz: [
      q('Khẩu hiệu AI tạo trùng chiến dịch đã có, vi phạm tiêu chí?', ['Độc đáo', 'An toàn', 'Không vi phạm'], 0, 'Kiểm tra trùng trước khi dùng.'),
      q('Ảnh AI giống hệt ảnh của nhiếp ảnh gia thì?', ['Không dùng, có thể vi phạm bản quyền', 'Dùng thoải mái', 'Làm mờ rồi dùng'], 0, 'Tôn trọng bản quyền.'),
      q('Sản phẩm AI trông chuyên nghiệp nghĩa là?', ['Chưa chắc đúng thông điệp hay hợp lệ', 'Chắc chắn tốt', 'Không cần chấm'], 0, 'Phải chấm theo tiêu chí.'),
    ],
  },
  20: {
    minutes: '20–30 phút',
    steps: ['Nhận ra thông tin nhạy cảm.', 'Tìm cách làm an toàn thay thế.', 'Kiểm tra cài đặt lịch sử, huấn luyện, bộ nhớ.', 'Dùng trò chuyện tạm thời khi cần.'],
    guided: {
      outcome: 'Không đưa thông tin nhạy cảm vào ChatGPT, biết cách làm an toàn thay thế và kiểm tra cài đặt quyền riêng tư.',
      analogy: 'Gửi tin vào ChatGPT giống gửi bưu thiếp: người chuyển thư có thể đọc được. Chuyện bí mật thì không viết lên bưu thiếp.',
      walkthrough: [
        {title: 'Thông tin nhạy cảm', text: ['Mật khẩu, mã OTP, địa chỉ nhà, số điện thoại, ảnh của người khác, tin nhắn nhóm có tên thật.'], terms: {'OTP': 'mã xác nhận gửi qua tin nhắn, dùng một lần'}},
        {title: 'Cách làm an toàn thay thế', text: ['Bạn định dán ảnh tin nhắn nhóm lớp có số điện thoại để nhờ tóm tắt. Thay vào đó: tự chép lại nội dung chính, xóa tên và số, rồi mới nhờ.']},
        {title: 'Cài đặt', text: ['Kiểm tra: lịch sử trò chuyện, có cho dùng dữ liệu để huấn luyện không, bộ nhớ (xem, xóa). Trò chuyện tạm thời không lưu lịch sử, không dùng bộ nhớ.'], tip: 'Xóa đoạn chat trên màn hình không chắc dữ liệu đã bị xóa khỏi máy chủ ngay lập tức.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào an toàn, cách nào nguy hiểm khi nhờ ChatGPT tóm tắt tin nhắn nhóm lớp?', groups: ['An toàn', 'Nguy hiểm'],
        items: [
          {text: 'Tự chép nội dung chính, bỏ tên và số điện thoại.', group: 'An toàn', why: 'Không lộ thông tin cá nhân.'},
          {text: 'Dán nguyên ảnh chụp có số điện thoại các bạn.', group: 'Nguy hiểm', why: 'Lộ thông tin người khác.'},
          {text: 'Dùng trò chuyện tạm thời cho nội dung riêng.', group: 'An toàn', why: 'Không lưu lịch sử.'},
          {text: 'Gửi mã OTP để ChatGPT “kiểm tra giúp”.', group: 'Nguy hiểm', why: 'OTP không bao giờ chia sẻ.'},
          {text: 'Tắt cho phép dùng dữ liệu để huấn luyện.', group: 'An toàn', why: 'Kiểm soát dữ liệu của em.'},
        ]},
    },
    quiz: [
      q('Mã OTP có nên gửi cho ChatGPT?', ['Không bao giờ', 'Có nếu cần', 'Có khi ChatGPT hỏi'], 0, 'OTP là bí mật.'),
      q('Trò chuyện tạm thời trong ChatGPT thì?', ['Không lưu lịch sử, không dùng bộ nhớ', 'Lưu mãi mãi', 'Gửi cho bạn bè'], 0, 'Dùng cho nội dung riêng.'),
      q('Xóa đoạn chat trên màn hình thì dữ liệu?', ['Chưa chắc đã xóa khỏi máy chủ ngay', 'Mất ngay lập tức', 'Gửi lại cho em'], 0, 'Tốt nhất không đưa vào từ đầu.'),
    ],
  },
  21: {
    minutes: '60–90 phút',
    steps: ['Chọn chủ đề em yếu nhất.', 'Làm tóm tắt và 10 câu tự kiểm tra.', 'Ghi nhật ký câu lệnh và bảng kiểm chứng.', 'Ghi rõ phần AI hỗ trợ, tự nhìn lại.'],
    guided: {
      outcome: 'Hoàn thành bộ tài liệu tự học chủ đề em yếu nhất, có nhật ký câu lệnh, bảng kiểm chứng và ghi rõ phần AI hỗ trợ.',
      analogy: 'Giống viết nhật ký tập luyện thể thao: ghi hôm nay tập gì, ai hướng dẫn, chỗ nào tiến bộ. Cuối mùa nhìn lại mới thấy mình đi được bao xa.',
      walkthrough: [
        {title: 'Bộ tài liệu gồm', text: ['Tóm tắt chủ đề, 10 câu tự kiểm tra, nhật ký câu lệnh, bảng kiểm chứng, phần tự nhìn lại.']},
        {title: 'Nhật ký câu lệnh', text: ['Ghi mỗi lần dùng ChatGPT: câu lệnh, kết quả dùng được không, em đã sửa gì.'], code: 'Lần 2 · Câu lệnh: “Giải thích phân số cho lớp 6 bằng ví dụ chia bánh”\nKết quả: dễ hiểu, dùng được\nEm sửa: đổi ví dụ bánh pizza thành bánh chưng cho gần gũi'},
        {title: 'Ghi rõ phần AI hỗ trợ', text: ['Cuối tài liệu: “ChatGPT hỗ trợ soạn nháp tóm tắt và 6/10 câu hỏi; em kiểm chứng với SGK và tự viết 4 câu.”'], tip: 'Nội dung AI tạo không phải công sức hoàn toàn của em; cần ghi rõ phần nào AI hỗ trợ.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm đồ án bộ tài liệu tự học.', items: ['Chọn chủ đề em đang yếu nhất', 'Nhờ ChatGPT soạn nháp tóm tắt, ghi nhật ký câu lệnh', 'Kiểm chứng tóm tắt với sách giáo khoa', 'Tạo 10 câu tự kiểm tra, đối chiếu đáp án', 'Ghi rõ phần AI hỗ trợ', 'Tự làm bài kiểm tra và viết phần nhìn lại'], explain: 'Soạn, kiểm chứng, minh bạch, tự đánh giá.'},
    },
    quiz: [
      q('Nhật ký câu lệnh ghi gì?', ['Câu lệnh, kết quả, em đã sửa gì', 'Chỉ tên ChatGPT', 'Giờ đi ngủ'], 0, 'Thể hiện quá trình học.'),
      q('Vì sao phải ghi rõ phần AI hỗ trợ?', ['Trung thực về công sức của em', 'Cho dài', 'Không cần'], 0, 'Minh bạch học tập.'),
      q('Đồ án nên chọn chủ đề nào?', ['Chủ đề em đang yếu nhất', 'Chủ đề em giỏi nhất', 'Chủ đề bất kỳ'], 0, 'Học để tiến bộ.'),
    ],
  },
  22: {
    minutes: '25–35 phút',
    steps: ['Nhận ra 5 dấu hiệu lừa đảo.', 'Kiểm tra tên miền trước khi đăng nhập.', 'Bật xác thực 2 lớp, mật khẩu riêng.', 'Biết dùng Lockdown Mode và xem phiên đăng nhập.'],
    guided: {
      outcome: 'Nhận ra tin nhắn lừa đảo liên quan đến ChatGPT và tự bảo vệ tài khoản AI của em.',
      analogy: 'Kẻ lừa đảo giống người mặc đồng phục giả: trông giống nhân viên thật. Phải xem thẻ tên (tên miền) chứ không nhìn đồng phục (logo).',
      walkthrough: [
        {title: 'Tin nhắn “ChatGPT Plus miễn phí”', text: ['5 dấu hiệu: hứa miễn phí, giục gấp, link lạ, đòi đăng nhập qua link, lỗi chính tả.'], code: '“🎁 ChatGPT Plus MIỄN PHÍ 1 năm! Chỉ hôm nay!\nĐăng nhập tại: chatgpt-free-plus.xyz/login”\n→ Tên miền thật là chatgpt.com, không phải chatgpt-free-plus.xyz', terms: {'Tên miền': 'địa chỉ trang web, ví dụ chatgpt.com'}},
        {title: 'Bảo vệ tài khoản', text: ['Mật khẩu mạnh, khác nhau cho từng tài khoản. Bật xác thực 2 lớp. Không cài tiện ích AI không rõ nguồn. Xem và đăng xuất các phiên đăng nhập lạ.']},
        {title: 'Lockdown Mode', text: ['Bật trong Cài đặt › Bảo mật: hạn chế duyệt web, deep research, agent, tải tệp, để giảm rủi ro rò dữ liệu. Có cho mọi người dùng đã đăng nhập.'], tip: 'Trang có logo giống thật không có nghĩa là trang thật; phải kiểm tra tên miền.'},
      ],
      lab: {type: 'sort', intro: 'Tin nhắn nào có dấu hiệu lừa đảo?', groups: ['Dấu hiệu lừa đảo', 'Có vẻ an toàn'],
        items: [
          {text: '“ChatGPT Plus miễn phí, đăng nhập tại chatgpt-free-plus.xyz”.', group: 'Dấu hiệu lừa đảo', why: 'Tên miền giả.'},
          {text: 'Tự gõ chatgpt.com vào trình duyệt để đăng nhập.', group: 'Có vẻ an toàn', why: 'Tên miền thật, tự gõ.'},
          {text: '“Tài khoản sẽ bị khóa sau 1 giờ, gửi mã OTP ngay!”', group: 'Dấu hiệu lừa đảo', why: 'Giục gấp, đòi OTP.'},
          {text: 'Cài tiện ích “AI làm bài siêu tốc” không rõ nhà phát triển.', group: 'Dấu hiệu lừa đảo', why: 'Nguồn không rõ.'},
          {text: 'Thông báo đăng nhập mới mà em vừa đăng nhập thật.', group: 'Có vẻ an toàn', why: 'Đúng là em.'},
        ]},
    },
    quiz: [
      q('Tên miền thật của ChatGPT là?', ['chatgpt.com', 'chatgpt-free-plus.xyz', 'chat-gpt.vip'], 0, 'Kiểm tra tên miền, không nhìn logo.'),
      q('Lockdown Mode trong ChatGPT làm gì?', ['Hạn chế duyệt web, agent, tải tệp để giảm rủi ro', 'Khóa máy tính', 'Xóa tài khoản'], 0, 'Giảm rủi ro rò dữ liệu.'),
      q('Tin nhắn giục gấp, đòi mã OTP là dấu hiệu gì?', ['Lừa đảo', 'Bảo mật tốt', 'Khuyến mãi thật'], 0, 'Không bao giờ gửi OTP.'),
    ],
  },
  23: {
    minutes: '25–35 phút',
    steps: ['Tìm từng tài liệu tham khảo AI đưa ra.', 'Ghi tồn tại, không tồn tại, hay sai thông tin.', 'Thay tài liệu sai bằng nguồn thật.', 'Dùng deep research có trích dẫn nhưng vẫn mở ra đọc.'],
    guided: {
      outcome: 'Kiểm tra trích dẫn ChatGPT đưa ra có thật không, và thay tài liệu bịa bằng nguồn thật em đã đọc.',
      analogy: 'Trích dẫn AI bịa giống địa chỉ nhà được ghi rất cụ thể (số nhà, tên đường, phường) nhưng đến nơi thì không có ngôi nhà nào. Ghi cụ thể không có nghĩa là có thật.',
      walkthrough: [
        {title: 'AI có thể bịa trích dẫn', text: ['ChatGPT có thể tạo tài liệu tham khảo trông như thật: tên tác giả, tên bài, năm, tạp chí… nhưng không tồn tại.']},
        {title: 'Kiểm tra từng tài liệu', text: ['Tìm đúng tên bài trên Google Scholar, thư viện, trang nhà xuất bản.'], code: 'Tài liệu 1: Nguyễn A (2019), “Rác thải nhựa…”, Tạp chí Môi trường → TỒN TẠI ✓\nTài liệu 2: Trần B (2021), “…” → KHÔNG TÌM THẤY ✗\nTài liệu 3: Lê C (2018) → có thật nhưng SAI NĂM (2016) ✗\nTài liệu 4: UNEP (2023) → TỒN TẠI ✓'},
        {title: 'Deep research', text: ['Gõ /Deepresearch: tạo báo cáo có trích dẫn, có thể ưu tiên một số trang web làm nguồn, dừng giữa chừng để chỉnh hướng. Trích dẫn vẫn phải mở ra đọc.'], tip: 'Trích dẫn có đủ tác giả, năm và tên tạp chí vẫn có thể là bịa.'},
      ],
      lab: {type: 'sort', intro: 'Sau khi tìm kiếm, mỗi tài liệu ChatGPT đưa ra nên xử lý thế nào?', groups: ['Dùng được', 'Bỏ hoặc sửa'],
        items: [
          {text: 'Tìm thấy đúng bài, đúng tác giả, đúng năm, em đã đọc.', group: 'Dùng được', why: 'Đã kiểm chứng và đọc.'},
          {text: 'Không tìm thấy bài nào có tên đó.', group: 'Bỏ hoặc sửa', why: 'Có thể bị bịa.'},
          {text: 'Bài có thật nhưng sai năm xuất bản.', group: 'Bỏ hoặc sửa', why: 'Sửa đúng thông tin.'},
          {text: 'Báo cáo UNEP có thật, nội dung khớp câu trích.', group: 'Dùng được', why: 'Nguồn thật, nội dung khớp.'},
          {text: 'Bài có thật nhưng không hề nói điều ChatGPT trích.', group: 'Bỏ hoặc sửa', why: 'Trích sai ý.'},
        ]},
    },
    quiz: [
      q('Trích dẫn có đủ tác giả, năm, tạp chí thì?', ['Vẫn có thể là bịa, phải tìm kiểm tra', 'Chắc chắn có thật', 'Không cần đọc'], 0, 'Cụ thể không có nghĩa là thật.'),
      q('Kiểm tra một bài báo khoa học có thật không, dùng?', ['Google Scholar, thư viện, trang nhà xuất bản', 'Hỏi lại ChatGPT', 'Đoán'], 0, 'Tìm ở nguồn độc lập.'),
      q('Bài có thật nhưng không nói điều ChatGPT trích thì?', ['Bỏ hoặc sửa câu trích', 'Giữ nguyên', 'Đổi tên bài'], 0, 'Trích sai ý.'),
    ],
  },
  24: {
    minutes: '25–35 phút',
    steps: ['Biết ai được dùng ChatGPT và chế độ teen.', 'Biết các tính năng học tập và bảo vệ của chế độ teen.', 'Cùng phụ huynh chọn cài đặt.', 'Viết 3 quy tắc dùng AI ở nhà.'],
    guided: {
      outcome: 'Hiểu ChatGPT for Teens bảo vệ em thế nào, cùng phụ huynh chọn cài đặt phù hợp và đặt quy tắc dùng AI ở nhà.',
      analogy: 'Chế độ teen giống làn đường dành cho xe đạp: vẫn đi đến mọi nơi, nhưng có rào chắn an toàn hơn. Phụ huynh giống người đặt biển báo giờ giấc, chứ không ngồi đọc nhật ký của em.',
      walkthrough: [
        {title: 'Ai được dùng ChatGPT?', text: ['Người dùng phải từ 13 tuổi. Người 13–17 tuổi (tự khai hoặc được hệ thống ước đoán) tự động dùng ChatGPT for Teens, ra mắt 18/8/2026. Nếu chưa chắc tuổi, hệ thống chọn chế độ an toàn hơn.'], terms: {'ChatGPT for Teens': 'phiên bản ChatGPT dành cho người 13–17 tuổi, có thêm bảo vệ'}},
        {title: 'Chế độ teen có gì?', text: ['Học tập: chế độ học (Study), nhắc khi em có vẻ muốn làm tắt bài tập, bài kiểm tra và hình minh họa học tập, giờ học (Study Hours) tự bật chế độ học. Bảo vệ: hạn chế nội dung không hợp lứa tuổi, nhắc nghỉ, nhắc không gửi ảnh riêng tư; ChatGPT không nói như người yêu hay khuyến khích phụ thuộc cảm xúc.'], chat: [{who: 'you', text: 'Giải hộ em hết bài tập Toán này để nộp.'}, {who: C, text: 'Mình thấy đây là bài tập về nhà. Mình cùng làm bằng chế độ học nhé: em thử bước đầu tiên trước?'}]},
        {title: 'Phụ huynh đồng hành', text: ['Phụ huynh gửi lời mời qua email để liên kết tài khoản. Có thể: đặt giờ yên tĩnh, giờ học, tắt giọng nói, bộ nhớ, tạo ảnh, không cho dùng dữ liệu huấn luyện; nhận thông báo an toàn trong một số tình huống rủi ro cao. Phụ huynh không đọc được nội dung trò chuyện.'], tip: 'Có chế độ teen không có nghĩa mọi câu trả lời đều phù hợp; ước đoán tuổi có thể sai, lớp bảo vệ không chặn được hết.'},
      ],
      lab: {type: 'sort', intro: 'Điều nào ĐÚNG về ChatGPT for Teens và chế độ phụ huynh, điều nào SAI?', groups: ['Đúng', 'Sai'],
        items: [
          {text: 'Học sinh 11 tuổi được tự lập tài khoản ChatGPT.', group: 'Sai', why: 'Phải từ 13 tuổi.'},
          {text: 'Người 13–17 tuổi tự động dùng chế độ teen.', group: 'Đúng', why: 'Theo tuổi tự khai hoặc ước đoán.'},
          {text: 'Phụ huynh liên kết tài khoản thì đọc được mọi đoạn chat của con.', group: 'Sai', why: 'Phụ huynh không đọc được nội dung trò chuyện.'},
          {text: 'Phụ huynh có thể đặt giờ yên tĩnh không dùng ChatGPT.', group: 'Đúng', why: 'Quiet Hours.'},
          {text: 'Có chế độ teen thì mọi câu trả lời chắc chắn phù hợp.', group: 'Sai', why: 'Bảo vệ không chặn được hết.'},
          {text: 'Giờ học (Study Hours) tự bật chế độ học vào giờ đã chọn.', group: 'Đúng', why: 'Giúp tạo thói quen học.'},
        ]},
    },
    quiz: [
      q('Người dùng ChatGPT tối thiểu bao nhiêu tuổi?', ['13 tuổi', '10 tuổi', '18 tuổi'], 0, '13–17 tuổi dùng chế độ teen.'),
      q('Phụ huynh liên kết tài khoản có đọc được đoạn chat của con không?', ['Không', 'Có, đọc hết', 'Chỉ đọc ban đêm'], 0, 'Chỉ quản lý cài đặt, nhận thông báo an toàn.'),
      q('Khi em có vẻ muốn làm tắt bài tập, chế độ teen sẽ?', ['Nhắc và gợi ý chế độ học từng bước', 'Làm hộ ngay', 'Khóa tài khoản'], 0, 'Nhắc làm bài tập đúng cách.'),
    ],
  },
  25: {
    minutes: '30–40 phút',
    steps: ['Làm sạch dữ liệu: ô trống, dòng trùng, giá trị sai.', 'Tính thống kê mô tả.', 'Chọn biểu đồ phù hợp.', 'Diễn giải thận trọng.'],
    guided: {
      outcome: 'Làm sạch bảng dữ liệu đăng ký CLB với hướng dẫn của ChatGPT, rồi vẽ biểu đồ và diễn giải đúng mức.',
      analogy: 'Phân tích dữ liệu bẩn giống nấu canh với rau chưa nhặt: nồi canh trông đẹp nhưng ăn vẫn sạn. Nhặt rau trước rồi mới nấu.',
      walkthrough: [
        {title: 'Dữ liệu bẩn', text: ['Bảng 60 thành viên CLB: có ô trống khối lớp, tên trùng, “lớp 13” (không tồn tại).'], code: 'Tên       | Khối | Sở thích\nAn        | 8    | Đọc sách\nAn        | 8    | Đọc sách   ← trùng\nBình      |      | Vẽ         ← trống\nChi       | 13   | Bóng đá    ← sai'},
        {title: 'Nhờ hướng dẫn, tự làm', text: ['Nhờ ChatGPT hướng dẫn cách làm sạch trong bảng tính, em tự làm để hiểu.'], chat: [{who: 'you', text: 'Bảng của em có dòng trùng, ô trống và giá trị khối lớp 13. Hướng dẫn em làm sạch trong Google Sheets từng bước, đừng làm hộ.'}, {who: C, text: 'Bước 1: Dữ liệu › Dọn dẹp dữ liệu › Xóa bản sao. Bước 2: lọc cột Khối để tìm ô trống và giá trị ngoài 6–9…'}]},
        {title: 'Biểu đồ và diễn giải', text: ['Biểu đồ cột sở thích theo khối. Diễn giải đúng mức: “Trong 57 bạn đăng ký, khối 8 thích đọc sách nhiều nhất” chứ không “học sinh cả trường thích đọc sách”.'], tip: 'Phân tích dữ liệu bẩn cho kết quả sai, dù biểu đồ trông rất đẹp.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước phân tích bảng đăng ký CLB.', items: ['Xóa các dòng trùng', 'Tìm và xử lý ô trống', 'Sửa hoặc loại giá trị sai (khối 13)', 'Đếm số bạn theo khối và sở thích', 'Vẽ biểu đồ cột phù hợp', 'Viết nhận xét đúng mức dữ liệu'], explain: 'Làm sạch trước, phân tích và diễn giải sau.'},
    },
    quiz: [
      q('Bước đầu tiên khi phân tích dữ liệu là?', ['Làm sạch dữ liệu', 'Vẽ biểu đồ', 'Viết kết luận'], 0, 'Nhặt rau trước khi nấu.'),
      q('Dữ liệu 57 bạn CLB cho phép kết luận về?', ['57 bạn đó, không phải cả trường', 'Cả trường', 'Cả nước'], 0, 'Diễn giải đúng mức.'),
      q('Giá trị “khối 13” trong bảng là?', ['Giá trị sai cần sửa hoặc loại', 'Dữ liệu bình thường', 'Một khối mới'], 0, 'Không tồn tại.'),
    ],
  },
  26: {
    minutes: '25–35 phút',
    steps: ['Viết một bài gốc chính xác.', 'Nhờ chuyển sang kịch bản video, bài đăng ngắn.', 'Kiểm chứng thông tin mỗi bản.', 'Chỉnh cho đúng người xem từng kênh.'],
    guided: {
      outcome: 'Chuyển một nội dung gốc thành nhiều định dạng (video ngắn, bài đăng) với ChatGPT, giữ thông tin đúng và hợp từng kênh.',
      analogy: 'Một câu chuyện kể cho ông bà khác cách kể cho em nhỏ: nội dung giống nhau, nhưng độ dài, cách mở đầu, từ ngữ phải đổi.',
      walkthrough: [
        {title: 'Mỗi định dạng một cách', text: ['Bài viết: đầy đủ. Kịch bản video 45 giây: câu mở gây chú ý trong 3 giây đầu. Bài đăng 80 chữ: một ý chính, một lời kêu gọi.']},
        {title: 'Chuyển định dạng', text: ['Từ bài gốc về phân loại rác, nhờ chuyển.'], chat: [{who: 'you', text: 'Từ bài viết này, viết kịch bản video 45 giây cho học sinh THCS: 3 giây đầu là câu hỏi gây tò mò, có lời thoại và gợi ý cảnh quay.'}, {who: C, text: '[0–3s] “Vỏ hộp sữa bỏ thùng nào?” [3–15s] Cảnh 3 thùng rác màu…'}]},
        {title: 'Ảnh và GIF', text: ['ChatGPT Images tạo và sửa ảnh, tạo ảnh động GIF. Chỉ dùng ảnh người thật khi có đồng ý; ghi chú nội dung do AI tạo.'], tip: 'Đăng y hệt một nội dung lên mọi kênh thường kém hiệu quả.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi đặc điểm hợp với định dạng nào?', groups: ['Kịch bản video ngắn', 'Bài đăng mạng xã hội', 'Bài viết đầy đủ'],
        items: [
          {text: 'Câu hỏi gây tò mò trong 3 giây đầu.', group: 'Kịch bản video ngắn', why: 'Giữ người xem.'},
          {text: 'Khoảng 80 chữ, một lời kêu gọi.', group: 'Bài đăng mạng xã hội', why: 'Ngắn, rõ.'},
          {text: 'Có phần mở bài, thân bài, kết luận và nguồn.', group: 'Bài viết đầy đủ', why: 'Đầy đủ thông tin.'},
          {text: 'Gợi ý cảnh quay kèm lời thoại.', group: 'Kịch bản video ngắn', why: 'Phục vụ quay phim.'},
          {text: 'Một hình ảnh bắt mắt và vài biểu tượng cảm xúc.', group: 'Bài đăng mạng xã hội', why: 'Hợp mạng xã hội.'},
        ]},
    },
    quiz: [
      q('Kịch bản video ngắn cần gì ở đầu?', ['Câu gây chú ý trong 3 giây đầu', 'Danh sách nguồn', 'Mục lục'], 0, 'Giữ người xem.'),
      q('Đăng y hệt một nội dung lên mọi kênh thì?', ['Thường kém hiệu quả', 'Tốt nhất', 'Bị cấm'], 0, 'Mỗi kênh một cách.'),
      q('Dùng ảnh người thật do AI tạo khi nào?', ['Khi có sự đồng ý, ghi chú AI tạo', 'Bất cứ lúc nào', 'Khi ảnh đẹp'], 0, 'Tôn trọng người thật.'),
    ],
  },
  27: {
    minutes: '25–35 phút',
    steps: ['Ghi lỗi cụ thể của kết quả.', 'Đoán nguyên nhân trong câu lệnh.', 'Sửa một chỗ rồi thử lại.', 'Ghi thay đổi nào hiệu quả nhất.'],
    guided: {
      outcome: 'Sửa câu lệnh có chủ đích: mỗi lần đổi một chỗ, thử lại và ghi nhận, để biết thay đổi nào thật sự có tác dụng.',
      analogy: 'Giống chỉnh công thức làm bánh: mỗi lần chỉ đổi một thứ (bớt đường) rồi nếm. Đổi cả đường, bột, lửa cùng lúc thì bánh ngon hơn cũng không biết nhờ cái gì.',
      walkthrough: [
        {title: 'Ghi lỗi cụ thể', text: ['Câu hỏi ôn tập ChatGPT tạo: 1) quá dễ, 2) không có câu vận dụng, 3) đáp án không giải thích.']},
        {title: 'Sửa từng chỗ', text: ['Lần 1: thêm “trình độ lớp 9, 30% câu vận dụng” → bớt dễ. Lần 2: thêm một câu ví dụ mẫu → đúng kiểu hơn. Lần 3: thêm “giải thích đáp án 1 câu” → có giải thích.'], code: 'Lần | Thay đổi                   | Kết quả\n1   | thêm trình độ + 30% vận dụng | bớt dễ ✓\n2   | thêm 1 câu ví dụ mẫu         | đúng kiểu hơn ✓✓\n3   | thêm yêu cầu giải thích       | có giải thích ✓'},
        {title: 'Cá nhân hóa giọng trả lời', text: ['Trong cài đặt Cá nhân hóa, chọn giọng (thân thiện, ngắn gọn, chuyên nghiệp…) và hướng dẫn tùy chỉnh để không phải dặn lại mỗi lần.'], tip: 'Viết lại toàn bộ câu lệnh mỗi lần khiến em không biết thay đổi nào có tác dụng.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước sửa câu lệnh có chủ đích.', items: ['Đọc kết quả, ghi 3 lỗi cụ thể', 'Đoán lỗi do thiếu gì trong câu lệnh', 'Sửa đúng một chỗ trong câu lệnh', 'Chạy lại và so sánh kết quả', 'Ghi thay đổi đó có hiệu quả không', 'Lặp lại với lỗi tiếp theo'], explain: 'Mỗi lần một thay đổi, có ghi nhận.'},
    },
    quiz: [
      q('Sửa câu lệnh có chủ đích là?', ['Mỗi lần đổi một chỗ, thử lại, ghi nhận', 'Viết lại toàn bộ mỗi lần', 'Không sửa'], 0, 'Biết thay đổi nào có tác dụng.'),
      q('Câu hỏi ôn tập quá dễ, nên thêm gì vào câu lệnh?', ['Trình độ và tỉ lệ câu vận dụng', 'Màu chữ', 'Lời chào'], 0, 'Sửa đúng nguyên nhân.'),
      q('Muốn ChatGPT luôn trả lời ngắn gọn, đặt ở đâu?', ['Cài đặt Cá nhân hóa', 'Gõ lại mỗi lần', 'Không đặt được'], 0, 'Giọng và hướng dẫn tùy chỉnh.'),
    ],
  },
  28: {
    minutes: '2–3 tuần',
    steps: ['Khảo sát người dân thật.', 'Dùng ChatGPT phân tích và soạn tài liệu truyền thông.', 'Thử giải pháp 2 tuần.', 'Đo trước và sau, viết báo cáo.'],
    guided: {
      outcome: 'Hoàn thành đồ án giải quyết một vấn đề của khu phố: hiểu người dân thật, dùng ChatGPT hỗ trợ, thử giải pháp và đo kết quả.',
      analogy: 'Giống bác sĩ khám cho cả khu phố: hỏi bệnh từng người trước, rồi mới kê thuốc, và hẹn tái khám để xem thuốc có hiệu quả không.',
      walkthrough: [
        {title: 'Hiểu người dân thật', text: ['Vấn đề: rác bỏ ở điểm tập kết sai giờ. Khảo sát 10 người: vì sao bỏ sai giờ? (đi làm sớm, không biết giờ, xe rác đến muộn…). Xin phép trước khi hỏi, không ghi tên.']},
        {title: 'ChatGPT hỗ trợ', text: ['Đưa kết quả khảo sát (đã bỏ tên), nhờ phân tích và soạn tờ rơi.'], chat: [{who: 'you', text: 'Khảo sát 10 người: 5 người đi làm trước giờ thu rác, 3 không biết giờ thu, 2 thấy xe rác hay đến muộn. Gợi ý 3 giải pháp phù hợp khu phố và soạn tờ rơi ngắn.'}, {who: C, text: 'Giải pháp 1: đặt thùng có nắp giữ rác qua đêm… Tờ rơi: “Rác đúng giờ – phố sạch hơn: thu rác 17h–19h…”'}]},
        {title: 'Thử và đo', text: ['Thử 2 tuần, đếm số túi rác bỏ sai giờ trước và sau. Viết báo cáo, nêu giới hạn.'], tip: 'Giải pháp AI đề xuất nghe hay nhưng có thể không hợp thói quen của người dân địa phương.'},
      ],
      lab: {type: 'order', intro: 'Xếp các giai đoạn đồ án rác bỏ sai giờ ở khu phố.', items: ['Đếm số túi rác bỏ sai giờ trong 1 tuần (trước)', 'Xin phép và khảo sát 10 người, không ghi tên', 'Dùng ChatGPT phân tích lý do và gợi ý giải pháp', 'Chọn giải pháp hợp thói quen khu phố', 'Thử giải pháp trong 2 tuần', 'Đếm lại (sau), viết báo cáo và giới hạn'], explain: 'Đo trước, hiểu người dân, thử, đo sau.'},
    },
    quiz: [
      q('Vì sao phải khảo sát người dân trước khi nhờ ChatGPT gợi ý?', ['ChatGPT không biết thói quen khu phố em', 'Cho đủ thủ tục', 'Không cần'], 0, 'Hiểu người dùng thật.'),
      q('Khi khảo sát, cần tôn trọng điều gì?', ['Xin phép, không ghi tên người trả lời', 'Ghi đầy đủ tên tuổi', 'Chụp ảnh từng người'], 0, 'Quyền riêng tư.'),
      q('Đo kết quả đồ án bằng cách?', ['So số túi rác sai giờ trước và sau', 'Hỏi ChatGPT', 'Đoán'], 0, 'Có số liệu mới chắc.'),
    ],
  },
};
