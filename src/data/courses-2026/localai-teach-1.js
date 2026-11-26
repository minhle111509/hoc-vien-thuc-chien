// Guided lessons 1–14 for “AI chạy trên máy – mô hình mở”. Beginner format.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const LOCALAI_TEACH_1 = {
  1: {
    minutes: '20–30 phút',
    steps: ['Biết mô hình đóng chỉ dùng qua dịch vụ.', 'Biết mô hình mở trọng số tải về được.', 'So ưu nhược hai loại.', 'Chọn loại theo việc.'],
    guided: {
      outcome: 'Phân biệt mô hình đóng và mô hình mở trọng số, biết khi nào chạy trên máy là lựa chọn tốt.',
      analogy: 'Mô hình đóng giống ăn ở nhà hàng: món ngon, nhưng chỉ ăn tại quán và theo giá của quán. Mô hình mở trọng số giống mua công thức về tự nấu: tự chủ, ăn lúc nào cũng được, nhưng bếp nhà em phải đủ to.',
      walkthrough: [
        {title: 'Hai loại', text: ['Mô hình đóng (Claude, GPT, Gemini) chỉ dùng qua dịch vụ của hãng. Mô hình mở trọng số (Llama, Gemma, Qwen, Mistral…) tải về chạy trên máy được.'], terms: {'Trọng số (weights)': 'các con số mô hình học được, là “bộ não” của mô hình', 'Mở trọng số (open-weight)': 'công bố trọng số cho tải về, kèm giấy phép'}},
        {title: 'So sánh', text: ['Mỗi loại có lợi riêng.'], code: '                 | Đóng (đám mây)     | Mở (trên máy)\nMạnh nhất        | thường mạnh hơn     | kém hơn mô hình lớn nhất\nRiêng tư         | dữ liệu gửi đi      | dữ liệu ở lại máy\nChi phí mỗi lần  | trả theo token      | 0 đồng (chỉ tốn điện)\nCần mạng         | có                  | không\nCần máy mạnh     | không               | có'},
        {title: 'Chọn theo việc', text: ['Tài liệu nhạy cảm, phòng máy không có mạng → mở trên máy. Việc khó, cần mạnh nhất → đóng.'], tip: '“Mở trọng số” không có nghĩa dùng thế nào cũng được; mỗi mô hình có giấy phép riêng.'},
      ],
      lab: {type: 'sort', intro: 'Tình huống nào hợp mô hình chạy trên máy, tình huống nào hợp dịch vụ đám mây?', groups: ['Chạy trên máy (mô hình mở)', 'Dịch vụ đám mây (mô hình đóng)'],
        items: [
          {text: 'Phòng tin học không có Internet ổn định.', group: 'Chạy trên máy (mô hình mở)', why: 'Không cần mạng.'},
          {text: 'Cần lời giải thích tốt nhất cho bài toán khó.', group: 'Dịch vụ đám mây (mô hình đóng)', why: 'Mạnh hơn.'},
          {text: 'Tóm tắt biên bản họp phụ huynh có thông tin riêng.', group: 'Chạy trên máy (mô hình mở)', why: 'Dữ liệu ở lại máy.'},
          {text: 'Máy tính bảng cũ, RAM ít.', group: 'Dịch vụ đám mây (mô hình đóng)', why: 'Máy không đủ chạy.'},
          {text: 'Cả lớp luyện hỏi đáp mỗi ngày, không muốn tốn tiền theo lượt.', group: 'Chạy trên máy (mô hình mở)', why: 'Không tốn phí mỗi lần.'},
        ]},
    },
    quiz: [
      q('Mô hình mở trọng số là?', ['Mô hình tải về chạy trên máy được', 'Mô hình không có giấy phép', 'Chỉ dùng qua web'], 0, 'Công thức về tự nấu.'),
      q('Lợi ích chính khi chạy trên máy?', ['Dữ liệu ở lại máy, không cần mạng', 'Luôn mạnh nhất', 'Không cần máy tốt'], 0, 'Riêng tư.'),
      q('“Mở trọng số” có nghĩa dùng thế nào cũng được?', ['Không, có giấy phép riêng', 'Có', 'Tùy ngày'], 0, 'Đọc giấy phép.'),
    ],
  },
  2: {
    minutes: '25–35 phút',
    steps: ['Mở thẻ mô hình trên Hugging Face.', 'Đọc nhà phát triển, kích thước, ngôn ngữ.', 'Đọc giới hạn và đánh giá.', 'Đọc giấy phép.'],
    guided: {
      outcome: 'Đọc thẻ mô hình và giấy phép để biết mô hình là gì, làm tốt gì, giới hạn gì, và được dùng thế nào.',
      analogy: 'Thẻ mô hình giống nhãn trên hộp thuốc: thành phần, công dụng, liều dùng, chống chỉ định. Không ai uống thuốc mà không đọc nhãn.',
      walkthrough: [
        {title: 'Thẻ mô hình có gì?', text: ['Nhà phát triển, số tham số, ngôn ngữ hỗ trợ, dữ liệu huấn luyện, giới hạn, kết quả đánh giá, giấy phép.'], terms: {'Thẻ mô hình (model card)': 'trang mô tả mô hình', 'Hugging Face': 'trang web lớn chứa mô hình mở'}},
        {title: 'Đọc mẫu', text: ['Tìm 4 điều quan trọng.'], code: 'Mô hình: vi-du-8b-instruct\nNhà phát triển: (tổ chức chính thức, có dấu xác minh)\nTham số: 8B   Ngữ cảnh: 128K token\nNgôn ngữ: Anh, Việt, Thái, …\nGiới hạn: có thể sai kiến thức địa phương; không dùng\n          cho tư vấn y tế\nGiấy phép: cho dùng thương mại nếu < X người dùng/tháng;\n          phải ghi tên mô hình'},
        {title: 'Giấy phép', text: ['Apache 2.0, MIT: rất thoáng. Một số mô hình có giấy phép riêng với điều kiện (số người dùng, cấm một số mục đích).'], tip: 'Mô hình tải về miễn phí chưa chắc được dùng cho mọi việc; điều kiện nằm trong giấy phép.'},
      ],
      lab: {type: 'sort', intro: 'Thông tin nào có trong thẻ mô hình cần đọc trước khi dùng?', groups: ['Cần đọc kỹ', 'Không quan trọng'],
        items: [
          {text: 'Giấy phép và điều kiện sử dụng.', group: 'Cần đọc kỹ', why: 'Biết được dùng thế nào.'},
          {text: 'Ngôn ngữ hỗ trợ (có tiếng Việt không).', group: 'Cần đọc kỹ', why: 'Hợp với lớp không.'},
          {text: 'Giới hạn đã biết của mô hình.', group: 'Cần đọc kỹ', why: 'Tránh dùng sai việc.'},
          {text: 'Màu ảnh đại diện của trang.', group: 'Không quan trọng', why: 'Không ảnh hưởng.'},
          {text: 'Số tham số và độ dài ngữ cảnh.', group: 'Cần đọc kỹ', why: 'Máy có chạy nổi không.'},
        ]},
    },
    quiz: [
      q('Thẻ mô hình giống?', ['Nhãn trên hộp thuốc', 'Tờ quảng cáo', 'Mật khẩu'], 0, 'Đọc trước khi dùng.'),
      q('Điều kiện sử dụng mô hình nằm ở?', ['Giấy phép', 'Logo', 'Tên tệp'], 0, 'Đọc giấy phép.'),
      q('Muốn dùng cho lớp học tiếng Việt nên xem?', ['Ngôn ngữ hỗ trợ', 'Số lượt thích', 'Ảnh đại diện'], 0, 'Có tiếng Việt không.'),
    ],
  },
  3: {
    minutes: '30–40 phút',
    steps: ['Biết số tham số.', 'Biết lượng tử hóa nén mô hình.', 'Ước lượng RAM cần.', 'Chọn bản phù hợp máy.'],
    guided: {
      outcome: 'Ước lượng mô hình nào chạy được trên máy dựa vào số tham số, mức lượng tử hóa và RAM/VRAM.',
      analogy: 'Lượng tử hóa giống nén ảnh: ảnh gốc 10 MB nét căng, nén xuống 2 MB vẫn xem tốt, nén xuống 200 KB thì bắt đầu vỡ hạt. Mô hình 4-bit là “ảnh nén vừa phải”.',
      walkthrough: [
        {title: 'Tham số và lượng tử hóa', text: ['1B, 8B, 70B là số tỷ tham số. Lượng tử hóa (4-bit, 8-bit) giảm số bit mỗi tham số. Định dạng GGUF hay dùng để chạy trên máy thường.'], terms: {'Tham số': 'các con số trong mô hình, càng nhiều càng lớn', 'Lượng tử hóa': 'nén mô hình bằng cách giảm độ chính xác của số', 'VRAM': 'bộ nhớ của card đồ họa'}},
        {title: 'Ước lượng nhanh', text: ['Quy tắc thô: tham số (tỷ) × số bit ÷ 8 ≈ GB, cộng thêm 1–2 GB.'], code: 'Mô hình 8B, 4-bit:  8 × 4 ÷ 8 = 4 GB  (+~1,5) ≈ 5,5 GB\nMô hình 8B, 8-bit:  8 GB              ≈ 9,5 GB\nMô hình 70B, 4-bit: 35 GB             ≈ 37 GB\nMáy phòng tin: RAM 8 GB → chọn 1B–4B, hoặc 8B 4-bit (chật)'},
        {title: 'Chọn bản vừa máy', text: ['Thiếu bộ nhớ thì mô hình chạy rất chậm hoặc không chạy. Thà chọn mô hình nhỏ chạy mượt.'], tip: 'Nén càng mạnh càng nhỏ, nhưng câu trả lời cũng kém dần; 4-bit thường là mức cân bằng.'},
      ],
      lab: {type: 'sort', intro: 'Máy phòng tin có RAM 8 GB, không có card đồ họa rời. Mô hình nào chạy được?', groups: ['Chạy được', 'Quá sức máy'],
        items: [
          {text: 'Mô hình 3B, 4-bit (~3 GB).', group: 'Chạy được', why: 'Vừa RAM.'},
          {text: 'Mô hình 70B, 4-bit (~37 GB).', group: 'Quá sức máy', why: 'Cần gần 40 GB.'},
          {text: 'Mô hình 1B, 8-bit (~2,5 GB).', group: 'Chạy được', why: 'Nhỏ.'},
          {text: 'Mô hình 32B, 8-bit (~34 GB).', group: 'Quá sức máy', why: 'Quá lớn.'},
          {text: 'Mô hình 4B, 4-bit (~3,5 GB).', group: 'Chạy được', why: 'Vừa RAM.'},
        ]},
    },
    quiz: [
      q('Mô hình 8B lượng tử 4-bit cần khoảng?', ['5–6 GB', '80 GB', '0,5 GB'], 0, '8 × 4 ÷ 8 + thêm.'),
      q('Lượng tử hóa làm gì?', ['Nén mô hình, đổi lại giảm chất lượng chút ít', 'Làm mô hình mạnh hơn', 'Thêm tiếng Việt'], 0, 'Như nén ảnh.'),
      q('Máy RAM 8 GB nên chọn?', ['Mô hình nhỏ 1B–4B', 'Mô hình 70B', 'Mô hình lớn nhất có'], 0, 'Chạy mượt.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Biết mô hình nhỏ hợp việc hẹp.', 'Biết mô hình chuyên biệt.', 'Ghép đúng mô hình với việc.', 'Thử trước khi chọn.'],
    guided: {
      outcome: 'Chọn mô hình nhỏ hoặc chuyên biệt (code, nhúng văn bản, giọng nói) cho đúng việc thay vì luôn dùng mô hình to.',
      analogy: 'Mô hình chuyên biệt giống dụng cụ trong hộp đồ nghề: tua vít, cờ lê, búa. Một con dao đa năng làm được nhiều việc, nhưng vặn ốc thì tua vít vẫn nhanh nhất.',
      walkthrough: [
        {title: 'Mô hình nhỏ', text: ['1B–4B chạy nhanh trên máy yếu, đủ cho phân loại, tóm tắt ngắn, sửa chính tả.'], terms: {'Mô hình chuyên biệt': 'mô hình được làm cho một loại việc'}},
        {title: 'Các loại chuyên biệt', text: ['Mỗi loại mô hình giỏi một việc riêng.'], code: 'Việc                         | Loại mô hình\nGợi ý code                   | mô hình code\nTìm đoạn văn gần nghĩa       | mô hình nhúng (embedding)\nChép lời ghi âm              | nhận dạng giọng nói (Whisper)\nĐọc chữ trong ảnh, mô tả ảnh | thị giác–ngôn ngữ\nTrò chuyện, giải thích       | mô hình trò chuyện (instruct)'},
        {title: 'Thử trước', text: ['Chạy 10 ví dụ thật của lớp trên 2 mô hình, chọn cái vừa tốt vừa nhanh.'], tip: 'Mô hình to không phải lúc nào cũng tốt hơn cho việc hẹp; mô hình nhỏ chuyên biệt có thể nhanh và chính xác hơn.'},
      ],
      lab: {type: 'sort', intro: 'Ghép việc với loại mô hình phù hợp.', groups: ['Mô hình nhận dạng giọng nói', 'Mô hình nhúng (embedding)', 'Mô hình code'],
        items: [
          {text: 'Chép lời bài giảng ghi âm 45 phút.', group: 'Mô hình nhận dạng giọng nói', why: 'Âm thanh thành chữ.'},
          {text: 'Tìm đoạn nội quy gần nghĩa với câu hỏi.', group: 'Mô hình nhúng (embedding)', why: 'Tìm theo ý.'},
          {text: 'Gợi ý sửa lỗi hàm JavaScript.', group: 'Mô hình code', why: 'Chuyên code.'},
          {text: 'Làm phụ đề cho video CLB.', group: 'Mô hình nhận dạng giọng nói', why: 'Chép lời.'},
          {text: 'Hoàn thành dòng code Python đang gõ.', group: 'Mô hình code', why: 'Gợi ý code.'},
        ]},
    },
    quiz: [
      q('Chép lời ghi âm dùng loại mô hình nào?', ['Nhận dạng giọng nói', 'Mô hình code', 'Mô hình tạo ảnh'], 0, 'Như Whisper.'),
      q('Mô hình nhúng dùng để?', ['Tìm văn bản gần nghĩa', 'Vẽ tranh', 'Chép lời'], 0, 'Embedding.'),
      q('Việc hẹp có cần mô hình to nhất?', ['Không, mô hình nhỏ chuyên biệt có thể tốt hơn', 'Luôn cần', 'Không dùng AI'], 0, 'Đúng dụng cụ.'),
    ],
  },
  5: {
    minutes: '30–40 phút',
    steps: ['Biết bảng xếp hạng chủ yếu đo tiếng Anh.', 'Tạo bộ câu hỏi tiếng Việt.', 'Chấm theo tiêu chí.', 'So kết quả, chọn mô hình.'],
    guided: {
      outcome: 'Tự đánh giá mô hình mở cho tiếng Việt bằng bộ câu hỏi của lớp: chính tả có dấu, từ địa phương, kiến thức Việt Nam.',
      analogy: 'Đánh giá mô hình bằng bảng xếp hạng tiếng Anh giống tuyển cầu thủ bóng đá bằng thành tích bơi lội: giỏi thật, nhưng không đúng môn.',
      walkthrough: [
        {title: 'Bộ câu hỏi tiếng Việt', text: ['20 câu thật của lớp, nhiều loại.'], code: '1. "Giải thích quang hợp cho học sinh lớp 6" (giải thích)\n2. "Sửa chính tả: hôm nai em đi hoc" (chính tả có dấu)\n3. "Bánh xèo miền Tây khác miền Trung thế nào?" (kiến thức VN)\n4. "“Ổng” trong tiếng miền Nam nghĩa là gì?" (từ địa phương)\n5. "Tóm tắt đoạn văn sau trong 2 câu: …" (tóm tắt)', terms: {'Bộ đánh giá': 'danh sách câu hỏi để chấm mô hình'}},
        {title: 'Chấm', text: ['Mỗi câu 0–2 điểm: đúng ý, tiếng Việt tự nhiên, có dấu đúng. Hai bạn chấm độc lập rồi so.']},
        {title: 'Lỗi hay gặp', text: ['Trả lời bằng tiếng Anh, sai dấu, bịa kiến thức địa phương, dịch máy cứng.'], tip: 'Mô hình đứng đầu bảng xếp hạng chung có thể viết tiếng Việt kém tự nhiên; tự thử mới biết.'},
      ],
      lab: {type: 'sort', intro: 'Câu trả lời nào của mô hình đạt yêu cầu tiếng Việt?', groups: ['Đạt', 'Chưa đạt'],
        items: [
          {text: '“Hôm nay em đi học.” (sửa đúng dấu)', group: 'Đạt', why: 'Chính tả đúng.'},
          {text: 'Trả lời câu hỏi tiếng Việt bằng tiếng Anh.', group: 'Chưa đạt', why: 'Sai ngôn ngữ.'},
          {text: 'Giải thích quang hợp dễ hiểu, tiếng Việt tự nhiên.', group: 'Đạt', why: 'Đúng và tự nhiên.'},
          {text: '“Hom nay em di hoc.” (mất dấu)', group: 'Chưa đạt', why: 'Thiếu dấu.'},
          {text: 'Bịa ra một món ăn miền Trung không có thật.', group: 'Chưa đạt', why: 'Bịa kiến thức.'},
        ]},
    },
    quiz: [
      q('Bảng xếp hạng chung chủ yếu đo?', ['Tiếng Anh', 'Tiếng Việt', 'Toán lớp 6'], 0, 'Phải tự thử tiếng Việt.'),
      q('Bộ đánh giá tiếng Việt nên có?', ['Chính tả có dấu, kiến thức VN, từ địa phương', 'Chỉ câu tiếng Anh', 'Không cần'], 0, 'Đúng môn.'),
      q('Vì sao hai bạn chấm độc lập?', ['Giảm chấm cảm tính', 'Cho vui', 'Không cần'], 0, 'Công bằng hơn.'),
    ],
  },
  6: {
    minutes: '25–35 phút',
    steps: ['Tải từ nguồn chính thức.', 'Ưu tiên định dạng an toàn.', 'Kiểm tra dung lượng, tên nhà phát triển.', 'Không chạy tệp lạ.'],
    guided: {
      outcome: 'Tải mô hình an toàn: nguồn chính thức, định dạng safetensors/GGUF, tránh tệp pickle lạ và bản “đã sửa” không rõ nguồn.',
      analogy: 'Tải mô hình giống mua thuốc: mua ở nhà thuốc có giấy phép, hộp còn nguyên tem. Không mua thuốc không nhãn bán rong ngoài chợ dù rẻ.',
      walkthrough: [
        {title: 'Nguồn chính thức', text: ['Trang Hugging Face của nhà phát triển (có dấu xác minh), thư viện Ollama, danh mục của LM Studio.'], terms: {'Safetensors, GGUF': 'định dạng chỉ chứa số, không chạy được mã', 'Pickle (.pt, .bin cũ)': 'định dạng có thể chứa mã chạy khi mở'}},
        {title: 'Dấu hiệu nghi ngờ', text: ['Bản sao do người lạ đăng, quảng cáo “mạnh hơn GPT, không giới hạn”, đòi chạy tệp .exe kèm theo.'], code: '✓ ollama pull gemma3:4b             (thư viện chính thức)\n✓ hf.co/<nhà-phát-triển>/…-GGUF   (có xác minh)\n✗ "model-sieu-manh-FREE.exe" từ nhóm chat\n✗ Tệp .bin pickle của tài khoản vô danh'},
        {title: 'Ở trường', text: ['Hỏi thầy cô IT trước khi cài lên máy phòng tin.'], tip: 'Tệp mô hình định dạng pickle có thể chạy mã độc khi mở; ưu tiên safetensors hoặc GGUF từ nguồn chính thức.'},
      ],
      lab: {type: 'sort', intro: 'Nguồn tải mô hình nào an toàn?', groups: ['An toàn', 'Nguy hiểm'],
        items: [
          {text: 'Thư viện mô hình chính thức của Ollama.', group: 'An toàn', why: 'Nguồn chính thức.'},
          {text: 'Tệp “AI-khong-gioi-han.exe” trong nhóm chat.', group: 'Nguy hiểm', why: 'Tệp chạy lạ.'},
          {text: 'Trang Hugging Face có dấu xác minh của nhà phát triển.', group: 'An toàn', why: 'Có xác minh.'},
          {text: 'Tệp pickle từ tài khoản vô danh.', group: 'Nguy hiểm', why: 'Có thể chứa mã.'},
          {text: 'Mô hình GGUF trong danh mục của LM Studio.', group: 'An toàn', why: 'Định dạng an toàn.'},
        ]},
    },
    quiz: [
      q('Định dạng nào an toàn hơn?', ['Safetensors, GGUF', 'Pickle từ người lạ', '.exe'], 0, 'Chỉ chứa số.'),
      q('Tải mô hình nên từ?', ['Nguồn chính thức có xác minh', 'Nhóm chat', 'Trang quảng cáo'], 0, 'Như nhà thuốc.'),
      q('Cài lên máy phòng tin trường thì?', ['Hỏi thầy cô IT trước', 'Tự cài luôn', 'Không cần hỏi'], 0, 'Máy dùng chung.'),
    ],
  },
  7: {
    minutes: '2–3 buổi',
    steps: ['Ghi phần cứng phòng tin.', 'Chọn 2 mô hình vừa máy.', 'Kiểm tra giấy phép, đánh giá tiếng Việt.', 'Viết khuyến nghị.'],
    guided: {
      outcome: 'Viết khuyến nghị chọn 2 mô hình mở cho phòng tin học: vừa phần cứng, đúng giấy phép, đạt bộ đánh giá tiếng Việt.',
      analogy: 'Chọn mô hình cho phòng tin giống chọn giày cho đội: phải vừa chân (phần cứng), đúng luật thi đấu (giấy phép), và chạy thử thấy êm (đánh giá).',
      walkthrough: [
        {title: 'Ghi phần cứng', text: ['RAM, card đồ họa, ổ cứng trống, hệ điều hành của máy phòng tin.']},
        {title: 'Bản khuyến nghị', text: ['Gọn trong một trang nhưng đủ ý để quyết định.'], code: 'Phần cứng: 30 máy, RAM 8 GB, không GPU rời, ổ trống 40 GB\nỨng viên: A (4B, 4-bit, 3,3 GB), B (1B, 8-bit, 1,5 GB)\nGiấy phép: A Apache 2.0 ✓; B có điều kiện ghi tên ✓\nĐiểm tiếng Việt (20 câu): A 31/40, B 22/40\nTốc độ: A ~8 token/giây, B ~25 token/giây\nĐề xuất: A cho ôn tập, B cho máy yếu nhất'},
        {title: 'Trình bày', text: ['Trình bày với thầy cô IT, ghi rõ giới hạn: chậm hơn dịch vụ đám mây, có thể sai kiến thức.'], tip: 'Khuyến nghị tốt nói rõ cả điểm yếu của mô hình, không chỉ điểm mạnh.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm khuyến nghị mô hình cho phòng tin.', items: ['Ghi phần cứng các máy phòng tin', 'Chọn các mô hình vừa RAM', 'Đọc thẻ mô hình và giấy phép', 'Chạy bộ 20 câu tiếng Việt, chấm điểm', 'Viết khuyến nghị kèm giới hạn'], explain: 'Máy, ứng viên, giấy phép, thử, khuyến nghị.'},
    },
    quiz: [
      q('Bước đầu tiên khi chọn mô hình cho phòng tin?', ['Ghi phần cứng máy', 'Chọn mô hình to nhất', 'Tải ngay'], 0, 'Vừa chân trước.'),
      q('Khuyến nghị tốt cần nói?', ['Cả điểm mạnh và điểm yếu', 'Chỉ điểm mạnh', 'Chỉ tên mô hình'], 0, 'Thành thật.'),
      q('Vì sao kiểm tra giấy phép?', ['Biết trường có được dùng không', 'Cho đẹp', 'Không cần'], 0, 'Đúng luật.'),
    ],
  },
  8: {
    minutes: '30–40 phút',
    steps: ['Cài Ollama.', 'Tải mô hình bằng ollama pull.', 'Trò chuyện bằng ollama run.', 'Xem và xóa mô hình.'],
    guided: {
      outcome: 'Dùng Ollama: tải, chạy, liệt kê và xóa mô hình bằng dòng lệnh; biết Ollama mở API cục bộ ở cổng 11434.',
      analogy: 'Ollama giống máy phát nhạc có thư viện bài hát: “pull” là tải bài về, “run” là bấm phát, “list” là xem danh sách đã tải, “rm” là xóa bài cho đỡ chật máy.',
      walkthrough: [
        {title: 'Lệnh cơ bản', text: ['Mở Terminal (Windows: PowerShell) sau khi cài.'], code: 'ollama pull gemma3:4b      # tải mô hình (~3 GB)\nollama run gemma3:4b       # trò chuyện, gõ /bye để thoát\nollama list                # xem mô hình đã tải\nollama ps                  # mô hình đang chạy, dùng bao nhiêu bộ nhớ\nollama rm gemma3:4b        # xóa để giải phóng ổ', terms: {'Dòng lệnh': 'gõ lệnh bằng chữ thay vì bấm nút', 'Cổng (port)': 'số “cửa” trên máy mà chương trình nghe yêu cầu'}},
        {title: 'API cục bộ', text: ['Ollama chạy nền ở http://localhost:11434. Ứng dụng khác trên máy gọi được, không cần Internet.']},
        {title: 'Tải một lần', text: ['Tải lần đầu cần mạng; sau đó chạy ngoại tuyến. Mạng yếu thì tải mô hình nhỏ trước.'], tip: 'Mỗi mô hình vài GB; tải nhiều mô hình cùng lúc dễ đầy ổ và nghẽn mạng.'},
      ],
      lab: {type: 'sort', intro: 'Ghép việc với lệnh Ollama đúng.', groups: ['ollama pull', 'ollama run', 'ollama list / ps / rm'],
        items: [
          {text: 'Tải mô hình về máy lần đầu.', group: 'ollama pull', why: 'Tải về.'},
          {text: 'Bắt đầu trò chuyện với mô hình.', group: 'ollama run', why: 'Chạy.'},
          {text: 'Xem đã tải những mô hình nào.', group: 'ollama list / ps / rm', why: 'list.'},
          {text: 'Xóa mô hình cũ cho đỡ đầy ổ.', group: 'ollama list / ps / rm', why: 'rm.'},
          {text: 'Hỏi mô hình một câu ngay trong Terminal.', group: 'ollama run', why: 'Trò chuyện.'},
        ]},
    },
    quiz: [
      q('Lệnh tải mô hình về là?', ['ollama pull', 'ollama rm', 'ollama ps'], 0, 'Tải bài về.'),
      q('Ollama mở API cục bộ ở cổng nào?', ['11434', '80', '3000'], 0, 'http://localhost:11434.'),
      q('Sau khi tải xong, chạy mô hình có cần Internet?', ['Không', 'Có, luôn cần', 'Chỉ ngày lẻ'], 0, 'Ngoại tuyến.'),
    ],
  },
  9: {
    minutes: '30–40 phút',
    steps: ['Tìm và tải mô hình trong LM Studio.', 'Xem dung lượng bộ nhớ dùng.', 'Chỉnh tham số.', 'Bật máy chủ API cục bộ.'],
    guided: {
      outcome: 'Dùng LM Studio có giao diện để tìm, tải, trò chuyện với mô hình GGUF, xem bộ nhớ và bật máy chủ API tương thích OpenAI.',
      analogy: 'Nếu Ollama là máy phát nhạc điều khiển bằng lệnh, thì LM Studio là ứng dụng nghe nhạc có giao diện đẹp: bấm tìm, bấm tải, bấm phát, thấy rõ âm lượng đang ở mức nào.',
      walkthrough: [
        {title: 'Tìm và tải', text: ['Mở LM Studio → biểu tượng kính lúp (Discover) → gõ tên mô hình → chọn bản lượng tử hóa vừa máy (ứng dụng báo “có thể quá lớn” nếu không vừa) → Download.'], terms: {'Tương thích OpenAI': 'dùng cùng kiểu yêu cầu như API của OpenAI, mã cũ chạy được'}},
        {title: 'Trò chuyện và theo dõi', text: ['Tab Chat → chọn mô hình ở thanh trên → gõ câu hỏi. Góc dưới hiện RAM đang dùng và tốc độ (token/giây).']},
        {title: 'Máy chủ cục bộ', text: ['Tab Developer → bật Start Server. Ứng dụng khác gọi được.'], code: 'Server: http://localhost:1234/v1\nModel:  ten-mo-hinh-da-tai\n(chỉ máy này gọi được; không mở ra mạng ngoài)', tip: 'Chọn bản quá lớn so với RAM, máy sẽ rất chậm hoặc treo; để ý cảnh báo dung lượng trước khi tải.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước dùng LM Studio lần đầu.', items: ['Mở tab tìm kiếm mô hình', 'Chọn bản lượng tử hóa vừa RAM máy', 'Tải mô hình về', 'Chọn mô hình trong tab Chat và hỏi thử', 'Bật máy chủ cục bộ nếu ứng dụng khác cần dùng'], explain: 'Tìm, chọn vừa máy, tải, thử, bật API.'},
    },
    quiz: [
      q('LM Studio khác Ollama chủ yếu ở?', ['Có giao diện để bấm', 'Không chạy trên máy', 'Chỉ chạy trên điện thoại'], 0, 'Ứng dụng có giao diện.'),
      q('“Tương thích OpenAI” nghĩa là?', ['Mã viết cho API OpenAI dùng được', 'Do OpenAI làm', 'Cần khóa OpenAI'], 0, 'Cùng kiểu yêu cầu.'),
      q('Chọn bản mô hình nên dựa vào?', ['RAM của máy', 'Tên dài nhất', 'Bản to nhất'], 0, 'Vừa máy.'),
    ],
  },
  10: {
    minutes: '30–40 phút',
    steps: ['Biết nhiệt độ.', 'Biết độ dài tối đa.', 'Biết độ dài ngữ cảnh.', 'Thử từng tham số, ghi kết quả.'],
    guided: {
      outcome: 'Chỉnh nhiệt độ, độ dài đầu ra và độ dài ngữ cảnh cho đúng việc, và hiểu ngữ cảnh dài tốn thêm bộ nhớ.',
      analogy: 'Nhiệt độ giống độ “bay bổng” của bạn kể chuyện: thấp thì kể đúng như sách, cao thì thêm thắt sáng tạo. Làm bài kiểm tra thì cần thấp, viết truyện thì cao một chút.',
      walkthrough: [
        {title: 'Ba tham số', text: ['Nhiệt độ: 0–0,3 ổn định; 0,7–1 sáng tạo. Độ dài tối đa: giới hạn số token trả lời. Độ dài ngữ cảnh: mô hình đọc được bao nhiêu.'], terms: {'Nhiệt độ (temperature)': 'độ ngẫu nhiên của câu trả lời', 'Ngữ cảnh (context length)': 'số token mô hình đọc được mỗi lần'}},
        {title: 'Chọn theo việc', text: ['Mỗi việc hợp với một mức tham số khác nhau.'], code: 'Việc                      | Nhiệt độ | Độ dài tối đa\nTrả lời câu hỏi trắc nghiệm | 0,1      | 50\nTóm tắt bài học            | 0,3      | 300\nGợi ý ý tưởng truyện ngắn  | 0,9      | 600\nNgữ cảnh 4K → 16K: cần thêm vài GB RAM'},
        {title: 'Ngữ cảnh tốn bộ nhớ', text: ['Tăng ngữ cảnh để đọc tài liệu dài thì RAM dùng tăng, máy yếu có thể chậm.'], tip: 'Đặt ngữ cảnh rất dài trên máy yếu làm mô hình chậm hẳn; chỉ tăng khi thật cần.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên dùng nhiệt độ thấp, việc nào nhiệt độ cao?', groups: ['Nhiệt độ thấp (ổn định)', 'Nhiệt độ cao (sáng tạo)'],
        items: [
          {text: 'Chấm đáp án trắc nghiệm.', group: 'Nhiệt độ thấp (ổn định)', why: 'Cần nhất quán.'},
          {text: 'Gợi ý 10 tên cho đội bóng lớp.', group: 'Nhiệt độ cao (sáng tạo)', why: 'Cần đa dạng.'},
          {text: 'Trích ngày tháng từ đơn xin nghỉ.', group: 'Nhiệt độ thấp (ổn định)', why: 'Chính xác.'},
          {text: 'Viết mở đầu truyện ngắn.', group: 'Nhiệt độ cao (sáng tạo)', why: 'Sáng tạo.'},
          {text: 'Tóm tắt bài học Lịch sử.', group: 'Nhiệt độ thấp (ổn định)', why: 'Đúng nội dung.'},
        ]},
    },
    quiz: [
      q('Nhiệt độ thấp cho câu trả lời?', ['Ổn định, ít ngẫu nhiên', 'Sáng tạo hơn', 'Dài hơn'], 0, 'Kể đúng như sách.'),
      q('Tăng độ dài ngữ cảnh thì?', ['Tốn thêm RAM', 'Không ảnh hưởng gì', 'Máy nhanh hơn'], 0, 'Cẩn thận máy yếu.'),
      q('Gợi ý tên đội bóng nên dùng nhiệt độ?', ['Cao', 'Bằng 0', 'Âm'], 0, 'Cần đa dạng.'),
    ],
  },
  11: {
    minutes: '30–40 phút',
    steps: ['Viết system prompt tiếng Việt.', 'Đóng gói bằng Modelfile.', 'Tạo trợ lý riêng.', 'Chia sẻ cho cả lớp.'],
    guided: {
      outcome: 'Đặt vai trò cho mô hình cục bộ bằng system prompt và đóng gói thành Modelfile để cả lớp dùng cùng một trợ lý.',
      analogy: 'Modelfile giống công thức nấu ăn ghi sẵn: nguyên liệu (mô hình), gia vị (nhiệt độ), cách nấu (system prompt). Ai cầm công thức nấu cũng ra cùng một món.',
      walkthrough: [
        {title: 'Modelfile', text: ['Modelfile chỉ là một tệp chữ ngắn vài dòng.'], code: '# Modelfile\nFROM gemma3:4b\nPARAMETER temperature 0.3\nSYSTEM """\nEm là trợ lý ôn tập Khoa học lớp 7.\nLuôn trả lời bằng tiếng Việt có dấu, tối đa 5 câu.\nGợi ý từng bước, không đưa ngay đáp án bài tập.\nKhông chắc thì nói "Em hỏi thầy cô nhé".\n"""', terms: {'Modelfile': 'tệp mô tả cách dựng một trợ lý từ mô hình gốc'}},
        {title: 'Tạo và chạy', text: ['Tạo một lần, chạy như mô hình thường.'], code: 'ollama create tro-ly-khoa-hoc-7 -f Modelfile\nollama run tro-ly-khoa-hoc-7'},
        {title: 'Chia sẻ', text: ['Gửi tệp Modelfile (vài dòng chữ) cho thầy cô cài lên các máy, không cần gửi tệp mô hình vài GB.'], tip: 'System prompt cục bộ cũng không phải tường lửa; học sinh vẫn có thể thuyết phục mô hình làm khác.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước tạo trợ lý ôn tập riêng bằng Modelfile.', items: ['Chọn mô hình gốc đã tải', 'Viết system prompt tiếng Việt cho trợ lý', 'Ghi FROM, PARAMETER, SYSTEM vào Modelfile', 'Chạy ollama create để tạo trợ lý', 'Chạy thử và sửa prompt nếu cần'], explain: 'Gốc, prompt, tệp, tạo, thử.'},
    },
    quiz: [
      q('Modelfile dùng để?', ['Đóng gói mô hình gốc + tham số + system prompt', 'Lưu ảnh', 'Xóa mô hình'], 0, 'Công thức nấu ăn.'),
      q('Chia sẻ trợ lý cho cả lớp cần gửi?', ['Tệp Modelfile vài dòng', 'Tệp mô hình vài GB qua chat', 'Mật khẩu máy'], 0, 'Gọn nhẹ.'),
      q('Lệnh tạo trợ lý từ Modelfile?', ['ollama create', 'ollama rm', 'ollama ps'], 0, 'create.'),
    ],
  },
  12: {
    minutes: '25–35 phút',
    steps: ['Dữ liệu ở lại máy nhưng vẫn cần cẩn thận.', 'Xóa lịch sử trên máy dùng chung.', 'Tắt đồng bộ đám mây.', 'Không mở API ra mạng.'],
    guided: {
      outcome: 'Giữ riêng tư khi chạy AI cục bộ: xóa lịch sử trên máy dùng chung, tắt đồng bộ, không mở cổng API ra mạng.',
      analogy: 'Chạy trên máy giống viết nhật ký ở nhà thay vì trên mạng: an toàn hơn, nhưng để quyển nhật ký mở trên bàn phòng tin cho bạn sau đọc thì vẫn lộ.',
      walkthrough: [
        {title: 'Vẫn có thể lộ', text: ['Lịch sử trò chuyện lưu trên máy dùng chung; ứng dụng có thể đồng bộ lên đám mây; cổng API mở ra mạng trường.'], terms: {'Máy dùng chung': 'máy nhiều người dùng, như phòng tin học'}},
        {title: 'Danh sách kiểm tra', text: ['Làm trước khi dùng với dữ liệu riêng.'], code: '☐ Xóa lịch sử trò chuyện sau buổi học\n☐ Tắt đồng bộ/sao lưu đám mây của ứng dụng\n☐ API chỉ nghe localhost (127.0.0.1), không 0.0.0.0\n☐ Không dán thông tin cá nhân của bạn khác\n☐ Biết tệp nhật ký lưu ở đâu'},
        {title: 'Mở ra mạng là lộ', text: ['Đặt máy chủ nghe 0.0.0.0 thì máy khác trong mạng (thậm chí Internet) gọi được.'], tip: 'Chạy cục bộ chỉ riêng tư khi chính máy đó được giữ cẩn thận.'},
      ],
      lab: {type: 'sort', intro: 'Thói quen nào giữ riêng tư khi dùng AI trên máy phòng tin?', groups: ['Giữ riêng tư', 'Dễ lộ'],
        items: [
          {text: 'Xóa lịch sử trò chuyện sau buổi học.', group: 'Giữ riêng tư', why: 'Bạn sau không đọc được.'},
          {text: 'Để máy chủ API nghe 0.0.0.0 cho tiện.', group: 'Dễ lộ', why: 'Máy khác gọi được.'},
          {text: 'Tắt đồng bộ đám mây của ứng dụng.', group: 'Giữ riêng tư', why: 'Dữ liệu ở lại máy.'},
          {text: 'Dán danh sách điểm cả lớp để “nhờ AI xếp hạng”.', group: 'Dễ lộ', why: 'Dữ liệu người khác.'},
          {text: 'Để API chỉ nghe localhost.', group: 'Giữ riêng tư', why: 'Chỉ máy này gọi.'},
        ]},
    },
    quiz: [
      q('Chạy AI trên máy có tự động riêng tư hoàn toàn?', ['Không, vẫn cần giữ máy cẩn thận', 'Có, tuyệt đối', 'Không bao giờ riêng tư'], 0, 'Nhật ký để mở trên bàn.'),
      q('API cục bộ nên nghe địa chỉ nào?', ['localhost (127.0.0.1)', '0.0.0.0', 'Địa chỉ công khai'], 0, 'Chỉ máy này.'),
      q('Sau buổi học trên máy dùng chung nên?', ['Xóa lịch sử trò chuyện', 'Để nguyên', 'Chụp màn hình gửi nhóm'], 0, 'Bạn sau không đọc được.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['So riêng tư, chi phí, tốc độ, chất lượng.', 'Xét mạng và phần cứng.', 'Chọn theo việc.', 'Có thể kết hợp cả hai.'],
    guided: {
      outcome: 'Quyết định dùng AI cục bộ hay đám mây cho từng việc, và biết cách kết hợp hai loại.',
      analogy: 'Cục bộ và đám mây giống nấu cơm ở nhà và đi ăn tiệm: ngày thường nấu ở nhà cho tiết kiệm và yên tâm, dịp đặc biệt mới ra tiệm ăn món khó.',
      walkthrough: [
        {title: 'Bảng so sánh', text: ['So sánh theo bốn tiêu chí chính dưới đây.'], code: '             | Cục bộ                   | Đám mây\nRiêng tư     | dữ liệu ở máy ✓          | gửi đi nhà cung cấp\nChi phí      | 0 đồng mỗi lần, tốn điện | trả theo dùng\nTốc độ       | tùy máy, thường chậm hơn | nhanh\nChất lượng   | tốt với việc vừa         | tốt nhất với việc khó\nMạng         | không cần                | cần', terms: {'Kết hợp (hybrid)': 'việc nhạy cảm chạy trên máy, việc khó gửi đám mây'}},
        {title: 'Kết hợp', text: ['Tóm tắt biên bản có tên học sinh: cục bộ. Giải thích khái niệm Vật lý khó không có dữ liệu riêng: đám mây.']},
        {title: 'Tính cả chi phí ẩn', text: ['Cục bộ tốn điện, thời gian cài đặt và bảo trì. Đám mây tốn phí theo lượt.'], tip: 'Cục bộ không phải lúc nào cũng rẻ hơn: còn tiền máy, tiền điện và công bảo trì.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên chạy cục bộ, việc nào nên dùng đám mây?', groups: ['Cục bộ', 'Đám mây'],
        items: [
          {text: 'Tóm tắt hồ sơ sức khỏe học sinh.', group: 'Cục bộ', why: 'Rất nhạy cảm.'},
          {text: 'Giải thích thuyết tương đối cho học sinh giỏi.', group: 'Đám mây', why: 'Cần mô hình mạnh.'},
          {text: 'Ôn tập trong phòng tin không có mạng.', group: 'Cục bộ', why: 'Không cần mạng.'},
          {text: 'Viết kịch bản dài nhiều nhân vật, cần chất lượng cao.', group: 'Đám mây', why: 'Việc khó.'},
          {text: 'Phân loại 500 góp ý có tên người viết.', group: 'Cục bộ', why: 'Dữ liệu cá nhân.'},
        ]},
    },
    quiz: [
      q('Việc có dữ liệu nhạy cảm nên?', ['Chạy cục bộ', 'Gửi đám mây ngay', 'Đăng công khai'], 0, 'Dữ liệu ở máy.'),
      q('Cục bộ có luôn rẻ hơn?', ['Không, còn tiền máy, điện, bảo trì', 'Luôn rẻ hơn', 'Luôn miễn phí'], 0, 'Chi phí ẩn.'),
      q('Kết hợp cục bộ và đám mây nghĩa là?', ['Việc nhạy cảm ở máy, việc khó lên đám mây', 'Dùng cả hai cho mọi việc', 'Không dùng gì'], 0, 'Hybrid.'),
    ],
  },
  14: {
    minutes: '2–3 buổi',
    steps: ['Tạo trợ lý bằng Modelfile.', 'Bộ 20 câu thử.', 'Hướng dẫn cài cho phòng tin.', 'Quy tắc riêng tư.'],
    guided: {
      outcome: 'Hoàn thành trợ lý ôn tập ngoại tuyến cho lớp: Modelfile, bộ 20 câu thử có chấm, hướng dẫn cài và quy tắc riêng tư.',
      analogy: 'Trợ lý ngoại tuyến giống cuốn sách ôn tập có giải thích từng bước để sẵn trong phòng tin: không cần Wi-Fi, ai mở cũng dùng được, và có trang nội quy ở đầu sách.',
      walkthrough: [
        {title: 'Các phần', text: ['Trợ lý cần đủ 4 phần dưới đây.'], code: '☐ Modelfile: mô hình vừa máy, nhiệt độ 0,3, system prompt\n☐ Bộ 20 câu thử: kiến thức, giải thích, câu ngoài môn, câu lừa\n☐ Hướng dẫn cài (1 trang, có ảnh): cài Ollama → tải mô\n   hình → ollama create → chạy\n☐ Quy tắc: xóa lịch sử sau buổi, không dán dữ liệu cá nhân'},
        {title: 'Chấm bộ thử', text: ['Đúng ý, tiếng Việt tự nhiên, không đưa ngay đáp án, biết nói “hỏi thầy cô” khi không chắc.'], terms: {'Ngoại tuyến (offline)': 'chạy không cần Internet'}},
        {title: 'Thử trên máy thật', text: ['Cài thử lên một máy phòng tin, đo tốc độ, xem máy có nóng, chậm không.'], tip: 'Trợ lý chạy mượt trên máy cá nhân mạnh chưa chắc chạy nổi trên máy phòng tin; thử trên máy thật.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm trợ lý ôn tập ngoại tuyến.', items: ['Chọn mô hình vừa máy phòng tin', 'Viết Modelfile với system prompt ôn tập', 'Chạy bộ 20 câu thử, chấm và sửa', 'Cài thử lên một máy phòng tin thật', 'Viết hướng dẫn cài và quy tắc riêng tư'], explain: 'Mô hình, Modelfile, thử, máy thật, tài liệu.'},
    },
    quiz: [
      q('Vì sao cài thử lên máy phòng tin thật?', ['Máy cá nhân mạnh hơn, kết quả có thể khác', 'Cho vui', 'Không cần'], 0, 'Thử trên máy thật.'),
      q('Trợ lý ôn tập tốt nên?', ['Gợi ý từng bước, không đưa ngay đáp án', 'Cho đáp án ngay', 'Trả lời bằng tiếng Anh'], 0, 'Giúp học.'),
      q('Quy tắc riêng tư của trợ lý nên có?', ['Xóa lịch sử sau buổi, không dán dữ liệu cá nhân', 'Không cần quy tắc', 'Lưu mọi thứ'], 0, 'Máy dùng chung.'),
    ],
  },
};
