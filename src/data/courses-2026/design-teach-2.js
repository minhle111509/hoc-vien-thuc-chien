// Guided lessons 15–28 for “Thiết kế & Video ngắn”: short video, AI video and labelling (Vietnam AI Law,
// effective 1/3/2026), measuring results, review workflow, deepfakes, infographics, files, final campaign.

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const A = 'ai';

export const DESIGN_TEACH_2 = {
  15: {
    minutes: '30–40 phút',
    steps: ['Viết câu mở đầu giữ chân trong 3 giây.', 'Chia cảnh: hình, lời, chữ, âm thanh.', 'Một thông điệp chính, lời kêu gọi ở cuối.', 'Đọc to, bấm giờ, cắt cho vừa.'],
    guided: {
      outcome: 'Viết kịch bản video ngắn 45 giây dạng bảng cảnh, có câu mở giữ chân người xem và lời kêu gọi rõ.',
      analogy: 'Kịch bản giống bản đồ trước chuyến đi: không có bản đồ thì vẫn đi được, nhưng dễ lạc, đi vòng và về muộn.',
      walkthrough: [
        {title: '3 giây đầu quyết định', text: ['Người xem lướt rất nhanh. Câu mở là câu hỏi, con số bất ngờ hoặc hình ảnh lạ. “Mỗi ngày trường mình vứt bao nhiêu chai nhựa?”'], terms: {'Câu mở (hook)': 'câu đầu tiên giữ chân người xem'}},
        {title: 'Bảng cảnh', text: ['Mỗi cảnh ghi: hình ảnh, lời nói, chữ trên màn hình, âm thanh, thời lượng.'], code: 'Cảnh | Hình              | Lời                         | Chữ          | Giây\n1    | Thùng rác đầy chai | “Mỗi ngày trường mình…?”    | 300 CHAI?    | 0–3\n2    | Bạn cầm bình nước   | “Một bình thay được 200 chai” | 1 = 200     | 3–10\n…\n8    | Cả lớp giơ bình     | “Mang bình từ mai nhé!”     | #BinhXanh    | 40–45'},
        {title: 'Đọc to, bấm giờ', text: ['Đọc to lời thoại, bấm giờ. Quá 45 giây thì cắt bớt cảnh hoặc câu.'], tip: 'Video ngắn không có nghĩa là không cần kịch bản; quay ngẫu hứng thường dài, lan man.'},
      ],
      lab: {type: 'order', intro: 'Xếp các cảnh video 45 giây “Mang bình nước cá nhân” theo thứ tự hợp lý.', items: ['Câu hỏi gây tò mò: mỗi ngày trường vứt bao nhiêu chai?', 'Hình thùng rác đầy chai nhựa', 'Một bình nước thay được bao nhiêu chai', 'Bạn học sinh dùng bình mỗi ngày', 'Lời kêu gọi: mang bình từ ngày mai'], explain: 'Mở bằng tò mò, nêu vấn đề, giải pháp, kêu gọi.'},
    },
    quiz: [
      q('Câu mở của video ngắn cần làm gì?', ['Giữ chân người xem trong 3 giây đầu', 'Giới thiệu tên người quay', 'Chiếu logo thật lâu'], 0, 'Người xem lướt rất nhanh.'),
      q('Bảng cảnh ghi những gì?', ['Hình, lời, chữ trên màn hình, âm thanh, thời lượng', 'Chỉ tên cảnh', 'Màu áo diễn viên'], 0, 'Đủ để quay và dựng.'),
      q('Video ngắn có cần kịch bản không?', ['Có, tránh dài và lan man', 'Không cần', 'Chỉ video dài mới cần'], 0, 'Kịch bản như bản đồ.'),
    ],
  },
  16: {
    minutes: '30–40 phút',
    steps: ['Giữ máy ổn định, lau ống kính.', 'Quay đúng tỉ lệ khung.', 'Ưu tiên ánh sáng cửa sổ, tránh ngược sáng.', 'Thu âm gần người nói, quay dư 2 giây.'],
    guided: {
      outcome: 'Quay video bằng điện thoại rõ hình, rõ tiếng, dễ dựng, với danh sách kiểm tra trước khi quay.',
      analogy: 'Âm thanh trong video giống giọng hát của ca sĩ: sân khấu đẹp đến mấy mà hát rè thì khán giả vẫn bỏ về.',
      walkthrough: [
        {title: 'Hình ổn định và đủ sáng', text: ['Tì tay hoặc dùng giá đỡ. Lau ống kính. Người nói quay mặt về phía cửa sổ, không đứng trước cửa sổ (ngược sáng).'], terms: {'Ngược sáng': 'nguồn sáng ở sau lưng người, mặt bị tối'}},
        {title: 'Tiếng rõ', text: ['Tiếng gió, tiếng ồn át lời nói. Đặt điện thoại gần người nói, hoặc dùng điện thoại thứ hai làm máy ghi âm đặt gần miệng.']},
        {title: 'Danh sách trước khi quay', text: ['Kiểm tra trước mỗi lần quay.'], code: '☐ Lau ống kính\n☐ Đúng tỉ lệ (dọc 9:16 hay ngang 16:9)\n☐ Mặt người nói đủ sáng, không ngược sáng\n☐ Điện thoại gần người nói / có micro\n☐ Chế độ máy bay để không bị cuộc gọi chen ngang\n☐ Quay dư 2 giây đầu và cuối', tip: 'Video 4K không cứu được âm thanh kém; người xem bỏ video vì tiếng nhanh hơn vì hình.'},
      ],
      lab: {type: 'sort', intro: 'Thói quen quay nào giúp video tốt hơn, thói quen nào làm hỏng?', groups: ['Giúp video tốt hơn', 'Làm hỏng video'],
        items: [
          {text: 'Người nói đứng quay mặt về phía cửa sổ.', group: 'Giúp video tốt hơn', why: 'Mặt đủ sáng.'},
          {text: 'Người nói đứng trước cửa sổ đầy nắng.', group: 'Làm hỏng video', why: 'Ngược sáng, mặt tối.'},
          {text: 'Quay ngoài trời gió to, điện thoại cách xa 3 mét.', group: 'Làm hỏng video', why: 'Tiếng gió át lời.'},
          {text: 'Bật chế độ máy bay trước khi quay.', group: 'Giúp video tốt hơn', why: 'Không bị cuộc gọi cắt ngang.'},
          {text: 'Quay dư 2 giây đầu và cuối mỗi cảnh.', group: 'Giúp video tốt hơn', why: 'Dễ cắt khi dựng.'},
        ]},
    },
    quiz: [
      q('Người xem bỏ video nhanh nhất vì?', ['Âm thanh kém', 'Video không phải 4K', 'Thiếu hiệu ứng'], 0, 'Tiếng quan trọng như hình.'),
      q('Ngược sáng là gì?', ['Nguồn sáng ở sau lưng làm mặt tối', 'Đèn chiếu thẳng mặt', 'Quay ban đêm'], 0, 'Đổi hướng đứng.'),
      q('Vì sao quay dư 2 giây đầu và cuối?', ['Dễ cắt khi dựng', 'Cho video dài hơn', 'Không có lý do'], 0, 'Có chỗ để cắt.'),
    ],
  },
  17: {
    minutes: '30–40 phút',
    steps: ['Chọn đoạn tốt nhất.', 'Cắt khoảng lặng, đoạn thừa.', 'Sắp xếp theo kịch bản, giữ nhịp.', 'Dùng cắt thẳng thay hiệu ứng cầu kỳ.'],
    guided: {
      outcome: 'Dựng video 4 phút lan man thành bản 60 giây gọn, có nhịp và giữ chân người xem.',
      analogy: 'Dựng video giống cắt tỉa cây cảnh: cắt bớt cành thừa thì cây mới ra dáng. Tiếc từng cành thì cây rậm rạp, không ai nhìn ra hình.',
      walkthrough: [
        {title: 'Dựng là chọn và bỏ', text: ['Video trải nghiệm 4 phút toàn cảnh đi bộ, bạn bè xem 20 giây là lướt. Chọn đoạn tốt, cắt khoảng lặng, “ờ, à”, đoạn đi bộ dài.'], terms: {'Dựng video': 'chọn, cắt, sắp xếp các đoạn quay thành video hoàn chỉnh', 'Cắt thẳng': 'chuyển cảnh không hiệu ứng, cảnh này nối ngay cảnh kia'}},
        {title: 'Cắt thẳng thường tốt hơn', text: ['Hiệu ứng xoay, lật, nổ làm rối mắt. Cắt thẳng, cắt theo hành động (bạn cầm bình lên → cảnh sau bạn uống) giúp mạch liền.']},
        {title: 'Đánh dấu điểm cắt', text: ['Ghi vì sao bỏ từng đoạn.'], code: '0:12–0:40  bỏ: đi bộ dài, không có thông tin\n1:05–1:20  bỏ: nói lặp ý cảnh trước\n2:30–2:45  giữ: câu nói hay nhất của bạn Lan\n3:10–3:30  bỏ: có bạn không muốn xuất hiện', tip: 'Công cụ dựng tự động bằng AI cắt nhanh nhưng có thể bỏ cảnh quan trọng hoặc giữ cảnh có người không muốn xuất hiện.'},
      ],
      lab: {type: 'sort', intro: 'Khi dựng video 60 giây, đoạn nào giữ, đoạn nào bỏ?', groups: ['Giữ', 'Bỏ'],
        items: [
          {text: 'Câu nói hay nhất của bạn được phỏng vấn.', group: 'Giữ', why: 'Có giá trị.'},
          {text: '30 giây đi bộ không nói gì.', group: 'Bỏ', why: 'Lan man.'},
          {text: 'Cảnh có bạn đã nói không muốn xuất hiện.', group: 'Bỏ', why: 'Tôn trọng quyền hình ảnh.'},
          {text: 'Cảnh kết có lời kêu gọi.', group: 'Giữ', why: 'Thông điệp chính.'},
          {text: 'Đoạn nói lặp lại ý cảnh trước.', group: 'Bỏ', why: 'Thừa.'},
        ]},
    },
    quiz: [
      q('Chuyển cảnh nào thường tốt nhất cho video ngắn?', ['Cắt thẳng', 'Hiệu ứng xoay 3D', 'Hiệu ứng nổ'], 0, 'Gọn, không rối mắt.'),
      q('AI dựng tự động xong thì?', ['Xem lại, có thể bỏ sót cảnh quan trọng', 'Đăng ngay', 'Không cần xem'], 0, 'Kiểm tra trước khi đăng.'),
      q('Cảnh có bạn không muốn xuất hiện thì?', ['Bỏ', 'Giữ nếu đẹp', 'Làm mờ chút ít'], 0, 'Tôn trọng quyền hình ảnh.'),
    ],
  },
  18: {
    minutes: '25–35 phút',
    steps: ['Tạo phụ đề tự động.', 'Soát chính tả, tên riêng, dấu câu.', 'Mỗi dòng dưới 40 ký tự, đúng thời gian.', 'Đặt chữ trong vùng an toàn.'],
    guided: {
      outcome: 'Làm phụ đề chính xác, dễ đọc cho video ngắn, để người không bật tiếng và người khiếm thính đều hiểu.',
      analogy: 'Phụ đề giống phiên dịch viên đứng cạnh: dịch sai một chữ tên người là người nghe hiểu sai cả câu chuyện.',
      walkthrough: [
        {title: 'Ai cần phụ đề?', text: ['Người xem không bật tiếng (đang ở lớp, trên xe), người khiếm thính, người nghe giọng địa phương chưa quen.']},
        {title: 'Phụ đề tự động hay sai', text: ['Phụ đề tự động ghi “trường THPT” thành “trường tê hát phê tê”, sai tên thầy cô.'], code: 'Tự động: “cô mai lan dạy môn sinh ở trường tê hát phê tê”\nĐã sửa:  “Cô Mai Lan dạy môn Sinh ở trường THPT”', terms: {'Phụ đề tự động': 'chữ do máy nghe lời nói rồi tự viết ra'}},
        {title: 'Dễ đọc', text: ['Mỗi dòng dưới 40 ký tự, xuất hiện đúng lúc người nói, đặt trong vùng an toàn, chữ có viền hoặc nền để đọc rõ.'], tip: 'Chữ chạy càng nhiều hiệu ứng càng khó đọc; phụ đề cần rõ ràng hơn là bắt mắt.'},
      ],
      lab: {type: 'sort', intro: 'Dòng phụ đề nào đạt, dòng nào cần sửa?', groups: ['Đạt', 'Cần sửa'],
        items: [
          {text: '“Cô Mai Lan dạy môn Sinh.”', group: 'Đạt', why: 'Đúng tên, ngắn, có dấu câu.'},
          {text: '“trường tê hát phê tê”', group: 'Cần sửa', why: 'Sai chữ viết tắt THPT.'},
          {text: 'Một dòng dài 90 ký tự kéo ngang cả màn hình.', group: 'Cần sửa', why: 'Quá dài, khó đọc.'},
          {text: 'Chữ trắng có viền đen, nằm giữa màn hình phía dưới.', group: 'Đạt', why: 'Rõ, trong vùng an toàn.'},
          {text: 'Phụ đề xuất hiện chậm 3 giây so với lời nói.', group: 'Cần sửa', why: 'Lệch thời gian.'},
        ]},
    },
    quiz: [
      q('Ai được lợi từ phụ đề?', ['Người không bật tiếng, người khiếm thính', 'Chỉ người nước ngoài', 'Không ai'], 0, 'Nhiều người cần.'),
      q('Phụ đề tự động cần?', ['Soát lỗi chính tả, tên riêng', 'Dùng ngay', 'Thêm hiệu ứng'], 0, 'Máy hay nghe sai.'),
      q('Một dòng phụ đề nên dài khoảng?', ['Dưới 40 ký tự', '100 ký tự', 'Cả đoạn văn'], 0, 'Dễ đọc kịp.'),
    ],
  },
  19: {
    minutes: '25–35 phút',
    steps: ['Cân nhạc nền nhỏ hơn lời nói.', 'Dùng nhạc có giấy phép.', 'Dùng giọng AI được cấp phép.', 'Không nhái giọng người thật khi chưa đồng ý.'],
    guided: {
      outcome: 'Làm phần âm thanh video: lời rõ, nhạc nền vừa phải, giọng AI hợp lệ và không nhái giọng người thật.',
      analogy: 'Nhạc nền giống tiếng nhạc trong quán cà phê: đủ để dễ chịu, nhưng nếu to hơn tiếng bạn nói chuyện thì phải hét lên mới nghe được.',
      walkthrough: [
        {title: 'Ba lớp âm thanh', text: ['Lời nói (quan trọng nhất), nhạc nền (nhỏ hơn lời), hiệu ứng (tiếng chuông, tiếng vỗ tay). Khi có lời, hạ nhạc nền xuống thấp.'], terms: {'Lồng tiếng': 'thu lời đọc riêng rồi ghép vào video'}},
        {title: 'Giọng AI', text: ['Giọng đọc AI tiện, nhưng phải là giọng được cấp phép dùng. Không nhái giọng MC, ca sĩ, người nổi tiếng hay bạn bè khi chưa được đồng ý.']},
        {title: 'So sánh hai bản', text: ['Làm bản giọng em và bản giọng AI hợp lệ, hỏi 3 người xem bản nào gần gũi hơn.'], chat: [{who: 'you', text: 'Dùng giọng AI giống hệt MC nổi tiếng X để đọc video CLB được không?'}, {who: A, text: 'Không nên: nhái giọng người thật khi chưa có sự đồng ý có thể vi phạm quyền của họ và gây hiểu lầm. Bạn có thể dùng giọng của mình hoặc giọng AI có giấy phép.'}], tip: 'Nhái giọng người nổi tiếng bằng AI, dù để vui, có thể vi phạm quyền nhân thân và gây hiểu lầm.'},
      ],
      lab: {type: 'sort', intro: 'Lựa chọn âm thanh nào nên làm, lựa chọn nào không nên?', groups: ['Nên làm', 'Không nên'],
        items: [
          {text: 'Hạ nhạc nền xuống thấp khi có lời nói.', group: 'Nên làm', why: 'Lời rõ.'},
          {text: 'Dùng giọng AI nhái giống hệt một ca sĩ nổi tiếng.', group: 'Không nên', why: 'Chưa có sự đồng ý.'},
          {text: 'Tự đọc lời bằng giọng của mình.', group: 'Nên làm', why: 'Gần gũi, hợp lệ.'},
          {text: 'Nhạc nền to bằng lời nói cho sôi động.', group: 'Không nên', why: 'Át lời.'},
          {text: 'Dùng giọng AI có giấy phép, ghi chú trong mô tả.', group: 'Nên làm', why: 'Hợp lệ, minh bạch.'},
        ]},
    },
    quiz: [
      q('Nhạc nền nên to thế nào so với lời nói?', ['Nhỏ hơn lời nói', 'To hơn', 'Bằng nhau'], 0, 'Lời quan trọng nhất.'),
      q('Nhái giọng người nổi tiếng bằng AI để làm video?', ['Không nên khi chưa được đồng ý', 'Được thoải mái', 'Được nếu để vui'], 0, 'Quyền nhân thân.'),
      q('Giọng AI dùng trong video cần?', ['Được cấp phép', 'Giống người nổi tiếng', 'Thật to'], 0, 'Hợp lệ.'),
    ],
  },
  20: {
    minutes: '25–35 phút',
    steps: ['Biết công cụ tạo video AI tạo cảnh như thật.', 'Biết quy định gắn nhãn của luật mới.', 'Không dùng video AI tả sai sự kiện có thật.', 'Viết quy tắc dùng video AI cho CLB.'],
    guided: {
      outcome: 'Biết khi nào được dùng video AI, cách gắn nhãn theo Luật Trí tuệ nhân tạo, và khi nào tuyệt đối không dùng.',
      analogy: 'Video AI giống phim hoạt hình rất giống thật: xem phim thì vui, nhưng đem cảnh phim ra bảo “chuyện này đã xảy ra ở trường mình” là nói dối.',
      walkthrough: [
        {title: 'Video AI ngày càng giống thật', text: ['Công cụ như Veo, Sora tạo video từ mô tả, trông như quay thật. Người xem rất khó phân biệt.']},
        {title: 'Luật yêu cầu gắn nhãn', text: ['Luật Trí tuệ nhân tạo Việt Nam (hiệu lực từ 1/3/2026): người đăng nội dung do AI tạo hoặc sửa mà có thể gây nhầm là thật phải thông báo rõ. Ảnh, video, giọng nói mô phỏng người thật hoặc tái hiện sự kiện có thật phải gắn nhãn dễ nhận biết, đặt trước hoặc ngay khi người xem tiếp cận. YouTube cũng tự gắn nhãn video AI giống thật.'], terms: {'Gắn nhãn AI': 'ghi rõ nội dung do AI tạo hoặc chỉnh sửa'}},
        {title: 'Không bao giờ dùng khi', text: ['Tả sai sự kiện có thật (“học sinh trường mình nhận giải quốc tế” khi không có), giả người thật, video tuyển sinh, tin tức.'], code: 'QUY TẮC VIDEO AI CỦA CLB\n✓ Cảnh minh họa không có thật, ghi nhãn “Video do AI tạo” ngay đầu video\n✗ Không tạo cảnh sự kiện của trường không xảy ra\n✗ Không tạo hình, giọng của người thật\n✗ Không dùng video AI trong bản tin, video tuyển sinh', tip: 'Ghi chú nhỏ “có dùng AI” ở cuối video không đủ nếu cả video khiến người xem tin vào một sự kiện không có thật.'},
      ],
      lab: {type: 'sort', intro: 'Áp quy tắc video AI cho 5 tình huống của CLB truyền thông.', groups: ['Được dùng (có nhãn rõ)', 'Không được dùng'],
        items: [
          {text: 'Cảnh hoạt hình “giọt nước kể chuyện” cho video tiết kiệm nước, nhãn ở đầu video.', group: 'Được dùng (có nhãn rõ)', why: 'Minh họa, không giả sự thật.'},
          {text: 'Cảnh “học sinh trường mình nhận giải quốc tế” cho video tuyển sinh.', group: 'Không được dùng', why: 'Tả sai sự kiện có thật.'},
          {text: 'Video AI có khuôn mặt, giọng nói của thầy hiệu trưởng.', group: 'Không được dùng', why: 'Giả người thật.'},
          {text: 'Cảnh vũ trụ minh họa cho bài giới thiệu CLB Thiên văn, có nhãn.', group: 'Được dùng (có nhãn rõ)', why: 'Minh họa rõ ràng.'},
          {text: 'Video AI “cảnh lũ lụt ở trường” cho bản tin.', group: 'Không được dùng', why: 'Tin tức không dùng cảnh giả.'},
        ]},
    },
    quiz: [
      q('Theo Luật Trí tuệ nhân tạo, video AI mô phỏng người thật phải?', ['Gắn nhãn dễ nhận biết', 'Không cần gì', 'Chỉ cần đẹp'], 0, 'Từ 1/3/2026.'),
      q('Ghi chú nhỏ “có dùng AI” ở cuối video là đủ khi?', ['Không đủ nếu video khiến người xem tin sự kiện không có thật', 'Luôn đủ', 'Không cần ghi'], 0, 'Nhãn phải rõ, đặt sớm.'),
      q('Video AI không bao giờ nên dùng cho?', ['Tả sai sự kiện có thật của trường', 'Minh họa hoạt hình', 'Cảnh vũ trụ có nhãn'], 0, 'Gây hiểu lầm.'),
    ],
  },
  21: {
    minutes: '2–3 buổi',
    steps: ['Viết kịch bản, xin phép người xuất hiện.', 'Quay, dựng, phụ đề, âm thanh.', 'Lập bảng nguồn nhạc, ảnh.', 'Xuất đúng tỉ lệ, hỏi 3 người xem.'],
    guided: {
      outcome: 'Hoàn thành video 45–60 giây giới thiệu CLB cho học sinh lớp mới, đủ quy trình và đúng quyền hình ảnh.',
      analogy: 'Làm video giống nấu bữa cơm mời khách: đi chợ (kịch bản), nấu (quay), bày món (dựng), và hỏi khách xem có hợp khẩu vị không.',
      walkthrough: [
        {title: 'Xin phép người xuất hiện', text: ['Trước khi quay, hỏi từng bạn có đồng ý xuất hiện không. Ghi danh sách người đã đồng ý. Bạn nào không muốn thì không quay hoặc cắt bỏ.']},
        {title: 'Quy trình sản xuất', text: ['Kịch bản → quay → dựng → phụ đề → âm thanh → bảng nguồn → xuất bản.'], code: 'Bảng kiểm trước khi đăng\n☐ Phụ đề đã soát lỗi\n☐ Nhạc có giấy phép, ghi công\n☐ Danh sách người đồng ý xuất hiện\n☐ Đúng tỉ lệ 9:16 cho nền tảng\n☐ 3 người xem thử nhớ được thông điệp'},
        {title: 'Hỏi người xem thật', text: ['Hỏi 3 bạn lớp 10 mới: xem xong nhớ gì về CLB? Muốn tham gia không?'], tip: 'Video nhiều lượt xem chưa chắc truyền đạt đúng thông điệp; hãy hỏi người xem họ nhớ được điều gì.'},
      ],
      lab: {type: 'order', intro: 'Xếp quy trình làm video giới thiệu CLB.', items: ['Viết kịch bản bảng cảnh 45–60 giây', 'Xin phép các bạn sẽ xuất hiện', 'Quay theo danh sách kiểm tra', 'Dựng, thêm phụ đề và âm thanh', 'Lập bảng nguồn nhạc, ảnh', 'Cho 3 người xem thử rồi mới đăng'], explain: 'Chuẩn bị, xin phép, sản xuất, kiểm tra.'},
    },
    quiz: [
      q('Khi nào xin phép người xuất hiện trong video?', ['Trước khi quay', 'Sau khi đăng', 'Không cần'], 0, 'Tôn trọng quyền hình ảnh.'),
      q('Video nhiều lượt xem nghĩa là?', ['Chưa chắc truyền đúng thông điệp', 'Chắc chắn thành công', 'Không cần hỏi ai'], 0, 'Hỏi người xem nhớ gì.'),
      q('Bảng nguồn trong đồ án video ghi gì?', ['Nhạc, ảnh, tác giả, giấy phép', 'Tên người quay', 'Giá điện thoại'], 0, 'Minh bạch bản quyền.'),
    ],
  },
  22: {
    minutes: '25–35 phút',
    steps: ['Đặt mục tiêu cho bài đăng.', 'Chọn chỉ số theo mục tiêu.', 'So sánh trong cùng điều kiện.', 'Nêu yếu tố gây nhiễu.'],
    guided: {
      outcome: 'Chọn đúng chỉ số để đo hiệu quả bài đăng theo mục tiêu, thay vì chỉ đếm lượt thích.',
      analogy: 'Đo hiệu quả bài đăng bằng lượt thích giống đo bữa tiệc thành công bằng số người khen món ăn, trong khi mục tiêu là quyên góp sách: phải đếm số sách nhận được mới đúng.',
      walkthrough: [
        {title: 'Mục tiêu khác, chỉ số khác', text: ['Mục tiêu “nhiều người biết”: lượt tiếp cận. Mục tiêu “đăng ký tham gia”: lượt bấm liên kết, số người đăng ký. Video: tỉ lệ xem hết.'], terms: {'Lượt tiếp cận': 'số người đã thấy bài đăng', 'Tỉ lệ xem hết': 'phần trăm người xem đến cuối video'}},
        {title: 'Bài A và bài B', text: ['Bài A nhiều lượt thích hơn, nhưng bài B có nhiều người đăng ký hơn. Nếu mục tiêu là đăng ký, bài B hiệu quả hơn.'], code: '          Lượt thích | Bấm link | Đăng ký\nBài A     |   320    |    12    |    4\nBài B     |   150    |    45    |   21\nMục tiêu: đăng ký → bài B thắng'},
        {title: 'Yếu tố gây nhiễu', text: ['Bài A đăng tối Chủ nhật, bài B đăng sáng thứ Hai: giờ đăng khác nhau cũng ảnh hưởng. Ghi rõ khi kết luận.'], tip: 'Lượt thích cao không có nghĩa thông điệp hiệu quả; mua tương tác làm số liệu sai lệch.'},
      ],
      lab: {type: 'sort', intro: 'Mục tiêu: nhiều bạn đăng ký tham gia Ngày hội đọc sách. Chỉ số nào nên theo dõi?', groups: ['Chỉ số phù hợp mục tiêu', 'Không phản ánh mục tiêu'],
        items: [
          {text: 'Số người điền phiếu đăng ký.', group: 'Chỉ số phù hợp mục tiêu', why: 'Đúng mục tiêu.'},
          {text: 'Số lượt thích bài đăng.', group: 'Không phản ánh mục tiêu', why: 'Thích chưa chắc đăng ký.'},
          {text: 'Số lượt bấm vào liên kết đăng ký.', group: 'Chỉ số phù hợp mục tiêu', why: 'Gần với hành động.'},
          {text: 'Số người theo dõi trang tăng do mua tương tác.', group: 'Không phản ánh mục tiêu', why: 'Số liệu giả.'},
          {text: 'Số người thật sự đến ngày hội.', group: 'Chỉ số phù hợp mục tiêu', why: 'Kết quả cuối cùng.'},
        ]},
    },
    quiz: [
      q('Mục tiêu là đăng ký tham gia thì đo gì?', ['Số người đăng ký', 'Số lượt thích', 'Số bình luận'], 0, 'Chỉ số theo mục tiêu.'),
      q('Hai bài đăng ở giờ khác nhau thì so sánh?', ['Phải nêu giờ đăng là yếu tố gây nhiễu', 'Công bằng tuyệt đối', 'Không so được gì'], 0, 'Điều kiện khác nhau.'),
      q('Mua tương tác làm số liệu?', ['Sai lệch', 'Chính xác hơn', 'Không ảnh hưởng'], 0, 'Số liệu giả.'),
    ],
  },
  23: {
    minutes: '25–35 phút',
    steps: ['Phân 4 vai trò: soạn, kiểm nội dung, kiểm pháp lý, duyệt cuối.', 'Viết danh sách kiểm tra 10 mục.', 'Chạy thử với bài đăng mẫu.', 'Ghi lỗi phát hiện ở từng bước.'],
    guided: {
      outcome: 'Thiết kế quy trình duyệt bài 4 vai trò và danh sách kiểm tra để fanpage CLB không đăng nhầm.',
      analogy: 'Duyệt bài giống kiểm tra trước khi xe buýt rời bến: tài xế, phụ xe, nhân viên bến mỗi người kiểm một phần. Thiếu một người là có thể bỏ quên khách.',
      walkthrough: [
        {title: 'Chuyện có thật', text: ['Fanpage CLB đăng nhầm ảnh có số điện thoại cá nhân của một bạn, phải gỡ sau 2 giờ. Lúc đó nhiều người đã chụp lại.']},
        {title: '4 vai trò', text: ['Người soạn. Người kiểm nội dung (đúng sự thật, chính tả). Người kiểm pháp lý, đạo đức (bản quyền, quyền hình ảnh, thông tin cá nhân). Người duyệt cuối.'], code: 'DANH SÁCH KIỂM TRA (trích)\n☐ Ngày giờ, địa điểm đúng\n☐ Không lộ số điện thoại, địa chỉ, biển số xe\n☐ Người trong ảnh đã đồng ý\n☐ Ảnh, nhạc có giấy phép\n☐ Ảnh AI có nhãn\n☐ Chính tả, tên riêng đúng'},
        {title: 'Nhanh mà vẫn an toàn', text: ['Danh sách rõ giúp mỗi người kiểm trong vài phút.'], tip: 'Duyệt nhiều tầng không có nghĩa phải chậm; danh sách kiểm tra rõ giúp duyệt nhanh mà vẫn an toàn.'},
      ],
      lab: {type: 'plan', resultWho: A, intro: 'Bài đăng chuẩn bị đăng lên fanpage CLB. Duyệt từng điểm.', task: 'Bài đăng thông báo buổi sinh hoạt CLB thứ Sáu, kèm ảnh tập thể.',
        labels: {item: 'Điểm', approve: 'Duyệt bài', taskLabel: 'Bài cần duyệt', success: '✓ Em duyệt đúng: giữ phần ổn, chặn phần có rủi ro.'},
        steps: [
          {text: 'Ngày giờ, địa điểm khớp với kế hoạch CLB.', ok: ['keep'], why: 'Đã đúng.'},
          {text: 'Ảnh tập thể thấy rõ số điện thoại một bạn ghi trên bảng.', ok: ['remove'], why: 'Lộ thông tin cá nhân: che hoặc thay ảnh.'},
          {text: 'Một bạn trong ảnh đã nói không muốn lên mạng.', ok: ['remove', 'ask'], why: 'Phải có sự đồng ý.'},
          {text: 'Chính tả, tên riêng đã soát.', ok: ['keep'], why: 'Đạt.'},
          {text: 'Nhạc nền lấy từ bài hát đang thịnh hành.', ok: ['remove'], why: 'Không có giấy phép.'},
        ], result: 'Bài đăng cần sửa: thay ảnh không lộ số điện thoại và không có bạn từ chối xuất hiện; đổi nhạc có giấy phép. Sửa xong gửi duyệt lại.'},
    },
    quiz: [
      q('Quy trình duyệt bài có mấy vai trò chính?', ['4: soạn, kiểm nội dung, kiểm pháp lý, duyệt cuối', '1', '10'], 0, 'Mỗi người kiểm một phần.'),
      q('Ảnh lộ số điện thoại cá nhân thì?', ['Che hoặc thay ảnh trước khi đăng', 'Đăng rồi gỡ sau', 'Không sao'], 0, 'Đăng rồi người khác đã chụp lại.'),
      q('Danh sách kiểm tra giúp gì?', ['Duyệt nhanh mà vẫn an toàn', 'Làm chậm việc', 'Không có tác dụng'], 0, 'Rõ ràng, không bỏ sót.'),
    ],
  },
  24: {
    minutes: '25–35 phút',
    steps: ['Biết deepfake về người thật là gì.', 'Hiểu đó có thể là bắt nạt và vi phạm pháp luật.', 'Không chia sẻ, kể cả “để mọi người biết là giả”.', 'Báo cáo và báo người có trách nhiệm.'],
    guided: {
      outcome: 'Biết xử lý đúng khi nhận được ảnh, video deepfake về bạn học hay thầy cô: không chia sẻ, báo cáo, bảo vệ người bị hại.',
      analogy: 'Chia sẻ deepfake “để mọi người biết là giả” giống truyền tay tờ giấy nói xấu bạn kèm dòng “cái này sai đấy”: tờ giấy vẫn đến tay thêm nhiều người.',
      walkthrough: [
        {title: 'Deepfake người thật', text: ['Một video ghép mặt cô giáo vào cảnh nhảy múa lan trong nhóm chat khối. Đó có thể là bắt nạt trên mạng, xúc phạm danh dự, và Luật Trí tuệ nhân tạo cấm dùng AI tạo nội dung giả để xúc phạm danh dự người khác.'], terms: {'Bắt nạt trên mạng': 'dùng mạng để chế giễu, làm nhục, đe dọa người khác'}},
        {title: '4 câu hỏi', text: ['Ai bị ảnh hưởng? Họ có đồng ý không? Hậu quả là gì? Em nên làm gì?']},
        {title: 'Hướng dẫn 5 bước', text: ['Khi nhận được nội dung giả về người thật.'], code: '1. Không chia sẻ, không bình luận chế giễu\n2. Chụp màn hình làm bằng chứng (không gửi đi)\n3. Báo cáo nội dung trên nền tảng\n4. Báo thầy cô, người có trách nhiệm\n5. Hỏi thăm, động viên người bị hại', tip: 'Chia sẻ lại “để mọi người biết đó là giả” vẫn làm nội dung lan rộng hơn.'},
      ],
      lab: {type: 'order', intro: 'Em nhận được video ghép mặt cô giáo trong nhóm chat. Xếp các bước xử lý đúng.', items: ['Không chia sẻ, không bình luận chế giễu', 'Chụp màn hình làm bằng chứng, không gửi đi', 'Báo cáo nội dung trên nền tảng', 'Báo thầy cô chủ nhiệm hoặc ban giám hiệu', 'Hỏi thăm, động viên người bị hại'], explain: 'Dừng lan truyền, giữ bằng chứng, báo người có trách nhiệm, quan tâm người bị hại.'},
    },
    quiz: [
      q('Nhận được deepfake về bạn học, em nên?', ['Không chia sẻ, báo cáo và báo thầy cô', 'Chia sẻ để mọi người biết là giả', 'Bình luận chế giễu'], 0, 'Dừng lan truyền.'),
      q('Chia sẻ deepfake kèm chú thích “cái này giả” thì?', ['Vẫn làm nội dung lan rộng', 'Ngăn được tin giả', 'Không sao'], 0, 'Không chia sẻ.'),
      q('Tạo video ghép mặt thầy cô để trêu có thể là?', ['Bắt nạt, xúc phạm danh dự, vi phạm luật', 'Trò đùa vô hại', 'Sáng tạo nghệ thuật'], 0, 'Luật cấm nội dung giả xúc phạm.'),
    ],
  },
  25: {
    minutes: '30–40 phút',
    steps: ['Chọn 3 con số chính có nguồn.', 'Giữ tỉ lệ hình đúng với số.', 'Không cắt trục để phóng đại.', 'Ghi nguồn và thời điểm số liệu.'],
    guided: {
      outcome: 'Biến bảng số liệu thành infographic 1 trang chính xác: đúng tỉ lệ, có nguồn, không phóng đại.',
      analogy: 'Infographic giống bản đồ: vẽ một thành phố to gấp 4 lần thực tế thì người đọc đi lạc, dù tên thành phố ghi đúng.',
      walkthrough: [
        {title: 'Infographic là gì?', text: ['Biến số liệu thành hình ảnh dễ hiểu: biểu tượng, biểu đồ, con số lớn.'], terms: {'Infographic': 'hình ảnh trình bày thông tin, số liệu cho dễ hiểu'}},
        {title: 'Tỉ lệ phải đúng', text: ['Số gấp đôi thì hình to gấp đôi về diện tích, không phải gấp đôi cả chiều cao lẫn chiều ngang (thành gấp 4 lần).'], code: 'Năm 2024: 100 kg rác nhựa   Năm 2026: 200 kg (gấp đôi)\n✗ Vẽ chai nhựa cao gấp đôi VÀ rộng gấp đôi → trông to gấp 4\n✓ Dùng 1 cột cao gấp đôi, hoặc 1 chai và 2 chai'},
        {title: 'Nguồn và thời điểm', text: ['Ghi “Nguồn: khảo sát của CLB Môi trường, tháng 10/2026”. Không cắt trục biểu đồ để chênh lệch trông lớn hơn.'], tip: 'Infographic sai tỉ lệ là thông tin sai dù số ghi đúng.'},
      ],
      lab: {type: 'sort', intro: 'Infographic nào chính xác, infographic nào gây hiểu sai?', groups: ['Chính xác', 'Gây hiểu sai'],
        items: [
          {text: 'Cột năm 2026 cao gấp đôi cột năm 2024 khi số gấp đôi.', group: 'Chính xác', why: 'Đúng tỉ lệ.'},
          {text: 'Hình chai nhựa to gấp 4 lần cho con số chỉ gấp đôi.', group: 'Gây hiểu sai', why: 'Phóng đại.'},
          {text: 'Ghi nguồn và tháng năm của số liệu.', group: 'Chính xác', why: 'Kiểm chứng được.'},
          {text: 'Trục biểu đồ bắt đầu từ 95 cho chênh lệch 96–98 trông rất lớn.', group: 'Gây hiểu sai', why: 'Cắt trục để phóng đại.'},
          {text: 'Không ghi nguồn số liệu.', group: 'Gây hiểu sai', why: 'Không kiểm chứng được.'},
        ]},
    },
    quiz: [
      q('Số liệu gấp đôi thì hình nên?', ['Lớn gấp đôi, không phải gấp 4', 'Lớn gấp 4 cho ấn tượng', 'Giữ nguyên'], 0, 'Đúng tỉ lệ.'),
      q('Cắt trục biểu đồ để chênh lệch trông lớn là?', ['Gây hiểu sai', 'Cách trình bày hay', 'Bắt buộc'], 0, 'Phóng đại.'),
      q('Infographic cần ghi gì về số liệu?', ['Nguồn và thời điểm', 'Tên người vẽ', 'Phông chữ'], 0, 'Kiểm chứng được.'),
    ],
  },
  26: {
    minutes: '25–35 phút',
    steps: ['PNG cho đồ họa có chữ.', 'JPG cho ảnh chụp.', 'PDF cho bản in.', 'MP4 cho video; chọn độ phân giải theo nơi dùng.'],
    guided: {
      outcome: 'Xuất thiết kế đúng định dạng và độ phân giải cho từng nơi dùng: đăng mạng, in, gửi tin nhắn.',
      analogy: 'Định dạng tệp giống hộp đựng đồ ăn: canh đựng tô, cơm đựng đĩa, bánh đựng hộp giấy. Đựng sai hộp là đổ, nát hoặc nguội.',
      walkthrough: [
        {title: 'Định dạng nào cho việc gì?', text: ['Mỗi định dạng hợp một việc.'], code: 'PNG  → đồ họa có chữ, logo, nền trong suốt\nJPG  → ảnh chụp, dung lượng nhỏ\nPDF  → bản in, gửi tài liệu giữ đúng bố cục\nMP4  → video (mã hóa H.264 phổ biến nhất)', terms: {'Độ phân giải': 'số điểm ảnh; càng cao càng nét, càng nặng'}},
        {title: 'Poster in bị vỡ', text: ['Xuất ảnh nhỏ để gửi tin nhắn, rồi dùng chính ảnh đó đi in: vỡ hình. In thì xuất PDF hoặc ảnh độ phân giải cao từ tệp gốc.']},
        {title: 'Không phóng to được chi tiết', text: ['Phóng to một ảnh nhỏ không tạo thêm chi tiết, chỉ làm mờ. Phải xuất lại từ tệp gốc.'], tip: 'Tăng kích thước một ảnh nhỏ không tạo thêm chi tiết; cần xuất lại từ tệp gốc ở độ phân giải cao.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi việc nên xuất tệp định dạng nào?', groups: ['PNG', 'JPG', 'PDF'],
        items: [
          {text: 'Logo CLB nền trong suốt.', group: 'PNG', why: 'Hỗ trợ nền trong suốt.'},
          {text: 'Ảnh chụp sự kiện đăng lên mạng.', group: 'JPG', why: 'Ảnh chụp, dung lượng nhỏ.'},
          {text: 'Poster A4 gửi đi in.', group: 'PDF', why: 'Giữ bố cục cho bản in.'},
          {text: 'Bài đăng có nhiều chữ cần nét.', group: 'PNG', why: 'Chữ sắc nét.'},
          {text: 'Tài liệu hướng dẫn nhiều trang gửi thầy cô.', group: 'PDF', why: 'Giữ đúng định dạng.'},
        ]},
    },
    quiz: [
      q('Logo cần nền trong suốt xuất định dạng gì?', ['PNG', 'JPG', 'MP4'], 0, 'PNG hỗ trợ trong suốt.'),
      q('Poster in bị vỡ hình vì?', ['Dùng ảnh độ phân giải thấp', 'Máy in mới', 'Giấy đẹp quá'], 0, 'Xuất lại từ tệp gốc.'),
      q('Phóng to ảnh nhỏ có thêm chi tiết không?', ['Không, chỉ mờ hơn', 'Có, nét hơn', 'Có nếu dùng AI'], 0, 'Cần tệp gốc.'),
    ],
  },
  27: {
    minutes: '25–35 phút',
    steps: ['Đặt tên tệp theo quy tắc.', 'Sắp xếp thư mục theo dự án.', 'Giữ tệp gốc riêng, tệp xuất bản riêng.', 'Viết tệp ĐỌC-TRƯỚC khi bàn giao.'],
    guided: {
      outcome: 'Đặt tên, sắp xếp và bàn giao tệp thiết kế để người khác (và chính em sau này) tìm được ngay.',
      analogy: 'Thư mục lộn xộn giống tủ quần áo không gấp: biết có áo đó mà sáng nào cũng lục mãi không thấy, đi học muộn.',
      walkthrough: [
        {title: 'Quy tắc đặt tên', text: ['Năm-Tháng_SựKiện_PhiênBản. Ví dụ: 2026-12_NgayHoiDocSach_poster_v2.'], code: '✗ final.png, final2.png, final-that-su.png\n✓ 2026-12_NgayHoiDocSach_poster_v1.png\n✓ 2026-12_NgayHoiDocSach_poster_v2.png'},
        {title: 'Thư mục theo dự án', text: ['Mỗi dự án một thư mục: Goc (tệp sửa được), XuatBan (tệp đã xuất), TaiNguyen (ảnh, phông, nhạc kèm giấy phép).'], terms: {'Tệp gốc': 'tệp còn sửa được, ví dụ tệp dự án của phần mềm thiết kế'}},
        {title: 'Bàn giao', text: ['Thành viên cũ ra trường, CLB không tìm được tệp gốc logo nên phải chụp màn hình. Bàn giao kèm tệp ĐỌC-TRƯỚC mô tả cấu trúc và bảng giấy phép.'], tip: 'Đặt tên “final”, “final2” không phải quản lý phiên bản; sau một tháng không ai biết bản nào đúng.'},
      ],
      lab: {type: 'sort', intro: 'Tên tệp nào đặt tốt, tên nào đặt chưa tốt?', groups: ['Đặt tốt', 'Chưa tốt'],
        items: [
          {text: '2026-12_NgayHoiDocSach_poster_v2.png', group: 'Đặt tốt', why: 'Có năm tháng, sự kiện, phiên bản.'},
          {text: 'final-that-su.png', group: 'Chưa tốt', why: 'Không biết là gì, bản nào.'},
          {text: 'IMG_4821.jpg', group: 'Chưa tốt', why: 'Tên mặc định, không có thông tin.'},
          {text: '2026-11_HoiTrai_video_v1.mp4', group: 'Đặt tốt', why: 'Rõ ràng.'},
          {text: 'poster moi nhat (2).png', group: 'Chưa tốt', why: 'Mơ hồ, có dấu cách và số lạ.'},
        ]},
    },
    quiz: [
      q('Tên tệp tốt nên có?', ['Năm tháng, sự kiện, phiên bản', '“final”', 'Tên mặc định của máy ảnh'], 0, 'Tìm nhanh, biết bản nào.'),
      q('Vì sao giữ tệp gốc riêng?', ['Để sau này còn sửa được', 'Cho nặng máy', 'Không cần'], 0, 'Tệp xuất bản không sửa được nhiều.'),
      q('Bàn giao dự án cần kèm?', ['Tệp ĐỌC-TRƯỚC và bảng giấy phép', 'Chỉ ảnh đã xuất', 'Không cần gì'], 0, 'Người sau hiểu được.'),
    ],
  },
  28: {
    minutes: '2–3 tuần',
    steps: ['Đặt mục tiêu đo được.', 'Làm 3 ấn phẩm, 1 video, lịch đăng.', 'Duyệt bài theo quy trình.', 'Đo kết quả, báo cáo 3 bài học.'],
    guided: {
      outcome: 'Hoàn thành chiến dịch truyền thông mini 2 tuần có mục tiêu đo được, đủ ấn phẩm, video và báo cáo kết quả.',
      analogy: 'Chiến dịch giống một trận bóng: có mục tiêu (ghi bàn), chiến thuật (kế hoạch), cả đội phối hợp (ấn phẩm, video), và tỉ số cuối trận (chỉ số) cho biết thắng hay thua.',
      walkthrough: [
        {title: 'Mục tiêu đo được', text: ['“Nói không với ly nhựa dùng một lần” ở căng tin: mục tiêu là số ly nhựa bán ra giảm 30% trong 2 tuần, chứ không phải “nhiều người biết”.'], terms: {'Chiến dịch truyền thông': 'nhiều hoạt động truyền thông cùng một mục tiêu trong thời gian nhất định'}},
        {title: 'Kế hoạch', text: ['Người xem, thông điệp, ấn phẩm, lịch đăng, quy trình duyệt.'], code: 'Tuần 1: poster căng tin + bài đăng + video 45 giây\nTuần 2: story nhắc nhở + bài cảm ơn có số liệu\nĐo: số ly nhựa căng tin bán mỗi ngày (trước, trong, sau)\nDuyệt: 4 vai trò, danh sách kiểm tra 10 mục'},
        {title: 'Báo cáo', text: ['Số liệu trước và sau, 3 bài học rút ra, điều sẽ làm khác lần sau.'], tip: 'Chiến dịch thành công không đo bằng số bài đăng mà bằng thay đổi hành vi, ví dụ số ly nhựa bán ra giảm.'},
      ],
      lab: {type: 'order', intro: 'Xếp các giai đoạn chiến dịch “Nói không với ly nhựa”.', items: ['Đếm số ly nhựa bán mỗi ngày trước chiến dịch', 'Đặt mục tiêu đo được và thông điệp chính', 'Làm 3 ấn phẩm và 1 video, duyệt theo quy trình', 'Đăng theo lịch trong 2 tuần', 'Đếm lại số ly nhựa sau chiến dịch', 'Viết báo cáo kết quả và 3 bài học'], explain: 'Đo trước, làm, đo sau, rút kinh nghiệm.'},
    },
    quiz: [
      q('Chiến dịch “Nói không ly nhựa” thành công khi?', ['Số ly nhựa bán ra giảm', 'Đăng được nhiều bài', 'Nhiều lượt thích'], 0, 'Đo thay đổi hành vi.'),
      q('Vì sao phải đếm số ly nhựa trước chiến dịch?', ['Có mốc để so sánh', 'Cho đủ thủ tục', 'Không cần'], 0, 'So trước và sau.'),
      q('Mục tiêu tốt cho chiến dịch là?', ['Đo được, có thời hạn', '“Mọi người biết”', 'Không cần mục tiêu'], 0, 'Cụ thể mới đánh giá được.'),
    ],
  },
};
