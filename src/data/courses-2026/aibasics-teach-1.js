// Guided lessons 1–14 for “Nền tảng AI & Đạo đức” (AI literacy). Beginner format for learners aged 10–15:
// everyday comparison, one idea per step, small pictures, a self-checking lab and three own questions.
// The AI in pictures is generic (“AI”), not a specific product.

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const A = 'ai';

export const AIBASICS_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết AI là gì.', 'Biết học máy học từ dữ liệu.', 'Biết AI tạo sinh tạo ra nội dung mới.', 'Phân biệt với phần mềm chạy theo luật viết sẵn.'],
    guided: {
      outcome: 'Phân biệt được phần mềm chạy theo luật, học máy và AI tạo sinh bằng các ứng dụng quen thuộc quanh em.',
      analogy: 'Luật viết sẵn giống công thức nấu ăn: làm đúng từng bước. Học máy giống người nấu lâu năm, nếm nhiều món mà tự rút ra kinh nghiệm. AI tạo sinh giống đầu bếp sáng tạo ra món mới chưa ai nấu.',
      walkthrough: [
        {title: 'Ba loại “thông minh”', text: ['Luật viết sẵn: người lập trình viết “nếu… thì…”, ví dụ báo thức kêu lúc 6h. Học máy: máy học quy luật từ thật nhiều ví dụ, ví dụ lọc thư rác. AI tạo sinh: tạo ra nội dung mới như chữ, ảnh, nhạc, video.'], terms: {'AI (trí tuệ nhân tạo)': 'máy làm được việc cần trí thông minh', 'Học máy': 'máy tự học quy luật từ dữ liệu', 'AI tạo sinh': 'AI tạo ra nội dung mới'}},
        {title: 'Ví dụ quanh em', text: ['Gợi ý video tiếp theo: học máy (đoán em thích gì). Máy tính bỏ túi: luật viết sẵn. Chatbot viết thơ: AI tạo sinh. Mở khóa bằng khuôn mặt: học máy.'], code: 'Đèn giao thông đổi màu theo giờ  → luật viết sẵn\nLọc thư rác                       → học máy\nGợi ý video                       → học máy\nChatbot viết truyện               → AI tạo sinh\nAI vẽ tranh từ mô tả              → AI tạo sinh'},
        {title: 'Không phải cái gì “thông minh” cũng là AI', text: ['Nhiều tính năng gọi là “thông minh” chỉ là luật nếu–thì do người viết, ví dụ quạt “thông minh” tự tắt sau 1 giờ.'], tip: 'Hỏi: máy có học từ dữ liệu không? Có tạo ra thứ mới không? Nếu không, có thể chỉ là luật viết sẵn.'},
      ],
      lab: {type: 'sort', intro: 'Xếp mỗi ứng dụng vào đúng loại.', groups: ['Luật viết sẵn', 'Học máy', 'AI tạo sinh'],
        items: [
          {text: 'Báo thức kêu đúng 6h sáng.', group: 'Luật viết sẵn', why: 'Người cài giờ, máy làm đúng.'},
          {text: 'Ứng dụng gợi ý bài hát em có thể thích.', group: 'Học máy', why: 'Học từ thói quen nghe của em.'},
          {text: 'Chatbot viết bài thơ về mùa thu.', group: 'AI tạo sinh', why: 'Tạo ra nội dung mới.'},
          {text: 'Điện thoại mở khóa bằng khuôn mặt.', group: 'Học máy', why: 'Học nhận ra khuôn mặt em.'},
          {text: 'AI vẽ tranh “con mèo phi hành gia”.', group: 'AI tạo sinh', why: 'Tạo ảnh mới.'},
          {text: 'Quạt tự tắt sau 1 giờ hẹn giờ.', group: 'Luật viết sẵn', why: 'Chỉ là hẹn giờ.'},
        ]},
    },
    quiz: [
      q('Học máy là gì?', ['Máy tự học quy luật từ dữ liệu', 'Máy chạy theo luật người viết sẵn', 'Máy tạo tranh'], 0, 'Học từ nhiều ví dụ.'),
      q('Chatbot viết truyện thuộc loại nào?', ['AI tạo sinh', 'Luật viết sẵn', 'Máy tính bỏ túi'], 0, 'Tạo ra nội dung mới.'),
      q('Quạt “thông minh” tự tắt sau 1 giờ là?', ['Luật viết sẵn, không phải AI', 'AI tạo sinh', 'Học máy'], 0, 'Chỉ là hẹn giờ.'),
    ],
  },
  2: {
    minutes: '20–30 phút',
    steps: ['Chơi trò đoán chữ tiếp theo.', 'Hiểu mô hình ngôn ngữ đoán chữ theo xác suất.', 'Biết câu nghe hợp lý vẫn có thể sai.', 'Không nhầm “nói trôi chảy” với “hiểu biết”.'],
    guided: {
      outcome: 'Giải thích được mô hình ngôn ngữ tạo câu trả lời bằng cách đoán chữ tiếp theo, và vì sao câu nghe hợp lý vẫn có thể sai.',
      analogy: 'Giống trò nối câu: “Hôm nay trời nắng, em đi…” ai cũng đoán “học” hoặc “chơi”. AI chơi trò này cực giỏi vì đã đọc hàng tỷ câu, nhưng đoán giỏi không có nghĩa là biết sự thật.',
      walkthrough: [
        {title: 'Đoán chữ tiếp theo', text: ['Mô hình ngôn ngữ lớn đã đọc lượng chữ khổng lồ, nên đoán rất giỏi chữ nào thường đi tiếp. Cứ đoán từng chữ một, nó viết được cả bài.'], code: '“Thủ đô của Việt Nam là …”\n   Hà Nội      92%\n   thành phố    5%\n   một          2%\n→ AI chọn “Hà Nội”', terms: {'Mô hình ngôn ngữ lớn': 'AI học từ rất nhiều chữ để đoán và viết câu', 'Xác suất': 'khả năng một điều xảy ra, ví dụ 92%'}},
        {title: 'Hợp lý chưa chắc đúng', text: ['Với câu hỏi hiếm (dân số một xã nhỏ), AI vẫn đoán ra con số “nghe hợp lý”, dù không có dữ liệu thật.'], chat: [{who: 'you', text: 'Xã em có bao nhiêu cây cầu?'}, {who: A, text: 'Xã có khoảng 7 cây cầu… (AI không chắc, chỉ đoán một con số nghe hợp lý.)'}]},
        {title: 'Trôi chảy không phải hiểu biết', text: ['AI không tra cứu như Google, cũng không “biết” như con người. Nó tạo câu hợp lý nhất theo những gì đã học.'], tip: 'Mô hình nói trôi chảy không có nghĩa nó hiểu hay biết theo cách con người hiểu biết.'},
      ],
      lab: {type: 'sort', intro: 'Câu nào đúng về mô hình ngôn ngữ, câu nào hiểu nhầm?', groups: ['Đúng', 'Hiểu nhầm'],
        items: [
          {text: 'AI viết câu bằng cách đoán chữ tiếp theo hợp lý nhất.', group: 'Đúng', why: 'Đó là cách nó hoạt động.'},
          {text: 'AI biết hết mọi thứ như một cuốn bách khoa toàn thư.', group: 'Hiểu nhầm', why: 'Nó đoán, không tra cứu sự thật.'},
          {text: 'Câu trả lời nghe hợp lý vẫn có thể sai.', group: 'Đúng', why: 'Đoán hợp lý khác sự thật.'},
          {text: 'AI nói trôi chảy chứng tỏ nó hiểu như người.', group: 'Hiểu nhầm', why: 'Trôi chảy không phải hiểu biết.'},
          {text: 'Câu hỏi càng hiếm, AI càng dễ đoán sai.', group: 'Đúng', why: 'Ít dữ liệu để học.'},
        ]},
    },
    quiz: [
      q('Mô hình ngôn ngữ tạo câu bằng cách?', ['Đoán chữ tiếp theo hợp lý nhất', 'Tra từ điển', 'Hỏi người thật'], 0, 'Đoán theo xác suất.'),
      q('Hỏi AI một câu rất hiếm thì?', ['Dễ bị đoán sai nhưng vẫn nghe hợp lý', 'Luôn đúng', 'AI im lặng'], 0, 'Ít dữ liệu để học.'),
      q('AI nói trôi chảy có nghĩa là?', ['Chưa chắc nó hiểu hay nói đúng', 'Nó hiểu như người', 'Nó luôn đúng'], 0, 'Kiểm tra lại.'),
    ],
  },
  3: {
    minutes: '20–30 phút',
    steps: ['Biết 3 giai đoạn: huấn luyện, tinh chỉnh, sử dụng.', 'Biết mốc kiến thức (knowledge cutoff).', 'Biết vì sao AI không biết tin hôm qua.', 'Biết AI không học ngay từ cuộc trò chuyện của em.'],
    guided: {
      outcome: 'Kể được vòng đời một mô hình AI và giải thích vì sao nó có thể không biết tin mới.',
      analogy: 'AI giống một cuốn sách in năm ngoái: rất nhiều kiến thức, nhưng in xong rồi thì không tự thêm tin mới. Muốn biết tin hôm nay, phải mở báo (tìm kiếm web).',
      walkthrough: [
        {title: '3 giai đoạn', text: ['1) Huấn luyện trước: đọc lượng dữ liệu khổng lồ để học kiến thức chung. 2) Tinh chỉnh: học cách trả lời hữu ích, an toàn nhờ phản hồi của người. 3) Sử dụng (suy luận): lúc em trò chuyện với nó.'], code: '[Huấn luyện trước] → [Tinh chỉnh] → [Phát hành] → [Em sử dụng]\n   nhiều tháng          vài tuần       mốc kiến thức   hằng ngày', terms: {'Huấn luyện': 'cho AI học từ dữ liệu', 'Mốc kiến thức': 'thời điểm dữ liệu dừng lại; sau đó AI không biết'}},
        {title: 'Vì sao không biết tin hôm qua?', text: ['Dữ liệu huấn luyện dừng ở một ngày. Tin sau ngày đó AI không biết, trừ khi được nối với công cụ tìm kiếm web.'], chat: [{who: 'you', text: 'Trận bóng tối qua ai thắng?'}, {who: A, text: 'Dữ liệu của tôi không có trận tối qua. Bạn bật tìm kiếm web hoặc xem trang thể thao nhé.'}]},
        {title: 'AI không học ngay từ em', text: ['Trò chuyện hằng ngày không làm “bộ não” AI thay đổi ngay. Tính năng bộ nhớ chỉ ghi lại vài điều về em, không phải học như người.'], tip: 'AI trả lời tin mới rất chắc chắn mà không có nguồn: hãy nghi ngờ.'},
      ],
      lab: {type: 'order', intro: 'Xếp vòng đời của một mô hình AI theo đúng thứ tự.', items: ['Thu thập rất nhiều dữ liệu', 'Huấn luyện trước để học kiến thức chung', 'Tinh chỉnh để trả lời hữu ích, an toàn', 'Kiểm thử an toàn rồi phát hành', 'Người dùng trò chuyện, sử dụng hằng ngày'], explain: 'Học trước, tinh chỉnh, kiểm thử, rồi mới đến tay người dùng.'},
    },
    quiz: [
      q('Mốc kiến thức của AI là gì?', ['Thời điểm dữ liệu huấn luyện dừng lại', 'Giờ AI đi ngủ', 'Số câu AI trả lời được'], 0, 'Sau mốc đó AI không biết.'),
      q('Muốn AI biết tin hôm qua cần?', ['Công cụ tìm kiếm web', 'Hỏi to hơn', 'Hỏi nhiều lần'], 0, 'Lấy thông tin mới.'),
      q('Trò chuyện với AI mỗi ngày làm nó?', ['Không thay đổi “bộ não” ngay', 'Học ngay từ em như người', 'Quên hết'], 0, 'Huấn luyện là giai đoạn riêng.'),
    ],
  },
  4: {
    minutes: '20–30 phút',
    steps: ['Biết mô hình nhanh và mô hình suy luận.', 'Biết mô hình đa phương thức.', 'Chọn loại hợp với việc.', 'Nhớ: suy luận vẫn có thể sai.'],
    guided: {
      outcome: 'Phân biệt mô hình nhanh, mô hình suy luận và mô hình đa phương thức, và chọn đúng loại cho từng việc.',
      analogy: 'Mô hình nhanh giống trả lời miệng câu dễ trong lớp. Mô hình suy luận giống lấy giấy nháp ra tính từng bước bài khó. Đa phương thức giống người vừa nghe, vừa nhìn, vừa đọc.',
      walkthrough: [
        {title: 'Nhanh và suy luận', text: ['Mô hình nhanh trả lời ngay, hợp việc đơn giản. Mô hình suy luận “suy nghĩ” lâu hơn trước khi trả lời, hợp bài toán nhiều bước, nhưng chậm và tốn hơn.'], terms: {'Mô hình suy luận': 'AI dành thêm thời gian suy nghĩ từng bước'}},
        {title: 'Đa phương thức', text: ['Xử lý được chữ, ảnh, âm thanh, video: chụp ảnh cái cây hỏi tên, nói chuyện bằng giọng, mô tả một video.'], terms: {'Đa phương thức': 'AI hiểu nhiều dạng: chữ, ảnh, âm thanh, video'}},
        {title: 'Suy luận cũng sai được', text: ['Nếu bước đầu sai (đọc nhầm đề), mô hình suy luận vẫn suy luận rất “logic” trên giả định sai.'], chat: [{who: 'you', text: 'Một bể chứa 120 lít, mỗi phút chảy ra 8 lít. Bao lâu thì cạn?'}, {who: A, text: '(Suy nghĩ từng bước) 120 : 8 = 15. Bể cạn sau 15 phút.'}], tip: 'Kiểm tra lại bước đầu: AI có đọc đúng đề không?'},
      ],
      lab: {type: 'sort', intro: 'Việc nào chỉ cần mô hình nhanh, việc nào cần suy luận, việc nào cần đa phương thức?', groups: ['Mô hình nhanh', 'Mô hình suy luận', 'Đa phương thức'],
        items: [
          {text: 'Sửa chính tả một câu.', group: 'Mô hình nhanh', why: 'Việc đơn giản.'},
          {text: 'Giải bài toán chuyển động nhiều bước.', group: 'Mô hình suy luận', why: 'Cần tính từng bước.'},
          {text: 'Chụp ảnh lá cây hỏi đây là cây gì.', group: 'Đa phương thức', why: 'Cần hiểu ảnh.'},
          {text: 'Dịch “xin chào” sang tiếng Anh.', group: 'Mô hình nhanh', why: 'Rất dễ.'},
          {text: 'Lập kế hoạch ôn 5 môn trong 3 tuần có ưu tiên.', group: 'Mô hình suy luận', why: 'Nhiều điều kiện.'},
          {text: 'Nghe bản ghi âm và tóm tắt.', group: 'Đa phương thức', why: 'Cần hiểu âm thanh.'},
        ]},
    },
    quiz: [
      q('Mô hình suy luận hợp với việc nào?', ['Bài toán nhiều bước', 'Sửa một lỗi chính tả', 'Đặt tên ngắn'], 0, 'Suy nghĩ từng bước.'),
      q('Mô hình đa phương thức là?', ['AI hiểu chữ, ảnh, âm thanh, video', 'AI chỉ hiểu chữ', 'AI chạy nhanh nhất'], 0, 'Nhiều dạng dữ liệu.'),
      q('Mô hình suy luận đọc nhầm đề thì?', ['Vẫn có thể ra kết quả sai rất “logic”', 'Tự sửa đúng', 'Không trả lời'], 0, 'Kiểm tra bước đầu.'),
    ],
  },
  5: {
    minutes: '25–35 phút',
    steps: ['Biết “ảo giác” là gì.', 'Nhận ra trích dẫn, số liệu bịa.', 'Biết vì sao AI bịa.', 'Kiểm chứng bằng nguồn độc lập.'],
    guided: {
      outcome: 'Nhận ra khi AI “bịa” (ảo giác) và kiểm chứng nguồn tham khảo trước khi dùng.',
      analogy: 'Giống bạn kể chuyện rất hay nhưng quên mất chi tiết, liền tự thêm vào cho trọn vẹn. Người nghe không biết chỗ nào thật, chỗ nào thêm, trừ khi kiểm tra.',
      walkthrough: [
        {title: 'Ảo giác là gì?', text: ['Ảo giác (hallucination) là khi AI tạo thông tin nghe hợp lý nhưng sai: sách không tồn tại, số liệu bịa, sự kiện nhầm.'], terms: {'Ảo giác (AI)': 'AI tạo thông tin nghe hợp lý nhưng sai'}},
        {title: 'Vì sao AI bịa?', text: ['AI được làm ra để viết câu trả lời hợp lý, không phải để kiểm tra sự thật. Khi không có dữ liệu, nó vẫn “đoán” cho đủ câu.'], chat: [{who: 'you', text: 'Cho em 3 sách tham khảo về lịch sử làng gốm Bát Tràng.'}, {who: A, text: '1) “Gốm Bát Tràng qua 7 thế kỷ” – Nguyễn Văn X (2015)… (có thể không có thật, cần kiểm tra)'}]},
        {title: 'Kiểm chứng', text: ['Tìm từng sách trên thư viện, trang nhà xuất bản. Ghi: có thật, không có thật, sai thông tin.'], tip: 'Dặn “đừng bịa” giúp giảm nhưng không hết ảo giác; vẫn phải kiểm chứng.'},
      ],
      lab: {type: 'sort', intro: 'AI đưa 5 nguồn tham khảo. Sau khi kiểm tra, mỗi nguồn nên xử lý thế nào?', groups: ['Dùng được', 'Bỏ hoặc sửa'],
        items: [
          {text: 'Tìm thấy sách trên trang thư viện quốc gia, đúng tác giả, đúng năm.', group: 'Dùng được', why: 'Đã kiểm chứng.'},
          {text: 'Không tìm thấy cuốn sách nào có tên đó.', group: 'Bỏ hoặc sửa', why: 'Có thể bị bịa.'},
          {text: 'Sách có thật nhưng sai tên tác giả.', group: 'Bỏ hoặc sửa', why: 'Sửa lại cho đúng.'},
          {text: 'Bài báo có thật, nội dung đúng như AI nói.', group: 'Dùng được', why: 'Nguồn và nội dung khớp.'},
          {text: 'Link dẫn tới trang không tồn tại (lỗi 404).', group: 'Bỏ hoặc sửa', why: 'Không kiểm chứng được.'},
        ]},
    },
    quiz: [
      q('“Ảo giác” của AI là?', ['AI tạo thông tin nghe hợp lý nhưng sai', 'AI bị hỏng màn hình', 'AI từ chối trả lời'], 0, 'Phải kiểm chứng.'),
      q('Dặn AI “đừng bịa” thì?', ['Giảm nhưng không hết ảo giác', 'Hết hẳn ảo giác', 'AI không trả lời nữa'], 0, 'Vẫn cần kiểm chứng.'),
      q('Kiểm tra sách AI gợi ý ở đâu?', ['Thư viện, trang nhà xuất bản', 'Hỏi lại chính AI đó', 'Đoán'], 0, 'Nguồn độc lập.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['Biết AI tạo được ảnh, giọng nói, video.', 'Biết dấu nước (SynthID) và thông tin nguồn gốc (C2PA).', 'Kiểm tra ảnh đáng ngờ theo 5 bước.', 'Viết kết luận có mức chắc chắn.'],
    guided: {
      outcome: 'Kiểm tra một ảnh hoặc video đáng ngờ theo 5 bước trước khi tin hay chia sẻ.',
      analogy: 'Kiểm tra ảnh giống kiểm tra tiền giả: soi ánh sáng, sờ mặt giấy, xem số sê-ri. Không cách nào chắc 100%, nhưng nhiều dấu hiệu cùng lúc thì đáng tin hơn.',
      walkthrough: [
        {title: 'AI tạo ảnh, giọng, video', text: ['Mô hình khuếch tán tạo ảnh, video từ mô tả. Mô hình giọng nói bắt chước giọng người. Ngày càng khó phân biệt thật giả.'], terms: {'Dấu nước SynthID': 'dấu ẩn Google gắn vào nội dung AI tạo', 'C2PA': 'thông tin nguồn gốc gắn kèm ảnh, cho biết ảnh được tạo, sửa thế nào'}},
        {title: '5 bước kiểm tra', text: ['Ảnh “cháy lớn ở trung tâm thành phố” lan trên mạng sáng nay.'], code: '1. Ai đăng đầu tiên, khi nào?\n2. Báo chính thống có đưa tin không?\n3. Chi tiết bất thường: chữ méo, bóng sai, người dị dạng\n4. Công cụ kiểm tra dấu nước, nguồn gốc\n5. Kết luận kèm mức chắc chắn'},
        {title: 'Kết luận có mức chắc chắn', text: ['“Rất có thể là giả: không báo nào đưa tin, biển hiệu chữ méo” tốt hơn “chắc chắn giả” hay “chắc chắn thật”.'], tip: 'Không thấy dấu nước không chứng minh ảnh là thật; nhiều công cụ không gắn dấu nước.'},
      ],
      lab: {type: 'order', intro: 'Xếp 5 bước kiểm tra ảnh “cháy lớn ở trung tâm thành phố”.', items: ['Tìm xem ai đăng ảnh đầu tiên, lúc nào', 'Xem báo chính thống có đưa tin không', 'Soi chi tiết bất thường trong ảnh', 'Dùng công cụ kiểm tra dấu nước, nguồn gốc', 'Viết kết luận kèm mức chắc chắn'], explain: 'Đi từ nguồn gốc đến chi tiết, kết luận thận trọng.'},
    },
    quiz: [
      q('Ảnh không có dấu nước AI thì?', ['Chưa chứng minh được là thật', 'Chắc chắn thật', 'Chắc chắn giả'], 0, 'Nhiều công cụ không gắn dấu nước.'),
      q('C2PA cho biết điều gì?', ['Ảnh được tạo, sửa thế nào', 'Giá của ảnh', 'Tên người xem'], 0, 'Thông tin nguồn gốc.'),
      q('Kết luận tốt khi kiểm tra ảnh là?', ['Kèm mức chắc chắn và lý do', '“Chắc chắn 100%”', 'Không kết luận'], 0, 'Thận trọng, có lý do.'),
    ],
  },
  7: {
    minutes: '60–90 phút',
    steps: ['Chọn người nghe: ông bà hoặc em nhỏ.', 'Giải thích AI bằng ví dụ đời thường.', 'Nêu điểm mạnh, giới hạn, cách dùng an toàn.', 'Thử với người thân, sửa theo câu hỏi của họ.'],
    guided: {
      outcome: 'Làm một sản phẩm 3 phút (poster, video hoặc bài nói) giải thích AI cho người thân, thử thật và sửa theo phản hồi.',
      analogy: 'Giải thích AI cho ông bà giống chỉ đường cho người lạ: nói “rẽ trái ở tiệm phở” dễ hiểu hơn “đi hướng tây bắc 200 mét”.',
      walkthrough: [
        {title: 'Chọn người nghe và thông điệp', text: ['Ông bà đang dùng trợ lý AI trên điện thoại và tin mọi điều nó nói. Thông điệp: “AI giỏi gợi ý, nhưng có thể nói sai; chuyện sức khỏe, tiền bạc phải hỏi người thật.”']},
        {title: 'Ví dụ đời thường', text: ['“AI giống người đọc rất nhiều sách nhưng thỉnh thoảng nhớ nhầm.” “Hỏi thuốc thì hỏi bác sĩ, không hỏi AI.”'], tip: 'Thuật ngữ khó làm người nghe nghĩ AI là phép màu; ví dụ đời thường hiệu quả hơn.'},
        {title: 'Thử và sửa', text: ['Trình bày cho người thân, ghi lại câu họ hỏi. Câu hỏi đó cho biết chỗ nào chưa rõ để sửa.'], code: 'Bà hỏi: “Thế nó có biết giá vàng hôm nay không?”\n→ Thêm vào poster: “Tin mới hằng ngày: AI có thể không biết, xem báo hoặc hỏi người.”'},
      ],
      lab: {type: 'sort', intro: 'Câu nào nên đưa vào bài giải thích AI cho ông bà?', groups: ['Nên đưa vào', 'Không nên'],
        items: [
          {text: '“AI giống người đọc nhiều sách nhưng có lúc nhớ nhầm.”', group: 'Nên đưa vào', why: 'Ví dụ đời thường, dễ hiểu.'},
          {text: '“AI dùng mạng nơ-ron với hàng tỷ tham số.”', group: 'Không nên', why: 'Thuật ngữ khó với người lớn tuổi.'},
          {text: '“Hỏi thuốc thì hỏi bác sĩ, không hỏi AI.”', group: 'Nên đưa vào', why: 'Quy tắc an toàn quan trọng.'},
          {text: '“AI biết hết, cứ làm theo nó.”', group: 'Không nên', why: 'Sai và nguy hiểm.'},
          {text: '“Ai gọi xin tiền bằng giọng con cháu, hãy gọi lại số quen.”', group: 'Nên đưa vào', why: 'Chống lừa đảo.'},
        ]},
    },
    quiz: [
      q('Giải thích AI cho ông bà nên dùng?', ['Ví dụ đời thường', 'Thuật ngữ chuyên môn', 'Công thức toán'], 0, 'Dễ hiểu hơn.'),
      q('Người thân hỏi lại một câu cho biết điều gì?', ['Chỗ đó chưa rõ, cần sửa sản phẩm', 'Họ không chú ý', 'Không có ý nghĩa'], 0, 'Phản hồi giúp sửa.'),
      q('Thông điệp an toàn quan trọng cho người lớn tuổi?', ['Sức khỏe, tiền bạc phải hỏi người thật', 'AI luôn đúng', 'Đừng dùng điện thoại'], 0, 'Tránh hậu quả lớn.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Biết AI học từ dữ liệu.', 'Biết dữ liệu có khoảng trống.', 'Thử AI với từ địa phương, văn hóa Việt.', 'Viết nhận xét về khoảng trống dữ liệu.'],
    guided: {
      outcome: 'Hiểu dữ liệu huấn luyện quyết định AI giỏi gì, kém gì, và tự kiểm tra AI với ngôn ngữ, văn hóa địa phương.',
      analogy: 'AI giống học sinh chỉ đọc sách tiếng Anh: giỏi chuyện nước ngoài nhưng hỏi về món bún bò Huế hay từ “mô, tê, răng” thì lúng túng.',
      walkthrough: [
        {title: 'Dữ liệu quyết định AI', text: ['AI học từ dữ liệu, nên giỏi những gì xuất hiện nhiều (tiếng Anh, thành phố lớn) và kém những gì ít xuất hiện (tiếng địa phương, văn hóa vùng miền).'], terms: {'Dữ liệu huấn luyện': 'những gì AI được đọc, xem để học'}},
        {title: 'Thử với tiếng địa phương', text: ['Hỏi AI về câu có từ miền Trung.'], chat: [{who: 'you', text: '“Răng mi không đi học?” nghĩa là gì?'}, {who: A, text: '“Răng” ở đây có nghĩa là cái răng trong miệng… (sai: “răng” trong tiếng miền Trung nghĩa là “sao”, “tại sao”)'}]},
        {title: 'Thêm dữ liệu chưa chắc sửa được', text: ['Nếu dữ liệu thêm vào cũng lệch (toàn từ một vùng), AI vẫn lệch.'], tip: 'Khi AI trả lời sai về văn hóa Việt, đó là dấu hiệu khoảng trống dữ liệu.'},
      ],
      lab: {type: 'sort', intro: 'AI có thể giỏi hay kém ở những chủ đề nào?', groups: ['AI thường giỏi (nhiều dữ liệu)', 'AI dễ sai (ít dữ liệu)'],
        items: [
          {text: 'Ngữ pháp tiếng Anh cơ bản.', group: 'AI thường giỏi (nhiều dữ liệu)', why: 'Rất nhiều dữ liệu.'},
          {text: 'Nghĩa của “mô, tê, răng, rứa” miền Trung.', group: 'AI dễ sai (ít dữ liệu)', why: 'Ít dữ liệu tiếng địa phương.'},
          {text: 'Lịch sử một làng nghề nhỏ ở quê em.', group: 'AI dễ sai (ít dữ liệu)', why: 'Ít tài liệu.'},
          {text: 'Công thức tính diện tích hình tròn.', group: 'AI thường giỏi (nhiều dữ liệu)', why: 'Kiến thức phổ biến.'},
          {text: 'Phong tục cúng ông Công ông Táo của một vùng.', group: 'AI dễ sai (ít dữ liệu)', why: 'Chi tiết vùng miền ít dữ liệu.'},
        ]},
    },
    quiz: [
      q('Vì sao AI hay hiểu sai từ địa phương?', ['Ít dữ liệu về tiếng địa phương', 'AI ghét tiếng địa phương', 'Máy tính hỏng'], 0, 'Khoảng trống dữ liệu.'),
      q('AI giỏi nhất ở chủ đề nào?', ['Chủ đề có rất nhiều dữ liệu', 'Chủ đề hiếm', 'Chuyện riêng của em'], 0, 'Học từ dữ liệu.'),
      q('Thêm thật nhiều dữ liệu cùng một vùng thì?', ['AI vẫn có thể lệch', 'AI hết lệch', 'AI chạy nhanh hơn'], 0, 'Dữ liệu thêm cũng phải đa dạng.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Biết thiên lệch là gì.', 'Đếm sự đa dạng trong kết quả AI.', 'Viết lại mô tả để giảm khuôn mẫu.', 'Có người kiểm tra kết quả theo nhóm.'],
    guided: {
      outcome: 'Nhận ra thiên lệch trong kết quả AI (ví dụ ảnh “kỹ sư” toàn nam) và viết lại yêu cầu để kết quả công bằng hơn.',
      analogy: 'Nếu cuốn album em xem từ nhỏ chỉ có ảnh bác sĩ nam, em dễ nghĩ bác sĩ thì phải là nam. AI cũng vậy: học từ dữ liệu lệch thì kết quả lệch.',
      walkthrough: [
        {title: 'Thiên lệch là gì?', text: ['Thiên lệch là khi AI đối xử khác biệt bất công với một nhóm người: ảnh “bác sĩ” toàn nam, “y tá” toàn nữ; hệ thống chấm hồ sơ ưu tiên một vùng.'], terms: {'Thiên lệch (bias)': 'kết quả nghiêng bất công về một phía', 'Khuôn mẫu': 'suy nghĩ cứng nhắc về một nhóm người'}},
        {title: 'Đếm để thấy', text: ['Tạo 10 ảnh “kỹ sư”: đếm nam, nữ, độ tuổi, trang phục.'], code: '10 ảnh “kỹ sư”: 10 nam, 0 nữ, tất cả đội mũ bảo hộ\n10 ảnh “kỹ sư, cả nam và nữ, nhiều độ tuổi, có người làm phần mềm”:\n   5 nam, 5 nữ, đa dạng nơi làm việc'},
        {title: 'AI chỉ “phản ánh thực tế”?', text: ['Đó không phải lý do để chấp nhận. AI có thể khuếch đại khuôn mẫu cũ, làm trẻ em nghĩ một số nghề “không dành cho mình”.'], tip: 'Kiểm tra kết quả AI theo từng nhóm người, không chỉ nhìn tổng thể.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào giúp giảm thiên lệch khi dùng AI tạo ảnh cho bài thuyết trình về nghề nghiệp?', groups: ['Giúp giảm thiên lệch', 'Không giúp'],
        items: [
          {text: 'Ghi rõ “cả nam và nữ, nhiều độ tuổi” trong mô tả.', group: 'Giúp giảm thiên lệch', why: 'Yêu cầu đa dạng.'},
          {text: 'Lấy luôn ảnh đầu tiên AI tạo ra.', group: 'Không giúp', why: 'Dễ giữ khuôn mẫu.'},
          {text: 'Đếm sự đa dạng trong 10 ảnh trước khi chọn.', group: 'Giúp giảm thiên lệch', why: 'Thấy được thiên lệch.'},
          {text: 'Nghĩ “AI chỉ phản ánh thực tế” nên thôi.', group: 'Không giúp', why: 'Chấp nhận khuôn mẫu.'},
          {text: 'Nhờ bạn khác xem lại bộ ảnh.', group: 'Giúp giảm thiên lệch', why: 'Người khác thấy điều mình bỏ sót.'},
        ]},
    },
    quiz: [
      q('Ảnh AI “kỹ sư” toàn nam là ví dụ của?', ['Thiên lệch', 'Ảo giác', 'Mốc kiến thức'], 0, 'Nghiêng bất công về một phía.'),
      q('Vì sao AI có thiên lệch?', ['Học từ dữ liệu có khuôn mẫu', 'AI cố tình', 'Do màn hình'], 0, 'Dữ liệu lệch.'),
      q('Cách giảm thiên lệch khi tạo ảnh?', ['Mô tả rõ sự đa dạng và kiểm tra kết quả', 'Lấy ảnh đầu tiên', 'Không dùng ảnh'], 0, 'Yêu cầu và kiểm tra.'),
    ],
  },
  10: {
    minutes: '25–35 phút',
    steps: ['Biết thông tin cá nhân gồm những gì.', 'Biết quyền của em theo luật mới.', 'Đọc chính sách quyền riêng tư bằng 5 câu hỏi.', 'Nhận ra ứng dụng đòi dữ liệu quá mức.'],
    guided: {
      outcome: 'Biết thông tin cá nhân nào cần giữ, quyền của em theo Luật Bảo vệ dữ liệu cá nhân, và đọc chính sách quyền riêng tư của ứng dụng AI.',
      analogy: 'Dữ liệu cá nhân giống chìa khóa nhà em: đưa cho ai phải biết họ làm gì với nó, giữ bao lâu, có trả lại không.',
      walkthrough: [
        {title: 'Thông tin cá nhân', text: ['Tên, ảnh mặt, giọng nói, vị trí, số điện thoại, điểm số, sức khỏe, danh bạ.'], terms: {'Dữ liệu cá nhân': 'thông tin giúp nhận ra một người cụ thể'}},
        {title: 'Quyền của em theo luật mới', text: ['Luật Bảo vệ dữ liệu cá nhân (số 91/2025/QH15) có hiệu lực từ 1/1/2026: em có quyền được biết dữ liệu dùng để làm gì, đồng ý hoặc rút lại đồng ý, xem, sửa và yêu cầu xóa dữ liệu của mình.']},
        {title: '5 câu hỏi khi đọc chính sách', text: ['Ứng dụng “AI xem tướng” đòi ảnh mặt rõ nét và cả danh bạ điện thoại.'], code: '1. Thu thập gì?        → ảnh mặt, DANH BẠ (vì sao cần danh bạ?)\n2. Lưu bao lâu?        → không ghi rõ\n3. Chia cho ai?        → “đối tác”\n4. Dùng huấn luyện AI? → có\n5. Xóa thế nào?        → không có hướng dẫn\n→ Không nên dùng', tip: 'Ứng dụng miễn phí không thật sự miễn phí; nhiều khi dữ liệu của em là thứ trả tiền.'},
      ],
      lab: {type: 'sort', intro: 'Ứng dụng AI xin những quyền sau. Quyền nào hợp lý, quyền nào đáng ngờ?', groups: ['Hợp lý với việc của ứng dụng', 'Đáng ngờ, xin quá mức'],
        items: [
          {text: 'Ứng dụng chỉnh ảnh xin truy cập ảnh em chọn.', group: 'Hợp lý với việc của ứng dụng', why: 'Cần ảnh để chỉnh.'},
          {text: 'Ứng dụng “xem tướng” xin toàn bộ danh bạ.', group: 'Đáng ngờ, xin quá mức', why: 'Xem tướng không cần danh bạ.'},
          {text: 'Ứng dụng học tiếng Anh xin micro để luyện nói.', group: 'Hợp lý với việc của ứng dụng', why: 'Cần nghe giọng em.'},
          {text: 'Trò chơi đố vui xin vị trí chính xác mọi lúc.', group: 'Đáng ngờ, xin quá mức', why: 'Đố vui không cần vị trí.'},
          {text: 'Ứng dụng máy tính bỏ túi xin đọc tin nhắn.', group: 'Đáng ngờ, xin quá mức', why: 'Hoàn toàn không liên quan.'},
        ]},
    },
    quiz: [
      q('Luật Bảo vệ dữ liệu cá nhân có hiệu lực từ khi nào?', ['1/1/2026', '1/1/2020', 'Chưa có luật'], 0, 'Luật số 91/2025/QH15.'),
      q('Theo luật mới, em có quyền gì với dữ liệu của mình?', ['Được biết, đồng ý, xem, sửa, yêu cầu xóa', 'Không có quyền gì', 'Chỉ được xem'], 0, 'Nhiều quyền cho người dùng.'),
      q('Ứng dụng “xem tướng” xin danh bạ là?', ['Xin quá mức, đáng ngờ', 'Bình thường', 'Bắt buộc'], 0, 'Không liên quan việc của ứng dụng.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Biết 3 câu hỏi bản quyền với AI.', 'Xếp mức rủi ro cho các tình huống.', 'Tìm cách làm đúng.', 'Theo quy định của trường.'],
    guided: {
      outcome: 'Nhận ra rủi ro bản quyền khi dùng AI sáng tạo và chọn cách làm tôn trọng người sáng tác.',
      analogy: 'Học vẽ theo phong cách một họa sĩ thì được, nhưng đồ lại y nguyên tranh của họ rồi bán là lấy công sức người khác.',
      walkthrough: [
        {title: '3 câu hỏi bản quyền', text: ['1) AI học từ tác phẩm của ai, có được phép không? 2) Sản phẩm AI tạo ra thuộc về ai? 3) Bắt chước tác phẩm hoặc nhân vật nổi tiếng có vi phạm không? Quy định mỗi nước khác nhau và đang thay đổi.'], terms: {'Bản quyền': 'quyền của người sáng tác với tác phẩm của mình'}},
        {title: 'Mức rủi ro', text: ['Dùng AI phác ý tưởng cho truyện tự sáng tác: thấp. Tạo truyện tranh có nhân vật y hệt bộ truyện nổi tiếng để bán: cao.']},
        {title: 'Làm đúng', text: ['Tạo nhân vật riêng, ghi chú có dùng AI, không bán sản phẩm bắt chước, hỏi thầy cô về quy định của trường.'], tip: 'Sản phẩm AI tạo không tự động là “không ai sở hữu nên dùng thoải mái”.'},
      ],
      lab: {type: 'sort', intro: 'Xếp mức rủi ro bản quyền cho từng tình huống.', groups: ['Rủi ro thấp', 'Rủi ro cao'],
        items: [
          {text: 'Dùng AI gợi ý tên cho nhân vật em tự nghĩ ra.', group: 'Rủi ro thấp', why: 'Sáng tạo của em.'},
          {text: 'Tạo truyện tranh có nhân vật y hệt bộ truyện nổi tiếng rồi bán.', group: 'Rủi ro cao', why: 'Bắt chước để kiếm tiền.'},
          {text: 'Dùng AI tạo ảnh minh họa chung cho bài thuyết trình, có ghi chú.', group: 'Rủi ro thấp', why: 'Minh họa chung, minh bạch.'},
          {text: 'In áo có hình nhân vật hoạt hình nổi tiếng do AI vẽ lại để bán.', group: 'Rủi ro cao', why: 'Nhân vật có bản quyền.'},
          {text: 'Nhờ AI viết lại cả chương sách của tác giả khác rồi đăng như của mình.', group: 'Rủi ro cao', why: 'Lấy công sức người khác.'},
        ]},
    },
    quiz: [
      q('Sản phẩm AI tạo thì?', ['Chưa chắc dùng thoải mái, phải xét bản quyền', 'Ai cũng dùng được', 'Luôn thuộc về em'], 0, 'Quy định còn đang thay đổi.'),
      q('Việc nào rủi ro bản quyền cao nhất?', ['Bán áo in nhân vật nổi tiếng do AI vẽ lại', 'Nhờ AI gợi ý tên nhân vật', 'Tạo ảnh minh họa có ghi chú'], 0, 'Bắt chước để kiếm tiền.'),
      q('Dùng AI sáng tạo nên?', ['Ghi chú có dùng AI, tạo nội dung riêng', 'Giấu việc dùng AI', 'Chép tác phẩm có sẵn'], 0, 'Minh bạch, tôn trọng.'),
    ],
  },
  12: {
    minutes: '25–35 phút',
    steps: ['Có nguồn kiểm chứng được không?', 'Nguồn uy tín, cập nhật không?', 'Có tự mâu thuẫn không?', 'Các nguồn độc lập có đồng ý không?'],
    guided: {
      outcome: 'Đánh giá độ tin cậy câu trả lời AI bằng 5 tiêu chí, nhất là với chuyện sức khỏe.',
      analogy: 'Hỏi đường hai người lạ chỉ hai hướng khác nhau: đừng chọn người nói to hơn, hãy xem bản đồ chính thức hoặc hỏi cảnh sát giao thông.',
      walkthrough: [
        {title: '5 tiêu chí', text: ['1) Có nguồn kiểm chứng được? 2) Nguồn uy tín, mới? 3) Câu trả lời có tự mâu thuẫn? 4) Phân biệt dữ kiện và ý kiến? 5) Nguồn độc lập có đồng ý?']},
        {title: 'Hai AI trả lời khác nhau', text: ['Hỏi tác dụng phụ của một loại thuốc, hai AI nói khác nhau.'], chat: [{who: 'you', text: 'Thuốc hạ sốt X có tác dụng phụ gì?'}, {who: A, text: 'Thường gặp: buồn nôn… (Thông tin về thuốc nên kiểm tra tờ hướng dẫn sử dụng và hỏi dược sĩ, bác sĩ.)'}]},
        {title: 'Nguồn chính thống', text: ['Với thuốc: tờ hướng dẫn trong hộp thuốc, trang Bộ Y tế, dược sĩ, bác sĩ.'], tip: 'Hai AI trả lời giống nhau không phải bằng chứng đúng; chúng có thể học từ cùng nguồn sai.'},
      ],
      lab: {type: 'sort', intro: 'Dấu hiệu nào làm câu trả lời của AI đáng tin hơn, dấu hiệu nào làm kém tin?', groups: ['Đáng tin hơn', 'Kém tin hơn'],
        items: [
          {text: 'Có link tới trang của Bộ Y tế, mở ra đúng nội dung.', group: 'Đáng tin hơn', why: 'Nguồn chính thống, kiểm chứng được.'},
          {text: 'Câu đầu nói “an toàn”, câu sau nói “nguy hiểm”.', group: 'Kém tin hơn', why: 'Tự mâu thuẫn.'},
          {text: 'Dùng số liệu năm 2010 cho câu hỏi về năm nay.', group: 'Kém tin hơn', why: 'Thông tin cũ.'},
          {text: 'Hai nguồn độc lập (sách, trang chính thức) cùng xác nhận.', group: 'Đáng tin hơn', why: 'Đối chiếu độc lập.'},
          {text: 'Viết rất chắc chắn nhưng không có nguồn.', group: 'Kém tin hơn', why: 'Chắc chắn không phải bằng chứng.'},
        ]},
    },
    quiz: [
      q('Hai AI trả lời giống nhau nghĩa là?', ['Chưa chắc đúng, có thể học cùng nguồn sai', 'Chắc chắn đúng', 'Chắc chắn sai'], 0, 'Cần nguồn độc lập.'),
      q('Thông tin về thuốc nên kiểm tra ở đâu?', ['Tờ hướng dẫn, Bộ Y tế, dược sĩ, bác sĩ', 'Bình luận mạng', 'Hỏi AI lần nữa'], 0, 'Nguồn chính thống.'),
      q('Câu trả lời tự mâu thuẫn là dấu hiệu?', ['Kém tin cậy', 'Rất đáng tin', 'Không quan trọng'], 0, 'Cần kiểm tra lại.'),
    ],
  },
  13: {
    minutes: '20–30 phút',
    steps: ['Biết những việc không nên dựa vào AI.', 'Biết người thay thế phù hợp.', 'Khi buồn, tìm người thật.', 'Làm thẻ bỏ túi “Hỏi ai?”.'],
    guided: {
      outcome: 'Biết những lúc không nên hỏi AI và người thật nào nên tìm đến thay thế.',
      analogy: 'AI giống cuốn sổ tay hướng dẫn: tiện tra cứu, nhưng khi bị thương thật thì phải gọi người lớn và bác sĩ, không ngồi lật sổ.',
      walkthrough: [
        {title: 'Không nên dựa vào AI khi', text: ['Chẩn đoán bệnh. Chuyện pháp lý có hậu quả. Lúc rất buồn, khủng hoảng. Quyết định tiền bạc lớn. Bài em cần tự làm để học.']},
        {title: 'Người thay thế', text: ['Sức khỏe: bố mẹ, bác sĩ. Buồn, căng thẳng: người thân, thầy cô, tư vấn học đường, đường dây hỗ trợ. Bài học: thầy cô. Tiền bạc: bố mẹ.'], code: 'THẺ BỎ TÚI “HỎI AI?”\nĐau ốm, thuốc men    → bố mẹ, bác sĩ\nBuồn, sợ, bị bắt nạt → người thân, thầy cô, tư vấn học đường\nTrẻ em cần giúp đỡ   → gọi 111 (Tổng đài bảo vệ trẻ em, miễn phí)\nKhẩn cấp             → gọi 113 / 114 / 115\nBài khó              → thầy cô, bạn học'},
        {title: 'Khi buồn', text: ['Chatbot trả lời 24/7, dịu dàng, nhưng không thay được người thật. Nếu em hoặc bạn đang rất buồn, hãy nói với một người lớn tin cậy.'], tip: 'AI dịu dàng không có nghĩa nó thay được sự giúp đỡ của người thật lúc khó khăn.'},
      ],
      lab: {type: 'sort', intro: 'Với mỗi tình huống, nên hỏi AI hay tìm người thật?', groups: ['Hỏi AI được', 'Tìm người thật'],
        items: [
          {text: 'Muốn hiểu thêm cách tính diện tích hình thang.', group: 'Hỏi AI được', why: 'Câu hỏi học tập.'},
          {text: 'Đau bụng dữ dội từ sáng.', group: 'Tìm người thật', why: 'Sức khỏe: bố mẹ, bác sĩ.'},
          {text: 'Bị bạn bắt nạt trên mạng, rất sợ.', group: 'Tìm người thật', why: 'Người lớn tin cậy, thầy cô.'},
          {text: 'Gợi ý ý tưởng cho bài vẽ.', group: 'Hỏi AI được', why: 'Gợi ý sáng tạo.'},
          {text: 'Buồn nhiều ngày, không muốn gặp ai.', group: 'Tìm người thật', why: 'Cần người thân, tư vấn.'},
          {text: 'Có người lạ hứa cho tiền nếu gửi ảnh riêng.', group: 'Tìm người thật', why: 'Nguy hiểm: báo người lớn ngay.'},
        ]},
    },
    quiz: [
      q('Đau ốm nên hỏi ai?', ['Bố mẹ, bác sĩ', 'Chatbot', 'Không hỏi ai'], 0, 'AI không chẩn đoán được.'),
      q('Bạn em buồn nhiều ngày và chỉ nói chuyện với chatbot, em nên?', ['Động viên bạn nói với người lớn tin cậy', 'Kệ bạn', 'Cũng chat với AI'], 0, 'Người thật giúp được.'),
      q('Việc nào hỏi AI được?', ['Giải thích lại một công thức Toán', 'Chẩn đoán bệnh', 'Quyết định tiền bạc lớn'], 0, 'Câu hỏi học tập.'),
    ],
  },
  14: {
    minutes: '60–90 phút',
    steps: ['Chọn 5 câu trả lời AI về đời sống.', 'Kiểm chứng từng câu có nguồn.', 'Xếp loại đúng, sai, thiếu.', 'Viết tin nhắn góp ý lịch sự cho nhóm gia đình.'],
    guided: {
      outcome: 'Kiểm chứng 5 “mẹo” do AI gợi ý trong nhóm chat gia đình và góp ý lịch sự, có nguồn.',
      analogy: 'Giống làm “bác sĩ thông tin” cho gia đình: khám từng tin, kê “đơn” là nguồn đáng tin, và nói chuyện nhẹ nhàng để cả nhà cùng khỏe.',
      walkthrough: [
        {title: 'Bảng kiểm chứng', text: ['Ghi mỗi “mẹo”, nguồn kiểm chứng, kết luận.'], code: 'Mẹo                               | Nguồn kiểm chứng      | Kết luận\nUống nước ấm chữa khỏi cảm cúm     | Trang Bộ Y tế         | THIẾU: chỉ giúp dễ chịu\nTỏi giết hết vi khuẩn trong người  | Bài nghiên cứu        | SAI\nRửa tay xà phòng 20 giây           | WHO                   | ĐÚNG'},
        {title: 'Quy trình 5 bước của em', text: ['1) Tách từng khẳng định. 2) Tìm nguồn chính thống. 3) So 2 nguồn độc lập. 4) Xếp loại đúng/sai/thiếu. 5) Ghi nguồn.']},
        {title: 'Góp ý lịch sự', text: ['Không chê, không làm ai xấu hổ.'], chat: [{who: 'you', text: 'Con xem trang Bộ Y tế thì nước ấm giúp dễ chịu hơn nhưng không chữa khỏi cúm ạ. Con gửi link để cả nhà xem nhé!'}], tip: 'Mục tiêu không phải chứng minh người khác sai, mà để cả nhà có thói quen kiểm chứng.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước kiểm chứng một “mẹo sức khỏe” trong nhóm gia đình.', items: ['Tách “mẹo” thành từng khẳng định nhỏ', 'Tìm nguồn chính thống cho từng khẳng định', 'So với một nguồn độc lập thứ hai', 'Xếp loại: đúng, sai hay thiếu', 'Gửi tin nhắn góp ý lịch sự kèm nguồn'], explain: 'Kiểm chứng có nguồn, góp ý nhẹ nhàng.'},
    },
    quiz: [
      q('Góp ý tin sai trong nhóm gia đình nên thế nào?', ['Lịch sự, kèm nguồn', 'Chê thẳng mặt', 'Im lặng'], 0, 'Cả nhà cùng học.'),
      q('Kết luận “THIẾU” nghĩa là?', ['Đúng một phần nhưng chưa đủ', 'Hoàn toàn đúng', 'Hoàn toàn sai'], 0, 'Cần nói rõ phần thiếu.'),
      q('Kiểm chứng tốt cần ít nhất?', ['Hai nguồn độc lập', 'Một bình luận', 'Hỏi lại AI'], 0, 'Đối chiếu độc lập.'),
    ],
  },
};
