// Guided ChatGPT lessons 1–14 (course “ChatGPT – Học tập và sáng tạo thực chiến”). Beginner format for
// learners aged 13–15. Facts: ChatGPT release notes (help.openai.com) and “Introducing ChatGPT for Teens”
// (openai.com, August 2026), checked November 2026.

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const C = 'chatgpt';

export const CHATGPT_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết ChatGPT là gì, ai được dùng.', 'Thử 3 việc: giải thích, hỏi tin mới, soát chính tả.', 'Nhận ra dấu hiệu ChatGPT đang đoán.', 'Biết cùng câu hỏi có thể ra câu trả lời khác.'],
    guided: {
      outcome: 'Mở ChatGPT, thử 3 việc học tập và nhận ra lúc nào ChatGPT trả lời chắc chắn, lúc nào nó đang đoán.',
      analogy: 'ChatGPT giống một người kể chuyện rất giỏi: mỗi lần kể lại một câu chuyện, câu chữ khác đi một chút. Kể hay không có nghĩa là mọi chi tiết đều đúng.',
      walkthrough: [
        {title: 'ChatGPT là gì, ai được dùng?', text: ['ChatGPT là trợ lý AI của OpenAI, dùng trên web, điện thoại, máy tính. Người dùng phải từ 13 tuổi; 13–17 tuổi tự động dùng phiên bản dành cho tuổi teen, có thêm bảo vệ (học kỹ ở bài 24).'], terms: {'Chatbot': 'chương trình trò chuyện bằng chữ hoặc giọng nói'}},
        {title: 'Câu trả lời được tạo mới mỗi lần', text: ['ChatGPT không tra từ một cuốn sách cố định; nó viết câu trả lời mới mỗi lần. Hỏi lại cùng câu có thể ra cách diễn đạt, thậm chí ý khác.']},
        {title: 'Dấu hiệu đang đoán', text: ['Con số rất cụ thể mà không có nguồn, tên sách hay tác giả lạ, tin “mới nhất” mà không bật tìm kiếm web.'], chat: [{who: 'you', text: 'Trận chung kết bóng đá tối qua tỷ số bao nhiêu?'}, {who: C, text: 'Tôi sẽ tìm kiếm trên web để có kết quả mới nhất… (Theo trang thể thao X, tỷ số là…)'}], tip: 'ChatGPT không phải sách giáo khoa: cùng câu hỏi có thể nhận câu trả lời khác nhau.'},
      ],
      lab: {type: 'sort', intro: 'Câu trả lời nào của ChatGPT đáng tin, câu nào có dấu hiệu đang đoán?', groups: ['Có vẻ đáng tin (vẫn nên kiểm tra)', 'Dấu hiệu đang đoán'],
        items: [
          {text: 'Giải thích quang hợp, khớp với sách giáo khoa.', group: 'Có vẻ đáng tin (vẫn nên kiểm tra)', why: 'Kiến thức phổ biến, khớp sách.'},
          {text: '“Theo nghiên cứu năm 2019 của GS. Trần Văn K…” (không có link).', group: 'Dấu hiệu đang đoán', why: 'Nguồn cụ thể nhưng không kiểm chứng được.'},
          {text: 'Tỷ số trận đấu tối qua, không bật tìm kiếm web.', group: 'Dấu hiệu đang đoán', why: 'Tin mới cần tìm web.'},
          {text: 'Sửa lỗi chính tả “sảy ra” thành “xảy ra”.', group: 'Có vẻ đáng tin (vẫn nên kiểm tra)', why: 'Việc đơn giản, dễ tự kiểm.'},
          {text: '“Dân số xã em năm nay là 12.847 người.”', group: 'Dấu hiệu đang đoán', why: 'Con số quá cụ thể, không nguồn.'},
        ]},
    },
    quiz: [
      q('Người dùng ChatGPT phải từ bao nhiêu tuổi?', ['13 tuổi', '6 tuổi', 'Không giới hạn'], 0, '13–17 tuổi dùng phiên bản teen.'),
      q('Hỏi ChatGPT cùng một câu hai lần thì?', ['Có thể nhận câu trả lời khác nhau', 'Luôn giống hệt', 'Lần hai bị lỗi'], 0, 'Câu trả lời được tạo mới mỗi lần.'),
      q('Dấu hiệu ChatGPT có thể đang đoán là?', ['Con số rất cụ thể mà không có nguồn', 'Câu trả lời ngắn', 'Có gạch đầu dòng'], 0, 'Cần kiểm tra nguồn.'),
    ],
  },
  2: {
    minutes: '20–30 phút',
    steps: ['Nói em học lớp mấy, đang học gì.', 'Nói điều đã biết.', 'Chỉ ra chỗ đang vướng.', 'Nói kiểu giải thích em muốn.'],
    guided: {
      outcome: 'Đặt câu hỏi đủ bối cảnh để ChatGPT gỡ đúng chỗ em đang vướng, thay vì chỉ đưa đáp án.',
      analogy: 'Đi khám bệnh mà chỉ nói “con mệt” thì bác sĩ khó đoán. Nói “con đau họng 2 ngày, sốt nhẹ buổi tối” thì bác sĩ hiểu ngay.',
      walkthrough: [
        {title: 'Câu hỏi mơ hồ', text: ['“Giải bài này” → ChatGPT đưa đáp án, nhưng chỗ em chưa hiểu vẫn chưa hiểu.']},
        {title: '4 phần của câu hỏi tốt', text: ['1) Bối cảnh: lớp mấy, bài gì. 2) Điều em đã biết. 3) Chỗ đang vướng. 4) Kiểu trả lời mong muốn (ví dụ đời thường, từng bước).'], chat: [{who: 'you', text: 'Em lớp 8, đang học bất phương trình. Em biết cộng trừ hai vế không đổi chiều, nhưng không hiểu vì sao nhân với số âm lại phải đổi chiều. Giải thích bằng ví dụ số cụ thể giúp em.'}, {who: C, text: 'Thử với 2 < 5. Nhân cả hai vế với −1: −2 và −5. Trên trục số, −2 nằm bên phải −5, nên −2 > −5…'}]},
        {title: 'So sánh hai cách hỏi', text: ['Gửi cả câu mơ hồ và câu đủ bối cảnh, xem câu nào giúp em hiểu hơn.'], tip: 'Hỏi “giải bài này” cho đáp án nhanh nhưng không gỡ được chỗ em chưa hiểu.'},
      ],
      lab: {type: 'brief', who: C, intro: 'Viết câu hỏi đủ bối cảnh về một chỗ em đang vướng trong môn học.', sendLabel: '➤ Gửi cho ChatGPT (mô phỏng)', exampleLabel: 'Xem câu hỏi mẫu', resultTitle: 'ChatGPT: “Tôi hiểu chỗ em vướng như sau:”', doneText: '✓ Câu hỏi đủ rõ: ChatGPT biết giải thích chỗ nào, theo cách nào.',
        fields: [
          {key: 'context', label: '1. Em học lớp mấy, bài gì?', placeholder: 'Ví dụ: lớp 8, bài bất phương trình', minLen: 8, any: ['lớp', 'bài', 'môn', 'chương'], ask: 'Em học lớp mấy, đang học bài gì?'},
          {key: 'know', label: '2. Em đã biết gì?', placeholder: 'Ví dụ: em biết cộng trừ hai vế không đổi chiều', minLen: 10, any: ['biết', 'hiểu', 'làm được', 'đã'], ask: 'Em đã biết đến đâu rồi?'},
          {key: 'stuck', label: '3. Em vướng ở đâu?', placeholder: 'Ví dụ: không hiểu vì sao nhân số âm phải đổi chiều', minLen: 10, any: ['không hiểu', 'vướng', 'vì sao', 'tại sao', 'chưa'], ask: 'Chính xác em vướng chỗ nào?'},
          {key: 'style', label: '4. Em muốn giải thích kiểu gì?', placeholder: 'Ví dụ: dùng ví dụ số cụ thể, từng bước', minLen: 8, any: ['ví dụ', 'từng bước', 'đơn giản', 'hình', 'ngắn'], ask: 'Em muốn tôi giải thích theo cách nào?'},
        ],
        example: {context: 'Lớp 7, môn Vật lý, bài vận tốc.', know: 'Em đã biết công thức v = s / t.', stuck: 'Em không hiểu vì sao phải đổi km/h sang m/s.', style: 'Giải thích bằng ví dụ đi xe đạp đến trường, từng bước.'},
        plan: v => [`Bối cảnh: ${v.context}`, `Em đã biết: ${v.know}`, `Chỗ vướng: ${v.stuck}`, `Cách giải thích: ${v.style}`]},
    },
    quiz: [
      q('Câu hỏi nào giúp ChatGPT gỡ đúng chỗ em vướng?', ['Có lớp, điều đã biết, chỗ vướng, kiểu giải thích', '“Giải bài này”', '“Làm hộ đi”'], 0, 'Đủ bối cảnh.'),
      q('Vì sao nên nói điều em đã biết?', ['Để ChatGPT không giảng lại thứ em đã hiểu', 'Cho câu hỏi dài', 'Không cần'], 0, 'Tập trung vào chỗ vướng.'),
      q('Hỏi “giải bài này” thường dẫn đến?', ['Có đáp án nhưng vẫn không hiểu', 'Hiểu sâu', 'Bị từ chối'], 0, 'Đáp án không gỡ chỗ vướng.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Bật chế độ học (Study) hoặc gõ @study.', 'Trả lời câu hỏi gợi mở từng bước.', 'Tự giải bài tương tự không dùng AI.', 'Khai báo khi có dùng AI cho bài được chấm.'],
    guided: {
      outcome: 'Học bằng chế độ học (Study) của ChatGPT theo phương pháp Socrates, và biết ranh giới giữa học cùng AI với nhờ AI làm hộ.',
      analogy: 'Phương pháp Socrates giống trò chơi “nóng – lạnh”: người dạy không chỉ thẳng chỗ giấu đồ, mà hỏi để em tự tìm ra. Tự tìm thì nhớ lâu hơn được chỉ.',
      walkthrough: [
        {title: 'Chế độ học (Study)', text: ['Chọn Study hoặc gõ @study: ChatGPT hỏi mục tiêu, trình độ, rồi dẫn em từng bước bằng câu hỏi gợi mở, kiểm tra em hiểu chưa. Không dùng được trong trò chuyện tạm thời, GPTs hay Projects.'], terms: {'Phương pháp Socrates': 'dạy bằng cách hỏi để người học tự suy ra'}},
        {title: 'Học thử bài chuyển động', text: ['ChatGPT hỏi, em trả lời.'], chat: [{who: 'you', text: '@study Một xe đi 60 km trong 1,5 giờ. Vận tốc là bao nhiêu?'}, {who: C, text: 'Mình cùng làm nhé. Vận tốc cho biết điều gì về chuyển động? Em có công thức nào nối quãng đường và thời gian không?'}]},
        {title: 'Ranh giới: học hay làm hộ?', text: ['AI giải thích, gợi ý, góp ý: là hỗ trợ học. AI làm thay bài được chấm điểm: là gian lận. Luôn theo quy định của thầy cô và khai báo khi có dùng AI.'], tip: 'Sửa vài từ trong bài AI viết không biến nó thành bài của em.'},
      ],
      lab: {type: 'sort', intro: 'Bài tập về nhà: phân tích một bài thơ. Cách dùng AI nào được, cách nào không được?', groups: ['Được', 'Không được', 'Cần hỏi thầy cô'],
        items: [
          {text: 'Nhờ ChatGPT giải thích một từ cổ trong bài thơ.', group: 'Được', why: 'Hỗ trợ hiểu bài.'},
          {text: 'Nhờ ChatGPT viết cả bài phân tích rồi chép lại.', group: 'Không được', why: 'Làm hộ bài được chấm.'},
          {text: 'Dùng chế độ học để được hỏi gợi mở về hình ảnh trong bài.', group: 'Được', why: 'Em vẫn tự nghĩ.'},
          {text: 'Nhờ ChatGPT sửa câu chữ toàn bộ bài em đã viết.', group: 'Cần hỏi thầy cô', why: 'Tùy quy định của lớp.'},
          {text: 'Sửa vài từ trong bài AI viết rồi nộp như bài mình.', group: 'Không được', why: 'Vẫn là bài AI viết.'},
          {text: 'Hỏi ChatGPT dàn ý gợi ý cho bài nghị luận.', group: 'Cần hỏi thầy cô', why: 'Có lớp cho phép, có lớp không.'},
        ]},
    },
    quiz: [
      q('Bật chế độ học trong ChatGPT bằng cách?', ['Chọn Study hoặc gõ @study', 'Gõ “làm hộ”', 'Không có chế độ này'], 0, 'Hỏi gợi mở từng bước.'),
      q('Phương pháp Socrates là?', ['Dạy bằng câu hỏi để người học tự suy ra', 'Đưa đáp án ngay', 'Học thuộc lòng'], 0, 'Tự tìm ra thì nhớ lâu.'),
      q('Sửa vài từ trong bài AI viết rồi nộp là?', ['Vẫn là gian lận', 'Bài của em', 'Được phép'], 0, 'Cần khai báo và tự làm.'),
    ],
  },
  4: {
    minutes: '20–30 phút',
    steps: ['Xin 3 mức giải thích: trẻ 10 tuổi, lớp 10, người trong ngành.', 'Tự viết lại bằng lời của em.', 'Nhờ ChatGPT chỉ chỗ em hiểu sai.', 'Kiểm tra mức đơn giản có bị sai không.'],
    guided: {
      outcome: 'Dùng giải thích nhiều cấp độ để hiểu một khái niệm khó, rồi tự viết lại và nhờ ChatGPT chỉ chỗ sai.',
      analogy: 'Giống xem bản đồ ở nhiều mức phóng to: nhìn cả nước để biết vị trí, phóng to tỉnh để thấy đường, phóng to nữa để thấy từng ngõ.',
      walkthrough: [
        {title: '3 mức giải thích', text: ['“Lạm phát” cho trẻ 10 tuổi: tiền mua được ít kẹo hơn trước. Cho lớp 10: giá cả chung tăng, sức mua của tiền giảm. Cho người trong ngành: chỉ số giá tiêu dùng, nguyên nhân cung tiền, cầu kéo…']},
        {title: 'Tự viết lại', text: ['Viết bằng lời của em ở mức lớp 10, rồi nhờ ChatGPT chỉ chỗ sai.'], chat: [{who: 'you', text: 'Em hiểu lạm phát là khi giá một món hàng tăng. Đúng không?'}, {who: C, text: 'Gần đúng nhưng còn thiếu: lạm phát là giá CẢ NÓI CHUNG tăng, không phải một món. Giá rau tăng vì bão chưa phải lạm phát.'}]},
        {title: 'Đơn giản quá có thể sai', text: ['Mức “cho trẻ 10 tuổi” dễ hiểu nhưng bỏ bớt ý. Đối chiếu với mức chi tiết hơn để không hiểu sai.'], tip: 'Tự giải thích lại được bằng lời mình là dấu hiệu đã hiểu.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước học một khái niệm khó bằng giải thích nhiều cấp độ.', items: ['Xin giải thích ở mức trẻ 10 tuổi', 'Xin giải thích ở mức lớp 10', 'Xin giải thích ở mức người trong ngành', 'Tự viết lại bằng lời của em', 'Nhờ ChatGPT chỉ chỗ em hiểu sai', 'Đối chiếu với sách giáo khoa'], explain: 'Từ dễ đến khó, rồi tự viết lại và kiểm tra.'},
    },
    quiz: [
      q('Vì sao nên xin nhiều mức giải thích?', ['Đi từ dễ đến khó, kiểm tra mình hiểu tới đâu', 'Cho dài', 'Không có tác dụng'], 0, 'Như phóng to bản đồ.'),
      q('Giải thích quá đơn giản có rủi ro gì?', ['Có thể bỏ ý hoặc sai', 'Không có rủi ro', 'Quá khó hiểu'], 0, 'Cần đối chiếu mức chi tiết hơn.'),
      q('Dấu hiệu em đã hiểu một khái niệm?', ['Tự giải thích lại được bằng lời mình', 'Đọc thuộc định nghĩa', 'Chép lại câu trả lời'], 0, 'Hiểu thì nói lại được.'),
    ],
  },
  5: {
    minutes: '25–35 phút',
    steps: ['Cho ChatGPT biết lịch rảnh thật.', 'Yêu cầu ôn giãn cách 1–3–7 ngày.', 'Có tự kiểm tra trong kế hoạch.', 'Sau 3 ngày, sửa kế hoạch theo thực tế.'],
    guided: {
      outcome: 'Nhờ ChatGPT lập kế hoạch ôn thi theo lịch rảnh thật của em, có ôn giãn cách, và sửa kế hoạch sau vài ngày thử.',
      analogy: 'Kế hoạch học 6 tiếng mỗi ngày giống hứa chạy 10 km mỗi sáng khi chưa từng chạy: nghe oai nhưng 2 ngày là bỏ. Bắt đầu vừa sức mới đi được đường dài.',
      walkthrough: [
        {title: 'Lịch rảnh thật', text: ['Nói rõ: còn 3 tuần, 4 môn, ngày thường rảnh 19h–21h, cuối tuần rảnh buổi sáng, thứ Tư học thêm.']},
        {title: 'Ôn giãn cách', text: ['Học bài mới, ôn lại sau 1 ngày, 3 ngày, 7 ngày. Mỗi lần ôn là tự kiểm tra, không đọc lại.'], code: 'Thứ Hai: học Sinh chương 1\nThứ Ba: ôn Sinh chương 1 (tự kiểm tra 10 phút)\nThứ Năm: ôn lại lần 2\nThứ Hai tuần sau: ôn lần 3', terms: {'Ôn giãn cách': 'ôn lại một bài sau những khoảng thời gian dài dần'}},
        {title: 'Sửa sau 3 ngày', text: ['Ghi phần làm được, phần không kịp. Nhờ ChatGPT sửa kế hoạch cho vừa sức.'], chat: [{who: 'you', text: 'Em chỉ làm được 60% kế hoạch 3 ngày qua vì tối thứ Ba có việc. Sửa giúp em cho vừa sức hơn.'}, {who: C, text: 'Mình giảm mỗi buổi từ 2 tiếng xuống 1,5 tiếng, chuyển phần Hóa sang sáng Chủ nhật…'}], tip: 'Kế hoạch 6 tiếng mỗi ngày trông chăm nhưng thường bị bỏ sau 2 ngày.'},
      ],
      lab: {type: 'brief', who: C, intro: 'Viết yêu cầu nhờ ChatGPT lập kế hoạch ôn thi cho em.', sendLabel: '➤ Gửi cho ChatGPT (mô phỏng)', exampleLabel: 'Xem yêu cầu mẫu', resultTitle: 'ChatGPT: “Tôi sẽ lập kế hoạch theo các điểm sau:”', doneText: '✓ Yêu cầu đủ rõ: kế hoạch sẽ vừa với lịch thật của em.',
        fields: [
          {key: 'goal', label: '1. Thi gì, còn bao lâu?', placeholder: 'Ví dụ: thi học kỳ 4 môn, còn 3 tuần', minLen: 10, any: ['thi', 'kiểm tra', 'tuần', 'ngày', 'môn'], ask: 'Em thi gì, còn bao lâu?'},
          {key: 'free', label: '2. Lịch rảnh thật', placeholder: 'Ví dụ: ngày thường 19h–21h, cuối tuần buổi sáng', minLen: 10, any: ['h', 'giờ', 'tối', 'sáng', 'chiều', 'rảnh'], ask: 'Em rảnh vào những giờ nào?'},
          {key: 'method', label: '3. Cách ôn', placeholder: 'Ví dụ: ôn giãn cách 1–3–7 ngày, có tự kiểm tra', minLen: 10, any: ['giãn cách', 'tự kiểm tra', 'ôn', 'câu hỏi'], ask: 'Em muốn ôn theo cách nào?'},
          {key: 'weak', label: '4. Môn nào cần ưu tiên?', placeholder: 'Ví dụ: Hóa yếu nhất, cần thêm thời gian', minLen: 8, any: ['yếu', 'ưu tiên', 'cần', 'khó'], ask: 'Môn nào em cần ưu tiên?'},
        ],
        example: {goal: 'Kiểm tra giữa kỳ 3 môn, còn 2 tuần.', free: 'Tối thứ Hai đến thứ Sáu 19h–20h30, sáng Chủ nhật.', method: 'Ôn giãn cách, mỗi buổi tự kiểm tra 10 phút.', weak: 'Toán yếu nhất, cần ưu tiên thêm thời gian.'},
        plan: v => [`Mục tiêu: ${v.goal}`, `Lịch rảnh: ${v.free}`, `Cách ôn: ${v.method}`, `Ưu tiên: ${v.weak}`]},
    },
    quiz: [
      q('Ôn giãn cách nghĩa là?', ['Ôn lại sau 1, 3, 7 ngày', 'Học dồn một đêm', 'Không ôn lại'], 0, 'Nhớ lâu hơn.'),
      q('Kế hoạch học tốt dựa trên?', ['Lịch rảnh thật của em', 'Học càng nhiều giờ càng tốt', 'Lịch của bạn giỏi nhất lớp'], 0, 'Vừa sức mới làm được.'),
      q('Làm được 60% kế hoạch sau 3 ngày, nên?', ['Sửa kế hoạch cho vừa sức', 'Bỏ luôn', 'Học bù 6 tiếng'], 0, 'Điều chỉnh theo thực tế.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['Nhờ ChatGPT tạo bài kiểm tra nhiều mức độ.', 'Tự làm, không nhìn sách.', 'Đối chiếu đáp án với sách giáo khoa.', 'Ghi câu đáp án AI sai.'],
    guided: {
      outcome: 'Dùng bài kiểm tra tương tác và hình minh họa học tập của ChatGPT để tự kiểm tra, và đối chiếu đáp án với sách.',
      analogy: 'Tự kiểm tra giống tập dượt trước buổi biểu diễn: đọc kịch bản không bằng diễn thử. Diễn thử mới biết chỗ quên lời.',
      walkthrough: [
        {title: 'Bài kiểm tra tương tác', text: ['Gõ “quiz me on bảng tuần hoàn, 8 câu từ dễ đến khó”: ChatGPT tạo bài trắc nghiệm tương tác ngay trong trò chuyện, chấm và giải thích. Cũng tạo được thẻ ghi nhớ, đề cương từ tài liệu em tải lên.']},
        {title: 'Hình minh họa Toán, Khoa học', text: ['Hỏi “giúp em hiểu định lý Pi-ta-go”: ChatGPT có hình tương tác để kéo thả, thấy công thức thay đổi.'], terms: {'Hình minh họa tương tác': 'hình em kéo, chỉnh được để thấy khái niệm thay đổi thế nào'}},
        {title: 'Đáp án AI cũng có thể sai', text: ['Tự làm trước, rồi đối chiếu đáp án với sách giáo khoa. Câu nào AI sai thì ghi lại.'], chat: [{who: C, text: 'Câu 5: Nguyên tố có số hiệu 11 là Magie (Mg).'}, {who: 'you', text: 'Sách ghi số hiệu 11 là Natri (Na), Magie là 12.'}, {who: C, text: 'Bạn đúng, tôi nhầm. Số hiệu 11 là Natri.'}], tip: 'Học theo đáp án AI mà không đối chiếu có thể học sai.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước tự kiểm tra kiến thức với ChatGPT.', items: ['Nhờ ChatGPT tạo 8 câu hỏi từ dễ đến khó', 'Tự làm, không nhìn sách', 'Xem đáp án ChatGPT đưa ra', 'Đối chiếu từng đáp án với sách giáo khoa', 'Ghi câu AI sai và câu em sai', 'Ôn lại phần em sai sau 2 ngày'], explain: 'Tự làm trước, đối chiếu sách sau, ôn lại phần sai.'},
    },
    quiz: [
      q('Tự kiểm tra hiệu quả hơn đọc lại vì?', ['Phải tự nhớ lại, giúp nhớ lâu', 'Nhanh hơn', 'Không cần sách'], 0, 'Như diễn thử.'),
      q('Đáp án ChatGPT khác sách giáo khoa thì?', ['Kiểm tra lại, tin sách', 'Tin ChatGPT', 'Bỏ câu đó'], 0, 'AI có thể nhầm.'),
      q('Gõ “quiz me on…” trong ChatGPT để?', ['Tạo bài trắc nghiệm tương tác', 'Đổi ngôn ngữ', 'Xóa lịch sử'], 0, 'Kiểm tra ngay trong trò chuyện.'),
    ],
  },
  7: {
    minutes: '25–35 phút',
    steps: ['Ai viết, có chuyên môn không?', 'Đăng khi nào, có bằng chứng không?', 'Mục đích thông tin hay bán hàng?', 'Có nguồn khác xác nhận không?'],
    guided: {
      outcome: 'Đánh giá một bài viết trên mạng bằng 6 câu hỏi, và tìm nguồn đáng tin để đối chiếu.',
      analogy: 'Giống mua đồ cũ trên mạng: xem người bán là ai, đánh giá ra sao, ảnh có thật không, giá có rẻ bất thường không. Hỏi đủ thì ít bị lừa.',
      walkthrough: [
        {title: '6 câu hỏi', text: ['1) Ai viết? 2) Có chuyên môn không? 3) Đăng khi nào? 4) Có bằng chứng không? 5) Mục đích: thông tin hay bán hàng? 6) Nguồn khác có xác nhận không?']},
        {title: 'Thử với một bài', text: ['“Uống nước chanh buổi sáng giảm 5 kg mỗi tuần.”'], code: 'Ai viết: trang bán máy ép trái cây\nChuyên môn: không ghi bác sĩ nào\nKhi nào: không có ngày\nBằng chứng: không có nghiên cứu\nMục đích: bán hàng\nNguồn khác: trang y tế chính thống nói KHÔNG có tác dụng này'},
        {title: 'Dùng ChatGPT để hỗ trợ', text: ['Nhờ ChatGPT tìm nguồn y khoa đáng tin, rồi tự mở nguồn đọc.'], tip: 'Bài nhiều lượt chia sẻ, có chữ “chuyên gia” chưa chắc đáng tin.'},
      ],
      lab: {type: 'sort', intro: 'Với bài “nước chanh giảm 5 kg mỗi tuần”, mỗi chi tiết là dấu hiệu đáng tin hay đáng ngờ?', groups: ['Dấu hiệu đáng tin', 'Dấu hiệu đáng ngờ'],
        items: [
          {text: 'Bài không ghi tác giả, không có ngày đăng.', group: 'Dấu hiệu đáng ngờ', why: 'Không biết ai viết, khi nào.'},
          {text: 'Cuối bài có nút “Mua máy ép giảm 50%”.', group: 'Dấu hiệu đáng ngờ', why: 'Mục đích bán hàng.'},
          {text: 'Trang của bệnh viện lớn, có tên bác sĩ, ngày cập nhật.', group: 'Dấu hiệu đáng tin', why: 'Có chuyên môn và thời gian.'},
          {text: '“Được 50.000 người chia sẻ!”', group: 'Dấu hiệu đáng ngờ', why: 'Nhiều chia sẻ không chứng minh đúng.'},
          {text: 'Dẫn link nghiên cứu khoa học có thể mở ra đọc.', group: 'Dấu hiệu đáng tin', why: 'Có bằng chứng.'},
        ]},
    },
    quiz: [
      q('Bài viết có nút bán hàng ở cuối, mục đích thường là?', ['Bán hàng', 'Thông tin khách quan', 'Không rõ'], 0, 'Cần thận trọng.'),
      q('Bài có 50.000 lượt chia sẻ thì?', ['Chưa chắc đúng', 'Chắc chắn đúng', 'Chắc chắn sai'], 0, 'Lượt chia sẻ không phải bằng chứng.'),
      q('Câu hỏi nào KHÔNG thuộc 6 câu đánh giá nguồn?', ['Màu chữ của trang là gì?', 'Ai viết?', 'Đăng khi nào?'], 0, 'Màu chữ không liên quan độ tin cậy.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Biên tập theo lớp: nội dung, bố cục, câu chữ, chính tả.', 'Nhờ ChatGPT chỉ lỗi kèm lý do.', 'Không để ChatGPT viết lại.', 'Tự sửa, so sánh trước và sau.'],
    guided: {
      outcome: 'Nhờ ChatGPT chỉ lỗi bài văn kèm lý do, rồi tự sửa để giữ giọng văn của mình và học được cách viết.',
      analogy: 'Nhờ AI sửa bài giống học đá bóng với huấn luyện viên: thầy chỉ “em sút bằng mũi giày nên bóng lệch”, rồi em tự sút lại. Nếu thầy sút hộ, em không bao giờ giỏi lên.',
      walkthrough: [
        {title: 'Biên tập theo lớp', text: ['Lần 1: nội dung (đủ ý chưa). Lần 2: bố cục (thứ tự hợp lý chưa). Lần 3: câu chữ (lặp từ, lủng củng). Lần 4: chính tả.']},
        {title: 'Xin chỉ lỗi, không xin viết lại', text: ['Dặn rõ: chỉ lỗi và lý do, KHÔNG viết lại.'], chat: [{who: 'you', text: 'Chỉ ra 5 lỗi lớn nhất trong bài văn tả cảnh của em kèm lý do. Không viết lại bài, để em tự sửa.'}, {who: C, text: '1) Đoạn 2 lặp từ “rất đẹp” 4 lần — thử thay bằng hình ảnh cụ thể. 2) Câu mở đầu dài 3 dòng, khó theo dõi…'}]},
        {title: 'So sánh trước và sau', text: ['Tự sửa, đặt hai bản cạnh nhau, xem mình đã học được gì.'], tip: 'Để AI viết lại toàn bài làm mất giọng văn riêng và có thể vi phạm quy định học tập.'},
      ],
      lab: {type: 'sort', intro: 'Yêu cầu nào giúp em học viết, yêu cầu nào làm mất giọng văn của em?', groups: ['Giúp em học viết', 'Làm mất giọng văn'],
        items: [
          {text: '“Chỉ 5 lỗi lặp từ kèm lý do, không viết lại.”', group: 'Giúp em học viết', why: 'Em tự sửa.'},
          {text: '“Viết lại bài cho hay hơn.”', group: 'Làm mất giọng văn', why: 'AI thay giọng em.'},
          {text: '“Đoạn nào bố cục chưa hợp lý? Vì sao?”', group: 'Giúp em học viết', why: 'Học cách sắp xếp.'},
          {text: '“Thay hết câu của em bằng câu văn mẫu.”', group: 'Làm mất giọng văn', why: 'Không còn là bài của em.'},
          {text: '“Gợi ý 2 cách thay từ ‘rất đẹp’ để em chọn.”', group: 'Giúp em học viết', why: 'Em vẫn quyết định.'},
        ]},
    },
    quiz: [
      q('Biên tập theo lớp bắt đầu từ đâu?', ['Nội dung', 'Chính tả', 'Phông chữ'], 0, 'Đủ ý trước, đẹp câu sau.'),
      q('Nhờ ChatGPT góp ý bài văn, nên dặn?', ['Chỉ lỗi kèm lý do, không viết lại', 'Viết lại toàn bài', 'Làm bài khác'], 0, 'Em tự sửa mới học được.'),
      q('Để AI viết lại toàn bài có hại gì?', ['Mất giọng văn riêng, có thể vi phạm quy định', 'Bài dài hơn', 'Không có hại'], 0, 'Giữ giọng của em.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Xin nhiều ý tưởng, chưa phán xét.', 'Lọc bằng bảng tiêu chí.', 'Giữ 3 ý tốt nhất.', 'Thêm một ý của riêng nhóm.'],
    guided: {
      outcome: 'Cùng ChatGPT nghĩ nhiều ý tưởng, lọc bằng tiêu chí rõ ràng, và thêm ý riêng để kết quả không giống mọi người.',
      analogy: 'Giống đi chợ chọn rau: bày hết ra trước rồi mới chọn theo tiêu chí (tươi, rẻ, hợp món). Cầm bó đầu tiên thấy được là về thì bữa ăn bình thường thôi.',
      walkthrough: [
        {title: 'Nhiều ý trước, chọn sau', text: ['Nhờ 15 ý tưởng gian hàng hội trại, ngân sách 500.000 đồng. Chưa chê ý nào.']},
        {title: 'Lọc bằng tiêu chí', text: ['Chấm mỗi ý theo: khả thi, chi phí, hợp với lớp, độc đáo.'], code: 'Ý tưởng           | Khả thi | ≤500k | Hợp lớp | Độc đáo\nBán nước chanh    |   ✓     |  ✓    |   ✓     |   ✗\nTrò chơi ném vòng |   ✓     |  ✓    |   ✓     |   ✓\nPhòng thực tế ảo  |   ✗     |  ✗    |   ✓     |   ✓'},
        {title: 'Thêm ý của riêng nhóm', text: ['Ý AI đưa ra đầu tiên thường phổ biến nhất. Kết hợp hiểu biết của lớp (có bạn vẽ đẹp, có bạn chơi đàn) để tạo ý riêng.'], tip: 'Những ý AI đưa ra đầu tiên thường phổ biến nhất, không phải độc đáo nhất.'},
      ],
      lab: {type: 'sort', intro: 'Lọc ý tưởng gian hàng hội trại (ngân sách 500.000 đồng).', groups: ['Giữ lại', 'Loại'],
        items: [
          {text: 'Trò chơi ném vòng, đạo cụ tự làm từ bìa cứng.', group: 'Giữ lại', why: 'Rẻ, vui, khả thi.'},
          {text: 'Phòng thực tế ảo thuê kính 5 triệu.', group: 'Loại', why: 'Vượt ngân sách.'},
          {text: 'Góc vẽ chân dung nhanh do bạn Mai vẽ.', group: 'Giữ lại', why: 'Ý riêng, dùng tài năng của lớp.'},
          {text: 'Bán đồ ăn nấu tại chỗ khi trường cấm lửa.', group: 'Loại', why: 'Không khả thi, sai quy định.'},
          {text: 'Đố vui có thưởng về lịch sử địa phương.', group: 'Giữ lại', why: 'Rẻ, độc đáo.'},
        ]},
    },
    quiz: [
      q('Khi nghĩ ý tưởng cùng AI, nên?', ['Tạo nhiều ý trước, lọc bằng tiêu chí sau', 'Chọn ý đầu tiên', 'Chê ngay từng ý'], 0, 'Bày hết rồi chọn.'),
      q('Ý AI đưa ra đầu tiên thường?', ['Phổ biến nhất, chưa chắc độc đáo', 'Độc đáo nhất', 'Sai'], 0, 'Thêm ý riêng của nhóm.'),
      q('Ý tưởng vượt ngân sách 10 lần nên?', ['Loại', 'Giữ vì độc đáo', 'Vay tiền'], 0, 'Không khả thi.'),
    ],
  },
  10: {
    minutes: '30–40 phút',
    steps: ['Chọn một thông điệp chính.', 'Nhờ ChatGPT gợi ý dàn ý, mỗi slide một ý.', 'Kiểm chứng mọi số liệu.', 'Tập nói không nhìn slide, bấm giờ.'],
    guided: {
      outcome: 'Dùng ChatGPT gợi ý dàn ý bài thuyết trình 5 phút, kiểm chứng số liệu và tập nói tự tin không đọc slide.',
      analogy: 'Slide giống biển chỉ đường, không phải cuốn sách: biển chỉ ghi vài chữ để người đi đường hiểu ngay. Người thuyết trình là người dẫn đường.',
      walkthrough: [
        {title: 'Một thông điệp chính', text: ['Ví dụ: “Đồng bằng sông Cửu Long đang bị nước mặn lấn sâu, và học sinh có thể góp phần tiết kiệm nước.” Mọi slide phục vụ thông điệp này.']},
        {title: 'Dàn ý 6 slide', text: ['Nhờ ChatGPT gợi ý: mỗi slide một ý, ít chữ, có chỗ cho hình ảnh có nguồn.'], chat: [{who: 'you', text: 'Gợi ý dàn ý 6 slide cho bài thuyết trình 5 phút về xâm nhập mặn ở đồng bằng sông Cửu Long, cho học sinh lớp 9. Mỗi slide tối đa 3 gạch đầu dòng.'}, {who: C, text: 'Slide 1: Câu hỏi mở đầu… Slide 2: Xâm nhập mặn là gì… (Lưu ý: các số liệu tôi nêu cần kiểm chứng với nguồn chính thức.)'}]},
        {title: 'Kiểm chứng và tập nói', text: ['Mọi con số phải có nguồn chính thức. Tập nói không nhìn slide, bấm giờ đúng 5 phút.'], tip: 'Slide nhiều chữ không giúp người nghe hiểu hơn.'},
      ],
      lab: {type: 'sort', intro: 'Slide nào tốt, slide nào cần sửa?', groups: ['Slide tốt', 'Cần sửa'],
        items: [
          {text: 'Một câu hỏi lớn và một bức ảnh có ghi nguồn.', group: 'Slide tốt', why: 'Một ý, gây chú ý.'},
          {text: '15 dòng chữ chép nguyên văn từ ChatGPT.', group: 'Cần sửa', why: 'Quá nhiều chữ.'},
          {text: 'Số liệu “mặn lấn 90 km” không ghi nguồn.', group: 'Cần sửa', why: 'Phải kiểm chứng, ghi nguồn.'},
          {text: 'Biểu đồ đơn giản có tiêu đề và nguồn.', group: 'Slide tốt', why: 'Rõ ràng, có nguồn.'},
          {text: 'Slide có 3 ý khác nhau không liên quan.', group: 'Cần sửa', why: 'Mỗi slide một ý.'},
        ]},
    },
    quiz: [
      q('Nguyên tắc slide tốt là?', ['Mỗi slide một ý, ít chữ', 'Càng nhiều chữ càng tốt', 'Chép nguyên văn AI'], 0, 'Slide là biển chỉ đường.'),
      q('Số liệu ChatGPT đưa vào slide thì?', ['Kiểm chứng và ghi nguồn', 'Dùng luôn', 'Làm tròn cho đẹp'], 0, 'AI có thể sai số.'),
      q('Tập thuyết trình hiệu quả là?', ['Nói không nhìn slide, bấm giờ', 'Đọc slide', 'Không tập'], 0, 'Người nói hiểu nội dung.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Xem tiêu đề, trục, đơn vị, nguồn.', 'Mô tả biểu đồ bằng lời.', 'Nhờ ChatGPT nêu nhiều cách giải thích.', 'Phân biệt tương quan và nhân quả.'],
    guided: {
      outcome: 'Đọc đúng một biểu đồ và phân biệt “đi cùng nhau” với “gây ra”, khi nhờ ChatGPT phân tích dữ liệu.',
      analogy: 'Mùa hè bán nhiều kem và cũng nhiều người đuối nước. Kem không gây đuối nước; cả hai cùng tăng vì trời nóng, người đi bơi nhiều.',
      walkthrough: [
        {title: 'Đọc biểu đồ', text: ['Tiêu đề nói gì? Trục ngang, trục đứng là gì, đơn vị gì? Dữ liệu của ai, năm nào?']},
        {title: 'Tương quan và nhân quả', text: ['Biểu đồ: học sinh dùng điện thoại nhiều có điểm thấp hơn. Đó là “đi cùng nhau”, chưa chứng minh điện thoại GÂY RA điểm thấp.'], terms: {'Tương quan': 'hai thứ thay đổi cùng nhau', 'Nhân quả': 'thứ này gây ra thứ kia'}},
        {title: 'Nhờ ChatGPT nêu nhiều giải thích', text: ['Có thể: điện thoại làm mất tập trung; hoặc bạn đang học kém nên chán, dùng điện thoại nhiều; hoặc thiếu ngủ gây ra cả hai.'], chat: [{who: 'you', text: 'Nêu 3 cách giải thích khác nhau cho việc học sinh dùng điện thoại nhiều có điểm thấp hơn.'}, {who: C, text: '1) Mất tập trung khi học. 2) Học sinh đang gặp khó khăn nên tìm đến điện thoại. 3) Thiếu ngủ ảnh hưởng cả hai…'}], tip: 'Hai thứ đi cùng nhau không có nghĩa thứ này gây ra thứ kia.'},
      ],
      lab: {type: 'sort', intro: 'Câu kết luận nào dữ liệu ủng hộ, câu nào nói quá?', groups: ['Dữ liệu ủng hộ', 'Nói quá (nhầm nhân quả)'],
        items: [
          {text: 'Học sinh dùng điện thoại nhiều thường có điểm thấp hơn.', group: 'Dữ liệu ủng hộ', why: 'Mô tả tương quan.'},
          {text: 'Điện thoại làm học sinh học dở.', group: 'Nói quá (nhầm nhân quả)', why: 'Chưa chứng minh nhân quả.'},
          {text: 'Cấm điện thoại chắc chắn tăng điểm cả lớp.', group: 'Nói quá (nhầm nhân quả)', why: 'Kết luận vượt dữ liệu.'},
          {text: 'Cần thêm nghiên cứu để biết nguyên nhân.', group: 'Dữ liệu ủng hộ', why: 'Thận trọng, đúng mức.'},
          {text: 'Bán nhiều kem gây ra đuối nước.', group: 'Nói quá (nhầm nhân quả)', why: 'Cả hai do trời nóng.'},
        ]},
    },
    quiz: [
      q('Bán nhiều kem và nhiều người đuối nước cùng tăng là ví dụ của?', ['Tương quan, không phải nhân quả', 'Nhân quả', 'Không liên quan'], 0, 'Cả hai do trời nóng.'),
      q('Đọc biểu đồ, nên xem gì trước?', ['Tiêu đề, trục, đơn vị, nguồn', 'Màu sắc', 'Kích thước'], 0, 'Hiểu biểu đồ nói gì.'),
      q('Kết luận nào thận trọng nhất?', ['Cần thêm nghiên cứu để biết nguyên nhân', 'Điện thoại gây học dở', 'Cấm điện thoại là xong'], 0, 'Không vượt quá dữ liệu.'),
    ],
  },
  12: {
    minutes: '25–35 phút',
    steps: ['Biết 4 ngụy biện thường gặp.', 'Nhờ ChatGPT chỉ ngụy biện trong lập luận.', 'Giải thích lại bằng lời của em.', 'Viết lại lập luận hợp lý hơn.'],
    guided: {
      outcome: 'Nhận ra 4 ngụy biện thường gặp và viết lại lập luận cho chặt chẽ, có ChatGPT hỗ trợ.',
      analogy: 'Ngụy biện giống trò ảo thuật: nhìn qua thì thấy hợp lý, nhưng nếu biết “mẹo” thì thấy ngay chỗ đánh lừa.',
      walkthrough: [
        {title: '4 ngụy biện thường gặp', text: ['Công kích cá nhân: chê người nói thay vì ý kiến. Khái quát vội vàng: một trường hợp kết luận cho tất cả. Đánh tráo khái niệm. Trượt dốc: một việc nhỏ “chắc chắn” dẫn tới thảm họa.'], terms: {'Ngụy biện': 'lập luận nghe có lý nhưng sai cách suy luận'}},
        {title: 'Phân tích một bài đăng', text: ['“Bạn A dùng AI rồi bị điểm kém, vậy AI làm học sinh học dở.” → Khái quát vội vàng: một bạn không đại diện cho mọi học sinh.'], chat: [{who: 'you', text: 'Câu “Bạn A dùng AI rồi bị điểm kém, vậy AI làm học sinh học dở” có ngụy biện gì?'}, {who: C, text: 'Khái quát vội vàng: từ một trường hợp kết luận cho tất cả. Cũng có thể nhầm nhân quả: điểm kém có thể do nguyên nhân khác.'}]},
        {title: 'Viết lại cho chặt', text: ['“Một số học sinh dựa vào AI làm hộ có thể học kém đi; cần thêm số liệu để biết.”'], tip: 'Nhận ra ngụy biện không có nghĩa kết luận chắc chắn sai, chỉ là lập luận chưa đủ chứng minh.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi câu thuộc loại ngụy biện nào?', groups: ['Công kích cá nhân', 'Khái quát vội vàng', 'Trượt dốc'],
        items: [
          {text: '“Bạn ấy học kém thì biết gì mà góp ý về kế hoạch lớp.”', group: 'Công kích cá nhân', why: 'Chê người thay vì ý kiến.'},
          {text: '“Hai bạn lớp B quay cóp, vậy cả lớp B đều gian lận.”', group: 'Khái quát vội vàng', why: 'Từ hai người kết luận cả lớp.'},
          {text: '“Cho dùng điện thoại giờ ra chơi thì cả trường sẽ bỏ học.”', group: 'Trượt dốc', why: 'Phóng đại hậu quả.'},
          {text: '“Bạn đó mặc quần áo cũ, ý kiến chắc không hay.”', group: 'Công kích cá nhân', why: 'Không liên quan ý kiến.'},
          {text: '“Em đọc một bài nói AI sai, vậy AI lúc nào cũng sai.”', group: 'Khái quát vội vàng', why: 'Một trường hợp không đại diện.'},
        ]},
    },
    quiz: [
      q('“Bạn ấy học kém thì biết gì” là ngụy biện gì?', ['Công kích cá nhân', 'Trượt dốc', 'Không phải ngụy biện'], 0, 'Chê người thay vì ý kiến.'),
      q('Từ một trường hợp kết luận cho tất cả là?', ['Khái quát vội vàng', 'Lập luận chặt', 'Trượt dốc'], 0, 'Cần nhiều trường hợp.'),
      q('Nhận ra ngụy biện nghĩa là kết luận?', ['Chưa được chứng minh đủ, chưa chắc sai', 'Chắc chắn sai', 'Chắc chắn đúng'], 0, 'Chỉ là lập luận yếu.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Dùng giọng nói (GPT-Live) để luyện hội thoại.', 'Đặt đúng trình độ (A2, B1…).', 'Xin liệt kê lỗi lặp lại kèm giải thích.', 'Luyện lại, kiểm tra với người thật.'],
    guided: {
      outcome: 'Luyện nói tiếng Anh với ChatGPT bằng giọng nói, đúng trình độ, và sửa đúng những lỗi em hay lặp lại.',
      analogy: 'Luyện với AI giống tập đánh cầu lông với máy bắn cầu: tập được nhiều, không ngại sai. Nhưng thi đấu thật với người mới biết mình đánh có tốt không.',
      walkthrough: [
        {title: 'Giọng nói trong ChatGPT', text: ['Từ 7/2026, giọng nói dùng GPT-Live: nghe và nói cùng lúc, ngắt lời tự nhiên như nói chuyện thật. Ngày 10/11/2026 OpenAI thông báo sẽ ngừng chế độ giọng nói cũ. Live Dictation đổi lời nói thành chữ ngay khi em nói, có cho mọi gói.'], terms: {'GPT-Live': 'mô hình giọng nói mới của ChatGPT', 'Trình độ B1': 'mức trung cấp, nói được chuyện quen thuộc'}},
        {title: 'Đóng vai phỏng vấn đúng trình độ', text: ['Dặn rõ trình độ để ChatGPT không dùng từ quá khó.'], chat: [{who: 'you', text: 'Đóng vai người phỏng vấn CLB trao đổi học sinh, hỏi em 10 câu bằng tiếng Anh trình độ B1. Cuối buổi liệt kê 5 lỗi em hay lặp lại kèm cách sửa.'}, {who: C, text: 'Sure! Question 1: Why do you want to join the exchange club?'}]},
        {title: 'Sửa lỗi lặp lại, thử với người thật', text: ['Luyện lại đúng các câu có lỗi. Nhờ thầy cô hoặc bạn nghe thử phát âm.'], tip: 'Nói trôi chảy với AI không bảo đảm người thật hiểu được phát âm của em.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước một buổi luyện nói tiếng Anh với ChatGPT.', items: ['Nói rõ mục tiêu và trình độ B1', 'Nhờ ChatGPT đóng vai người phỏng vấn', 'Trả lời 10 câu bằng giọng nói', 'Xin liệt kê 5 lỗi hay lặp lại kèm cách sửa', 'Luyện lại đúng các câu có lỗi', 'Nhờ thầy cô hoặc bạn nghe thử'], explain: 'Đúng trình độ, sửa lỗi lặp lại, kiểm tra với người thật.'},
    },
    quiz: [
      q('Giọng nói mới của ChatGPT từ 7/2026 tên là?', ['GPT-Live', 'Gemini Live', 'Siri'], 0, 'Nghe và nói cùng lúc.'),
      q('Vì sao nên nói rõ trình độ (A2, B1)?', ['Để ChatGPT dùng từ vừa sức', 'Cho câu hỏi dài', 'Không cần'], 0, 'Học hiệu quả hơn.'),
      q('Nói trôi chảy với AI có đảm bảo người thật hiểu không?', ['Không, nên thử với người thật', 'Có, chắc chắn', 'Không liên quan'], 0, 'Phát âm cần người nghe thật.'),
    ],
  },
  14: {
    minutes: '30–40 phút',
    steps: ['Tự viết phiên bản đầu.', 'Kẹt thì nhờ ChatGPT chỉ lỗi, không xin code đáp án.', 'Hiểu từng dòng.', 'Thử với đầu vào 0 và số âm.'],
    guided: {
      outcome: 'Học vòng lặp Python bằng cách tự viết trước, nhờ ChatGPT chỉ lỗi, và thử chương trình với đầu vào đặc biệt.',
      analogy: 'Học lập trình giống học đi xe đạp: xem người khác đạp cả ngày không bằng tự leo lên, ngã vài lần. ChatGPT là người giữ yên sau xe, không đạp hộ.',
      walkthrough: [
        {title: 'Tự viết trước', text: ['Bài: in bảng cửu chương của một số. Tự viết, chạy thử, dù sai.'], code: 'n = int(input("Nhập số: "))\nfor i in range(1, 10):\n    print(n, "x", i, "=", n * i)', terms: {'Vòng lặp': 'lệnh làm đi làm lại một việc nhiều lần'}},
        {title: 'Nhờ chỉ lỗi, không xin đáp án', text: ['Bảng in thiếu dòng “× 10”.'], chat: [{who: 'you', text: 'Code của em in bảng cửu chương nhưng thiếu dòng nhân 10. Chỉ ra lỗi ở đâu, đừng viết code đáp án.'}, {who: C, text: 'Gợi ý: range(1, 10) dừng TRƯỚC số 10. Em muốn đến 10 thì số cuối trong range nên là bao nhiêu?'}]},
        {title: 'Thử đầu vào đặc biệt', text: ['Nhập 0, số âm, chữ “abc”. Chương trình xử lý thế nào? Chữ “abc” làm chương trình báo lỗi: cần kiểm tra đầu vào.'], tip: 'Chép được code chạy không có nghĩa là đã học được lập trình.'},
      ],
      lab: {type: 'sort', intro: 'Với chương trình bảng cửu chương, đầu vào nào là trường hợp đặc biệt nên thử?', groups: ['Trường hợp đặc biệt, nên thử', 'Trường hợp bình thường'],
        items: [
          {text: 'Nhập số 0.', group: 'Trường hợp đặc biệt, nên thử', why: 'Kết quả toàn 0, kiểm tra hợp lý.'},
          {text: 'Nhập số 5.', group: 'Trường hợp bình thường', why: 'Ví dụ thường.'},
          {text: 'Nhập số âm −3.', group: 'Trường hợp đặc biệt, nên thử', why: 'Kiểm tra dấu.'},
          {text: 'Nhập chữ “abc”.', group: 'Trường hợp đặc biệt, nên thử', why: 'Đầu vào sai kiểu.'},
          {text: 'Nhập số 7.', group: 'Trường hợp bình thường', why: 'Ví dụ thường.'},
        ]},
    },
    quiz: [
      q('range(1, 10) trong Python dừng ở đâu?', ['Trước số 10 (đến 9)', 'Ở số 10', 'Ở số 11'], 0, 'Số cuối không được tính.'),
      q('Học lập trình với ChatGPT hiệu quả là?', ['Tự viết trước, nhờ chỉ lỗi', 'Xin code hoàn chỉnh', 'Chép code mạng'], 0, 'Tự làm mới học được.'),
      q('Nhập chữ “abc” vào chương trình cần số thì?', ['Báo lỗi, cần kiểm tra đầu vào', 'Chạy bình thường', 'In bảng chữ'], 0, 'Đầu vào sai kiểu.'),
    ],
  },
};
