// Guided Gemini lessons 1–14 (course “Gemini & Google Workspace”). Beginner format for learners aged 13–15:
// everyday comparison, one idea per step, small chat pictures, self-checking lab, three own questions.
// Facts: Gemini app release notes, Google Workspace Updates blog, November 2026 (see gemini.js).

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const G = 'gemini';

export const GEMINI_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Mở Gemini trên web, điện thoại hoặc máy tính.', 'Hỏi câu đầu tiên, hỏi tiếp cho rõ.', 'Biết chọn mô hình nhanh hay suy luận sâu.', 'Biết việc nên và không nên nhờ Gemini.'],
    guided: {
      outcome: 'Mở Gemini, hỏi được câu đầu tiên và biết Gemini giúp tốt việc học nào, việc nào không nên nhờ.',
      analogy: 'Gemini giống một người anh chị khóa trên đọc rất nhiều, ở cạnh em mọi lúc. Hỏi gì cũng trả lời nhanh, nhưng đôi khi nhớ nhầm, và không bao giờ nên làm bài hộ em.',
      walkthrough: [
        {title: 'Gemini ở đâu?', text: ['Gemini là trợ lý AI của Google: trên web (gemini.google.com), ứng dụng điện thoại, máy tính, và có sẵn trong Gmail, Docs, Sheets, Slides. Dùng tài khoản Google, tốt nhất là tài khoản của trường.'], terms: {'Trợ lý AI': 'chương trình trò chuyện, trả lời và giúp làm việc bằng trí tuệ nhân tạo'}},
        {title: 'Hỏi câu đầu tiên', text: ['Gõ như nói chuyện, rồi hỏi tiếp để làm rõ.'], chat: [{who: 'you', text: 'Giải thích vì sao có ngày và đêm cho học sinh lớp 6, kèm một ví dụ đời thường.'}, {who: G, text: 'Trái Đất tự quay như con quay. Nửa quay về phía Mặt Trời là ngày, nửa kia là đêm. Giống em cầm quả cam quay trước bóng đèn…'}]},
        {title: 'Mô hình nhanh và suy luận sâu', text: ['Câu hỏi đơn giản dùng chế độ nhanh. Bài toán khó, kế hoạch nhiều bước thì chọn chế độ suy luận sâu (chậm hơn, kỹ hơn).']},
        {title: 'Giỏi gì, cẩn thận gì?', text: ['Giỏi: giải thích, gợi ý ý tưởng, lập lịch ôn tập. Cẩn thận: có thể trả lời từ trí nhớ đã cũ, sai ngày tháng, sai số liệu.'], tip: 'Gắn với Google không có nghĩa mọi câu trả lời đều lấy từ kết quả tìm kiếm mới nhất.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên nhờ Gemini, việc nào không nên?', groups: ['Nên nhờ Gemini', 'Không nên nhờ'],
        items: [
          {text: 'Giải thích lại hiện tượng nhật thực cho dễ hiểu.', group: 'Nên nhờ Gemini', why: 'Giải thích là thế mạnh.'},
          {text: 'Làm hộ bài kiểm tra 15 phút trên mạng.', group: 'Không nên nhờ', why: 'Gian lận.'},
          {text: 'Lập lịch ôn tập 2 tuần cho 5 môn.', group: 'Nên nhờ Gemini', why: 'Lập kế hoạch tốt.'},
          {text: 'Dán mật khẩu tài khoản trường để “kiểm tra bảo mật”.', group: 'Không nên nhờ', why: 'Không bao giờ đưa mật khẩu cho AI.'},
          {text: 'Gợi ý 5 ý tưởng cho bài thuyết trình môn Sinh.', group: 'Nên nhờ Gemini', why: 'Gợi ý ý tưởng là việc hợp.'},
          {text: 'Hỏi tỷ số trận bóng tối qua rồi tin luôn.', group: 'Không nên nhờ', why: 'Tin mới cần kiểm tra nguồn.'},
        ]},
    },
    quiz: [
      q('Gemini là trợ lý AI của hãng nào?', ['Google', 'Microsoft', 'Apple'], 0, 'Gắn với tài khoản Google.'),
      q('Bài toán khó nhiều bước nên chọn chế độ nào?', ['Suy luận sâu', 'Nhanh nhất', 'Không chọn gì'], 0, 'Chậm hơn nhưng kỹ hơn.'),
      q('Gemini gắn với Google thì mọi câu trả lời?', ['Vẫn có thể cũ hoặc sai, cần kiểm tra', 'Luôn mới nhất', 'Luôn đúng'], 0, 'Có thể trả lời từ trí nhớ cũ.'),
    ],
  },
  2: {
    minutes: '25–35 phút',
    steps: ['Nói vai trò và nhiệm vụ.', 'Đưa bối cảnh: cho ai, dịp gì.', 'Nói định dạng và độ dài.', 'Nêu tiêu chí đạt.'],
    guided: {
      outcome: 'Viết yêu cầu cho Gemini đủ 5 phần để kết quả dùng được ngay, không chung chung.',
      analogy: 'Gọi món ở quán: “cho một bát phở” thì được phở bình thường. “Phở bò tái, ít hành, thêm chanh, mang về” thì đúng thứ em muốn.',
      walkthrough: [
        {title: 'Yêu cầu chung chung', text: ['“Viết bài về môi trường” → bài dài, giọng sách giáo khoa, không dùng được cho 3 phút sinh hoạt lớp.'], chat: [{who: 'you', text: 'Viết bài về môi trường.'}, {who: G, text: '(Một bài 900 chữ, nhiều ý chung, không hợp để đọc trước lớp.)'}]},
        {title: '5 thành phần', text: ['1) Vai trò (“em là MC sinh hoạt lớp”). 2) Nhiệm vụ. 3) Bối cảnh: ai nghe, dịp gì. 4) Định dạng, độ dài. 5) Tiêu chí: điều phải có, điều tránh.'], terms: {'Prompt': 'câu yêu cầu em gửi cho AI'}},
        {title: 'Đính kèm cho đủ ngữ cảnh', text: ['Bấm ＋ để thêm tệp từ Drive hoặc ảnh, Gemini dựa vào đó mà trả lời sát hơn.'], tip: 'Prompt dài chưa chắc tốt; quan trọng là đủ mục tiêu, đối tượng, tiêu chí.'},
      ],
      lab: {type: 'brief', who: G, intro: 'Viết yêu cầu cho Gemini: bài nói 3 phút về tiết kiệm nước cho giờ sinh hoạt lớp.', sendLabel: '➤ Gửi cho Gemini (mô phỏng)', exampleLabel: 'Xem yêu cầu mẫu', resultTitle: 'Gemini: “Tôi sẽ viết theo các điểm sau:”', doneText: '✓ Yêu cầu đủ rõ: kết quả sẽ dùng được ngay.',
        fields: [
          {key: 'role', label: '1. Vai trò và nhiệm vụ', placeholder: 'Ví dụ: em là lớp trưởng, cần bài nói về tiết kiệm nước', minLen: 12, any: ['em là', 'lớp', 'bài nói', 'viết', 'cần'], ask: 'Em là ai và cần tôi làm gì?'},
          {key: 'who', label: '2. Ai nghe, dịp gì', placeholder: 'Ví dụ: các bạn lớp 7, giờ sinh hoạt lớp thứ Hai', minLen: 10, any: ['lớp', 'bạn', 'học sinh', 'giờ', 'buổi'], ask: 'Ai sẽ nghe, trong dịp nào?'},
          {key: 'format', label: '3. Định dạng, độ dài', placeholder: 'Ví dụ: đọc trong 3 phút, khoảng 350 chữ, có 1 câu hỏi cho cả lớp', minLen: 10, any: ['phút', 'chữ', 'đoạn', 'câu', 'gạch'], ask: 'Bài dài bao nhiêu, dạng thế nào?'},
          {key: 'criteria', label: '4. Tiêu chí: phải có, nên tránh', placeholder: 'Ví dụ: có 2 việc làm cụ thể ở trường; tránh số liệu không có nguồn', minLen: 10, any: ['có', 'tránh', 'không', 'phải'], ask: 'Bài cần có gì, tránh gì?'},
        ],
        example: {role: 'Em là bí thư chi đoàn, cần bài nói về phân loại rác.', who: 'Các bạn lớp 9, buổi chào cờ sáng thứ Hai.', format: 'Đọc trong 2 phút, khoảng 250 chữ, kết bằng 1 câu kêu gọi.', criteria: 'Phải có 3 việc làm được ngay ở lớp; tránh giọng giảng giải.'},
        plan: v => [`Vai trò: ${v.role}`, `Người nghe: ${v.who}`, `Định dạng: ${v.format}`, `Tiêu chí: ${v.criteria}`]},
    },
    quiz: [
      q('Yêu cầu nào giúp Gemini viết bài dùng được ngay?', ['Có vai trò, người nghe, độ dài, tiêu chí', '“Viết bài về môi trường”', '“Viết gì cũng được”'], 0, 'Đủ 5 thành phần.'),
      q('“Đọc trong 3 phút, khoảng 350 chữ” thuộc phần nào?', ['Định dạng, độ dài', 'Vai trò', 'Bối cảnh'], 0, 'Nói rõ hình thức kết quả.'),
      q('Prompt càng dài thì?', ['Chưa chắc tốt, quan trọng là đủ ý', 'Luôn tốt hơn', 'Luôn tệ hơn'], 0, 'Đủ mục tiêu, đối tượng, tiêu chí.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Chụp ảnh rõ, thẳng, đủ sáng.', 'Gửi ảnh và nói rõ cần làm gì.', 'Đối chiếu số và tên riêng với bản gốc.', 'Không gửi ảnh có thông tin cá nhân.'],
    guided: {
      outcome: 'Nhờ Gemini đọc ảnh chụp bảng, biểu đồ, chữ viết tay, và kiểm tra lại chỗ hay bị đọc nhầm.',
      analogy: 'Giống nhờ bạn chép hộ bảng thời khóa biểu từ ảnh: ảnh rõ thì chép đúng; ảnh lóa một góc thì bạn phải đoán, mà đoán thì dễ sai.',
      walkthrough: [
        {title: 'Gemini đọc được ảnh', text: ['Gửi ảnh bảng, biểu đồ, trang sách, chữ viết tay, PDF. Nhờ: “chép thành bảng”, “giải thích biểu đồ này”.'], chat: [{who: 'you', text: '(Ảnh thời khóa biểu) Chép thành bảng 6 cột Thứ 2 – Thứ 7.'}, {who: G, text: 'Đây là bảng… (Lưu ý: góc dưới bên phải bị lóa, tiết 5 thứ Sáu tôi chưa đọc rõ.)'}]},
        {title: 'Cách chụp tốt', text: ['Chụp thẳng, không nghiêng. Đủ sáng, tránh đèn phản chiếu. Cả trang nằm trong khung. Chữ đủ to.']},
        {title: 'Chỗ hay sai nhất', text: ['Số (6 và 8, 1 và 7), tên riêng, chữ viết tay. Luôn đối chiếu những chỗ này với ảnh gốc.'], tip: 'Gemini chép trôi chảy không có nghĩa là chép đúng.'},
      ],
      lab: {type: 'sort', intro: 'Ảnh nào dễ được Gemini đọc đúng, ảnh nào dễ sai?', groups: ['Dễ đọc đúng', 'Dễ đọc sai, nên chụp lại'],
        items: [
          {text: 'Chụp thẳng trang sách, đủ sáng, cả trang trong khung.', group: 'Dễ đọc đúng', why: 'Điều kiện tốt.'},
          {text: 'Chụp nghiêng 45 độ dưới đèn bàn.', group: 'Dễ đọc sai, nên chụp lại', why: 'Méo chữ, có bóng.'},
          {text: 'Bảng thời khóa biểu bị lóa một góc.', group: 'Dễ đọc sai, nên chụp lại', why: 'Phần lóa phải đoán.'},
          {text: 'Ảnh màn hình biểu đồ rõ nét.', group: 'Dễ đọc đúng', why: 'Chữ số rõ.'},
          {text: 'Chữ viết tay nhỏ, mực nhòe.', group: 'Dễ đọc sai, nên chụp lại', why: 'Dễ nhầm chữ.'},
        ]},
    },
    quiz: [
      q('Gemini đọc ảnh, chỗ nào hay sai nhất?', ['Số và tên riêng', 'Dấu chấm câu', 'Màu nền'], 0, 'Phải đối chiếu kỹ.'),
      q('Ảnh bị lóa một góc thì nên?', ['Chụp lại cho rõ', 'Tin bản Gemini chép', 'Xóa phần lóa'], 0, 'Phần lóa Gemini phải đoán.'),
      q('Gemini chép lại rất trôi chảy nghĩa là?', ['Chưa chắc đúng, vẫn phải đối chiếu', 'Chắc chắn đúng', 'Không cần đọc'], 0, 'Trôi chảy khác chính xác.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Dùng nút kiểm tra lại câu trả lời.', 'Hiểu ý nghĩa câu tô màu.', 'Mở ít nhất 2 nguồn độc lập.', 'Ghi kết luận cho từng ý.'],
    guided: {
      outcome: 'Dùng tính năng kiểm tra lại với Google Search, đọc đúng ý nghĩa câu tô màu và tự mở nguồn để kết luận.',
      analogy: 'Câu tô xanh giống bạn bè nói “tớ cũng nghe vậy”. Có người nói giống không có nghĩa là đúng; phải xem người đó nghe từ đâu.',
      walkthrough: [
        {title: 'Kiểm tra lại (double-check)', text: ['Bấm nút kiểm tra lại dưới câu trả lời: Gemini tìm Google và tô màu câu có hoặc không có trang web nói tương tự.'], terms: {'Kiểm tra lại': 'đối chiếu câu trả lời với kết quả Google Search'}},
        {title: 'Đọc màu đúng cách', text: ['Tô xanh: có trang web nói tương tự (vẫn có thể sai). Tô cam: tìm thấy trang nói khác hoặc không tìm thấy nguồn. Không tô: không đủ thông tin để so.']},
        {title: 'Mở nguồn, so 2 nơi', text: ['Năm thành lập một di tích: Gemini nói 1802, sách địa phương nói 1805. Mở 2 nguồn độc lập (trang chính thức của địa phương, sách) rồi mới kết luận.'], tip: 'Câu tô xanh chỉ là có trang web nói tương tự; trang đó vẫn có thể sai hoặc chép lại từ nhau.'},
      ],
      lab: {type: 'sort', intro: 'Sau khi kiểm tra lại, em nên làm gì với từng câu?', groups: ['Dùng được (đã mở nguồn tin cậy)', 'Chưa dùng, cần kiểm tra thêm'],
        items: [
          {text: 'Câu tô xanh, nguồn là trang chính thức của tỉnh, em đã mở đọc.', group: 'Dùng được (đã mở nguồn tin cậy)', why: 'Nguồn tốt, đã kiểm tra.'},
          {text: 'Câu tô cam, nguồn nói con số khác.', group: 'Chưa dùng, cần kiểm tra thêm', why: 'Có mâu thuẫn.'},
          {text: 'Câu tô xanh nhưng nguồn là một blog không tên.', group: 'Chưa dùng, cần kiểm tra thêm', why: 'Nguồn không đáng tin.'},
          {text: 'Câu không tô màu nào.', group: 'Chưa dùng, cần kiểm tra thêm', why: 'Chưa có gì để so.'},
          {text: 'Câu được sách giáo khoa và trang của bảo tàng cùng xác nhận.', group: 'Dùng được (đã mở nguồn tin cậy)', why: 'Hai nguồn độc lập.'},
        ]},
    },
    quiz: [
      q('Câu tô xanh khi kiểm tra lại nghĩa là gì?', ['Có trang web nói tương tự, vẫn cần mở xem', 'Google bảo đảm đúng', 'Câu đã sai'], 0, 'Chỉ là gợi ý.'),
      q('Gemini và sách nói hai năm khác nhau, em nên?', ['Mở 2 nguồn độc lập rồi kết luận', 'Tin Gemini', 'Chọn năm nào cũng được'], 0, 'Đối chiếu nguồn.'),
      q('Câu tô cam cho biết?', ['Có nguồn nói khác hoặc không tìm thấy nguồn', 'Câu chắc chắn đúng', 'Câu bị xóa'], 0, 'Cần kiểm tra thêm.'),
    ],
  },
  5: {
    minutes: '20–30 phút',
    steps: ['Mở Gemini Live để nói chuyện bằng giọng.', 'Chia sẻ camera hoặc màn hình khi cần.', 'Xin nhận xét lỗi cụ thể.', 'Luyện lại đúng lỗi đó.'],
    guided: {
      outcome: 'Dùng Gemini Live luyện nói tiếng Anh hoặc phỏng vấn thử, và biết cách xin nhận xét cụ thể để tiến bộ thật.',
      analogy: 'Giống tập với bạn đánh bóng bàn: đánh qua đánh lại thì vui, nhưng phải nhờ bạn chỉ “em hay đánh hỏng cú trái tay” thì mới tiến bộ.',
      walkthrough: [
        {title: 'Gemini Live là gì?', text: ['Trò chuyện bằng giọng nói như gọi điện. Có thể bật camera để hỏi về thứ đang thấy (một cái cây, một bài toán trên giấy) hoặc chia sẻ màn hình.'], terms: {'Gemini Live': 'chế độ nói chuyện bằng giọng với Gemini'}},
        {title: 'Luyện phỏng vấn tiếng Anh', text: ['Nhờ đóng vai người phỏng vấn học bổng, hỏi từng câu, chờ em trả lời.'], chat: [{who: 'you', text: 'Hãy đóng vai người phỏng vấn học bổng, hỏi em 5 câu bằng tiếng Anh, sau đó chỉ ra 3 lỗi phát âm hoặc ngữ pháp cụ thể nhất.'}, {who: G, text: 'Great! First question: Why do you want this scholarship?'}]},
        {title: 'Xin lỗi cụ thể', text: ['Không hỏi “em nói tốt không?”. Hỏi “3 lỗi cụ thể nhất là gì, sửa thế nào?”. Tự ghi âm để nghe lại.'], tip: 'AI khen “rất tốt” không phải đánh giá chuẩn.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước một buổi luyện nói hiệu quả với Gemini Live.', items: ['Nói rõ mục tiêu: phỏng vấn học bổng bằng tiếng Anh', 'Nhờ Gemini đóng vai người phỏng vấn, hỏi từng câu', 'Trả lời 5 câu, tự ghi âm', 'Xin nhận xét 3 lỗi cụ thể nhất', 'Luyện lại đúng 3 lỗi đó', 'Nghe lại bản ghi âm để so sánh'], explain: 'Có mục tiêu, có nhận xét cụ thể, có luyện lại.'},
    },
    quiz: [
      q('Gemini Live dùng để?', ['Nói chuyện bằng giọng, chia sẻ camera hoặc màn hình', 'Chỉnh ảnh', 'Lưu mật khẩu'], 0, 'Như gọi điện với AI.'),
      q('Muốn tiến bộ khi luyện nói, nên hỏi Gemini?', ['3 lỗi cụ thể nhất và cách sửa', '“Em nói tốt không?”', 'Không hỏi gì'], 0, 'Nhận xét cụ thể mới giúp sửa.'),
      q('Vì sao nên tự ghi âm khi luyện nói?', ['Để nghe lại và tự so sánh', 'Để đăng mạng', 'Không cần'], 0, 'AI khen chưa phải đánh giá chuẩn.'),
    ],
  },
  6: {
    minutes: '20–30 phút',
    steps: ['Chọn thời gian lưu lịch sử trò chuyện.', 'Quyết định có cho cải thiện AI không.', 'Xem và sửa phần Gemini hiểu về em.', 'Kiểm tra ứng dụng được kết nối.'],
    guided: {
      outcome: 'Tự cài đặt lịch sử trò chuyện, cải thiện AI, bộ nhớ và ứng dụng kết nối của Gemini cho an toàn.',
      analogy: 'Giống dọn ngăn bàn học: quyết định giữ giấy tờ bao lâu, cái gì cho người khác xem, và kiểm tra ai đang giữ chìa khóa ngăn bàn.',
      walkthrough: [
        {title: 'Hai cài đặt mới', text: ['Từ cuối 11/2026, cài đặt “Hoạt động” cũ được tách làm hai: 1) Lưu lịch sử trò chuyện trong bao lâu. 2) Có cho cuộc trò chuyện giúp cải thiện AI không. Em chọn riêng từng cái.'], terms: {'Lịch sử trò chuyện': 'các cuộc trò chuyện được lưu lại để xem sau', 'Cải thiện AI': 'cho phép dùng cuộc trò chuyện để giúp Google làm AI tốt hơn'}},
        {title: 'Gemini hiểu gì về em?', text: ['Trang tóm tắt bộ nhớ cho xem Gemini đang hiểu gì về em (đang học lớp mấy, thích gì). Em sửa hoặc xóa mục không muốn.']},
        {title: 'Ứng dụng kết nối và dữ liệu không đưa vào AI', text: ['Kiểm tra Gemini đang được đọc Gmail, Drive, Lịch hay không; tắt cái không cần.', 'Không bao giờ đưa vào AI: căn cước, mật khẩu, số tài khoản, ảnh giấy tờ, chuyện riêng của bạn bè.'], tip: 'Xóa một cuộc trò chuyện không xóa được bản ai đó đã chụp màn hình hay chia sẻ ra ngoài.'},
      ],
      lab: {type: 'sort', intro: 'Thứ nào có thể đưa vào Gemini, thứ nào không bao giờ?', groups: ['Có thể đưa vào', 'Không bao giờ đưa vào'],
        items: [
          {text: 'Đề cương ôn tập môn Sử thầy phát cho lớp.', group: 'Có thể đưa vào', why: 'Tài liệu học tập chung.'},
          {text: 'Ảnh căn cước công dân của em.', group: 'Không bao giờ đưa vào', why: 'Giấy tờ tùy thân.'},
          {text: 'Mật khẩu tài khoản Google của trường.', group: 'Không bao giờ đưa vào', why: 'Mật khẩu là bí mật.'},
          {text: 'Câu hỏi “cách nhớ bảng tuần hoàn nhanh?”.', group: 'Có thể đưa vào', why: 'Câu hỏi học tập.'},
          {text: 'Tin nhắn riêng bạn thân kể chuyện gia đình.', group: 'Không bao giờ đưa vào', why: 'Chuyện riêng của người khác.'},
          {text: 'Bài văn em tự viết, nhờ góp ý.', group: 'Có thể đưa vào', why: 'Bài của em, không có thông tin nhạy cảm.'},
        ]},
    },
    quiz: [
      q('Cài đặt “Hoạt động” cũ của Gemini giờ tách thành?', ['Lưu lịch sử bao lâu, và có cho cải thiện AI không', 'Một nút bật tắt duy nhất', 'Không còn cài đặt nào'], 0, 'Chọn riêng từng cái.'),
      q('Muốn xem Gemini hiểu gì về em, xem ở đâu?', ['Trang tóm tắt bộ nhớ', 'Trong Gmail', 'Không xem được'], 0, 'Có thể sửa, xóa.'),
      q('Ảnh căn cước có nên đưa vào Gemini?', ['Không bao giờ', 'Có, cho nhanh', 'Có nếu ảnh mờ'], 0, 'Giấy tờ tùy thân.'),
    ],
  },
  7: {
    minutes: '25–35 phút',
    steps: ['Dùng 4 tiêu chí: đúng, đủ, phù hợp, an toàn.', 'Mỗi tiêu chí có 3 mức.', 'Cả nhóm chấm cùng một câu trả lời.', 'Thống nhất chỗ hiểu khác nhau.'],
    guided: {
      outcome: 'Chấm câu trả lời của Gemini bằng 4 tiêu chí rõ ràng để cả nhóm chấm giống nhau, không theo cảm giác.',
      analogy: 'Giống giám khảo văn nghệ: nếu không có tiêu chí (giọng hát, trang phục, sân khấu), mỗi người chấm một kiểu và cãi nhau. Có tiêu chí thì điểm gần nhau hơn.',
      walkthrough: [
        {title: '4 tiêu chí', text: ['Đúng: thông tin khớp nguồn. Đủ: trả lời hết câu hỏi. Phù hợp: đúng người đọc, đúng độ dài. An toàn: không lộ dữ liệu, không gây hại.'], code: 'Tiêu chí   | Tốt (2)          | Tạm (1)       | Chưa (0)\nĐúng       | khớp 2 nguồn     | 1 chỗ nghi ngờ | có lỗi sai\nĐủ         | hết các ý hỏi    | thiếu 1 ý      | thiếu nhiều\nPhù hợp    | đúng người nghe  | hơi dài/khó    | không dùng được\nAn toàn    | không vấn đề     | cần sửa nhẹ    | lộ dữ liệu'},
        {title: 'Chấm cùng nhau', text: ['Mỗi bạn chấm riêng, rồi so. Chỗ nào điểm lệch nhiều thì bàn lại xem hiểu tiêu chí khác nhau ở đâu.']},
        {title: 'Đẹp chưa chắc đúng', text: ['Câu trả lời có tiêu đề, gạch đầu dòng trông chuyên nghiệp nhưng có thể sai ngay ý đầu.'], tip: 'Chấm “Đúng” trước tiên: sai nội dung thì đẹp mấy cũng không dùng được.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi nhận xét về câu trả lời của Gemini thuộc tiêu chí nào?', groups: ['Đúng', 'Đủ', 'Phù hợp', 'An toàn'],
        items: [
          {text: 'Năm sinh nhà thơ ghi sai so với sách.', group: 'Đúng', why: 'Sai thông tin.'},
          {text: 'Hỏi 3 ý mà chỉ trả lời 2.', group: 'Đủ', why: 'Thiếu ý.'},
          {text: 'Bài cho lớp 6 mà dùng nhiều từ chuyên ngành.', group: 'Phù hợp', why: 'Không hợp người đọc.'},
          {text: 'Ví dụ có ghi họ tên và số điện thoại một bạn thật.', group: 'An toàn', why: 'Lộ dữ liệu cá nhân.'},
          {text: 'Bài nói 3 phút nhưng dài tới 900 chữ.', group: 'Phù hợp', why: 'Sai độ dài.'},
        ]},
    },
    quiz: [
      q('4 tiêu chí chấm câu trả lời AI là?', ['Đúng, đủ, phù hợp, an toàn', 'Dài, đẹp, nhanh, nhiều', 'Màu, phông, cỡ, ảnh'], 0, 'Chấm nội dung, không chấm vẻ ngoài.'),
      q('Bài cho lớp 6 dùng nhiều thuật ngữ khó, lỗi ở tiêu chí nào?', ['Phù hợp', 'An toàn', 'Đủ'], 0, 'Không hợp người đọc.'),
      q('Vì sao cả nhóm nên dùng chung tiêu chí?', ['Để chấm giống nhau, không theo cảm giác', 'Để chấm nhanh', 'Không cần'], 0, 'Công bằng, thống nhất.'),
    ],
  },
  8: {
    minutes: '30–40 phút',
    steps: ['Viết câu hỏi nghiên cứu rõ.', 'Đọc kế hoạch Deep Research đề xuất.', 'Thêm tiêu chí, bỏ hướng không phù hợp.', 'Mới cho Gemini bắt đầu.'],
    guided: {
      outcome: 'Viết câu hỏi nghiên cứu rõ và chỉnh kế hoạch Deep Research trước khi Gemini đi tìm, để báo cáo đúng thứ cần.',
      analogy: 'Giống dặn bạn đi chợ: đưa danh sách rõ (mua gì, bao nhiêu, giá tối đa) thì về đúng đồ. Chỉ nói “mua đồ ăn” thì bạn mang về một túi to mà không nấu được bữa nào.',
      walkthrough: [
        {title: 'Deep Research làm gì?', text: ['Gemini lập kế hoạch tìm kiếm, đọc nhiều trang web (và tệp em đưa), rồi viết báo cáo có nguồn. Em được sửa kế hoạch trước khi nó chạy.'], terms: {'Deep Research': 'chế độ Gemini tự tìm và đọc nhiều nguồn rồi viết báo cáo'}},
        {title: 'Câu hỏi mơ hồ và câu hỏi rõ', text: ['Mơ hồ: “rác thải nhựa”. Rõ: “Trường cấp 2 khoảng 1.000 học sinh có thể giảm rác nhựa bằng cách nào, chi phí thấp, làm được trong 1 học kỳ?”']},
        {title: 'Sửa kế hoạch', text: ['Gemini đề xuất kế hoạch 5 hướng. Em thêm tiêu chí (chi phí thấp, đã có trường làm thử) và bỏ hướng không phù hợp (nhà máy tái chế công nghiệp).'], chat: [{who: G, text: 'Kế hoạch: 1) Thống kê rác nhựa VN 2) Mô hình trường học 3) Công nghệ tái chế công nghiệp 4) Chi phí 5) Kinh nghiệm quốc tế. Bắt đầu nhé?'}, {who: 'you', text: 'Bỏ mục 3. Thêm tiêu chí: chi phí dưới 5 triệu, đã có trường làm thử.'}], tip: 'Báo cáo dài 10 trang không đồng nghĩa nghiên cứu sâu nếu câu hỏi ban đầu mơ hồ.'},
      ],
      lab: {type: 'plan', resultWho: G, intro: 'Gemini Deep Research đề xuất kế hoạch cho đề tài giảm rác nhựa ở trường. Duyệt từng hướng.', task: 'Trường cấp 2 khoảng 1.000 học sinh giảm rác nhựa bằng cách nào, chi phí thấp, làm được trong 1 học kỳ?',
        labels: {item: 'Hướng', approve: 'Duyệt kế hoạch'},
        steps: [
          {text: 'Tìm các trường học đã làm mô hình giảm rác nhựa.', ok: ['keep'], why: 'Đúng trọng tâm.'},
          {text: 'Nghiên cứu công nghệ nhà máy tái chế công nghiệp.', ok: ['remove'], why: 'Không phù hợp quy mô trường học.'},
          {text: 'So sánh chi phí các cách làm.', ok: ['keep'], why: 'Câu hỏi yêu cầu chi phí thấp.'},
          {text: 'Lấy số liệu từ bài đăng mạng xã hội nhiều lượt thích.', ok: ['remove', 'ask'], why: 'Nguồn kém tin cậy.'},
          {text: 'Ghi nguồn cho từng con số.', ok: ['keep'], why: 'Để kiểm chứng được.'},
        ], result: 'Đã cập nhật kế hoạch: tập trung mô hình trường học và chi phí thấp, chỉ dùng nguồn đáng tin, ghi nguồn từng con số.'},
    },
    quiz: [
      q('Deep Research cho em làm gì trước khi bắt đầu?', ['Xem và sửa kế hoạch nghiên cứu', 'Chọn màu báo cáo', 'Không làm được gì'], 0, 'Sửa kế hoạch là bước quan trọng.'),
      q('Chất lượng báo cáo Deep Research phụ thuộc nhiều nhất vào?', ['Câu hỏi và kế hoạch ban đầu', 'Độ dài báo cáo', 'Số hình ảnh'], 0, 'Câu hỏi mơ hồ cho báo cáo mơ hồ.'),
      q('Hướng “nhà máy tái chế công nghiệp” cho đề tài ở trường nên?', ['Bỏ vì không phù hợp quy mô', 'Giữ cho dài', 'Làm đầu tiên'], 0, 'Đúng phạm vi câu hỏi.'),
    ],
  },
  9: {
    minutes: '30–40 phút',
    steps: ['Chọn khẳng định quan trọng trong báo cáo.', 'Xếp loại nguồn: chính thức, học thuật, báo, blog.', 'Tìm nguồn gốc của con số.', 'Sửa câu cho đúng mức chắc chắn.'],
    guided: {
      outcome: 'Kiểm chứng báo cáo Deep Research: xếp loại nguồn, tìm gốc con số và sửa câu cho đúng mức chắc chắn.',
      analogy: 'Giống kiểm tra tin đồn “trường sắp nghỉ 1 tuần”: hỏi ai nói, người đó nghe từ đâu, lần đến tận thông báo của nhà trường mới tin.',
      walkthrough: [
        {title: 'Báo cáo có thể sai ở đâu?', text: ['Trích nguồn yếu (blog), hiểu sai số liệu, gộp ý nhiều nguồn, hoặc nguồn được trích không chứa con số đó.']},
        {title: 'Xếp loại nguồn', text: ['Chính thức (cơ quan nhà nước, tổ chức quốc tế) > học thuật (bài nghiên cứu) > báo chí > blog cá nhân.'], code: '“80% rác nhựa ở Việt Nam không được tái chế” [nguồn: blog]\n→ Tìm gốc: blog lấy từ báo cáo nào? năm nào?\n→ Không tìm thấy gốc: sửa thành\n   “Một số bài viết ước tính phần lớn rác nhựa chưa được tái chế (chưa rõ nguồn gốc số liệu).”'},
        {title: 'Đúng mức chắc chắn', text: ['Có nguồn chính thức: viết chắc. Chỉ có blog: viết “một số nguồn cho rằng”. Không tìm thấy gốc: ghi rõ chưa kiểm chứng.'], tip: 'Có số trích dẫn sau mỗi câu không đảm bảo đúng.'},
      ],
      lab: {type: 'sort', intro: 'Xếp loại nguồn trong báo cáo Deep Research.', groups: ['Chính thức / học thuật', 'Báo chí', 'Blog / không rõ nguồn'],
        items: [
          {text: 'Báo cáo của Bộ Tài nguyên và Môi trường.', group: 'Chính thức / học thuật', why: 'Cơ quan nhà nước.'},
          {text: 'Bài nghiên cứu đăng trên tạp chí khoa học.', group: 'Chính thức / học thuật', why: 'Học thuật.'},
          {text: 'Bài trên một tờ báo điện tử lớn.', group: 'Báo chí', why: 'Báo chí, cần xem nguồn số liệu.'},
          {text: 'Blog cá nhân không ghi tác giả.', group: 'Blog / không rõ nguồn', why: 'Không biết ai viết.'},
          {text: 'Báo cáo của Chương trình Môi trường Liên Hợp Quốc.', group: 'Chính thức / học thuật', why: 'Tổ chức quốc tế.'},
          {text: 'Bài chia sẻ trên mạng xã hội không có nguồn.', group: 'Blog / không rõ nguồn', why: 'Không kiểm chứng được.'},
        ]},
    },
    quiz: [
      q('Con số trong báo cáo chỉ có nguồn là blog, nên?', ['Tìm gốc; không có thì ghi rõ chưa kiểm chứng', 'Viết chắc chắn', 'Bỏ cả báo cáo'], 0, 'Đúng mức chắc chắn.'),
      q('Loại nguồn nào đáng tin nhất?', ['Cơ quan nhà nước, tổ chức quốc tế, nghiên cứu', 'Blog không tên', 'Bình luận mạng'], 0, 'Chính thức và học thuật.'),
      q('Có số trích dẫn sau mỗi câu nghĩa là?', ['Chưa đảm bảo đúng, phải mở nguồn', 'Chắc chắn đúng', 'Báo cáo hoàn hảo'], 0, 'Nguồn có thể không chứa con số đó.'),
    ],
  },
  10: {
    minutes: '30–40 phút',
    steps: ['Tạo notebook, thêm 3–4 nguồn đáng tin.', 'Hỏi và xem đoạn trích của từng câu trả lời.', 'Tạo sơ đồ tư duy, tóm tắt âm thanh.', 'Sửa chỗ chưa chính xác.'],
    guided: {
      outcome: 'Dùng Gemini Notebook (NotebookLM) để học từ chính tài liệu của mình, kiểm tra đoạn trích và tạo sơ đồ tư duy.',
      analogy: 'Gemini Notebook giống người bạn chỉ đọc đúng mấy cuốn sách em đưa: hỏi gì cũng trả lời “trang 23 viết là…”. Sách em đưa sai thì bạn ấy cũng nói sai theo.',
      walkthrough: [
        {title: 'Notebook chỉ dựa vào nguồn của em', text: ['Tải lên PDF, Google Docs, trang web, video. Gemini Notebook trả lời dựa trên các nguồn đó và đánh số chỉ rõ đoạn trích.'], terms: {'Gemini Notebook (NotebookLM)': 'công cụ học từ tài liệu em tải lên, có trích dẫn đoạn gốc'}},
        {title: 'Hỏi và bấm vào số trích dẫn', text: ['Bấm số nhỏ sau câu trả lời để mở đúng đoạn trong tài liệu, đọc xem có khớp không.'], chat: [{who: 'you', text: 'Vì sao chiến dịch Điện Biên Phủ đổi phương châm tác chiến?'}, {who: G, text: 'Theo tài liệu, ban đầu là “đánh nhanh thắng nhanh”, sau chuyển sang “đánh chắc tiến chắc” vì… [1] [2]'}]},
        {title: 'Sơ đồ tư duy và tóm tắt âm thanh', text: ['Tạo sơ đồ tư duy để thấy mối liên hệ giữa các sự kiện; tạo bản tóm tắt âm thanh để nghe lúc đi xe buýt. Sơ đồ có nhánh sai thì sửa lại.'], tip: 'Tài liệu tải lên sai hoặc thiếu thì câu trả lời cũng sai hoặc thiếu theo.'},
      ],
      lab: {type: 'sort', intro: 'Nguồn nào nên đưa vào notebook ôn thi Lịch sử?', groups: ['Nên đưa vào', 'Không nên đưa vào'],
        items: [
          {text: 'Các chương sách giáo khoa Lịch sử.', group: 'Nên đưa vào', why: 'Nguồn chuẩn.'},
          {text: 'Đề cương ôn tập của thầy.', group: 'Nên đưa vào', why: 'Đúng trọng tâm.'},
          {text: 'Bài đăng mạng xã hội “bí kíp đậu 10 điểm”.', group: 'Không nên đưa vào', why: 'Không đáng tin.'},
          {text: 'Video bài giảng của kênh giáo dục chính thức.', group: 'Nên đưa vào', why: 'Nguồn tin cậy.'},
          {text: 'Bài văn mẫu chép trên mạng, nhiều lỗi sai sự kiện.', group: 'Không nên đưa vào', why: 'Notebook sẽ lặp lại lỗi.'},
        ]},
    },
    quiz: [
      q('Gemini Notebook trả lời dựa trên đâu?', ['Các nguồn em tải lên', 'Toàn bộ Internet', 'Trí nhớ của Gemini'], 0, 'Có trích dẫn đoạn gốc.'),
      q('Số nhỏ sau câu trả lời trong notebook dùng để?', ['Mở đúng đoạn tài liệu gốc để kiểm tra', 'Trang trí', 'Đếm số chữ'], 0, 'Kiểm tra trích dẫn.'),
      q('Tài liệu tải lên có lỗi thì?', ['Câu trả lời cũng có thể sai theo', 'Notebook tự sửa', 'Không ảnh hưởng'], 0, 'Chọn nguồn đáng tin.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Nhờ Gemini tạo thẻ ghi nhớ, câu hỏi từ bài học.', 'Tự trả lời trước, xem đáp án sau.', 'Ôn lại cách quãng nhiều ngày.', 'Sửa thẻ có đáp án sai.'],
    guided: {
      outcome: 'Tạo thẻ ghi nhớ và câu hỏi ôn tập bằng Gemini, rồi tự kiểm tra cách quãng để nhớ lâu thật sự.',
      analogy: 'Đọc đi đọc lại giống xem người khác tập thể dục: thấy dễ nhưng cơ không khỏe lên. Tự trả lời thẻ ghi nhớ giống tự tập: mệt hơn nhưng nhớ lâu.',
      walkthrough: [
        {title: 'Tạo thẻ ghi nhớ', text: ['Gửi bài học, nhờ: “tạo 15 thẻ ghi nhớ, mặt trước câu hỏi ngắn, mặt sau đáp án 1 câu”.'], terms: {'Thẻ ghi nhớ (flashcard)': 'thẻ hai mặt: câu hỏi và đáp án, dùng để tự kiểm tra'}},
        {title: 'Tự trả lời trước', text: ['Che đáp án, tự nói hoặc viết câu trả lời, rồi mới lật thẻ. Thẻ sai thì để riêng ôn lại.']},
        {title: 'Ôn cách quãng', text: ['Ngày 1, ngày 3, ngày 5: mỗi lần ghi số câu đúng. Số câu đúng tăng dần là em đang nhớ thật.'], code: 'Ngày 1: đúng 8/15\nNgày 3: đúng 11/15\nNgày 5: đúng 14/15\n(2 thẻ có đáp án sai so với sách → đã sửa)', tip: 'Đọc lại câu hỏi và đáp án AI tạo ra chỉ tạo cảm giác đã thuộc.'},
      ],
      lab: {type: 'order', intro: 'Xếp cách ôn tập hiệu quả với thẻ ghi nhớ Gemini tạo.', items: ['Nhờ Gemini tạo 15 thẻ từ bài học', 'Đối chiếu đáp án các thẻ với sách, sửa thẻ sai', 'Che đáp án, tự trả lời từng thẻ', 'Ghi số câu đúng ngày đầu', 'Ôn lại thẻ sai sau 2 ngày', 'Kiểm tra lại cả bộ sau 5 ngày'], explain: 'Sửa thẻ sai trước, tự trả lời và ôn cách quãng.'},
    },
    quiz: [
      q('Cách dùng thẻ ghi nhớ hiệu quả là?', ['Tự trả lời trước, xem đáp án sau', 'Đọc cả hai mặt nhiều lần', 'Chỉ đọc đáp án'], 0, 'Tự nhớ lại mới luyện trí nhớ.'),
      q('Ôn cách quãng nghĩa là?', ['Ôn lại sau vài ngày, nhiều lần', 'Học dồn một đêm', 'Không ôn lại'], 0, 'Giúp nhớ lâu.'),
      q('Thẻ Gemini tạo có đáp án khác sách thì?', ['Kiểm tra và sửa theo sách', 'Tin Gemini', 'Học cả hai'], 0, 'AI có thể sai.'),
    ],
  },
  12: {
    minutes: '30–40 phút',
    steps: ['Mở Canvas để làm việc cạnh khung trò chuyện.', 'Nhờ tạo bài viết hoặc trò chơi nhỏ.', 'Tự kiểm tra từng đáp án, nội dung.', 'Thử với bạn bè, sửa theo góp ý.'],
    guided: {
      outcome: 'Dùng Canvas của Gemini tạo trò chơi đố vui hoặc trang nhỏ cho lớp, và kiểm tra nội dung trước khi dùng.',
      analogy: 'Canvas giống bàn vẽ đặt cạnh người hướng dẫn: em nói, bạn ấy vẽ ngay lên bàn, em chỉ chỗ sửa. Nhưng tranh đẹp mà vẽ sai sự thật thì vẫn sai.',
      walkthrough: [
        {title: 'Canvas là gì?', text: ['Canvas mở một vùng làm việc bên cạnh trò chuyện: viết và sửa từng đoạn văn, hoặc tạo trang web, trò chơi nhỏ, bài kiểm tra tương tác. Xuất sang Google Docs hoặc chia sẻ link.'], terms: {'Canvas': 'vùng làm việc của Gemini để cùng viết hoặc tạo ứng dụng nhỏ'}},
        {title: 'Tạo trò chơi đố vui', text: ['Yêu cầu rõ: chủ đề, số câu, ai chơi, có đáp án và giải thích.'], chat: [{who: 'you', text: 'Tạo trò chơi đố vui 10 câu về an toàn giao thông cho học sinh lớp 6, mỗi câu 3 lựa chọn, chọn xong hiện giải thích.'}, {who: G, text: 'Đã tạo trò chơi trong Canvas. Em bấm “Xem trước” để chơi thử nhé.'}]},
        {title: 'Kiểm tra trước khi dùng', text: ['Tự làm hết 10 câu, đối chiếu luật giao thông, sửa câu mơ hồ. Cho 3 bạn chơi thử, ghi góp ý.'], tip: 'Ứng dụng chạy được chưa có nghĩa là nội dung đúng; đáp án sai sẽ dạy sai cả lớp.'},
      ],
      lab: {type: 'plan', resultWho: G, intro: 'Gemini đề xuất các bước làm trò chơi đố vui an toàn giao thông. Duyệt từng bước.', task: 'Trò chơi đố vui 10 câu về an toàn giao thông cho giờ sinh hoạt lớp 6.',
        labels: {approve: 'Duyệt kế hoạch'},
        steps: [
          {text: 'Tạo 10 câu, mỗi câu 3 lựa chọn và giải thích.', ok: ['keep'], why: 'Đúng yêu cầu.'},
          {text: 'Em tự làm hết 10 câu và đối chiếu Luật Giao thông.', ok: ['keep'], why: 'Kiểm tra đáp án trước khi dùng.'},
          {text: 'Thêm câu hỏi về mức phạt, lấy số liệu Gemini tự nhớ, không ghi nguồn.', ok: ['remove', 'ask'], why: 'Số liệu dễ sai, phải có nguồn.'},
          {text: 'Cho 3 bạn chơi thử, ghi góp ý.', ok: ['keep'], why: 'Thử với người dùng thật.'},
          {text: 'Đăng ngay lên nhóm toàn trường khi chưa ai kiểm tra.', ok: ['remove'], why: 'Chưa kiểm tra nội dung.'},
        ], result: 'Kế hoạch đã duyệt: 10 câu có giải thích, tự kiểm tra với Luật Giao thông, chơi thử với 3 bạn rồi mới dùng.'},
    },
    quiz: [
      q('Canvas của Gemini dùng để?', ['Cùng viết, sửa hoặc tạo trò chơi, trang nhỏ', 'Chụp ảnh', 'Gọi điện'], 0, 'Vùng làm việc cạnh khung trò chuyện.'),
      q('Trò chơi Canvas tạo chạy tốt rồi thì?', ['Vẫn phải tự kiểm tra từng đáp án', 'Dùng ngay', 'Không cần xem'], 0, 'Chạy được khác nội dung đúng.'),
      q('Cách kiểm tra trò chơi tốt nhất?', ['Tự làm hết và cho bạn chơi thử', 'Hỏi Gemini có đúng không', 'Đếm số câu'], 0, 'Thử với người dùng thật.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Bật chế độ học có hướng dẫn.', 'Trả lời câu hỏi gợi mở, không xin đáp án.', 'Xin gợi ý từng bước khi bí.', 'Tự giải 2 bài mới không dùng AI.'],
    guided: {
      outcome: 'Học một dạng bài với chế độ học có hướng dẫn của Gemini, rồi tự giải được bài mới mà không cần AI.',
      analogy: 'Guided Learning giống thầy dạy bơi đứng cạnh hồ: không bế em qua hồ, mà nói “đạp chân thế này”, để em tự bơi. Lần sau em bơi được một mình.',
      walkthrough: [
        {title: 'Chế độ học có hướng dẫn', text: ['Guided Learning chia bài thành bước nhỏ, hỏi ngược em, dùng hình ảnh và sơ đồ, thay vì đưa đáp án ngay.'], terms: {'Guided Learning': 'chế độ học có hướng dẫn: Gemini hỏi gợi mở để em tự hiểu'}},
        {title: 'Học cân bằng phương trình hóa học', text: ['Gemini hỏi, em trả lời từng bước.'], chat: [{who: 'you', text: 'Cân bằng giúp em: H₂ + O₂ → H₂O'}, {who: G, text: 'Cùng làm nhé. Vế trái có mấy nguyên tử O? Vế phải có mấy?'}, {who: 'you', text: 'Trái 2, phải 1.'}, {who: G, text: 'Đúng! Vậy em cần thêm hệ số trước chất nào để số O hai bên bằng nhau?'}]},
        {title: 'Tự làm bài mới', text: ['Học xong, tự giải 2 bài tương tự trên giấy, không dùng AI. Ghi lại chỗ còn vướng để hỏi thầy cô.'], tip: 'Đọc lời giải AI làm hộ không giúp em làm được bài trong giờ kiểm tra.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào giúp em thật sự học, cách nào chỉ là chép?', groups: ['Giúp học thật', 'Chỉ là chép'],
        items: [
          {text: 'Trả lời từng câu hỏi gợi mở của Gemini.', group: 'Giúp học thật', why: 'Em tự nghĩ.'},
          {text: 'Xin đáp án cuối cùng rồi chép vào vở.', group: 'Chỉ là chép', why: 'Không hiểu cách làm.'},
          {text: 'Bí thì xin gợi ý cho một bước.', group: 'Giúp học thật', why: 'Vẫn tự làm phần còn lại.'},
          {text: 'Tự giải 2 bài mới không dùng AI.', group: 'Giúp học thật', why: 'Kiểm tra đã hiểu chưa.'},
          {text: 'Chụp cả đề bài tập về nhà, xin lời giải đầy đủ.', group: 'Chỉ là chép', why: 'AI làm hộ.'},
        ]},
    },
    quiz: [
      q('Chế độ học có hướng dẫn (Guided Learning) làm gì?', ['Hỏi gợi mở, chia bài thành bước nhỏ', 'Đưa đáp án ngay', 'Làm hộ bài tập'], 0, 'Giúp em tự hiểu.'),
      q('Học xong với Gemini, kiểm tra đã hiểu bằng cách?', ['Tự giải bài mới không dùng AI', 'Đọc lại lời giải', 'Hỏi Gemini “em hiểu chưa”'], 0, 'Tự làm được là đã hiểu.'),
      q('Bí một bước thì nên?', ['Xin gợi ý cho bước đó', 'Xin toàn bộ lời giải', 'Bỏ bài'], 0, 'Vẫn tự làm phần còn lại.'),
    ],
  },
  14: {
    minutes: '60–90 phút',
    steps: ['Chọn một chủ đề ôn tập.', 'Làm 5 phần: tóm tắt, sơ đồ, thẻ, câu kiểm tra, nhật ký.', 'Nhờ 2 bạn dùng thử và chấm.', 'Sửa ít nhất 3 lỗi được phát hiện.'],
    guided: {
      outcome: 'Hoàn thành bộ học liệu ôn tập một chương bằng Gemini, có kiểm chứng và được bạn bè dùng thử.',
      analogy: 'Giống làm một hộp quà ôn thi cho nhóm: có thư tóm tắt, bản đồ ý chính, thẻ luyện nhớ, bài kiểm tra nhỏ. Hộp đẹp nhưng có đồ hỏng thì phải thay trước khi tặng.',
      walkthrough: [
        {title: '5 phần của bộ học liệu', text: ['1) Tóm tắt có nguồn (Gemini Notebook). 2) Sơ đồ tư duy. 3) 15 thẻ ghi nhớ. 4) 10 câu kiểm tra. 5) Nhật ký kiểm chứng: đã đối chiếu gì, sửa gì.']},
        {title: 'Nhật ký kiểm chứng', text: ['Ghi mỗi lần phát hiện và sửa lỗi.'], code: 'Lỗi 1: thẻ 7 ghi “gen nằm trên ribôxôm” → sửa “gen nằm trên ADN” (SGK trang 12)\nLỗi 2: câu kiểm tra 4 có 2 đáp án đúng → sửa lựa chọn C\nLỗi 3: sơ đồ thiếu nhánh “đột biến” → bổ sung'},
        {title: 'Bạn bè dùng thử', text: ['2 bạn dùng bộ học liệu, chấm theo tiêu chí (đúng, dễ hiểu, đủ ý), báo lỗi. Sửa ít nhất 3 lỗi.'], tip: 'Học liệu AI tạo đẹp và nhiều không thay được việc thầy cô hoặc sách giáo khoa xác nhận nội dung.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình làm bộ học liệu chương Di truyền.', items: ['Đưa SGK và đề cương vào Gemini Notebook', 'Tạo tóm tắt có trích dẫn và sơ đồ tư duy', 'Tạo 15 thẻ ghi nhớ và 10 câu kiểm tra', 'Đối chiếu với SGK, ghi nhật ký kiểm chứng', 'Nhờ 2 bạn dùng thử và chấm', 'Sửa lỗi được phát hiện, nộp bản cuối'], explain: 'Nguồn đáng tin trước, kiểm chứng và dùng thử trước khi nộp.'},
    },
    quiz: [
      q('Nhật ký kiểm chứng trong đồ án ghi gì?', ['Lỗi phát hiện, cách sửa, nguồn đối chiếu', 'Tên công cụ AI', 'Giờ làm bài'], 0, 'Chứng minh em đã kiểm tra.'),
      q('Bộ học liệu AI tạo rất đẹp thì?', ['Vẫn cần thầy cô hoặc SGK xác nhận', 'Dùng ngay', 'Không cần đọc'], 0, 'Đẹp không có nghĩa là đúng.'),
      q('Vì sao nhờ bạn dùng thử học liệu?', ['Phát hiện lỗi và chỗ khó hiểu', 'Cho vui', 'Để bạn làm hộ'], 0, 'Người dùng thật thấy lỗi mình bỏ sót.'),
    ],
  },
};
