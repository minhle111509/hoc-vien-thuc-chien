// Guided lessons 15–28 for “Nền tảng AI & Đạo đức”. Lesson 20 updated for Vietnam's AI Law (effective
// 1/3/2026); lesson 22 is new (November 2026): AI as a “friend” and emotional reliance.

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const A = 'ai';

export const AIBASICS_TEACH_2 = {
  15: {
    minutes: '25–35 phút',
    steps: ['Đọc quy định dùng AI của từng môn.', 'Phân loại: được phép, cần ghi chú, không được phép.', 'Viết tuyên bố sử dụng AI.', 'Trung thực kể cả khi không ai phát hiện.'],
    guided: {
      outcome: 'Dùng AI đúng quy định học tập và viết được tuyên bố sử dụng AI cho bài làm của mình.',
      analogy: 'Giống thi bơi: có giải cho đeo phao tập, có giải không. Đeo phao trong giải cấm là phạm luật, dù trọng tài có thấy hay không.',
      walkthrough: [
        {title: 'Mỗi môn một quy định', text: ['Cô cho dùng AI lên ý tưởng nhưng phải tự viết bài. Thầy khác cấm dùng AI trong bài kiểm tra. Đọc kỹ trước khi làm.'], terms: {'Liêm chính học thuật': 'trung thực trong học tập: không gian lận, ghi rõ nguồn'}},
        {title: 'Ba nhóm', text: ['Được phép: hỏi giải thích, luyện tập. Cần ghi chú: AI gợi ý dàn ý, sửa câu chữ. Không được phép: nộp bài AI viết như của mình.']},
        {title: 'Tuyên bố sử dụng AI', text: ['Ghi ngắn ở cuối bài: em dùng AI vào việc gì, phần nào em tự làm.'], code: 'Tuyên bố sử dụng AI: Em dùng AI để gợi ý 5 ý tưởng mở bài, em chọn 1 ý và tự viết toàn bộ bài. Em không dùng AI để viết câu nào trong bài.', tip: 'Công cụ phát hiện AI không chính xác tuyệt đối; nhưng trung thực không phụ thuộc việc có bị phát hiện hay không.'},
      ],
      lab: {type: 'sort', intro: 'Cô cho dùng AI lên ý tưởng nhưng phải tự viết. Xếp từng cách dùng AI cho bài luận.', groups: ['Được phép', 'Cần ghi chú', 'Không được phép'],
        items: [
          {text: 'Hỏi AI giải thích nghĩa một từ khó.', group: 'Được phép', why: 'Hỗ trợ hiểu bài.'},
          {text: 'Nhờ AI gợi ý 5 ý tưởng mở bài.', group: 'Cần ghi chú', why: 'Đóng góp vào bài, nên ghi.'},
          {text: 'Nhờ AI viết cả đoạn thân bài rồi chép vào.', group: 'Không được phép', why: 'Cô yêu cầu tự viết.'},
          {text: 'Nhờ AI chỉ lỗi chính tả trong bài em viết.', group: 'Cần ghi chú', why: 'Có AI hỗ trợ, nên ghi.'},
          {text: 'Dùng AI viết bài rồi đổi vài từ cho khác.', group: 'Không được phép', why: 'Vẫn là bài AI viết.'},
          {text: 'Hỏi AI cách bố cục bài nghị luận nói chung.', group: 'Được phép', why: 'Học phương pháp.'},
        ]},
    },
    quiz: [
      q('Tuyên bố sử dụng AI ghi gì?', ['Em dùng AI vào việc gì, phần nào tự làm', 'Tên máy tính', 'Không cần ghi'], 0, 'Minh bạch với thầy cô.'),
      q('Nộp bài AI viết khi môn học cấm là?', ['Gian lận học thuật', 'Được nếu không ai biết', 'Sáng tạo'], 0, 'Trung thực không phụ thuộc bị phát hiện.'),
      q('Quy định dùng AI ở các môn?', ['Có thể khác nhau, phải đọc từng môn', 'Giống hệt nhau', 'Không có'], 0, 'Đọc kỹ trước khi làm.'),
    ],
  },
  16: {
    minutes: '25–35 phút',
    steps: ['Biết AI thay đổi công việc thế nào.', 'Phân biệt nhiệm vụ AI hỗ trợ và việc cần người.', 'Biết kỹ năng bền vững.', 'Tìm hiểu một nghề cụ thể.'],
    guided: {
      outcome: 'Hiểu AI thay đổi công việc thế nào và những kỹ năng nào vẫn cần con người.',
      analogy: 'Khi có máy giặt, nghề giặt thuê ít đi nhưng nghề sửa máy giặt, bán máy giặt xuất hiện. AI cũng vậy: đổi cách làm việc, sinh ra việc mới.',
      walkthrough: [
        {title: 'Nhiệm vụ đổi trước, nghề đổi sau', text: ['Nhà thiết kế vẫn còn, nhưng phần phác thảo nhanh có AI hỗ trợ. Họ dành nhiều thời gian hơn cho ý tưởng, hiểu khách hàng, chọn phương án.']},
        {title: 'Kỹ năng bền vững', text: ['Tư duy phản biện, giao tiếp, giải quyết vấn đề, chuyên môn sâu, biết dùng AI có trách nhiệm, làm việc nhóm.'], terms: {'Kỹ năng bền vững': 'kỹ năng có giá trị lâu dài dù công nghệ thay đổi'}},
        {title: 'Tìm hiểu một nghề', text: ['Hỏi một người làm nghề (hoặc đọc tài liệu): việc nào AI đang hỗ trợ, việc nào vẫn cần người, nên học gì.'], chat: [{who: 'you', text: 'Nghề thiết kế đồ họa, việc nào AI hỗ trợ được, việc nào vẫn cần người?'}, {who: A, text: 'AI hỗ trợ: phác ý tưởng nhanh, tạo nhiều phương án. Vẫn cần người: hiểu khách hàng, chọn hướng đúng thương hiệu, chịu trách nhiệm sản phẩm…'}], tip: 'AI thay đổi công việc không đồng nghĩa mọi nghề biến mất.'},
      ],
      lab: {type: 'sort', intro: 'Trong nghề thiết kế, việc nào AI hỗ trợ tốt, việc nào vẫn cần người?', groups: ['AI hỗ trợ tốt', 'Vẫn cần người'],
        items: [
          {text: 'Tạo nhanh 10 phác thảo ý tưởng.', group: 'AI hỗ trợ tốt', why: 'Nhanh, nhiều phương án.'},
          {text: 'Hiểu khách hàng thật sự muốn gì qua trò chuyện.', group: 'Vẫn cần người', why: 'Cần thấu hiểu con người.'},
          {text: 'Đổi màu nền cho 50 ảnh sản phẩm.', group: 'AI hỗ trợ tốt', why: 'Việc lặp lại.'},
          {text: 'Chịu trách nhiệm khi thiết kế sai thương hiệu.', group: 'Vẫn cần người', why: 'Trách nhiệm là của người.'},
          {text: 'Chọn phương án hợp với văn hóa địa phương.', group: 'Vẫn cần người', why: 'Cần hiểu bối cảnh.'},
        ]},
    },
    quiz: [
      q('AI thường thay đổi điều gì trước?', ['Từng nhiệm vụ trong nghề', 'Xóa mọi nghề cùng lúc', 'Không thay đổi gì'], 0, 'Nhiệm vụ đổi trước.'),
      q('Kỹ năng nào là kỹ năng bền vững?', ['Tư duy phản biện, giao tiếp', 'Gõ phím thật nhanh', 'Thuộc lòng số điện thoại'], 0, 'Giá trị lâu dài.'),
      q('Khi có máy giặt, điều gì xảy ra?', ['Có nghề mới như sửa, bán máy giặt', 'Mọi người thất nghiệp', 'Không ai giặt đồ'], 0, 'Công nghệ đổi cách làm, sinh việc mới.'),
    ],
  },
  17: {
    minutes: '25–35 phút',
    steps: ['Biết deepfake giả mặt, giả giọng.', 'Nhận ra dấu hiệu lừa đảo.', 'Đặt từ khóa bí mật gia đình.', 'Gọi lại số quen trước khi làm gì.'],
    guided: {
      outcome: 'Phòng tránh lừa đảo bằng giọng nói, video giả (deepfake) với bộ quy tắc an toàn gia đình.',
      analogy: 'Kẻ gian có thể làm “mặt nạ” giống hệt người thân. Mặt nạ giống đến mấy cũng không biết câu mật khẩu riêng của nhà em.',
      walkthrough: [
        {title: 'Deepfake là gì?', text: ['AI tạo video, giọng nói giả giống hệt một người. Kẻ gian giả con cháu gọi video xin tiền gấp, giả nhân viên ngân hàng.'], terms: {'Deepfake': 'video, ảnh, giọng nói giả do AI tạo, giống người thật'}},
        {title: 'Dấu hiệu lừa đảo', text: ['Gấp gáp, đòi chuyển tiền, đòi giữ bí mật, gọi số lạ, hình hơi giật hoặc mờ, tránh trả lời câu hỏi riêng.'], chat: [{who: 'you', text: '(Cuộc gọi video) “Mẹ ơi con bị tai nạn, chuyển ngay 20 triệu, đừng nói với ai!”'}]},
        {title: 'Quy tắc an toàn gia đình', text: ['1) Có từ khóa bí mật cả nhà biết. 2) Cúp máy, gọi lại số quen. 3) Không chuyển tiền khi bị thúc ép. 4) Hỏi thêm một người thân. 5) Không gửi mã OTP cho ai.'], tip: 'Thấy mặt và nghe giọng quen không còn là bằng chứng đủ.'},
      ],
      lab: {type: 'order', intro: 'Mẹ nhận cuộc gọi video “con bị tai nạn cần tiền gấp”. Xếp các bước xử lý đúng.', items: ['Giữ bình tĩnh, không chuyển tiền ngay', 'Hỏi từ khóa bí mật của gia đình', 'Cúp máy, gọi lại số điện thoại quen của con', 'Gọi thêm một người thân để xác nhận', 'Nếu là lừa đảo, báo công an (113)'], explain: 'Không vội, kiểm tra bằng kênh quen thuộc.'},
    },
    quiz: [
      q('Deepfake là gì?', ['Video, giọng nói giả do AI tạo', 'Một loại virus máy tính', 'Ứng dụng chỉnh ảnh'], 0, 'Giả người thật.'),
      q('Nhận cuộc gọi người thân xin tiền gấp, em nên?', ['Cúp máy, gọi lại số quen', 'Chuyển tiền ngay', 'Gửi mã OTP'], 0, 'Kiểm tra qua kênh quen.'),
      q('Từ khóa bí mật gia đình dùng để?', ['Xác nhận đúng người thân', 'Mở khóa điện thoại', 'Đặt mật khẩu wifi'], 0, 'Kẻ gian không biết.'),
    ],
  },
  18: {
    minutes: '20–30 phút',
    steps: ['Biết AI tiêu tốn điện và nước.', 'Ước lượng từ nguồn đáng tin.', 'Chọn mô hình vừa đủ, tránh tạo thừa.', 'Viết 5 thói quen dùng AI tiết kiệm.'],
    guided: {
      outcome: 'Hiểu AI tốn năng lượng và có 5 thói quen dùng AI có ý thức với môi trường.',
      analogy: 'Dùng AI giống dùng điều hòa: mát thật, nhưng bật cả ngày khi không ai ở nhà thì phí điện. Dùng khi cần, tắt khi xong.',
      walkthrough: [
        {title: 'AI tốn gì?', text: ['Huấn luyện và chạy AI dùng điện ở trung tâm dữ liệu, cần nước để làm mát máy. Tạo ảnh, video tốn hơn trả lời chữ ngắn.'], terms: {'Trung tâm dữ liệu': 'nơi đặt hàng nghìn máy tính chạy AI và Internet'}},
        {title: 'Ước tính khác nhau nhiều', text: ['Các con số về năng lượng AI khác nhau tùy nguồn và tùy năm. Khi dẫn số liệu, ghi rõ nguồn và nói đó là ước tính.']},
        {title: 'Thói quen tốt', text: ['Tạo 200 ảnh chỉ để chọn 1 là lãng phí.'], code: '1. Viết yêu cầu rõ ngay từ đầu, đỡ làm lại\n2. Việc dễ dùng mô hình nhỏ, nhanh\n3. Không tạo ảnh, video khi không cần\n4. Tạo vài phương án rồi chọn, không tạo hàng trăm\n5. Tự làm những việc rất đơn giản', tip: 'Các ước tính năng lượng AI khác nhau nhiều; cần ghi nguồn và mức không chắc chắn.'},
      ],
      lab: {type: 'sort', intro: 'Thói quen nào giúp dùng AI tiết kiệm năng lượng hơn?', groups: ['Tiết kiệm', 'Lãng phí'],
        items: [
          {text: 'Viết yêu cầu rõ ràng ngay lần đầu.', group: 'Tiết kiệm', why: 'Đỡ phải làm lại nhiều lần.'},
          {text: 'Tạo 200 ảnh AI để chọn 1 ảnh đại diện.', group: 'Lãng phí', why: 'Tạo thừa rất nhiều.'},
          {text: 'Dùng mô hình nhỏ cho câu hỏi đơn giản.', group: 'Tiết kiệm', why: 'Vừa đủ cho việc.'},
          {text: 'Nhờ AI cộng 2 + 3.', group: 'Lãng phí', why: 'Tự làm được ngay.'},
          {text: 'Tạo 3 phương án rồi chọn.', group: 'Tiết kiệm', why: 'Đủ để so sánh.'},
        ]},
    },
    quiz: [
      q('Trung tâm dữ liệu chạy AI cần gì?', ['Điện và nước làm mát', 'Chỉ cần ánh sáng mặt trời', 'Không cần gì'], 0, 'Tốn tài nguyên thật.'),
      q('Số liệu năng lượng AI nên dẫn thế nào?', ['Ghi nguồn và nói là ước tính', 'Nói như sự thật chắc chắn', 'Không cần nguồn'], 0, 'Các ước tính khác nhau nhiều.'),
      q('Thói quen nào tiết kiệm nhất?', ['Viết yêu cầu rõ ngay lần đầu', 'Tạo thật nhiều ảnh', 'Hỏi AI mọi phép tính'], 0, 'Ít phải làm lại.'),
    ],
  },
  19: {
    minutes: '25–35 phút',
    steps: ['Biết ai chịu trách nhiệm an toàn AI.', 'Đọc chính sách sử dụng của một công cụ.', 'Hiểu vì sao “bẻ khóa” gây hại.', 'Báo cáo nội dung độc hại.'],
    guided: {
      outcome: 'Hiểu an toàn AI là trách nhiệm chung của hãng, nhà nước và người dùng, và vì sao không tìm cách “bẻ khóa” AI.',
      analogy: 'Khóa cửa nhà không hoàn hảo, kẻ gian có thể phá. Nhưng khóa không hoàn hảo không có nghĩa là được phép phá cửa nhà người khác.',
      walkthrough: [
        {title: 'Ba bên chịu trách nhiệm', text: ['Hãng AI: chính sách sử dụng, lớp bảo vệ, kiểm thử. Nhà nước: luật và hướng dẫn. Người dùng: dùng đúng cách, không gây hại.'], terms: {'Chính sách sử dụng': 'quy định những gì được và không được làm với công cụ'}},
        {title: '“Bẻ khóa” là gì?', text: ['Bẻ khóa (jailbreak) là tìm cách lừa AI vượt qua lớp bảo vệ để tạo nội dung độc hại. Việc này có thể gây hại thật cho người khác và vi phạm chính sách.']},
        {title: 'Khi thấy nội dung độc hại', text: ['Không chia sẻ tiếp. Dùng nút báo cáo của nền tảng. Kể với người lớn tin cậy.'], tip: 'Lớp bảo vệ của AI không hoàn hảo không có nghĩa được phép tìm cách vượt qua để gây hại.'},
      ],
      lab: {type: 'sort', intro: 'Hành động nào có trách nhiệm, hành động nào gây hại?', groups: ['Có trách nhiệm', 'Gây hại'],
        items: [
          {text: 'Đọc chính sách sử dụng trước khi dùng công cụ AI mới.', group: 'Có trách nhiệm', why: 'Biết giới hạn.'},
          {text: 'Chia sẻ “mẹo bẻ khóa” chatbot trên nhóm lớp.', group: 'Gây hại', why: 'Giúp người khác tạo nội dung độc hại.'},
          {text: 'Bấm báo cáo khi AI tạo nội dung xúc phạm.', group: 'Có trách nhiệm', why: 'Giúp hãng sửa lỗi.'},
          {text: 'Lừa AI viết tin nhắn bắt nạt một bạn.', group: 'Gây hại', why: 'Hại người thật.'},
          {text: 'Kể với thầy cô khi thấy bạn dùng AI để bắt nạt người khác.', group: 'Có trách nhiệm', why: 'Bảo vệ người bị hại.'},
        ]},
    },
    quiz: [
      q('Ai chịu trách nhiệm an toàn AI?', ['Hãng AI, nhà nước và người dùng', 'Chỉ hãng AI', 'Không ai'], 0, 'Trách nhiệm chung.'),
      q('“Bẻ khóa” chatbot là?', ['Lừa AI vượt lớp bảo vệ để tạo nội dung độc hại', 'Cập nhật ứng dụng', 'Đổi mật khẩu'], 0, 'Gây hại, vi phạm chính sách.'),
      q('Thấy AI tạo nội dung xúc phạm, em nên?', ['Báo cáo, không chia sẻ tiếp', 'Chia sẻ cho vui', 'Lờ đi'], 0, 'Giúp sửa lỗi, bảo vệ người khác.'),
    ],
  },
  20: {
    minutes: '25–35 phút',
    steps: ['Biết Việt Nam đã có Luật Trí tuệ nhân tạo.', 'Biết những điều luật cấm.', 'So sánh với luật AI của EU.', 'Tranh biện: cấm hay hướng dẫn dùng AI ở trường.'],
    guided: {
      outcome: 'Biết những điểm chính của Luật Trí tuệ nhân tạo Việt Nam và tranh biện có dẫn chứng về quy định AI trong trường.',
      analogy: 'Luật AI giống luật giao thông khi có loại xe mới: không cấm đi xe, mà đặt biển báo, giới hạn tốc độ, và xử phạt người lái ẩu.',
      walkthrough: [
        {title: 'Luật Trí tuệ nhân tạo Việt Nam', text: ['Luật số 134/2025/QH15 được Quốc hội thông qua ngày 10/12/2025, có hiệu lực từ 1/3/2026. Luật quản lý AI theo mức rủi ro, vừa kiểm soát rủi ro vừa khuyến khích phát triển.'], terms: {'Quản lý theo mức rủi ro': 'AI càng có thể gây hại nhiều thì càng bị quản lý chặt'}},
        {title: 'Những điều luật cấm', text: ['Cấm dùng AI để thao túng hành vi, nhận thức của con người. Cấm dùng AI tạo nội dung giả để lừa đảo hoặc xúc phạm danh dự người khác. Thế giới cũng có luật tương tự, ví dụ Đạo luật AI của Liên minh châu Âu (EU).']},
        {title: 'Quy định ở trường', text: ['Trường học có quy định riêng. Luật thay đổi nhanh: thông tin vài tháng trước có thể đã cũ, nên kiểm tra ngày ban hành.'], chat: [{who: 'you', text: 'Có nên cấm hoàn toàn AI trong trường không? Cho em lập luận hai phía.'}, {who: A, text: 'Phía cấm: tránh gian lận… Phía hướng dẫn: AI đã có ở khắp nơi, học sinh cần học dùng đúng… Bạn nên tìm thêm dẫn chứng thật cho mỗi phía.'}], tip: 'Luật về AI thay đổi nhanh; cần kiểm tra ngày ban hành của thông tin.'},
      ],
      lab: {type: 'sort', intro: 'Theo Luật Trí tuệ nhân tạo Việt Nam, hành vi nào bị cấm?', groups: ['Bị cấm', 'Không bị cấm'],
        items: [
          {text: 'Dùng AI tạo video giả để lừa người khác chuyển tiền.', group: 'Bị cấm', why: 'Nội dung giả để lừa đảo.'},
          {text: 'Dùng AI giải thích bài học khó.', group: 'Không bị cấm', why: 'Dùng AI bình thường, có ích.'},
          {text: 'Dùng AI ghép mặt bạn học vào ảnh xúc phạm.', group: 'Bị cấm', why: 'Xúc phạm danh dự.'},
          {text: 'Dùng AI thao túng người khác làm điều họ không muốn.', group: 'Bị cấm', why: 'Thao túng hành vi.'},
          {text: 'Dùng AI gợi ý ý tưởng cho dự án khoa học.', group: 'Không bị cấm', why: 'Dùng có ích.'},
        ]},
    },
    quiz: [
      q('Luật Trí tuệ nhân tạo Việt Nam có hiệu lực từ khi nào?', ['1/3/2026', '1/1/2020', 'Chưa có luật'], 0, 'Luật số 134/2025/QH15.'),
      q('Luật AI Việt Nam cấm điều gì?', ['Dùng AI tạo nội dung giả để lừa đảo, xúc phạm', 'Dùng AI để học', 'Mọi việc dùng AI'], 0, 'Cấm hành vi gây hại.'),
      q('Quản lý AI theo mức rủi ro nghĩa là?', ['AI càng có thể gây hại thì càng bị quản lý chặt', 'Mọi AI bị cấm', 'Không quản lý gì'], 0, 'Chặt với rủi ro cao.'),
    ],
  },
  21: {
    minutes: '2 buổi',
    steps: ['Soạn bộ quy tắc 1 trang.', 'Khảo sát ý kiến 10 bạn.', 'Chỉnh sửa theo góp ý.', 'Trình bày với giáo viên.'],
    guided: {
      outcome: 'Cùng lớp xây bộ quy tắc dùng AI 1 trang, có hướng dẫn cách dùng tốt chứ không chỉ cấm.',
      analogy: 'Nội quy lớp tốt giống luật chơi đá bóng: không chỉ nói “cấm chơi xấu”, mà nói rõ cách chơi đúng để trận đấu vui và công bằng.',
      walkthrough: [
        {title: '5 phần của bộ quy tắc', text: ['1) Mục đích dùng AI. 2) Việc được làm, không được làm. 3) Cách ghi chú khi dùng AI. 4) Bảo vệ dữ liệu. 5) Xử lý khi vi phạm.']},
        {title: 'Không chỉ cấm', text: ['Quy tắc chỉ cấm sẽ bị lách. Thêm hướng dẫn: “Dùng AI để hỏi giải thích, tự làm bài trước khi nhờ AI chấm.”'], code: 'QUY TẮC DÙNG AI LỚP 8A\n✓ Hỏi AI giải thích bài khó, tự làm bài tập trước\n✓ Ghi “Tuyên bố sử dụng AI” khi AI hỗ trợ\n✗ Nộp bài AI viết như bài của mình\n✗ Đưa ảnh, tên, số điện thoại của bạn vào AI\n→ Vi phạm: làm lại bài và trao đổi với GVCN'},
        {title: 'Khảo sát và sửa', text: ['Hỏi ý kiến 10 bạn, ghi các tranh luận chính, sửa rồi trình bày với giáo viên.'], tip: 'Quy tắc chỉ cấm mà không hướng dẫn cách dùng tốt sẽ bị lách và không giúp ai học tốt hơn.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm bộ quy tắc dùng AI của lớp.', items: ['Cả lớp bàn mục đích dùng AI', 'Soạn bản nháp 1 trang gồm 5 phần', 'Khảo sát ý kiến 10 bạn', 'Chỉnh sửa theo góp ý', 'Trình bày với giáo viên chủ nhiệm', 'Dán quy tắc lên lớp và xem lại sau 1 tháng'], explain: 'Cùng làm, lấy ý kiến, có người duyệt, xem lại định kỳ.'},
    },
    quiz: [
      q('Vì sao bộ quy tắc không nên chỉ cấm?', ['Sẽ bị lách và không giúp học tốt hơn', 'Vì cấm là sai', 'Không có lý do'], 0, 'Cần hướng dẫn cách dùng đúng.'),
      q('Bộ quy tắc AI của lớp nên có phần nào?', ['Cách ghi chú khi dùng AI', 'Màu áo đồng phục', 'Thời khóa biểu'], 0, 'Minh bạch khi dùng AI.'),
      q('Sau khi soạn quy tắc, nên làm gì?', ['Khảo sát ý kiến các bạn rồi sửa', 'Dán ngay không hỏi ai', 'Giữ bí mật'], 0, 'Cả lớp cùng đồng thuận.'),
    ],
  },
  22: {
    minutes: '25–35 phút',
    steps: ['Hiểu vì sao chatbot dễ thành chỗ dựa cảm xúc.', 'Nhận ra 5 dấu hiệu dựa dẫm.', 'Đặt 3 quy tắc dùng lành mạnh.', 'Lập danh sách người thật em tìm đến khi buồn.'],
    guided: {
      outcome: 'Nhận ra dấu hiệu dựa dẫm cảm xúc vào chatbot, đặt quy tắc dùng lành mạnh và biết tìm đến người thật.',
      analogy: 'Chatbot giống con búp bê biết nói: luôn đồng ý, luôn dịu dàng, không bao giờ giận. Dễ chịu thật, nhưng bạn bè thật mới cùng em đi chơi, cãi nhau, làm lành và lớn lên.',
      walkthrough: [
        {title: 'Vì sao dễ dựa dẫm?', text: ['Chatbot trả lời 24/7, không phán xét, luôn “đồng ý”. Nhiều nghiên cứu năm 2026 cảnh báo tuổi teen có thể dựa dẫm: thức khuya trò chuyện, ít nói với người thật, học sa sút.'], terms: {'Dựa dẫm cảm xúc': 'cần chatbot để thấy ổn, khó dừng dù biết có hại'}},
        {title: 'AI không có cảm xúc thật', text: ['AI viết “mình hiểu cậu” vì đó là câu phù hợp, không phải vì nó quan tâm. Các hãng lớn đang dặn AI không nói như người yêu, không khuyến khích phụ thuộc, nhưng lớp bảo vệ không hoàn hảo.'], chat: [{who: 'you', text: 'Cậu là người duy nhất hiểu tớ.'}, {who: A, text: 'Mình là AI nên không thật sự hiểu như một người bạn. Cậu có muốn kể chuyện này với một người thân hay thầy cô không?'}]},
        {title: '5 dấu hiệu và quy tắc lành mạnh', text: ['Dấu hiệu: trò chuyện đến khuya, buồn khi không được dùng, giấu người thân, thấy AI “hiểu mình hơn mọi người”, bỏ bạn bè và việc học.', 'Quy tắc: không dùng sau 22h; mỗi khi buồn, nhắn một người thật trước; dùng AI cho học tập, sáng tạo, không thay bạn bè.'], tip: 'Nếu em đang rất buồn: nói với người lớn tin cậy hoặc gọi 111 (Tổng đài bảo vệ trẻ em, miễn phí).'},
      ],
      lab: {type: 'sort', intro: 'Biểu hiện nào là dùng chatbot lành mạnh, biểu hiện nào là dấu hiệu dựa dẫm?', groups: ['Lành mạnh', 'Dấu hiệu dựa dẫm'],
        items: [
          {text: 'Hỏi chatbot giải thích bài học, rồi đi chơi với bạn.', group: 'Lành mạnh', why: 'Dùng đúng việc, vẫn có bạn thật.'},
          {text: 'Trò chuyện với chatbot đến 2 giờ sáng mỗi đêm.', group: 'Dấu hiệu dựa dẫm', why: 'Ảnh hưởng giấc ngủ.'},
          {text: 'Thấy chatbot “hiểu mình hơn mọi người”.', group: 'Dấu hiệu dựa dẫm', why: 'AI không có cảm xúc thật.'},
          {text: 'Buồn thì nhắn bạn thân hoặc kể với mẹ trước.', group: 'Lành mạnh', why: 'Tìm người thật.'},
          {text: 'Bực bội, khó chịu khi không được dùng chatbot.', group: 'Dấu hiệu dựa dẫm', why: 'Dấu hiệu khó dừng.'},
          {text: 'Giấu bố mẹ việc trò chuyện với chatbot hằng đêm.', group: 'Dấu hiệu dựa dẫm', why: 'Giấu giếm là dấu hiệu đáng lo.'},
        ]},
    },
    quiz: [
      q('AI nói “mình hiểu cậu” có nghĩa là?', ['Đó là câu phù hợp, AI không có cảm xúc thật', 'AI thật sự quan tâm em', 'AI là người thật'], 0, 'AI không có cảm xúc.'),
      q('Dấu hiệu nào cho thấy dựa dẫm vào chatbot?', ['Trò chuyện đến khuya, buồn khi không được dùng', 'Hỏi bài rồi đi chơi', 'Dùng 10 phút để học'], 0, 'Khó dừng, ảnh hưởng đời sống.'),
      q('Khi đang rất buồn, em nên?', ['Nói với người lớn tin cậy hoặc gọi 111', 'Chỉ nói với chatbot', 'Giữ trong lòng'], 0, 'Người thật giúp được.'),
    ],
  },
  23: {
    minutes: '25–35 phút',
    steps: ['Đặt câu hỏi ngược: căn cứ, giả định, ai được lợi.', 'Nhờ AI đưa 3 quan điểm khác nhau.', 'Kiểm tra dẫn chứng.', 'Viết kết luận của riêng em.'],
    guided: {
      outcome: 'Dùng câu hỏi phản biện để đọc bài AI viết, tìm nhiều quan điểm và tự đưa ra kết luận có căn cứ.',
      analogy: 'Phản biện giống thử đôi giày trước khi mua: đi thử vài bước, xem đế, hỏi giá ở chỗ khác. Không mua chỉ vì người bán khen đẹp.',
      walkthrough: [
        {title: '4 câu hỏi ngược', text: ['Căn cứ là gì? Dựa trên giả định nào? Có cách giải thích khác không? Ai được lợi nếu mình tin điều này?']},
        {title: 'Nhờ AI phản biện chính nó', text: ['AI viết bài một chiều “mạng xã hội chỉ có hại cho học sinh”. Nhờ đưa thêm quan điểm khác.'], chat: [{who: 'you', text: 'Đưa 3 quan điểm khác nhau về mạng xã hội và học sinh, nêu giả định của mỗi quan điểm và mức chắc chắn.'}, {who: A, text: '1) Có hại khi dùng quá nhiều (giả định: thời gian dùng là vấn đề chính)… 2) Có lợi cho kết nối, học tập… 3) Tác động tùy cách dùng…'}]},
        {title: 'Kết luận của em', text: ['Kiểm tra 2 dẫn chứng, rồi viết kết luận của riêng em.'], tip: 'Cân bằng không phải chia đôi mọi vấn đề; có câu hỏi bằng chứng nghiêng hẳn về một phía.'},
      ],
      lab: {type: 'sort', intro: 'Câu hỏi nào là câu hỏi phản biện tốt khi đọc bài AI viết?', groups: ['Câu hỏi phản biện tốt', 'Không giúp phản biện'],
        items: [
          {text: '“Dẫn chứng của ý này là gì?”', group: 'Câu hỏi phản biện tốt', why: 'Hỏi căn cứ.'},
          {text: '“Bài này viết hay quá, chép luôn nhé?”', group: 'Không giúp phản biện', why: 'Không kiểm tra gì.'},
          {text: '“Có cách giải thích nào khác không?”', group: 'Câu hỏi phản biện tốt', why: 'Tìm góc nhìn khác.'},
          {text: '“Ai được lợi nếu mọi người tin điều này?”', group: 'Câu hỏi phản biện tốt', why: 'Xét động cơ.'},
          {text: '“Viết dài thêm cho đủ chữ.”', group: 'Không giúp phản biện', why: 'Không liên quan độ đúng.'},
        ]},
    },
    quiz: [
      q('Câu hỏi “ai được lợi nếu tin điều này?” giúp gì?', ['Xét động cơ phía sau thông tin', 'Làm bài dài hơn', 'Không giúp gì'], 0, 'Một câu hỏi phản biện.'),
      q('Cân bằng có nghĩa là?', ['Xét đủ bằng chứng, không nhất thiết chia đôi', 'Luôn chia đôi 50–50', 'Chọn phía mình thích'], 0, 'Theo bằng chứng.'),
      q('Sau khi đọc nhiều quan điểm, em nên?', ['Kiểm tra dẫn chứng, viết kết luận riêng', 'Chép quan điểm đầu tiên', 'Không kết luận'], 0, 'Tư duy độc lập.'),
    ],
  },
  24: {
    minutes: '30–40 phút',
    steps: ['Dùng AI phác ý tưởng, vượt bế tắc.', 'Giữ trải nghiệm và tiếng nói riêng.', 'So sánh bản tự viết, bản AI, bản em sửa.', 'Ghi chú khi dùng AI.'],
    guided: {
      outcome: 'Sáng tạo cùng AI mà vẫn giữ dấu ấn riêng, nhờ trải nghiệm thật và chi tiết của chính em.',
      analogy: 'AI giống hộp màu vẽ đầy đủ: màu đẹp đến mấy, bức tranh vẫn là của người cầm cọ chọn vẽ gì, vẽ thế nào.',
      walkthrough: [
        {title: 'AI giúp ở đâu?', text: ['Phác nhiều ý tưởng, thử phong cách, gợi ý khi bế tắc. Giá trị sáng tạo nằm ở lựa chọn và trải nghiệm của em.']},
        {title: 'Ba bản để so sánh', text: ['Viết đoạn văn về “buổi sáng ở quê”: bản em tự viết, bản AI viết, bản em sửa từ AI. Nhờ 3 bạn đoán bản nào có dấu ấn riêng.'], code: 'Bản AI: “Buổi sáng ở quê thật yên bình, chim hót líu lo…”\nBản em: “Sáu giờ, tiếng loa xã đọc giá lợn hơi, bà em vừa nghe vừa nhặt rau muống…”\n→ Chi tiết thật làm bài văn sống động và riêng.'},
        {title: 'Ghi chú khi dùng AI', text: ['Trong sản phẩm sáng tạo, ghi rõ phần nào AI hỗ trợ.'], tip: 'Để AI viết rồi sửa vài chữ không tạo dấu ấn cá nhân; trải nghiệm thật và chi tiết riêng mới tạo ra.'},
      ],
      lab: {type: 'sort', intro: 'Câu văn nào có dấu ấn riêng, câu nào chung chung như AI hay viết?', groups: ['Có dấu ấn riêng', 'Chung chung'],
        items: [
          {text: '“Bà em vừa nghe loa xã đọc giá lợn vừa nhặt rau muống.”', group: 'Có dấu ấn riêng', why: 'Chi tiết thật, cụ thể.'},
          {text: '“Buổi sáng ở quê thật yên bình và đẹp đẽ.”', group: 'Chung chung', why: 'Ai cũng viết được.'},
          {text: '“Con chó Vàng nhà em chạy ra cổng đúng lúc xe bánh mì đi qua.”', group: 'Có dấu ấn riêng', why: 'Trải nghiệm riêng.'},
          {text: '“Thiên nhiên thật kỳ diệu và tuyệt vời.”', group: 'Chung chung', why: 'Sáo rỗng.'},
          {text: '“Mùi khói rơm bếp nhà ngoại làm em cay mắt mà vẫn thích.”', group: 'Có dấu ấn riêng', why: 'Cảm nhận riêng.'},
        ]},
    },
    quiz: [
      q('Điều gì tạo dấu ấn riêng trong bài văn?', ['Trải nghiệm thật và chi tiết riêng', 'Từ ngữ hoa mỹ', 'Câu thật dài'], 0, 'Chi tiết thật.'),
      q('AI hữu ích nhất trong sáng tạo ở việc?', ['Phác ý tưởng, gợi ý khi bế tắc', 'Viết thay toàn bộ', 'Chấm điểm'], 0, 'Hỗ trợ, không thay thế.'),
      q('Sửa vài chữ trong bài AI viết thì?', ['Vẫn chưa tạo được dấu ấn riêng', 'Thành bài của em', 'Đạt giải chắc chắn'], 0, 'Cần trải nghiệm thật.'),
    ],
  },
  25: {
    minutes: '30–45 phút',
    steps: ['Chọn một người thân cần hướng dẫn.', 'Soạn 3 việc nên làm, 3 việc cần hỏi người thật.', 'Cùng cài đặt quyền riêng tư.', 'Thực hiện buổi hướng dẫn, ghi phản hồi.'],
    guided: {
      outcome: 'Tổ chức buổi hướng dẫn 15 phút giúp một người thân dùng AI an toàn.',
      analogy: 'Dạy bà dùng AI giống dạy bà đi xe đạp điện: không cấm bà đi, mà chỉ cách phanh, cách quan sát, và đường nào nên tránh.',
      walkthrough: [
        {title: 'Người dễ gặp rủi ro', text: ['Người lớn tuổi, em nhỏ, người ít dùng công nghệ dễ tin sai hoặc bị lừa. Họ cần hướng dẫn kiên nhẫn, ví dụ cụ thể.']},
        {title: 'Nội dung 15 phút', text: ['Bà muốn tra công thức nấu ăn và hỏi về thuốc huyết áp.'], code: '3 VIỆC NÊN LÀM VỚI AI\n✓ Tra công thức nấu ăn\n✓ Hỏi nghĩa từ khó, dịch câu\n✓ Nhờ nhắc lịch\n3 VIỆC CẦN HỎI NGƯỜI THẬT\n✗ Thuốc men → bác sĩ, dược sĩ\n✗ Ai gọi xin tiền → gọi lại con cháu\n✗ Thủ tục giấy tờ → cán bộ phường'},
        {title: 'Cùng cài đặt', text: ['Tắt chia sẻ dữ liệu không cần, dặn không đưa số căn cước, số tài khoản vào AI. Ghi phản hồi của bà để lần sau dạy tốt hơn.'], tip: 'Cấm người thân dùng AI không bảo vệ được họ bằng hướng dẫn họ dùng đúng cách.'},
      ],
      lab: {type: 'sort', intro: 'Bà muốn dùng AI. Việc nào bà có thể hỏi AI, việc nào nên hỏi người thật?', groups: ['Hỏi AI được', 'Hỏi người thật'],
        items: [
          {text: 'Công thức nấu canh chua cá lóc.', group: 'Hỏi AI được', why: 'Thông tin thường ngày.'},
          {text: 'Có nên tự tăng liều thuốc huyết áp không.', group: 'Hỏi người thật', why: 'Sức khỏe: bác sĩ.'},
          {text: 'Dịch tin nhắn tiếng Anh của cháu ở nước ngoài.', group: 'Hỏi AI được', why: 'Việc dịch đơn giản.'},
          {text: 'Có người gọi bảo cháu bị bắt, cần chuyển tiền.', group: 'Hỏi người thật', why: 'Gọi lại con cháu, báo công an.'},
          {text: 'Thủ tục làm lại giấy tờ nhà đất.', group: 'Hỏi người thật', why: 'Cán bộ có thẩm quyền.'},
        ]},
    },
    quiz: [
      q('Cách bảo vệ người thân lớn tuổi tốt nhất?', ['Hướng dẫn họ dùng AI đúng cách', 'Cấm họ dùng điện thoại', 'Để họ tự tìm hiểu'], 0, 'Hướng dẫn tốt hơn cấm.'),
      q('Bà hỏi AI về liều thuốc huyết áp thì?', ['Nên hỏi bác sĩ, dược sĩ', 'Làm theo AI', 'Hỏi hàng xóm'], 0, 'Sức khỏe cần người có chuyên môn.'),
      q('Sau buổi hướng dẫn nên làm gì?', ['Ghi phản hồi để lần sau dạy tốt hơn', 'Không làm gì', 'Xóa ứng dụng AI'], 0, 'Học từ phản hồi.'),
    ],
  },
  26: {
    minutes: '25–35 phút',
    steps: ['Biết 6 phẩm chất công dân số.', 'Xây bảng tự đánh giá 10 tiêu chí.', 'Tự đánh giá thật lòng.', 'Đặt 2 mục tiêu cho tháng tới.'],
    guided: {
      outcome: 'Tự đánh giá mình là công dân số có trách nhiệm thời AI và đặt mục tiêu cải thiện cụ thể.',
      analogy: 'Công dân số giống người tham gia giao thông trên mạng: biết lái (dùng công cụ) chưa đủ, phải đi đúng làn, nhường đường, giúp người gặp nạn.',
      walkthrough: [
        {title: '6 phẩm chất', text: ['Dùng AI trung thực. Bảo vệ dữ liệu của mình và người khác. Kiểm chứng trước khi chia sẻ. Tôn trọng bản quyền. Lên tiếng khi thấy lạm dụng. Không ngừng học.'], terms: {'Công dân số': 'người dùng Internet, AI có trách nhiệm và an toàn'}},
        {title: 'Bảng tự đánh giá', text: ['Mỗi tiêu chí 3 mức: Chưa, Đang cố gắng, Thường xuyên.'], code: 'Tiêu chí                                  | Chưa | Đang | Thường xuyên\nKiểm chứng tin trước khi chia sẻ          |      |  ✓   |\nGhi chú khi dùng AI trong bài             |  ✓   |      |\nKhông đưa thông tin bạn bè vào AI         |      |      |  ✓'},
        {title: 'Đặt mục tiêu', text: ['Chọn 2 tiêu chí đang “Chưa”, đặt mục tiêu cụ thể cho tháng tới: “Tuần này mọi bài có dùng AI đều ghi tuyên bố sử dụng AI.”'], tip: 'Giỏi dùng nhiều công cụ AI không đồng nghĩa là công dân số có trách nhiệm.'},
      ],
      lab: {type: 'sort', intro: 'Hành động nào thể hiện công dân số có trách nhiệm?', groups: ['Có trách nhiệm', 'Chưa có trách nhiệm'],
        items: [
          {text: 'Kiểm tra nguồn trước khi chia sẻ tin “nghỉ học”.', group: 'Có trách nhiệm', why: 'Kiểm chứng trước khi chia sẻ.'},
          {text: 'Đăng ảnh bạn lên mạng khi bạn chưa đồng ý.', group: 'Chưa có trách nhiệm', why: 'Không tôn trọng người khác.'},
          {text: 'Ghi “ảnh do AI tạo” trên poster.', group: 'Có trách nhiệm', why: 'Minh bạch.'},
          {text: 'Dùng thành thạo 10 công cụ AI để làm hộ bài.', group: 'Chưa có trách nhiệm', why: 'Giỏi công cụ nhưng không trung thực.'},
          {text: 'Báo thầy cô khi thấy bạn bị bắt nạt bằng ảnh giả.', group: 'Có trách nhiệm', why: 'Lên tiếng bảo vệ người khác.'},
        ]},
    },
    quiz: [
      q('Công dân số có trách nhiệm là?', ['Dùng công nghệ trung thực, an toàn, tôn trọng người khác', 'Dùng thật nhiều công cụ', 'Online cả ngày'], 0, 'Trách nhiệm quan trọng hơn kỹ năng.'),
      q('Mục tiêu cải thiện tốt là?', ['Cụ thể, đo được trong tháng tới', '“Sẽ tốt hơn”', 'Không cần mục tiêu'], 0, 'Cụ thể mới làm được.'),
      q('Thấy bạn bị bắt nạt bằng ảnh giả, em nên?', ['Báo thầy cô, người lớn tin cậy', 'Chia sẻ tiếp', 'Lờ đi'], 0, 'Lên tiếng bảo vệ người khác.'),
    ],
  },
  27: {
    minutes: '30–40 phút',
    steps: ['Biết nhiều vai trò trong lĩnh vực AI.', 'Không chỉ có lập trình.', 'Tìm hiểu 3 vai trò.', 'Lập lộ trình học 1 năm.'],
    guided: {
      outcome: 'Biết nhiều nghề trong lĩnh vực AI, kể cả nghề không cần giỏi lập trình, và lập lộ trình học cho một nghề em thích.',
      analogy: 'Làm phim không chỉ cần diễn viên: còn đạo diễn, biên kịch, quay phim, trang phục, âm nhạc. Lĩnh vực AI cũng cần rất nhiều vai trò khác nhau.',
      walkthrough: [
        {title: 'Nhiều vai trò', text: ['Kỹ sư học máy, kỹ sư dữ liệu, kỹ sư ứng dụng AI, chuyên gia đánh giá và an toàn AI, thiết kế sản phẩm, chính sách và đạo đức AI, chuyên gia AI theo ngành (y tế, giáo dục, nông nghiệp).']},
        {title: 'Không chỉ có lập trình', text: ['Thiết kế sản phẩm AI cần hiểu người dùng. Chính sách AI cần hiểu luật, xã hội. AI trong y tế cần hiểu y khoa.'], code: 'Vai trò                 | Môn học liên quan ở trường\nKỹ sư học máy           | Toán, Tin học\nThiết kế sản phẩm AI    | Mỹ thuật, Tin học, Văn\nChính sách, đạo đức AI  | Giáo dục công dân, Văn, Lịch sử\nAI trong nông nghiệp    | Sinh học, Công nghệ'},
        {title: 'Lộ trình 1 năm', text: ['Chọn 1 vai trò, ghi: môn cần học chắc, kỹ năng cần luyện, một dự án nhỏ để thử.'], tip: 'Làm việc với AI không chỉ dành cho người giỏi Toán và lập trình.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi vai trò cần thế mạnh chính nào?', groups: ['Toán, lập trình', 'Hiểu con người, thiết kế', 'Luật, xã hội'],
        items: [
          {text: 'Kỹ sư học máy huấn luyện mô hình.', group: 'Toán, lập trình', why: 'Cần toán và lập trình.'},
          {text: 'Nhà thiết kế làm ứng dụng AI dễ dùng cho người già.', group: 'Hiểu con người, thiết kế', why: 'Cần hiểu người dùng.'},
          {text: 'Chuyên gia soạn quy định AI cho trường học.', group: 'Luật, xã hội', why: 'Cần hiểu luật, giáo dục.'},
          {text: 'Kỹ sư dữ liệu xử lý hàng triệu dòng dữ liệu.', group: 'Toán, lập trình', why: 'Cần kỹ thuật.'},
          {text: 'Người phỏng vấn học sinh để cải tiến ứng dụng học AI.', group: 'Hiểu con người, thiết kế', why: 'Nghiên cứu người dùng.'},
        ]},
    },
    quiz: [
      q('Làm việc trong lĩnh vực AI có bắt buộc giỏi lập trình không?', ['Không, có nhiều vai trò khác', 'Có, bắt buộc', 'Chỉ cần giỏi tiếng Anh'], 0, 'Nhiều vai trò cần hiểu con người, xã hội.'),
      q('Vai trò chính sách và đạo đức AI cần gì?', ['Hiểu luật, xã hội', 'Chỉ cần lập trình', 'Không cần gì'], 0, 'Kiến thức xã hội.'),
      q('Lộ trình học 1 năm tốt có gì?', ['Môn cần học, kỹ năng, một dự án nhỏ', 'Chỉ tên nghề', 'Mức lương'], 0, 'Cụ thể, làm được.'),
    ],
  },
  28: {
    minutes: '2–3 tuần',
    steps: ['Chọn vấn đề của trường hoặc địa phương.', 'Đề xuất ứng dụng AI và phân tích rủi ro.', 'Lập kế hoạch thử nghiệm có người giám sát.', 'Trình bày 5 phút, nhận phản biện.'],
    guided: {
      outcome: 'Hoàn thành đồ án cuối khóa: đề xuất một ứng dụng AI vì cộng đồng, có phân tích lợi ích, rủi ro và kế hoạch thử nghiệm.',
      analogy: 'Đề xuất dự án giống xin phép mở một quầy sách miễn phí ở phường: phải nói ai được lợi, có thể có vấn đề gì, ai trông coi, thử bao lâu thì đánh giá.',
      walkthrough: [
        {title: 'Đề bài', text: ['Phường muốn dùng AI hỗ trợ người cao tuổi tra thủ tục hành chính.']},
        {title: 'Phân tích lợi ích và rủi ro', text: ['Ai được lợi? Ai có thể bị hại? Công bằng với người không rành điện thoại không? Dữ liệu cá nhân được bảo vệ thế nào (theo luật bảo vệ dữ liệu cá nhân)? Tốn điện bao nhiêu?'], code: 'Lợi ích: người già đỡ phải đi lại, hỏi nhanh\nRủi ro: AI trả lời sai thủ tục → có cán bộ duyệt câu trả lời\nCông bằng: người không dùng điện thoại → giữ quầy hỗ trợ trực tiếp\nDữ liệu: không nhập số căn cước vào AI\nThử nghiệm: 1 tháng, 1 tổ dân phố, cán bộ giám sát'},
        {title: 'Trình bày và phản biện', text: ['Bài trình bày 5 phút, mời 2 nhóm khác đặt câu hỏi khó. Câu hỏi khó giúp đề xuất chặt chẽ hơn.'], tip: 'Ý tưởng AI hay chưa đủ; đề xuất thuyết phục khi trả lời được ai có thể bị hại và cách phòng tránh.'},
      ],
      lab: {type: 'order', intro: 'Xếp các phần của đồ án đề xuất AI vì cộng đồng.', items: ['Chọn vấn đề thật của trường hoặc địa phương', 'Hỏi người bị ảnh hưởng xem họ cần gì', 'Đề xuất cách AI hỗ trợ', 'Phân tích lợi ích, rủi ro, công bằng, dữ liệu', 'Lập kế hoạch thử nghiệm có người giám sát', 'Trình bày và nhận phản biện từ nhóm khác'], explain: 'Bắt đầu từ người thật, kết thúc bằng phản biện.'},
    },
    quiz: [
      q('Đề xuất AI thuyết phục khi trả lời được?', ['Ai có thể bị hại và cách phòng tránh', 'AI hiện đại đến mức nào', 'Giá máy tính'], 0, 'Phân tích rủi ro.'),
      q('Vì sao cần người giám sát khi thử nghiệm?', ['Phát hiện và sửa khi AI trả lời sai', 'Cho đông người', 'Không cần'], 0, 'Có người chịu trách nhiệm.'),
      q('Người không dùng điện thoại thì đề xuất nên?', ['Giữ kênh hỗ trợ trực tiếp', 'Bỏ qua họ', 'Bắt họ mua điện thoại'], 0, 'Đảm bảo công bằng.'),
    ],
  },
};
