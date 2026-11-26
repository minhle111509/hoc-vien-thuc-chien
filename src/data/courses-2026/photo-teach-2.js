// Guided lessons 15–28 for “Nhiếp ảnh & Studio”. Beginner format, phone-first (ages 10+).

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const PHOTO_TEACH_2 = {
  15: {
    minutes: '30–40 phút',
    steps: ['Lập danh sách ảnh cần chụp.', 'Cố định đèn, máy, nền.', 'Chụp từng sản phẩm theo cùng thứ tự.', 'Đặt tên tệp ngay.'],
    guided: {
      outcome: 'Chụp hàng loạt 20 sản phẩm đồng đều về ánh sáng, góc, nền bằng cách cố định thiết lập và làm theo danh sách.',
      analogy: 'Chụp hàng loạt giống dây chuyền làm bánh: khuôn, lò, nhiệt độ cố định thì mẻ nào bánh cũng giống nhau. Mỗi cái một kiểu thì gian hàng trông lộn xộn.',
      walkthrough: [
        {title: 'Danh sách ảnh (shot list)', text: ['Mỗi sản phẩm cần chụp những gì.'], code: 'Mỗi sản phẩm (gian hàng hội chợ xuân):\n  ☐ Ảnh 1: góc 45°, cả sản phẩm\n  ☐ Ảnh 2: thẳng, thấy nhãn/giá\n  ☐ Ảnh 3: cận chi tiết (đường may, hoa văn)\nTên tệp: hoi-cho_<ma-sp>_<so-anh>.jpg', terms: {'Shot list': 'danh sách ảnh cần chụp', 'Đồng bộ': 'các ảnh trông cùng một kiểu'}},
        {title: 'Cố định mọi thứ', text: ['Đánh dấu vị trí sản phẩm bằng băng dính, kê điện thoại trên giá cố định, không đổi đèn giữa chừng, khóa phơi sáng và lấy nét (giữ ngón tay trên màn hình).']},
        {title: 'Kiểm tra giữa chừng', text: ['Sau mỗi 5 sản phẩm, đặt các ảnh cạnh nhau xem có lệch sáng, lệch màu không.'], tip: 'Đổi chỗ đứng hoặc đèn giữa buổi làm nửa bộ ảnh sáng, nửa bộ tối.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước chụp 20 sản phẩm cho gian hàng hội chợ.', items: ['Viết danh sách ảnh cho mỗi sản phẩm', 'Dựng nền, đèn, giá điện thoại cố định', 'Dán băng dính đánh dấu chỗ đặt sản phẩm', 'Chụp lần lượt theo danh sách, khóa phơi sáng', 'Sau mỗi 5 sản phẩm, so các ảnh cạnh nhau'], explain: 'Lên danh sách, cố định, chụp, kiểm tra.'},
    },
    quiz: [
      q('Shot list là gì?', ['Danh sách ảnh cần chụp', 'Một loại đèn', 'Ứng dụng chỉnh ảnh'], 0, 'Như công thức làm bánh.'),
      q('Vì sao cố định đèn và máy?', ['Để ảnh đồng đều', 'Cho đẹp mắt', 'Không cần'], 0, 'Dây chuyền.'),
      q('Khóa phơi sáng trên điện thoại giúp?', ['Độ sáng không đổi giữa các ảnh', 'Ảnh mờ nền', 'Tăng ISO'], 0, 'Đồng bộ.'),
    ],
  },
  16: {
    minutes: '25–35 phút',
    steps: ['Phóng to kiểm tra nét.', 'Kiểm tra sáng, màu.', 'Kiểm tra vật thừa, viền.', 'Dùng bảng tiêu chí.'],
    guided: {
      outcome: 'Kiểm tra chất lượng ảnh bằng bảng tiêu chí: nét, sáng, màu, bố cục, vật thừa, trước khi giao hoặc đăng.',
      analogy: 'Kiểm tra ảnh giống soát bài trước khi nộp: đọc lại từng câu tìm lỗi chính tả. Ảnh nhìn nhỏ trên điện thoại thấy ổn, phóng to mới thấy lỗi.',
      walkthrough: [
        {title: 'Bảng tiêu chí', text: ['Chấm mỗi ảnh theo 6 điểm.'], code: '☐ Nét: phóng to 100%, chỗ quan trọng rõ\n☐ Sáng: vùng trắng không cháy, vùng tối còn chi tiết\n☐ Màu: đúng màu sản phẩm thật\n☐ Bố cục: thẳng, đủ khoảng thở\n☐ Sạch: không bụi, ngón tay, dây điện, phản chiếu\n☐ Đúng yêu cầu: kích thước, tên tệp, số lượng', terms: {'Cháy sáng': 'vùng trắng xóa mất hết chi tiết'}},
        {title: 'Xem trên nhiều màn hình', text: ['Màn hình mỗi máy hiển thị khác nhau. Xem trên 2 điện thoại và một máy tính.']},
        {title: 'Đánh dấu và sửa', text: ['Ảnh đạt 6/6 thì giao; thiếu tiêu chí nào thì chụp lại hoặc chỉnh lại.'], tip: 'Ảnh trông ổn ở cỡ nhỏ có thể mờ khi phóng to; luôn phóng to 100% kiểm tra.'},
      ],
      lab: {type: 'sort', intro: 'Ảnh nào đạt, ảnh nào cần làm lại?', groups: ['Đạt', 'Cần làm lại'],
        items: [
          {text: 'Phóng to thấy nhãn chai rõ từng chữ, màu đúng.', group: 'Đạt', why: 'Đủ tiêu chí.'},
          {text: 'Áo trắng cháy sáng mất hết đường may.', group: 'Cần làm lại', why: 'Mất chi tiết.'},
          {text: 'Góc ảnh có ngón tay người cầm máy.', group: 'Cần làm lại', why: 'Vật thừa.'},
          {text: 'Nhìn nhỏ thì nét, phóng to thấy mờ do rung tay.', group: 'Cần làm lại', why: 'Không nét.'},
          {text: 'Ảnh thẳng, nền sạch, kích thước đúng 1080×1080.', group: 'Đạt', why: 'Đủ tiêu chí.'},
        ]},
    },
    quiz: [
      q('Kiểm tra độ nét nên?', ['Phóng to 100%', 'Nhìn ảnh nhỏ', 'Hỏi bạn'], 0, 'Lỗi chỉ thấy khi phóng to.'),
      q('Cháy sáng là?', ['Vùng trắng mất hết chi tiết', 'Ảnh quá tối', 'Ảnh ám xanh'], 0, 'Trắng xóa.'),
      q('Vì sao xem ảnh trên nhiều màn hình?', ['Mỗi màn hình hiển thị khác', 'Cho vui', 'Không cần'], 0, 'Màu, sáng khác nhau.'),
    ],
  },
  17: {
    minutes: '30–40 phút',
    steps: ['Chọn chủ đề có câu chuyện.', 'Giữ màu và ánh sáng thống nhất.', 'Có ảnh toàn, trung, cận.', 'Sắp xếp thành mạch.'],
    guided: {
      outcome: 'Chụp bộ 8–10 ảnh theo một chủ đề có câu chuyện, thống nhất màu sắc, có ảnh toàn cảnh, trung cảnh và cận cảnh.',
      analogy: 'Bộ ảnh theo chủ đề giống truyện tranh: khung đầu giới thiệu bối cảnh, các khung giữa kể diễn biến, khung cuối kết thúc. Các khung cùng một nét vẽ.',
      walkthrough: [
        {title: 'Chọn chủ đề', text: ['“Một buổi sáng ở căng tin trường”, “Bà em gói bánh chưng”, “CLB Robot chuẩn bị thi”.'], terms: {'Toàn cảnh': 'thấy cả bối cảnh', 'Trung cảnh': 'người hoặc vật và việc đang làm', 'Cận cảnh': 'chi tiết nhỏ: bàn tay, vật dụng'}},
        {title: 'Cấu trúc bộ ảnh', text: ['Ví dụ “Bà gói bánh chưng”.'], code: '1. Toàn cảnh: sân nhà, lá dong, nồi đồng\n2. Trung cảnh: bà rửa lá\n3. Cận: tay bà xếp lá vào khuôn\n4. Trung: đổ gạo, đỗ, thịt\n5. Cận: buộc lạt\n6. Toàn: nồi bánh trên bếp lửa, cả nhà ngồi quanh\nCùng tông màu ấm, cùng giờ chiều'},
        {title: 'Thống nhất', text: ['Cùng cách chỉnh màu cho cả bộ. Một ảnh đen trắng giữa bộ ảnh màu trông lạc.'], tip: 'Mười ảnh đẹp rời rạc chưa phải là bộ ảnh; bộ ảnh cần câu chuyện và phong cách chung.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi ảnh trong bộ “Bà gói bánh chưng” là loại nào?', groups: ['Toàn cảnh', 'Trung cảnh', 'Cận cảnh'],
        items: [
          {text: 'Cả sân nhà với lá dong, nồi đồng, bếp lửa.', group: 'Toàn cảnh', why: 'Thấy bối cảnh.'},
          {text: 'Bà ngồi rửa lá dong.', group: 'Trung cảnh', why: 'Người và việc.'},
          {text: 'Đôi tay bà buộc lạt.', group: 'Cận cảnh', why: 'Chi tiết.'},
          {text: 'Hạt gạo nếp trong rổ.', group: 'Cận cảnh', why: 'Chi tiết.'},
          {text: 'Bà và mẹ đang xếp bánh vào nồi.', group: 'Trung cảnh', why: 'Người và việc.'},
        ]},
    },
    quiz: [
      q('Bộ ảnh tốt cần?', ['Câu chuyện và phong cách chung', 'Mười ảnh đẹp bất kỳ', 'Toàn ảnh cận'], 0, 'Như truyện tranh.'),
      q('Ảnh đôi tay buộc lạt là?', ['Cận cảnh', 'Toàn cảnh', 'Trung cảnh'], 0, 'Chi tiết.'),
      q('Ảnh mở đầu bộ thường là?', ['Toàn cảnh giới thiệu bối cảnh', 'Cận cảnh nhỏ', 'Ảnh mờ'], 0, 'Khung đầu truyện.'),
    ],
  },
  18: {
    minutes: '25–35 phút',
    steps: ['Loại ảnh hỏng kỹ thuật.', 'Đánh dấu ảnh mạnh.', 'Chọn ảnh tốt nhất trong ảnh giống nhau.', 'Nhờ người khác góp ý.'],
    guided: {
      outcome: 'Chọn ảnh nổi bật từ 200 ảnh đã chụp bằng cách lọc nhiều vòng, chỉ giữ ảnh tốt nhất trong mỗi nhóm ảnh giống nhau.',
      analogy: 'Chọn ảnh giống chọn cầu thủ cho đội: loại người chấn thương trước (ảnh hỏng), rồi so từng vị trí, mỗi vị trí chỉ chọn người giỏi nhất.',
      walkthrough: [
        {title: 'Lọc nhiều vòng', text: ['Từ 200 ảnh xuống 10 ảnh.'], code: 'Vòng 1: xóa ảnh mờ, nhắm mắt, cháy sáng   200 → 120\nVòng 2: đánh dấu ♥ ảnh có cảm xúc, ý tưởng  120 → 40\nVòng 3: nhóm ảnh giống nhau, giữ 1 ảnh/nhóm 40 → 15\nVòng 4: chọn ảnh kể đủ câu chuyện           15 → 10', terms: {'Lọc ảnh (culling)': 'loại bớt ảnh để giữ ảnh tốt nhất'}},
        {title: 'Ảnh mạnh là gì?', text: ['Nét đúng chỗ, ánh sáng đẹp, khoảnh khắc thật (cười, chạm tay), bố cục rõ ràng.']},
        {title: 'Hỏi người khác', text: ['Em quý ảnh vì nhớ lúc chụp vui; người xem chỉ thấy ảnh. Nhờ bạn chọn độc lập rồi so.'], tip: 'Giữ 5 ảnh gần giống nhau trong bộ làm người xem chán; mỗi khoảnh khắc chỉ giữ một ảnh.'},
      ],
      lab: {type: 'order', intro: 'Xếp các vòng lọc ảnh sau buổi chụp hội trại.', items: ['Xóa ảnh mờ, nhắm mắt, cháy sáng', 'Đánh dấu ảnh có cảm xúc, ý tưởng', 'Nhóm ảnh giống nhau, giữ một ảnh mỗi nhóm', 'Nhờ bạn chọn độc lập rồi so sánh', 'Chốt bộ 10 ảnh kể đủ câu chuyện'], explain: 'Loại hỏng, chọn mạnh, bỏ trùng, hỏi thêm, chốt.'},
    },
    quiz: [
      q('Vòng lọc đầu tiên nên loại?', ['Ảnh hỏng kỹ thuật', 'Ảnh đẹp nhất', 'Ảnh có người cười'], 0, 'Chấn thương trước.'),
      q('Nhiều ảnh gần giống nhau thì?', ['Giữ một ảnh tốt nhất', 'Giữ hết', 'Xóa hết'], 0, 'Mỗi khoảnh khắc một ảnh.'),
      q('Vì sao nhờ bạn chọn độc lập?', ['Em hay thiên vị ảnh mình nhớ', 'Cho nhanh', 'Không cần'], 0, 'Mắt người xem.'),
    ],
  },
  19: {
    minutes: '25–35 phút',
    steps: ['Viết bối cảnh: ai, ở đâu, khi nào.', 'Viết mục tiêu và thách thức.', 'Viết cách làm và kết quả.', 'Ngắn gọn, có số liệu.'],
    guided: {
      outcome: 'Viết mô tả dự án ảnh ngắn gọn: bối cảnh, mục tiêu, thách thức, cách làm, kết quả, để người xem hiểu giá trị bộ ảnh.',
      analogy: 'Mô tả dự án giống lời thuyết minh ở viện bảo tàng: tranh đẹp sẵn, nhưng đọc vài dòng thuyết minh thì người xem hiểu và nhớ lâu hơn.',
      walkthrough: [
        {title: 'Khung 5 phần', text: ['Viết đủ 5 phần, mỗi phần 1–2 câu.'], code: 'Bối cảnh: Bộ ảnh sản phẩm cho gian hàng gốm của lớp 7A\n          tại hội chợ xuân, tháng 1/2026.\nMục tiêu: 20 ảnh đồng bộ để in bảng giá và đăng trang lớp.\nThách thức: cốc men bóng bị lóa; phòng học thiếu sáng.\nCách làm: lều tản sáng bằng hộp giấy, 2 bìa đen, khóa phơi sáng.\nKết quả: 20 ảnh, bán hết 34/40 sản phẩm trong 2 ngày.', terms: {'Mô tả dự án': 'đoạn văn ngắn giới thiệu một công việc đã làm'}},
        {title: 'Có số liệu', text: ['“Bán hết 34/40” mạnh hơn “bán khá chạy”.']},
        {title: 'Ghi công', text: ['Ghi tên bạn cùng làm và việc của mỗi người.'], tip: 'Mô tả chỉ khen “ảnh rất đẹp” không giúp người xem hiểu em đã giải quyết vấn đề gì.'},
      ],
      lab: {type: 'brief', who: 'ai', intro: 'Viết mô tả ngắn cho dự án ảnh gian hàng gốm hội chợ xuân (hoặc một dự án ảnh của em).', sendLabel: '✓ Kiểm tra mô tả (mô phỏng)', exampleLabel: 'Xem mô tả mẫu', resultTitle: 'Mô tả dự án của em:', doneText: '✓ Đủ bối cảnh, thách thức và kết quả có số liệu: người xem hiểu em đã làm gì.',
        fields: [
          {key: 'context', label: '1. Bối cảnh (ai, ở đâu, khi nào)', placeholder: 'Ví dụ: ảnh cho gian hàng của lớp 7A tại hội chợ xuân', minLen: 20, any: ['hội chợ', 'lớp', 'gian hàng', 'clb', 'trường', 'nhà'], ask: 'Dự án làm cho ai, ở đâu, khi nào?'},
          {key: 'challenge', label: '2. Thách thức và cách em giải quyết', placeholder: 'Ví dụ: cốc men bóng bị lóa, em dùng hộp giấy tản sáng', minLen: 15, any: ['lóa', 'sáng', 'tối', 'bóng', 'mưa', 'rung', 'màu'], ask: 'Khi chụp em gặp khó khăn gì về ánh sáng, màu hay thiết bị?'},
          {key: 'result', label: '3. Kết quả (có số liệu)', placeholder: 'Ví dụ: 20 ảnh, bán được 34/40 sản phẩm', minLen: 12, any: ['ảnh', 'bán', '%', '/', 'lượt'], ask: 'Kết quả là gì? Thêm một con số cụ thể.'},
        ],
        example: {context: 'Bộ ảnh cho gian hàng gốm của lớp 7A tại hội chợ xuân trường, tháng 1/2026.', challenge: 'Cốc men bóng bị lóa, em dựng lều tản sáng bằng hộp giấy và 2 tấm bìa đen.', result: '20 ảnh đồng bộ, gian hàng bán được 34/40 sản phẩm trong 2 ngày.'},
        plan: v => [`Bối cảnh: ${v.context}`, `Thách thức và cách làm: ${v.challenge}`, `Kết quả: ${v.result}`]},
    },
    quiz: [
      q('Mô tả dự án ảnh nên có?', ['Bối cảnh, thách thức, cách làm, kết quả', 'Chỉ lời khen', 'Chỉ tên ảnh'], 0, 'Khung 5 phần.'),
      q('Câu nào mạnh hơn?', ['Bán hết 34/40 sản phẩm', 'Bán khá chạy', 'Ảnh rất đẹp'], 0, 'Có số liệu.'),
      q('Làm cùng bạn thì mô tả nên?', ['Ghi công từng người', 'Chỉ ghi tên em', 'Không ghi ai'], 0, 'Trung thực.'),
    ],
  },
  20: {
    minutes: '30–40 phút',
    steps: ['Chọn 10–15 ảnh tốt nhất.', 'Nhóm theo dự án.', 'Ảnh mạnh nhất lên đầu.', 'Kiểm tra quyền đăng.'],
    guided: {
      outcome: 'Sắp xếp portfolio ảnh gọn, mạnh: ít ảnh mà chất, nhóm theo dự án, ảnh đầu ấn tượng, chỉ đăng ảnh đã được phép.',
      analogy: 'Portfolio giống hộp bút em mang đi thi: chỉ mang bút tốt nhất, sắp gọn. Mang cả 50 cây bút, nửa số bị hỏng, thì người nhìn nghi ngờ cả hộp.',
      walkthrough: [
        {title: 'Ít mà chất', text: ['10–15 ảnh tốt hơn 60 ảnh lẫn ảnh yếu. Người xem nhớ ảnh yếu nhất của em.'], terms: {'Portfolio': 'bộ sưu tập tác phẩm tốt nhất để giới thiệu bản thân'}},
        {title: 'Sắp xếp', text: ['Theo dự án, mỗi dự án có mô tả ngắn.'], code: 'Trang đầu: 1 ảnh mạnh nhất + tên + 1 câu giới thiệu\nDự án 1: Ảnh sản phẩm gốm hội chợ (4 ảnh + mô tả)\nDự án 2: Chân dung CLB Robot (4 ảnh + mô tả)\nDự án 3: Bộ ảnh “Bà gói bánh chưng” (5 ảnh + mô tả)\nCuối: cách liên hệ qua thầy cô/phụ huynh'},
        {title: 'Quyền đăng', text: ['Ảnh có mặt bạn bè, người thân: hỏi lại trước khi đưa vào portfolio công khai. Học sinh dưới 18 tuổi không ghi số điện thoại, địa chỉ nhà.'], tip: 'Thêm ảnh “cho đủ số lượng” làm cả portfolio yếu đi.'},
      ],
      lab: {type: 'sort', intro: 'Ảnh nào nên đưa vào portfolio công khai?', groups: ['Đưa vào', 'Không đưa vào'],
        items: [
          {text: 'Ảnh sản phẩm gốm đạt cả 6 tiêu chí chất lượng.', group: 'Đưa vào', why: 'Ảnh mạnh.'},
          {text: 'Ảnh hơi mờ nhưng em rất thích kỷ niệm hôm đó.', group: 'Không đưa vào', why: 'Ảnh yếu.'},
          {text: 'Chân dung bạn đã đồng ý cho đăng.', group: 'Đưa vào', why: 'Có phép.'},
          {text: 'Ảnh người lạ ngoài chợ chưa xin phép, thấy rõ mặt.', group: 'Không đưa vào', why: 'Chưa xin phép.'},
          {text: 'Ảnh thứ 5 gần giống 4 ảnh trước.', group: 'Không đưa vào', why: 'Trùng lặp.'},
        ]},
    },
    quiz: [
      q('Portfolio nên có khoảng bao nhiêu ảnh?', ['10–15 ảnh tốt nhất', '100 ảnh', '1 ảnh'], 0, 'Ít mà chất.'),
      q('Ảnh đặt đầu portfolio là?', ['Ảnh mạnh nhất', 'Ảnh mờ nhất', 'Ảnh ngẫu nhiên'], 0, 'Ấn tượng đầu.'),
      q('Học sinh đăng portfolio công khai không nên ghi?', ['Số điện thoại, địa chỉ nhà', 'Tên dự án', 'Mô tả ảnh'], 0, 'An toàn.'),
    ],
  },
  21: {
    minutes: '2–3 buổi',
    steps: ['Chuẩn bị bộ ảnh và mô tả.', 'Trình bày 5 phút.', 'Giải thích lựa chọn kỹ thuật.', 'Trả lời câu hỏi, ghi góp ý.'],
    guided: {
      outcome: 'Trình bày bộ ảnh trước lớp: kể câu chuyện, giải thích lựa chọn ánh sáng, góc, chỉnh sửa, và nhận góp ý để làm tốt hơn.',
      analogy: 'Bảo vệ đồ án giống đầu bếp giới thiệu món: không chỉ đưa đĩa ra, mà kể dùng nguyên liệu gì, nấu thế nào, vì sao chọn cách đó.',
      walkthrough: [
        {title: 'Bài nói 5 phút', text: ['Bài nói gọn trong 5 phút, có cấu trúc.'], code: '0:00 Chủ đề và câu chuyện (1 ảnh mở đầu)\n1:00 Ba ảnh mạnh nhất: mỗi ảnh nói 1 lựa chọn kỹ thuật\n     (đèn đặt đâu, góc nào, chỉnh gì)\n3:00 Một khó khăn và cách em giải quyết\n4:00 Một điều em sẽ làm khác lần sau\n5:00 Hỏi đáp', terms: {'Bảo vệ đồ án': 'trình bày và trả lời câu hỏi về sản phẩm của mình'}},
        {title: 'Nhận góp ý', text: ['Ghi lại, cảm ơn, không cãi. Hỏi thêm: “Ảnh nào bạn thấy yếu nhất?”.']},
        {title: 'Chấm theo tiêu chí', text: ['Kỹ thuật (nét, sáng, màu), bố cục, câu chuyện, trình bày, trung thực khi chỉnh ảnh.'], tip: 'Nói thật một điểm yếu của bộ ảnh cho thấy em hiểu nghề, không làm em kém đi.'},
      ],
      lab: {type: 'order', intro: 'Xếp phần trình bày bộ ảnh 5 phút.', items: ['Giới thiệu chủ đề và câu chuyện', 'Trình bày 3 ảnh mạnh nhất kèm lựa chọn kỹ thuật', 'Kể một khó khăn và cách giải quyết', 'Nói điều sẽ làm khác lần sau', 'Hỏi đáp và ghi lại góp ý'], explain: 'Câu chuyện, kỹ thuật, khó khăn, rút kinh nghiệm, góp ý.'},
    },
    quiz: [
      q('Khi trình bày ảnh nên giải thích?', ['Lựa chọn ánh sáng, góc, chỉnh sửa', 'Chỉ nói ảnh đẹp', 'Giá điện thoại'], 0, 'Như đầu bếp giới thiệu món.'),
      q('Nhận góp ý nên?', ['Ghi lại, cảm ơn', 'Cãi lại', 'Bỏ qua'], 0, 'Để làm tốt hơn.'),
      q('Nói ra điểm yếu của bộ ảnh thì?', ['Cho thấy em hiểu nghề', 'Làm em kém đi', 'Bị trừ điểm'], 0, 'Trung thực.'),
    ],
  },
  22: {
    minutes: '25–35 phút',
    steps: ['An toàn điện và thiết bị.', 'An toàn khi chụp ngoài trời.', 'Xin phép khi chụp người, nơi chốn.', 'Không chụp nơi cấm.'],
    guided: {
      outcome: 'Chụp ảnh an toàn cho bản thân và thiết bị, và luôn xin phép khi chụp người hoặc ở nơi có quy định.',
      analogy: 'An toàn khi chụp giống đội mũ bảo hiểm khi đi xe: phần lớn chuyến đi không sao, nhưng chỉ một lần sơ suất là đủ gây chuyện lớn.',
      walkthrough: [
        {title: 'An toàn thiết bị', text: ['Đèn nóng không chạm giấy, vải; dây điện dán gọn xuống sàn; không chụp cạnh nước khi cắm điện; giữ điện thoại bằng dây đeo khi chụp trên cao.'], terms: {'Quyền hình ảnh': 'quyền của mỗi người quyết định việc dùng hình ảnh của mình'}},
        {title: 'An toàn bản thân', text: ['Không đứng mép cầu thang, ban công, lòng đường để lấy góc đẹp. Đi chụp ngoài trời có người lớn đi cùng, báo bố mẹ nơi đi.']},
        {title: 'Xin phép', text: ['Chụp người: hỏi trước. Chụp trong cửa hàng, bảo tàng, nhà người khác: hỏi chủ. Nơi có biển cấm chụp: không chụp.'], code: 'Câu xin phép mẫu:\n“Em là học sinh lớp 7, đang làm bài tập nhiếp ảnh.\n Em chụp vài tấm gian hàng của cô được không ạ?\n Ảnh chỉ dùng trong lớp, không đăng mạng.”', tip: 'Không có ảnh đẹp nào đáng để em đứng ở mép ban công hay giữa lòng đường.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào an toàn và đúng mực khi đi chụp?', groups: ['An toàn, đúng mực', 'Nguy hiểm hoặc chưa đúng'],
        items: [
          {text: 'Dán dây điện xuống sàn bằng băng dính.', group: 'An toàn, đúng mực', why: 'Tránh vấp ngã.'},
          {text: 'Đứng giữa lòng đường để chụp đoàn xe.', group: 'Nguy hiểm hoặc chưa đúng', why: 'Nguy hiểm.'},
          {text: 'Xin phép cô bán hàng trước khi chụp gian hàng.', group: 'An toàn, đúng mực', why: 'Tôn trọng.'},
          {text: 'Chụp trong khu có biển “Cấm chụp ảnh”.', group: 'Nguy hiểm hoặc chưa đúng', why: 'Vi phạm quy định.'},
          {text: 'Để đèn nóng sát rèm vải.', group: 'Nguy hiểm hoặc chưa đúng', why: 'Nguy cơ cháy.'},
        ]},
    },
    quiz: [
      q('Đèn chụp nóng nên?', ['Để xa giấy, vải', 'Đặt sát rèm', 'Phủ khăn lên'], 0, 'Phòng cháy.'),
      q('Chụp trong cửa hàng nên?', ['Xin phép chủ', 'Chụp lén', 'Không cần hỏi'], 0, 'Tôn trọng.'),
      q('Đi chụp ngoài trời học sinh nên?', ['Có người lớn đi cùng, báo bố mẹ', 'Đi một mình không báo ai', 'Đứng mép cầu'], 0, 'An toàn bản thân.'),
    ],
  },
  23: {
    minutes: '25–35 phút',
    steps: ['Chạm lấy nét đúng chỗ.', 'Giữ máy chắc, chụp liên tục.', 'Biết độ phân giải và phóng to số.', 'Chụp đủ độ phân giải cho việc in.'],
    guided: {
      outcome: 'Lấy nét đúng chỗ, tránh rung, hiểu độ phân giải và vì sao phóng to số (zoom kỹ thuật số) làm ảnh vỡ.',
      analogy: 'Độ phân giải giống số viên gạch lát một bức tranh ghép: nhiều viên nhỏ thì tranh mịn; ít viên to thì phóng lên thấy rõ từng ô vuông.',
      walkthrough: [
        {title: 'Lấy nét', text: ['Chạm vào chỗ quan trọng (mắt, nhãn sản phẩm). Giữ ngón tay để khóa nét khi vật không di chuyển.'], terms: {'Độ phân giải': 'số điểm ảnh (pixel) trong ảnh', 'Zoom quang học': 'phóng to bằng ống kính thật, không mất chất lượng', 'Zoom kỹ thuật số': 'cắt và phóng ảnh, mất chi tiết'}},
        {title: 'Zoom và độ phân giải', text: ['Điện thoại thường có ống 1x, 2x, 3x hoặc 5x quang học; quá mức đó là zoom số.'], code: 'Ảnh 12 MP = khoảng 4000 × 3000 điểm ảnh\nIn A4 đẹp: cần ~3500 × 2500 → đủ\nZoom số 10x từ ống 1x → chỉ còn ~400 × 300 thật → vỡ\nMuốn ảnh to: đi lại gần hơn thay vì zoom số'},
        {title: 'Chống rung', text: ['Hai tay cầm máy, khuỷu tay sát người, tựa vào tường, dùng hẹn giờ 3 giây khi kê máy.'], tip: 'Số megapixel cao không cứu được ảnh bị lấy nét sai hoặc rung tay.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào giữ ảnh nét và đủ chi tiết?', groups: ['Giữ nét, đủ chi tiết', 'Làm ảnh mờ hoặc vỡ'],
        items: [
          {text: 'Bước lại gần thay vì zoom số 10x.', group: 'Giữ nét, đủ chi tiết', why: 'Không mất chi tiết.'},
          {text: 'Zoom số tối đa để chụp bảng điểm ở xa.', group: 'Làm ảnh mờ hoặc vỡ', why: 'Zoom số làm vỡ.'},
          {text: 'Chạm lấy nét vào nhãn sản phẩm.', group: 'Giữ nét, đủ chi tiết', why: 'Nét đúng chỗ.'},
          {text: 'Cầm máy một tay, giơ cao khi trời tối.', group: 'Làm ảnh mờ hoặc vỡ', why: 'Rung tay.'},
          {text: 'Dùng ống 3x quang học có sẵn.', group: 'Giữ nét, đủ chi tiết', why: 'Zoom quang học.'},
        ]},
    },
    quiz: [
      q('Zoom kỹ thuật số làm ảnh?', ['Mất chi tiết, dễ vỡ', 'Nét hơn', 'Không đổi'], 0, 'Cắt và phóng.'),
      q('Muốn ảnh vật ở xa to và nét nên?', ['Bước lại gần hoặc dùng zoom quang học', 'Zoom số tối đa', 'Tăng ISO'], 0, 'Giữ chi tiết.'),
      q('Megapixel cao có cứu được ảnh rung tay?', ['Không', 'Có', 'Luôn luôn'], 0, 'Phải giữ máy chắc.'),
    ],
  },
  24: {
    minutes: '30–40 phút',
    steps: ['Bật biểu đồ histogram.', 'Đọc vùng tối, trung, sáng.', 'Nhận ra cháy sáng, mất chi tiết tối.', 'Chỉnh phơi sáng theo histogram.'],
    guided: {
      outcome: 'Đọc biểu đồ histogram để biết ảnh quá tối, quá sáng hay vừa, thay vì chỉ tin màn hình điện thoại.',
      analogy: 'Histogram giống bảng thống kê chiều cao cả lớp: nhìn là biết lớp có nhiều bạn thấp, nhiều bạn cao, hay đều. Histogram thống kê điểm ảnh tối và sáng.',
      walkthrough: [
        {title: 'Đọc histogram', text: ['Trục ngang: trái là đen, giữa là xám, phải là trắng. Chiều cao: số điểm ảnh ở mức sáng đó.'], terms: {'Histogram': 'biểu đồ số điểm ảnh theo độ sáng', 'Phơi sáng': 'lượng ánh sáng ảnh nhận được'}},
        {title: 'Ba dạng hay gặp', text: ['Mở chế độ Pro hoặc ứng dụng chỉnh ảnh để xem.'], code: 'Dồn trái, chạm mép   ▇▆▃▁____   → quá tối, mất chi tiết vùng tối\nDồn phải, chạm mép   ____▁▃▆▇   → cháy sáng, vùng trắng mất chi tiết\nTrải đều, không chạm ▁▃▆▇▆▃▁    → phơi sáng cân đối\n(Ảnh nền đen hoặc nền trắng có chủ đích thì dồn một bên là bình thường)'},
        {title: 'Sửa khi chụp', text: ['Điện thoại: chạm lấy nét rồi kéo thanh mặt trời xuống để giảm sáng khi thấy cháy sáng.'], tip: 'Màn hình điện thoại để sáng tối đa làm ảnh trông sáng hơn thật; histogram không bị đánh lừa.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi histogram nói gì về ảnh?', groups: ['Quá tối', 'Cháy sáng', 'Cân đối'],
        items: [
          {text: 'Biểu đồ dồn hết sang trái, chạm mép trái.', group: 'Quá tối', why: 'Nhiều điểm đen.'},
          {text: 'Biểu đồ dồn sang phải, chạm mép phải.', group: 'Cháy sáng', why: 'Nhiều điểm trắng xóa.'},
          {text: 'Biểu đồ trải đều, không chạm hai mép.', group: 'Cân đối', why: 'Đủ chi tiết.'},
          {text: 'Ảnh áo trắng dưới nắng, cột cao sát mép phải.', group: 'Cháy sáng', why: 'Mất đường may.'},
          {text: 'Ảnh phòng tối, cột cao sát mép trái.', group: 'Quá tối', why: 'Mất chi tiết tối.'},
        ]},
    },
    quiz: [
      q('Histogram dồn sát mép phải nghĩa là?', ['Cháy sáng', 'Quá tối', 'Cân đối'], 0, 'Nhiều điểm trắng.'),
      q('Vì sao tin histogram hơn màn hình?', ['Màn hình có thể sáng hơn thật', 'Histogram đẹp hơn', 'Không có lý do'], 0, 'Không bị đánh lừa.'),
      q('Ảnh nền trắng có chủ đích dồn sang phải thì?', ['Có thể bình thường', 'Luôn sai', 'Phải xóa'], 0, 'Tùy mục đích.'),
    ],
  },
  25: {
    minutes: '25–35 phút',
    steps: ['Đặt tên thư mục, tệp rõ ràng.', 'Chép ảnh khỏi điện thoại định kỳ.', 'Sao lưu 3-2-1.', 'Xóa ảnh thừa có chủ đích.'],
    guided: {
      outcome: 'Quản lý tệp ảnh khoa học: tên thư mục theo ngày và dự án, sao lưu nhiều nơi, không mất ảnh khi hỏng hoặc mất điện thoại.',
      analogy: 'Sao lưu ảnh giống cất giấy khai sinh: nhà nào cũng giữ bản chính một nơi, bản sao một nơi khác. Cháy một chỗ vẫn còn chỗ kia.',
      walkthrough: [
        {title: 'Đặt tên', text: ['Tìm lại được sau 1 năm.'], code: 'Anh/\n  2026-01_hoi-cho-xuan_gom-7A/\n    goc/          (ảnh gốc, không sửa)\n    chinh/        (ảnh đã chỉnh)\n    giao/         (ảnh xuất cho khách)\n  2026-02_ba-goi-banh-chung/', terms: {'Sao lưu 3-2-1': '3 bản, trên 2 loại thiết bị, 1 bản để nơi khác'}},
        {title: 'Sao lưu 3-2-1', text: ['Bản 1: điện thoại hoặc máy tính. Bản 2: ổ cứng rời hoặc USB. Bản 3: kho ảnh đám mây có tài khoản của bố mẹ.']},
        {title: 'Dọn ảnh', text: ['Sau khi lọc ảnh xong, xóa ảnh hỏng để đỡ đầy bộ nhớ, nhưng chỉ xóa khi đã chắc các bản sao lưu đầy đủ.'], tip: 'Chỉ để ảnh trong điện thoại nghĩa là rơi máy, hỏng máy là mất hết.'},
      ],
      lab: {type: 'sort', intro: 'Cách giữ ảnh nào an toàn?', groups: ['An toàn', 'Dễ mất ảnh'],
        items: [
          {text: 'Ảnh vừa ở máy tính, vừa ở ổ cứng rời, vừa ở đám mây.', group: 'An toàn', why: 'Đúng 3-2-1.'},
          {text: 'Chỉ để ảnh trong điện thoại.', group: 'Dễ mất ảnh', why: 'Mất máy là mất ảnh.'},
          {text: 'Thư mục tên “2026-01_hoi-cho-xuan”.', group: 'An toàn', why: 'Dễ tìm.'},
          {text: 'Ghi đè ảnh đã chỉnh lên ảnh gốc.', group: 'Dễ mất ảnh', why: 'Mất bản gốc.'},
          {text: 'Thư mục tên “New folder (7)”.', group: 'Dễ mất ảnh', why: 'Không tìm lại được.'},
        ]},
    },
    quiz: [
      q('Sao lưu 3-2-1 là?', ['3 bản, 2 loại thiết bị, 1 bản nơi khác', '3 ảnh mỗi ngày', '1 bản duy nhất'], 0, 'Như cất giấy khai sinh.'),
      q('Tên thư mục tốt là?', ['2026-01_hoi-cho-xuan', 'New folder (7)', 'abc'], 0, 'Ngày và dự án.'),
      q('Ảnh đã chỉnh nên?', ['Lưu riêng, giữ ảnh gốc', 'Ghi đè ảnh gốc', 'Xóa ảnh gốc ngay'], 0, 'Giữ bản gốc.'),
    ],
  },
  26: {
    minutes: '25–35 phút',
    steps: ['Ảnh em chụp là tác phẩm của em.', 'Không lấy ảnh người khác khi chưa phép.', 'Tôn trọng quyền hình ảnh.', 'Ghi nguồn và giấy phép.'],
    guided: {
      outcome: 'Hiểu bản quyền ảnh và quyền hình ảnh cá nhân: không lấy ảnh trên mạng tùy tiện, xin phép người trong ảnh, ghi nguồn đúng.',
      analogy: 'Bản quyền ảnh giống bài văn của em: người khác chép nguyên bài rồi ghi tên họ là không được. Ảnh trên mạng cũng là “bài văn” của người chụp.',
      walkthrough: [
        {title: 'Bản quyền', text: ['Người chụp có quyền tác giả với ảnh của mình ngay khi chụp. Ảnh tìm thấy trên mạng không phải ảnh miễn phí.'], terms: {'Bản quyền': 'quyền của tác giả với tác phẩm của mình', 'Giấy phép Creative Commons': 'giấy phép cho dùng ảnh với điều kiện, ví dụ ghi tên tác giả'}},
        {title: 'Dùng ảnh người khác', text: ['Có ba cách dùng ảnh đúng luật.'], code: '1. Xin phép tác giả, ghi tên tác giả\n2. Dùng ảnh có giấy phép tự do (Creative Commons,\n   kho ảnh miễn phí) và làm đúng điều kiện\n3. Tự chụp\nGhi nguồn: Ảnh: Nguyễn An / CC BY 4.0'},
        {title: 'Quyền hình ảnh', text: ['Bộ luật Dân sự bảo vệ quyền của mỗi người với hình ảnh của mình; dùng ảnh người dưới 15 tuổi cần cha mẹ đồng ý. Không đăng ảnh bạn trong lúc xấu hổ.'], tip: 'Ghi “ảnh sưu tầm” không biến ảnh lấy trộm thành ảnh được phép dùng.'},
      ],
      lab: {type: 'sort', intro: 'Cách dùng ảnh nào đúng?', groups: ['Đúng', 'Sai'],
        items: [
          {text: 'Dùng ảnh Creative Commons và ghi tên tác giả.', group: 'Đúng', why: 'Theo giấy phép.'},
          {text: 'Lấy ảnh trên mạng ghi “sưu tầm” để bán hàng.', group: 'Sai', why: 'Chưa có phép.'},
          {text: 'Tự chụp ảnh cho bài thuyết trình.', group: 'Đúng', why: 'Ảnh của em.'},
          {text: 'Đăng ảnh bạn ngủ gật trong lớp để trêu.', group: 'Sai', why: 'Xâm phạm quyền hình ảnh.'},
          {text: 'Xin phép tác giả rồi mới dùng ảnh.', group: 'Đúng', why: 'Có phép.'},
        ]},
    },
    quiz: [
      q('Ảnh tìm thấy trên mạng có miễn phí để dùng?', ['Không, phải xem giấy phép', 'Có, luôn luôn', 'Có nếu ghi sưu tầm'], 0, 'Như bài văn của người khác.'),
      q('Dùng ảnh Creative Commons cần?', ['Làm đúng điều kiện, thường ghi tên tác giả', 'Không cần gì', 'Xóa tên tác giả'], 0, 'Theo giấy phép.'),
      q('Đăng ảnh người dưới 15 tuổi cần?', ['Cha mẹ đồng ý', 'Không cần gì', 'Chỉ cần bạn bè thích'], 0, 'Quyền hình ảnh.'),
    ],
  },
  27: {
    minutes: '30–40 phút',
    steps: ['Hỏi khách mục đích ảnh.', 'Thống nhất số ảnh, kích thước, hạn giao.', 'Lập kế hoạch buổi chụp.', 'Ghi lại thỏa thuận.'],
    guided: {
      outcome: 'Lập kế hoạch buổi chụp với “khách hàng” (thầy cô, CLB, tiệm nhà bạn): hỏi rõ nhu cầu, thống nhất giao gì, khi nào, và ghi lại.',
      analogy: 'Lập kế hoạch với khách giống đặt bánh sinh nhật: hỏi rõ bao nhiêu người ăn, vị gì, chữ gì, mấy giờ lấy. Không hỏi thì làm bánh rất đẹp mà sai vị.',
      walkthrough: [
        {title: 'Hỏi nhu cầu', text: ['Ảnh dùng ở đâu (in, mạng), bao nhiêu ảnh, phong cách nào, hạn giao, có ảnh mẫu khách thích không.'], terms: {'Brief': 'bản tóm tắt yêu cầu của khách', 'Bàn giao': 'gửi sản phẩm cuối cho khách'}},
        {title: 'Kế hoạch buổi chụp', text: ['Viết kế hoạch rồi gửi khách xem trước.'], code: 'Khách: CLB Robot – ảnh giới thiệu cho ngày hội CLB\nGiao: 10 ảnh, dọc 1080×1350, trước thứ Sáu 16:00\nBuổi chụp: thứ Tư 15:00, phòng Tin học, 45 phút\nCần: robot đã lắp xong, 4 thành viên đồng ý chụp\nMang: đèn bàn, giấy trắng A3, giá điện thoại\nDự phòng: mưa/thiếu sáng → chụp cạnh cửa sổ hành lang'},
        {title: 'Ghi lại', text: ['Nhắn lại tóm tắt cho khách, khách xác nhận. Đổi yêu cầu giữa chừng thì thống nhất lại hạn giao.'], tip: 'Không hỏi rõ ảnh dùng để in hay đăng mạng dễ giao sai kích thước, phải chụp lại.'},
      ],
      lab: {type: 'brief', who: 'ai', intro: 'Viết brief cho buổi chụp ảnh giới thiệu CLB Robot.', sendLabel: '✓ Kiểm tra brief (mô phỏng)', exampleLabel: 'Xem brief mẫu', resultTitle: 'Brief gửi khách xác nhận:', doneText: '✓ Brief đủ rõ: khách và em hiểu giống nhau về việc cần giao.',
        fields: [
          {key: 'purpose', label: '1. Ảnh dùng để làm gì, đăng/in ở đâu', placeholder: 'Ví dụ: đăng trang trường và in poster ngày hội', minLen: 15, any: ['in', 'đăng', 'ngày hội', 'trang', 'poster'], ask: 'Ảnh sẽ đăng mạng hay in? Dùng cho việc gì?'},
          {key: 'deliver', label: '2. Giao bao nhiêu ảnh, kích thước, hạn', placeholder: 'Ví dụ: 10 ảnh dọc 1080×1350, trước thứ Sáu', minLen: 15, any: ['ảnh', '1080', 'thứ', 'ngày', 'trước'], ask: 'Giao bao nhiêu ảnh, cỡ nào, hạn khi nào?'},
          {key: 'backup', label: '3. Phương án dự phòng', placeholder: 'Ví dụ: trời mưa thì chụp cạnh cửa sổ hành lang', minLen: 12, any: ['mưa', 'thiếu sáng', 'dự phòng', 'cửa sổ', 'đổi', 'nếu'], ask: 'Nếu trời mưa hoặc thiếu sáng thì làm sao?'},
        ],
        example: {purpose: 'Ảnh giới thiệu CLB Cầu lông đăng trang trường và in poster tuyển thành viên.', deliver: '8 ảnh dọc 1080×1350, giao trước 16:00 thứ Năm.', backup: 'Nếu trời mưa thì chụp trong nhà thể chất, mang thêm đèn bàn.'},
        plan: v => [`Mục đích: ${v.purpose}`, `Giao: ${v.deliver}`, `Dự phòng: ${v.backup}`, 'Gửi khách xác nhận trước buổi chụp']},
    },
    quiz: [
      q('Câu hỏi đầu tiên với khách nên là?', ['Ảnh dùng để làm gì', 'Máy em giá bao nhiêu', 'Em thích màu gì'], 0, 'Như đặt bánh.'),
      q('Vì sao ghi lại thỏa thuận?', ['Hai bên hiểu giống nhau', 'Cho dài', 'Không cần'], 0, 'Tránh giao sai.'),
      q('Kế hoạch buổi chụp nên có?', ['Phương án dự phòng', 'Chỉ giờ chụp', 'Không gì'], 0, 'Phòng mưa, thiếu sáng.'),
    ],
  },
  28: {
    minutes: '3–4 buổi',
    steps: ['Brief với khách.', 'Chụp theo danh sách ảnh.', 'Lọc, chỉnh, kiểm tra chất lượng.', 'Bàn giao và nhận phản hồi.'],
    guided: {
      outcome: 'Hoàn thành dự án trọn vẹn cho một khách thật: brief, chụp, lọc, chỉnh có trách nhiệm, kiểm tra, sao lưu và bàn giao đúng hạn.',
      analogy: 'Đồ án cuối khóa giống một lần nấu cỗ cho cả nhà: lên thực đơn, đi chợ, nấu, bày, dọn, và hỏi mọi người ăn có ngon không để lần sau nấu tốt hơn.',
      walkthrough: [
        {title: 'Quy trình đầy đủ', text: ['Đồ án dùng lại mọi bài đã học.'], code: '1. Brief: mục đích, số ảnh, kích thước, hạn (bài 27)\n2. Xin phép người và nơi chụp (bài 12, 22, 26)\n3. Shot list, dựng sáng, chụp đồng bộ (bài 10, 15)\n4. Lọc ảnh nhiều vòng (bài 18)\n5. Chỉnh theo thứ tự, AI có ghi nhãn (bài 13, 14)\n6. Kiểm tra 6 tiêu chí, histogram (bài 16, 24)\n7. Sao lưu 3-2-1, đặt tên (bài 25)\n8. Bàn giao + mô tả dự án (bài 19), nhận phản hồi'},
        {title: 'Bàn giao', text: ['Thư mục “giao” có ảnh đúng kích thước, tên rõ, kèm một dòng hướng dẫn dùng ảnh và ghi chú nếu có ảnh chỉnh bằng AI.'], terms: {'Phản hồi khách': 'ý kiến của khách sau khi nhận sản phẩm'}},
        {title: 'Hỏi phản hồi', text: ['Ba câu: ảnh có đúng nhu cầu không, ảnh nào thích nhất, điều gì cần khác lần sau.'], tip: 'Giao đúng hạn 10 ảnh tốt có giá trị hơn giao trễ 30 ảnh.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước đồ án chụp – chỉnh – bàn giao bộ ảnh.', items: ['Làm brief với khách và xin phép', 'Lập shot list, dựng ánh sáng', 'Chụp đồng bộ theo danh sách', 'Lọc ảnh, chỉnh và kiểm tra chất lượng', 'Sao lưu 3-2-1', 'Bàn giao kèm mô tả, xin phản hồi'], explain: 'Brief, chuẩn bị, chụp, hậu kỳ, sao lưu, bàn giao.'},
    },
    quiz: [
      q('Bước đầu của đồ án là?', ['Làm brief với khách', 'Chỉnh ảnh', 'Đăng mạng'], 0, 'Lên thực đơn.'),
      q('Ảnh có chỉnh bằng AI khi bàn giao nên?', ['Ghi chú rõ cho khách', 'Giấu đi', 'Xóa thông tin ảnh'], 0, 'Trung thực.'),
      q('Giao trễ 30 ảnh hay đúng hạn 10 ảnh tốt?', ['Đúng hạn 10 ảnh tốt', 'Trễ 30 ảnh', 'Như nhau'], 0, 'Đúng hạn quan trọng.'),
    ],
  },
};
