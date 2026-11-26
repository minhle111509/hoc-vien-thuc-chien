// Guided lessons 15–28 for “AI chạy trên máy – mô hình mở”. Beginner format.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const LOCALAI_TEACH_2 = {
  15: {
    minutes: '30–40 phút',
    steps: ['Biết API tương thích OpenAI.', 'Đổi địa chỉ và tên mô hình.', 'Không cần khóa thật.', 'Xử lý khi mô hình chưa chạy.'],
    guided: {
      outcome: 'Gọi mô hình cục bộ từ ứng dụng của em bằng API tương thích OpenAI, chỉ đổi địa chỉ và tên mô hình.',
      analogy: 'API tương thích giống ổ cắm điện chuẩn: máy sấy cắm ở nhà hay ở khách sạn đều chạy, chỉ cần đổi chỗ cắm. Mã viết cho dịch vụ đám mây cắm sang máy em là chạy.',
      walkthrough: [
        {title: 'Đổi hai dòng', text: ['Mã viết cho OpenAI thường chỉ cần đổi địa chỉ và tên mô hình.'], code: 'const client = new OpenAI({\n  baseURL: "http://localhost:11434/v1",  // Ollama (LM Studio: :1234/v1)\n  apiKey: "ollama",                      // chữ bất kỳ, không phải khóa thật\n});\nconst tl = await client.chat.completions.create({\n  model: "tro-ly-khoa-hoc-7",\n  messages: [{role: "user", content: "Quang hợp là gì?"}],\n});', terms: {'baseURL': 'địa chỉ gốc mà mã gửi yêu cầu tới', 'localhost': 'chính máy đang dùng'}},
        {title: 'Lỗi hay gặp', text: ['“Connection refused”: Ollama chưa chạy. Mô hình “not found”: tên sai hoặc chưa pull. Rất chậm: mô hình quá lớn.']},
        {title: 'Thông báo thân thiện', text: ['Bắt lỗi kết nối, hiện: “Trợ lý chưa bật, em mở Ollama rồi thử lại nhé.”'], tip: 'Cùng định dạng API không có nghĩa cùng chất lượng; mô hình cục bộ nhỏ có thể trả lời kém hơn.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi lỗi khi gọi mô hình cục bộ do đâu?', groups: ['Ollama chưa chạy', 'Tên mô hình sai / chưa tải', 'Mô hình quá lớn cho máy'],
        items: [
          {text: '“Connection refused” ở localhost:11434.', group: 'Ollama chưa chạy', why: 'Không có ai nghe cổng.'},
          {text: '“model not found: tro-ly-khoa-hoc”.', group: 'Tên mô hình sai / chưa tải', why: 'Sai tên.'},
          {text: 'Trả lời 1 chữ mỗi 3 giây, máy kêu to.', group: 'Mô hình quá lớn cho máy', why: 'Thiếu RAM.'},
          {text: 'Gọi mô hình chưa từng chạy ollama pull.', group: 'Tên mô hình sai / chưa tải', why: 'Chưa tải.'},
          {text: 'Máy vừa khởi động, chưa mở ứng dụng Ollama.', group: 'Ollama chưa chạy', why: 'Chưa bật.'},
        ]},
    },
    quiz: [
      q('Gọi mô hình Ollama từ mã cần đổi gì?', ['Địa chỉ và tên mô hình', 'Toàn bộ mã', 'Ngôn ngữ lập trình'], 0, 'Ổ cắm chuẩn.'),
      q('Lỗi “Connection refused” thường do?', ['Ollama chưa chạy', 'Mô hình quá thông minh', 'Hết tiền'], 0, 'Không ai nghe cổng.'),
      q('apiKey khi gọi Ollama cục bộ là?', ['Chữ bất kỳ, không phải khóa thật', 'Khóa OpenAI thật', 'Mật khẩu máy'], 0, 'Không cần khóa.'),
    ],
  },
  16: {
    minutes: '40–50 phút',
    steps: ['Mô hình nhúng cục bộ.', 'Cơ sở dữ liệu vector trên máy.', 'Mô hình trò chuyện cục bộ.', 'Kiểm tra trích dẫn.'],
    guided: {
      outcome: 'Dựng RAG chạy hoàn toàn trên máy để hỏi đáp tài liệu của trường mà không gửi tài liệu ra ngoài.',
      analogy: 'RAG cục bộ giống tủ hồ sơ trong phòng hiệu trưởng có cô thư ký giỏi: hỏi gì cô tìm đúng hồ sơ trong tủ và đọc cho nghe. Hồ sơ không bao giờ rời phòng.',
      walkthrough: [
        {title: 'Ba thành phần, đều trên máy', text: ['Mô hình nhúng (ví dụ nomic-embed-text, bge-m3), kho vector trên máy (ví dụ Chroma, LanceDB), mô hình trò chuyện.'], terms: {'Kho vector': 'nơi lưu embedding để tìm đoạn gần nghĩa nhanh'}},
        {title: 'Luồng', text: ['Giống RAG trên đám mây, chỉ khác là mọi thứ chạy trên máy.'], code: 'Chuẩn bị:\n  ollama pull bge-m3          # mô hình nhúng đa ngôn ngữ\n  chia "So tay hoc sinh.pdf" → 180 đoạn → nhúng → lưu kho\nHỏi:\n  "Nghỉ học cần làm gì?" → nhúng câu hỏi → tìm 3 đoạn\n  → mô hình trò chuyện cục bộ trả lời + "(Sổ tay, mục 4.2)"\nKhông byte nào ra Internet.'},
        {title: 'Mô hình nhỏ dễ sai', text: ['Mô hình cục bộ nhỏ dễ trả lời lệch khỏi đoạn được đưa. Bộ thử phải kiểm tra trích dẫn.'], tip: 'Tài liệu ở trên máy nhưng câu trả lời vẫn có thể sai; kiểm tra trích dẫn như RAG thường.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước dựng RAG cục bộ cho sổ tay học sinh.', items: ['Tải mô hình nhúng và mô hình trò chuyện cục bộ', 'Chia sổ tay học sinh thành đoạn có ghi mục', 'Nhúng các đoạn và lưu vào kho vector trên máy', 'Học sinh hỏi, hệ thống tìm 3 đoạn gần nhất', 'Mô hình cục bộ trả lời kèm mục được trích'], explain: 'Tải, chia, nhúng, tìm, trả lời.'},
    },
    quiz: [
      q('RAG cục bộ có gửi tài liệu ra Internet?', ['Không, mọi thứ chạy trên máy', 'Có, luôn gửi', 'Gửi một nửa'], 0, 'Hồ sơ không rời phòng.'),
      q('Ba thành phần của RAG cục bộ?', ['Mô hình nhúng, kho vector, mô hình trò chuyện', 'Chỉ một mô hình', 'Trình duyệt và email'], 0, 'Đều trên máy.'),
      q('RAG cục bộ có cần kiểm tra trích dẫn?', ['Có, mô hình nhỏ dễ lệch', 'Không bao giờ', 'Chỉ khi có mạng'], 0, 'Vẫn có thể sai.'),
    ],
  },
  17: {
    minutes: '30–40 phút',
    steps: ['Chép lời bằng Whisper trên máy.', 'Chọn cỡ mô hình theo máy.', 'Kiểm tra tên riêng, thuật ngữ.', 'Xin phép trước khi ghi âm.'],
    guided: {
      outcome: 'Chép lời ghi âm tiếng Việt trên máy bằng mô hình nhận dạng giọng nói mở, sửa lỗi tên riêng, và chỉ ghi âm khi được phép.',
      analogy: 'Whisper giống bạn thư ký ghi biên bản rất nhanh tay: ghi gần đủ, nhưng hay nghe nhầm tên người lạ, ví dụ “Thầy Quý” thành “thầy quỷ”. Đọc lại biên bản trước khi gửi.',
      walkthrough: [
        {title: 'Chép lời trên máy', text: ['Whisper và các bản chạy nhanh (whisper.cpp, faster-whisper) chạy ngoại tuyến, hỗ trợ tiếng Việt.'], code: '# ví dụ với whisper.cpp (tên lệnh tùy bản cài)\nwhisper-cli -m ggml-small.bin -l vi -f bai-giang.wav -osrt\n→ bai-giang.srt (phụ đề có mốc thời gian)\nCỡ mô hình: tiny/base (nhanh, kém) → small → medium/large (chậm, tốt)', terms: {'Nhận dạng giọng nói': 'chuyển âm thanh thành chữ', 'SRT': 'tệp phụ đề có mốc thời gian'}},
        {title: 'Sửa lỗi', text: ['Tên riêng, thuật ngữ môn học, chỗ nhiều người nói cùng lúc thường sai. Đọc lại và sửa.']},
        {title: 'Xin phép', text: ['Chỉ ghi âm khi thầy cô và các bạn đồng ý. Ghi âm người khác không xin phép là xâm phạm riêng tư.'], tip: 'Chép lời chạy trên máy giữ âm thanh riêng tư, nhưng vẫn phải xin phép người được ghi âm.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên làm khi chép lời bài giảng bằng AI?', groups: ['Nên làm', 'Không nên'],
        items: [
          {text: 'Xin phép thầy cô trước khi ghi âm.', group: 'Nên làm', why: 'Tôn trọng.'},
          {text: 'Ghi âm lén cuộc nói chuyện của bạn.', group: 'Không nên', why: 'Xâm phạm riêng tư.'},
          {text: 'Đọc lại, sửa tên riêng bị nghe nhầm.', group: 'Nên làm', why: 'AI hay nhầm tên.'},
          {text: 'Gửi bản chép lời chưa đọc lại cho cả lớp.', group: 'Không nên', why: 'Có thể sai.'},
          {text: 'Chọn cỡ mô hình vừa với máy.', group: 'Nên làm', why: 'Chạy được.'},
        ]},
    },
    quiz: [
      q('Whisper dùng để?', ['Chép lời ghi âm thành chữ', 'Tạo ảnh', 'Viết code'], 0, 'Nhận dạng giọng nói.'),
      q('AI chép lời hay sai ở đâu?', ['Tên riêng, thuật ngữ', 'Dấu chấm', 'Không bao giờ sai'], 0, 'Đọc lại.'),
      q('Trước khi ghi âm cần?', ['Xin phép người được ghi', 'Không cần gì', 'Bật âm lượng to'], 0, 'Riêng tư.'),
    ],
  },
  18: {
    minutes: '30–40 phút',
    steps: ['Mô hình đọc ảnh trên máy.', 'Mô hình tạo ảnh trên máy.', 'Cần card đồ họa cho tạo ảnh.', 'Tạo ảnh có trách nhiệm.'],
    guided: {
      outcome: 'Dùng mô hình đọc ảnh và tạo ảnh chạy trên máy, biết yêu cầu phần cứng, và dùng có trách nhiệm.',
      analogy: 'Mô hình đọc ảnh giống bạn mô tả tranh cho người không nhìn thấy; mô hình tạo ảnh giống họa sĩ vẽ theo lời kể. Họa sĩ giỏi cũng không được vẽ người thật vào cảnh bịa đặt.',
      walkthrough: [
        {title: 'Đọc ảnh', text: ['Mô hình thị giác–ngôn ngữ (ví dụ một số bản Gemma, Qwen-VL) đọc chữ trong ảnh, mô tả biểu đồ. Ảnh nhạy cảm (giấy tờ) xử lý trên máy là an toàn hơn.'], code: 'ollama run gemma3:4b\n>>> Mô tả biểu đồ này cho học sinh lớp 6 ./bieu-do-mua.png', terms: {'Thị giác–ngôn ngữ': 'mô hình hiểu cả ảnh và chữ', 'Khuếch tán (diffusion)': 'cách tạo ảnh từ nhiễu dần thành hình'}},
        {title: 'Tạo ảnh', text: ['Mô hình khuếch tán mở chạy tốt khi có card đồ họa (thường từ 6–8 GB VRAM). Máy không có card rời sẽ rất chậm.']},
        {title: 'Có trách nhiệm', text: ['Không tạo ảnh người thật trong cảnh bịa, không tạo ảnh bạn bè để trêu. Ghi rõ ảnh do AI tạo theo Luật Trí tuệ nhân tạo.'], tip: 'Chạy trên máy không có bộ lọc của dịch vụ, nên trách nhiệm dùng đúng hoàn toàn thuộc về người dùng.'},
      ],
      lab: {type: 'sort', intro: 'Cách dùng mô hình ảnh trên máy nào phù hợp?', groups: ['Phù hợp', 'Không phù hợp'],
        items: [
          {text: 'Nhờ mô hình mô tả biểu đồ trong sách cho bạn khiếm thị.', group: 'Phù hợp', why: 'Hữu ích.'},
          {text: 'Tạo ảnh giả bạn cùng lớp để trêu.', group: 'Không phù hợp', why: 'Xúc phạm, có thể vi phạm pháp luật.'},
          {text: 'Tạo hình minh họa cho poster CLB, ghi “ảnh tạo bằng AI”.', group: 'Phù hợp', why: 'Minh bạch.'},
          {text: 'Đọc chữ trên giấy tờ tùy thân bằng mô hình chạy trên máy.', group: 'Phù hợp', why: 'Dữ liệu không rời máy.'},
          {text: 'Tạo ảnh thầy hiệu trưởng trong cảnh bịa đăng lên mạng.', group: 'Không phù hợp', why: 'Bịa đặt về người thật.'},
        ]},
    },
    quiz: [
      q('Tạo ảnh trên máy thường cần?', ['Card đồ họa đủ VRAM', 'Chỉ cần bàn phím', 'Internet tốc độ cao'], 0, 'Khuếch tán nặng.'),
      q('Chạy mô hình ảnh trên máy thì ai chịu trách nhiệm dùng đúng?', ['Người dùng', 'Công ty phần mềm', 'Không ai'], 0, 'Không có bộ lọc dịch vụ.'),
      q('Ảnh do AI tạo dùng cho poster nên?', ['Ghi rõ là ảnh AI tạo', 'Giấu đi', 'Ghi là ảnh chụp'], 0, 'Minh bạch, đúng luật.'),
    ],
  },
  19: {
    minutes: '30–40 phút',
    steps: ['Chọn mô hình code cục bộ.', 'Kết nối VS Code qua tiện ích.', 'Dùng cho gợi ý và giải thích.', 'Kiểm tra code trước khi dùng.'],
    guided: {
      outcome: 'Dùng mô hình code chạy trên máy với VS Code để gợi ý, giải thích code mà không gửi code ra ngoài, và luôn kiểm tra lại.',
      analogy: 'Trợ lý code cục bộ giống bạn cùng bàn giỏi tin học ngồi cạnh: gợi ý nhanh, giải thích tận tình, không mang bài của em đi đâu. Nhưng bạn ấy cũng có lúc nhầm, em phải chạy thử.',
      walkthrough: [
        {title: 'Kết nối', text: ['Cài tiện ích (ví dụ Continue) trong VS Code, chọn nhà cung cấp Ollama, chọn mô hình code đã tải.'], code: 'ollama pull qwen2.5-coder:7b     # ví dụ mô hình code\n# VS Code → Extensions → cài Continue\n# Cấu hình: provider "ollama", model "qwen2.5-coder:7b"\n# Bôi đen code → hỏi: "Giải thích vòng lặp này"', terms: {'Tiện ích (extension)': 'phần thêm vào VS Code để có tính năng mới'}},
        {title: 'Hợp với gì', text: ['Giải thích code, gợi ý dòng tiếp theo, viết ca thử nhỏ. Việc lớn, nhiều tệp: mô hình nhỏ thường kém hơn công cụ đám mây.']},
        {title: 'Luôn kiểm tra', text: ['Chạy thử, đọc hiểu trước khi giữ lại. Bài tập về nhà: dùng để hiểu, không nộp code mình không hiểu.'], tip: 'Mô hình code nhỏ chạy trên máy hay gợi ý hàm không tồn tại; chạy thử mới biết.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào hợp trợ lý code cục bộ, việc nào nên cẩn thận?', groups: ['Hợp', 'Cẩn thận / không nên'],
        items: [
          {text: 'Nhờ giải thích một vòng lặp em chưa hiểu.', group: 'Hợp', why: 'Học hiểu.'},
          {text: 'Nộp nguyên code AI viết mà không đọc.', group: 'Cẩn thận / không nên', why: 'Không học được, có thể sai.'},
          {text: 'Gợi ý tên biến dễ hiểu hơn.', group: 'Hợp', why: 'Việc nhỏ.'},
          {text: 'Tin hàm AI gợi ý mà không chạy thử.', group: 'Cẩn thận / không nên', why: 'Có thể không tồn tại.'},
          {text: 'Viết vài ca thử nhỏ cho hàm của em.', group: 'Hợp', why: 'Có ích, dễ kiểm tra.'},
        ]},
    },
    quiz: [
      q('Lợi ích của trợ lý code cục bộ?', ['Code không gửi ra ngoài', 'Luôn đúng', 'Không cần máy'], 0, 'Riêng tư.'),
      q('Code AI gợi ý nên?', ['Chạy thử, đọc hiểu trước khi dùng', 'Dùng luôn', 'Gửi bạn nộp hộ'], 0, 'Có thể sai.'),
      q('Kết nối mô hình cục bộ với VS Code thường qua?', ['Tiện ích như Continue', 'Email', 'USB'], 0, 'Extension.'),
    ],
  },
  20: {
    minutes: '25–35 phút',
    steps: ['Biết AI tốn điện.', 'Tính điện = công suất × giờ.', 'Tắt mô hình khi không dùng.', 'Giữ máy mát.'],
    guided: {
      outcome: 'Ước tính tiền điện khi chạy AI trên máy và giảm tốn kém bằng cách tắt mô hình khi không dùng, giữ máy thoáng mát.',
      analogy: 'Chạy AI trên máy giống bật điều hòa: lúc dùng thì mát, nhưng quên tắt cả đêm thì hóa đơn tiền điện cuối tháng sẽ nhắc em.',
      walkthrough: [
        {title: 'Công thức', text: ['Điện (kWh) = công suất (W) × giờ ÷ 1000. Nhân với giá điện.'], code: 'Máy có card đồ họa chạy AI: ~300 W\n4 giờ/ngày × 22 ngày = 88 giờ/tháng\n300 × 88 ÷ 1000 = 26,4 kWh\n× ~3.000 đ/kWh (giả định) ≈ 79.000 đ/tháng\nLaptop không card rời: ~60 W → ≈ 16.000 đ/tháng', terms: {'Công suất (W)': 'lượng điện thiết bị dùng mỗi giây', 'kWh': 'đơn vị tính tiền điện, “số điện”'}},
        {title: 'Tiết kiệm', text: ['Ollama tự dỡ mô hình khỏi bộ nhớ sau vài phút không dùng; có thể dừng bằng ollama stop. Đóng LM Studio khi không cần.']},
        {title: 'Giữ máy mát', text: ['Để máy chỗ thoáng, không kê trên chăn gối. Laptop nóng quá thì nghỉ.'], tip: 'Để mô hình chạy nền cả ngày “cho tiện” tốn điện và làm máy nóng, nhanh hỏng.'},
      ],
      lab: {type: 'sort', intro: 'Thói quen nào tiết kiệm điện khi chạy AI trên máy?', groups: ['Tiết kiệm', 'Lãng phí'],
        items: [
          {text: 'Dừng mô hình khi học xong.', group: 'Tiết kiệm', why: 'Không chạy nền.'},
          {text: 'Để máy chạy mô hình lớn suốt đêm.', group: 'Lãng phí', why: 'Tốn điện.'},
          {text: 'Dùng mô hình nhỏ cho việc đơn giản.', group: 'Tiết kiệm', why: 'Ít tải hơn.'},
          {text: 'Kê laptop trên chăn khi chạy AI.', group: 'Lãng phí', why: 'Nóng, hại máy.'},
          {text: 'Đóng ứng dụng khi không dùng.', group: 'Tiết kiệm', why: 'Giải phóng bộ nhớ.'},
        ]},
    },
    quiz: [
      q('Công thức tính số điện?', ['Công suất × giờ ÷ 1000', 'Số mô hình × 2', 'RAM × giờ'], 0, 'kWh.'),
      q('Máy 300 W chạy 88 giờ dùng khoảng?', ['26,4 kWh', '300 kWh', '1 kWh'], 0, '300 × 88 ÷ 1000.'),
      q('Để mô hình chạy nền cả ngày thì?', ['Tốn điện, máy nóng', 'Tiết kiệm', 'Không ảnh hưởng'], 0, 'Như quên tắt điều hòa.'),
    ],
  },
  21: {
    minutes: '3–4 buổi',
    steps: ['RAG cục bộ cho tài liệu nội bộ.', 'Trích dẫn và nói không biết.', 'Quyền truy cập.', 'Bộ 20 câu thử, hướng dẫn vận hành.'],
    guided: {
      outcome: 'Hoàn thành hệ hỏi đáp tài liệu nội bộ chạy hoàn toàn ngoại tuyến: có trích dẫn, quyền truy cập, bộ thử và hướng dẫn vận hành.',
      analogy: 'Hệ hỏi đáp nội bộ giống thư viện riêng của văn phòng trường: sách không mang ra ngoài, chỉ người có thẻ mới vào, thủ thư chỉ đúng trang, và có nội quy dán ở cửa.',
      walkthrough: [
        {title: 'Danh sách', text: ['Hệ thống cần đủ các phần dưới đây.'], code: '☐ Tài liệu: quy chế, lịch, hướng dẫn (đã được phép dùng)\n☐ Mô hình nhúng + kho vector + mô hình trò chuyện cục bộ\n☐ Trả lời có trích mục; không có → "Tài liệu chưa nói"\n☐ Quyền: tài liệu giáo viên chỉ giáo viên hỏi được\n☐ Bộ 20 câu thử có chấm (truy xuất + trả lời)\n☐ Hướng dẫn vận hành: thêm tài liệu, cập nhật, sao lưu'},
        {title: 'Quyền truy cập', text: ['Học sinh hỏi được sổ tay học sinh; tài liệu nội bộ của giáo viên tách kho riêng.'], terms: {'Quyền truy cập': 'ai được xem tài liệu nào'}},
        {title: 'Cập nhật tài liệu', text: ['Quy chế mới thì nhúng lại phần thay đổi, xóa bản cũ để không trả lời theo quy chế đã hết hiệu lực.'], tip: 'Quên xóa tài liệu cũ khỏi kho vector khiến hệ thống trả lời theo quy định đã hết hiệu lực.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm hệ hỏi đáp tài liệu nội bộ ngoại tuyến.', items: ['Gom tài liệu đã được phép dùng', 'Tách kho theo quyền truy cập', 'Chia đoạn, nhúng, lưu kho vector trên máy', 'Kết nối mô hình trò chuyện, yêu cầu trích dẫn', 'Chạy bộ 20 câu thử và sửa', 'Viết hướng dẫn vận hành và cập nhật'], explain: 'Tài liệu, quyền, kho, mô hình, thử, vận hành.'},
    },
    quiz: [
      q('Tài liệu giáo viên và học sinh nên?', ['Tách kho theo quyền', 'Chung một kho', 'Đăng công khai'], 0, 'Quyền truy cập.'),
      q('Quy chế mới ban hành thì?', ['Nhúng lại và xóa bản cũ', 'Giữ cả hai', 'Không cần làm gì'], 0, 'Tránh trả lời theo quy định cũ.'),
      q('Hệ thống không tìm thấy căn cứ thì?', ['Nói tài liệu chưa đề cập', 'Bịa câu trả lời', 'Im lặng'], 0, 'Thành thật.'),
    ],
  },
  22: {
    minutes: '30–40 phút',
    steps: ['Biết tinh chỉnh là gì.', 'Biết LoRA.', 'Thử prompt và RAG trước.', 'Chỉ tinh chỉnh khi thật cần.'],
    guided: {
      outcome: 'Hiểu tinh chỉnh (fine-tuning, LoRA) dạy mô hình theo phong cách hay định dạng, và vì sao nên thử prompt và RAG trước.',
      analogy: 'Tinh chỉnh giống luyện thêm cho một cầu thủ đã giỏi một kỹ năng riêng (sút phạt). Muốn cầu thủ biết đội hình hôm nay thì chỉ cần đưa giấy (RAG), không phải luyện lại cả tháng.',
      walkthrough: [
        {title: 'Tinh chỉnh dạy gì?', text: ['Dạy phong cách, định dạng, cách trả lời lặp lại. Không hợp để dạy kiến thức hay thay đổi (lịch, quy chế), RAG làm việc đó tốt hơn.'], terms: {'Tinh chỉnh (fine-tuning)': 'huấn luyện thêm mô hình bằng ví dụ mẫu', 'LoRA': 'cách tinh chỉnh chỉ học thêm một phần nhỏ, nhẹ và rẻ'}},
        {title: 'Thứ tự nên thử', text: ['Thử lần lượt từ cách rẻ đến cách đắt.'], code: '1. Viết prompt tốt hơn, thêm ví dụ   (vài phút)\n2. RAG với tài liệu                   (vài giờ)\n3. Tinh chỉnh LoRA                     (vài ngày: dữ liệu,\n                                        huấn luyện, đánh giá)\nVí dụ hợp tinh chỉnh: luôn trả lời theo khuôn\n"Gợi ý 1 → Gợi ý 2 → Đáp án" bằng tiếng Việt lớp 6'},
        {title: 'Cần gì', text: ['Vài trăm đến vài nghìn ví dụ sạch, card đồ họa hoặc dịch vụ huấn luyện, bộ thử giữ riêng.'], tip: 'Tinh chỉnh để “dạy kiến thức mới” thường kém hơn RAG và tốn hơn nhiều.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên dùng RAG/prompt, việc nào hợp tinh chỉnh?', groups: ['Prompt / RAG là đủ', 'Hợp tinh chỉnh'],
        items: [
          {text: 'Trả lời theo lịch thi học kỳ mới.', group: 'Prompt / RAG là đủ', why: 'Kiến thức thay đổi.'},
          {text: 'Luôn trả lời theo khuôn 3 bước gợi ý cho hàng nghìn bài.', group: 'Hợp tinh chỉnh', why: 'Phong cách cố định.'},
          {text: 'Trả lời theo quy chế trường.', group: 'Prompt / RAG là đủ', why: 'Tra tài liệu.'},
          {text: 'Viết nhận xét đúng giọng văn riêng của trường, đã thử prompt không được.', group: 'Hợp tinh chỉnh', why: 'Phong cách, đã thử cách rẻ.'},
          {text: 'Trả lời bằng tiếng Việt ngắn gọn.', group: 'Prompt / RAG là đủ', why: 'Dặn trong prompt là được.'},
        ]},
    },
    quiz: [
      q('Tinh chỉnh hợp để dạy?', ['Phong cách, định dạng', 'Lịch thi thay đổi mỗi kỳ', 'Tin tức hôm nay'], 0, 'Kỹ năng riêng.'),
      q('Trước khi tinh chỉnh nên thử?', ['Prompt tốt hơn và RAG', 'Mua máy mới', 'Không thử gì'], 0, 'Từ rẻ đến đắt.'),
      q('LoRA là?', ['Cách tinh chỉnh nhẹ, chỉ học thêm phần nhỏ', 'Một loại pin', 'Một trình duyệt'], 0, 'Nhẹ và rẻ.'),
    ],
  },
  23: {
    minutes: '30–40 phút',
    steps: ['Dữ liệu là cặp đầu vào – đầu ra.', 'Sạch, đa dạng, đúng định dạng.', 'Không chứa dữ liệu cá nhân.', 'Có quyền sử dụng.'],
    guided: {
      outcome: 'Chuẩn bị dữ liệu tinh chỉnh: cặp ví dụ sạch, đa dạng, đúng định dạng, không có dữ liệu cá nhân, có quyền sử dụng.',
      analogy: 'Dữ liệu tinh chỉnh giống bộ đề mẫu để luyện thi: đề sai đáp án thì học sinh học sai; 100 đề giống hệt nhau thì học sinh chỉ thuộc một dạng.',
      walkthrough: [
        {title: 'Một ví dụ', text: ['Mỗi dòng một cặp hỏi – đáp mẫu (định dạng JSONL).'], code: '{"messages": [\n  {"role": "user", "content": "Vì sao lá cây màu xanh?"},\n  {"role": "assistant", "content": "Gợi ý 1: Trong lá có một chất\n   tên bắt đầu bằng chữ \\"diệp\\"… Gợi ý 2: … Đáp án: …"}\n]}', terms: {'JSONL': 'tệp mỗi dòng là một đối tượng JSON', 'Dữ liệu huấn luyện': 'ví dụ dùng để dạy mô hình'}},
        {title: 'Chất lượng hơn số lượng', text: ['300 ví dụ do thầy cô kiểm tra tốt hơn 3.000 ví dụ chép vội. Đa dạng môn, độ khó, cách hỏi.']},
        {title: 'Dữ liệu cá nhân và bản quyền', text: ['Xóa tên, lớp của học sinh thật. Không chép nguyên sách giáo khoa, đề thi có bản quyền khi chưa được phép.'], tip: 'Dữ liệu sai hoặc thiên lệch sẽ được mô hình học rất trung thành.'},
      ],
      lab: {type: 'sort', intro: 'Ví dụ nào nên đưa vào bộ dữ liệu tinh chỉnh?', groups: ['Nên đưa vào', 'Không nên'],
        items: [
          {text: 'Cặp hỏi – đáp đúng khuôn, thầy cô đã kiểm tra.', group: 'Nên đưa vào', why: 'Sạch, đúng.'},
          {text: 'Câu trả lời có tên và lớp học sinh thật.', group: 'Không nên', why: 'Dữ liệu cá nhân.'},
          {text: 'Đáp án sai mà chưa ai sửa.', group: 'Không nên', why: 'Mô hình học sai.'},
          {text: 'Ví dụ ở môn khác, độ khó khác để đa dạng.', group: 'Nên đưa vào', why: 'Đa dạng.'},
          {text: 'Chép nguyên đề thi có bản quyền chưa xin phép.', group: 'Không nên', why: 'Bản quyền.'},
        ]},
    },
    quiz: [
      q('Dữ liệu tinh chỉnh quan trọng nhất là?', ['Chất lượng, đúng, đa dạng', 'Số lượng thật nhiều', 'Màu sắc'], 0, 'Như đề luyện thi.'),
      q('Ví dụ có tên học sinh thật nên?', ['Xóa thông tin cá nhân', 'Giữ nguyên', 'Đăng công khai'], 0, 'Riêng tư.'),
      q('Dữ liệu sai thì mô hình?', ['Học sai rất trung thành', 'Tự sửa', 'Bỏ qua'], 0, 'Rác vào, rác ra.'),
    ],
  },
  24: {
    minutes: '30–40 phút',
    steps: ['Giữ riêng bộ thử.', 'So mô hình gốc và mô hình đã tinh chỉnh.', 'Xem việc mục tiêu có tốt hơn.', 'Kiểm tra việc khác có kém đi.'],
    guided: {
      outcome: 'Đánh giá trước và sau tinh chỉnh bằng bộ thử giữ riêng, xem cải thiện việc mục tiêu và phát hiện kỹ năng khác bị kém đi.',
      analogy: 'Đánh giá sau tinh chỉnh giống kiểm tra sau khóa luyện sút phạt: sút phạt giỏi hơn chưa, và quan trọng là cầu thủ có quên cách chuyền bóng không.',
      walkthrough: [
        {title: 'Bộ thử giữ riêng', text: ['Tách 10–20% ví dụ ra, không dùng để huấn luyện. Thi bằng đề đã học thuộc thì điểm cao giả.'], terms: {'Bộ thử giữ riêng (held-out)': 'ví dụ không dùng khi huấn luyện, chỉ dùng để chấm', 'Quên kỹ năng': 'mô hình kém đi ở việc ngoài mục tiêu sau tinh chỉnh'}},
        {title: 'So sánh', text: ['Hai cột: gốc và đã tinh chỉnh.'], code: 'Bộ thử           | Gốc   | Sau LoRA\nĐúng khuôn 3 gợi ý| 12/40 | 37/40  ✓ mục tiêu\nĐúng kiến thức    | 33/40 | 32/40  ≈\nTrả lời câu thường| 38/40 | 29/40  ✗ kém đi!\n→ Cần thêm ví dụ câu thường vào dữ liệu, huấn luyện lại'},
        {title: 'Quyết định', text: ['Chỉ dùng bản tinh chỉnh khi mục tiêu tốt hơn rõ và không kém đi ở việc quan trọng khác.'], tip: 'Chấm bằng chính dữ liệu đã huấn luyện cho điểm cao giả; luôn dùng bộ thử giữ riêng.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước đánh giá một bản tinh chỉnh.', items: ['Tách bộ thử giữ riêng trước khi huấn luyện', 'Chấm mô hình gốc trên bộ thử', 'Huấn luyện bản tinh chỉnh', 'Chấm bản tinh chỉnh trên cùng bộ thử', 'So sánh mục tiêu và kỹ năng khác rồi quyết định'], explain: 'Tách, chấm gốc, huấn luyện, chấm lại, quyết định.'},
    },
    quiz: [
      q('Vì sao cần bộ thử giữ riêng?', ['Tránh điểm cao giả do đã học thuộc', 'Cho đẹp', 'Không cần'], 0, 'Thi bằng đề mới.'),
      q('Sau tinh chỉnh cần kiểm tra thêm?', ['Kỹ năng khác có kém đi không', 'Màu giao diện', 'Không gì'], 0, 'Quên chuyền bóng.'),
      q('Bản tinh chỉnh tốt mục tiêu nhưng kém nhiều việc khác thì?', ['Bổ sung dữ liệu, huấn luyện lại', 'Dùng ngay', 'Xóa bộ thử'], 0, 'Cân bằng.'),
    ],
  },
  25: {
    minutes: '35–45 phút',
    steps: ['Một máy chủ mạnh cho cả lớp.', 'Giới hạn người dùng đồng thời.', 'Xác thực và nhật ký.', 'Chỉ mở trong mạng nội bộ.'],
    guided: {
      outcome: 'Phục vụ mô hình cục bộ cho cả lớp qua mạng nội bộ: máy chủ đủ mạnh, xác thực, giới hạn đồng thời, nhật ký, không mở ra Internet.',
      analogy: 'Phục vụ mô hình cho cả lớp giống một nồi lẩu lớn ở giữa bàn: mọi người cùng gắp được, nhưng nồi phải đủ to, có muôi chung, và không mời người qua đường vào ăn.',
      walkthrough: [
        {title: 'Mô hình phục vụ', text: ['Một máy có card đồ họa mạnh chạy mô hình; máy học sinh gọi qua mạng trường. Phần mềm như vLLM, llama.cpp server, Ollama phục vụ được nhiều người.'], terms: {'Mạng nội bộ (LAN)': 'mạng trong trường, không ra Internet', 'Người dùng đồng thời': 'số người dùng cùng một lúc'}},
        {title: 'Hàng rào', text: ['Cấu hình cho an toàn.'], code: 'Máy chủ AI: 192.168.10.5 (chỉ mạng phòng tin)\n☐ Đặt sau cổng có đăng nhập (tài khoản lớp)\n☐ Tối đa 8 yêu cầu đồng thời; học sinh 30 câu/giờ\n☐ Nhật ký: ai, lúc nào, bao nhiêu token (không lưu nội dung)\n☐ Tường lửa: KHÔNG mở cổng ra Internet\n☐ Thầy cô IT phụ trách cập nhật'},
        {title: 'Đo tải', text: ['30 học sinh cùng hỏi đầu giờ thì chậm cỡ nào? Thử trước buổi học.'], tip: 'Mở cổng API của mô hình ra Internet không có xác thực là mời người lạ dùng máy của trường.'},
      ],
      lab: {type: 'plan', intro: 'Duyệt kế hoạch phục vụ mô hình cho phòng tin học.', task: 'Cả lớp 35 học sinh dùng chung một máy chủ AI trong giờ Tin học.',
        labels: {item: 'Cấu hình', approve: 'Duyệt kế hoạch'},
        steps: [
          {text: 'Máy chủ chỉ nghe trong mạng phòng tin.', ok: ['keep'], why: 'Không ra Internet.'},
          {text: 'Mở cổng ra Internet để học sinh dùng ở nhà, không cần đăng nhập.', ok: ['remove'], why: 'Ai cũng dùng được.'},
          {text: 'Đăng nhập bằng tài khoản lớp.', ok: ['keep'], why: 'Xác thực.'},
          {text: 'Giới hạn 30 câu mỗi giờ mỗi học sinh.', ok: ['keep'], why: 'Chia đều tài nguyên.'},
          {text: 'Lưu toàn bộ nội dung câu hỏi của học sinh vĩnh viễn.', ok: ['remove'], why: 'Thừa dữ liệu cá nhân.'},
        ], result: 'Kế hoạch đã duyệt: chỉ mạng phòng tin, có đăng nhập, giới hạn mỗi học sinh, nhật ký không lưu nội dung.'},
    },
    quiz: [
      q('Máy chủ AI của trường nên mở ở đâu?', ['Chỉ mạng nội bộ', 'Internet công khai', 'Không cần mạng'], 0, 'Không mời người qua đường.'),
      q('Vì sao giới hạn người dùng đồng thời?', ['Máy không quá tải, ai cũng dùng được', 'Cho vui', 'Không cần'], 0, 'Nồi lẩu đủ to.'),
      q('Nhật ký máy chủ nên lưu?', ['Ai, lúc nào, bao nhiêu token', 'Toàn bộ nội dung mãi mãi', 'Không gì'], 0, 'Đủ dùng, ít dữ liệu cá nhân.'),
    ],
  },
  26: {
    minutes: '25–35 phút',
    steps: ['Theo dõi phiên bản mô hình mới.', 'Chạy lại bộ đánh giá.', 'Đọc giấy phép mới.', 'Cập nhật phần mềm, giữ bản cũ.'],
    guided: {
      outcome: 'Bảo trì hệ AI cục bộ: thử phiên bản mô hình mới bằng bộ đánh giá, đọc giấy phép mới, vá phần mềm và giữ bản cũ để quay lại.',
      analogy: 'Cập nhật mô hình giống thay sách giáo khoa bản mới: xem bản mới có tốt hơn không, có sai sót gì không, rồi mới phát cho cả lớp, và giữ lại vài cuốn bản cũ phòng khi cần.',
      walkthrough: [
        {title: 'Mô hình mới ra thường xuyên', text: ['Bản mới chưa chắc tốt hơn cho tiếng Việt và cho việc của trường. Chạy lại bộ đánh giá trước khi đổi.'], terms: {'Bản vá bảo mật': 'bản cập nhật sửa lỗ hổng an toàn'}},
        {title: 'Quy trình cập nhật', text: ['Làm theo các bước và ghi lại mỗi lần đổi.'], code: 'Tháng 11: có bản 4B mới\n1. Tải bản mới song song, giữ bản cũ\n2. Chạy bộ 40 câu: cũ 31/40, mới 34/40 ✓\n3. Đọc giấy phép mới: vẫn cho dùng giáo dục ✓\n4. Cập nhật Ollama lên bản mới nhất (vá lỗi)\n5. Đổi Modelfile sang bản mới, ghi nhật ký\n6. 2 tuần ổn định → xóa bản cũ'},
        {title: 'Phần mềm chạy mô hình', text: ['Ollama, LM Studio, llama.cpp cũng có lỗi bảo mật được vá; cập nhật định kỳ.'], tip: 'Đổi sang mô hình mới chỉ vì “mới hơn” mà không chạy lại bộ đánh giá có thể làm trợ lý kém đi.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước cập nhật mô hình cho trợ lý ôn tập của trường.', items: ['Tải bản mô hình mới, giữ bản cũ', 'Chạy bộ đánh giá trên cả hai bản', 'Đọc giấy phép của bản mới', 'Cập nhật phần mềm chạy mô hình', 'Chuyển trợ lý sang bản mới và ghi nhật ký', 'Ổn định 2 tuần rồi mới xóa bản cũ'], explain: 'Tải, chấm, giấy phép, vá, chuyển, dọn.'},
    },
    quiz: [
      q('Có mô hình mới thì nên?', ['Chạy lại bộ đánh giá trước khi đổi', 'Đổi ngay', 'Không bao giờ đổi'], 0, 'Bản mới chưa chắc tốt hơn.'),
      q('Vì sao giữ bản cũ một thời gian?', ['Để quay lại nếu bản mới có vấn đề', 'Cho đầy ổ', 'Không cần'], 0, 'Đường lui.'),
      q('Phần mềm như Ollama có cần cập nhật?', ['Có, để vá lỗi bảo mật', 'Không bao giờ', 'Chỉ khi hỏng'], 0, 'Bản vá.'),
    ],
  },
  27: {
    minutes: '25–35 phút',
    steps: ['Biết lợi ích của mô hình mở.', 'Biết rủi ro khi bị gỡ lớp an toàn.', 'Người dùng chịu trách nhiệm.', 'Dùng đúng luật, đúng giấy phép.'],
    guided: {
      outcome: 'Hiểu cả hai mặt của mô hình mở: thúc đẩy học tập, nghiên cứu, tự chủ dữ liệu; nhưng có thể bị lạm dụng, nên người dùng chịu trách nhiệm.',
      analogy: 'Mô hình mở giống con dao bếp tốt bán rộng rãi: giúp cả triệu gia đình nấu ăn, nhưng người cầm dao phải dùng đúng cách. Không ai đổ lỗi cho cửa hàng khi có người dùng dao làm hại người khác.',
      walkthrough: [
        {title: 'Lợi ích', text: ['Trường, nhà nghiên cứu ở mọi nơi đều dùng được; dữ liệu nhạy cảm ở lại trong nước, trong trường; học sinh học được AI hoạt động thế nào.'], terms: {'Tự chủ dữ liệu': 'tự quản lý dữ liệu của mình, không phụ thuộc bên ngoài'}},
        {title: 'Rủi ro', text: ['Có người gỡ lớp an toàn để tạo nội dung độc hại, ảnh giả, tin giả. Mô hình chạy trên máy không có ai kiểm duyệt.'], code: 'Câu hỏi tự kiểm tra trước khi dùng:\n☐ Việc này có hại cho ai không?\n☐ Có vi phạm giấy phép mô hình không?\n☐ Có vi phạm Luật Trí tuệ nhân tạo, luật dữ liệu không?\n☐ Nếu thầy cô, bố mẹ thấy, em có thấy ổn không?'},
        {title: 'Trách nhiệm', text: ['Phiên bản “đã gỡ kiểm duyệt” lan truyền trên mạng thường vi phạm giấy phép và có thể chứa mã độc. Không tải, không dùng.'], tip: 'Chạy trên máy không có nghĩa là không ai chịu trách nhiệm; người dùng chịu trách nhiệm cho thứ mình tạo ra.'},
      ],
      lab: {type: 'sort', intro: 'Cách dùng mô hình mở nào có trách nhiệm?', groups: ['Có trách nhiệm', 'Thiếu trách nhiệm'],
        items: [
          {text: 'Dùng mô hình mở để học cách AI hoạt động.', group: 'Có trách nhiệm', why: 'Học tập.'},
          {text: 'Tải bản “đã gỡ kiểm duyệt” từ nhóm lạ.', group: 'Thiếu trách nhiệm', why: 'Vi phạm, có thể chứa mã độc.'},
          {text: 'Tóm tắt tài liệu trường trên máy để giữ riêng tư.', group: 'Có trách nhiệm', why: 'Tự chủ dữ liệu.'},
          {text: 'Tạo tin giả về một bạn rồi đăng lên mạng.', group: 'Thiếu trách nhiệm', why: 'Gây hại, vi phạm pháp luật.'},
          {text: 'Đọc giấy phép trước khi dùng cho CLB.', group: 'Có trách nhiệm', why: 'Đúng luật.'},
        ]},
    },
    quiz: [
      q('Lợi ích của mô hình mở?', ['Học tập, nghiên cứu, tự chủ dữ liệu', 'Không ai chịu trách nhiệm', 'Tạo gì cũng được'], 0, 'Dao bếp tốt.'),
      q('Bản “đã gỡ kiểm duyệt” trên mạng nên?', ['Không tải, không dùng', 'Tải ngay', 'Chia sẻ cho bạn'], 0, 'Vi phạm, có thể có mã độc.'),
      q('Ai chịu trách nhiệm nội dung tạo bằng mô hình trên máy?', ['Người dùng', 'Không ai', 'Máy tính'], 0, 'Người cầm dao.'),
    ],
  },
  28: {
    minutes: '4–5 buổi',
    steps: ['Chọn mô hình, cài đặt.', 'RAG tài liệu và trợ lý ôn tập.', 'Phục vụ trong mạng nội bộ, đánh giá.', 'Quy định sử dụng, kế hoạch bảo trì.'],
    guided: {
      outcome: 'Hoàn thành hệ AI cục bộ cho trường: chọn mô hình, cài đặt, RAG tài liệu, trợ lý ôn tập, phục vụ nội bộ, đánh giá, quy định và bảo trì.',
      analogy: 'Hệ AI cục bộ cho trường giống xây một thư viện số riêng: chọn sách (mô hình), xếp kệ (RAG), có thủ thư (trợ lý), nội quy dán cửa, và lịch kiểm kê định kỳ.',
      walkthrough: [
        {title: 'Danh sách', text: ['Đồ án cần đủ các phần đã học trong khóa.'], code: '☐ Khuyến nghị mô hình: vừa máy, giấy phép, điểm tiếng Việt\n☐ Cài đặt: hướng dẫn 1 trang, thử trên máy thật\n☐ RAG sổ tay học sinh có trích dẫn, tách quyền\n☐ Trợ lý ôn tập bằng Modelfile, gợi ý từng bước\n☐ Phục vụ chỉ mạng nội bộ, đăng nhập, giới hạn\n☐ Bộ đánh giá ≥ 40 câu, chấm trước khi cập nhật\n☐ Quy định sử dụng cho học sinh (1 trang)\n☐ Kế hoạch bảo trì: ai, bao lâu một lần, làm gì'},
        {title: 'Quy định sử dụng', text: ['Ngắn, dễ hiểu: dùng để học, không dán dữ liệu cá nhân, ảnh AI phải ghi rõ, báo thầy cô khi trợ lý trả lời sai.'], terms: {'Kế hoạch bảo trì': 'lịch việc định kỳ để hệ thống chạy tốt'}},
        {title: 'Trình bày', text: ['Trình bày với Ban giám hiệu và thầy cô IT: làm được gì, không làm được gì, chi phí điện, rủi ro, người phụ trách.'], tip: 'Hệ thống không có người phụ trách bảo trì sẽ cũ dần và bị bỏ sau một học kỳ.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm đồ án hệ AI cục bộ cho trường.', items: ['Khảo sát phần cứng và nhu cầu của trường', 'Chọn mô hình, kiểm tra giấy phép, đánh giá tiếng Việt', 'Cài đặt RAG tài liệu và trợ lý ôn tập', 'Phục vụ trong mạng nội bộ có đăng nhập', 'Viết quy định sử dụng và kế hoạch bảo trì', 'Trình bày với Ban giám hiệu và thầy cô IT'], explain: 'Khảo sát, chọn, cài, phục vụ, quy định, trình bày.'},
    },
    quiz: [
      q('Hệ AI của trường thiếu người phụ trách bảo trì thì?', ['Cũ dần và bị bỏ', 'Tự chạy tốt mãi', 'Không ảnh hưởng'], 0, 'Cần kế hoạch bảo trì.'),
      q('Quy định sử dụng cho học sinh nên?', ['Ngắn, dễ hiểu, rõ việc nên/không nên', 'Thật dài 50 trang', 'Không cần'], 0, 'Dán ở cửa.'),
      q('Trình bày đồ án nên nói rõ?', ['Làm được gì, không làm được gì, rủi ro', 'Chỉ điểm mạnh', 'Chỉ tên mô hình'], 0, 'Thành thật.'),
    ],
  },
};
