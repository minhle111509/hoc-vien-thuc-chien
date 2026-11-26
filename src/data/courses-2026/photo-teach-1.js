// Guided lessons 1–14 for “Nhiếp ảnh & Studio”. Beginner format, phone-first (ages 10+).
// Camera words (f/, ISO, shutter) are explained for phones in “Pro/Chuyên nghiệp” mode or any camera.

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const PHOTO_TEACH_1 = {
  1: {
    minutes: '25–35 phút',
    steps: ['Biết đèn chính và đèn phụ.', 'Đặt đèn chếch 45°.', 'Dùng giấy trắng hắt sáng.', 'So sánh bóng cứng và bóng mềm.'],
    guided: {
      outcome: 'Dựng góc chụp mini trên bàn học với một đèn chính và một tờ giấy hắt sáng, biết làm bóng cứng hay mềm.',
      analogy: 'Ánh sáng giống nước tưới cây: vòi nhỏ xịt thẳng thì một chỗ ướt đẫm, chỗ khác khô (bóng gắt); vòi sen rộng thì tưới đều, mềm mại (bóng mềm).',
      walkthrough: [
        {title: 'Đèn chính và đèn phụ', text: ['Đèn chính (key) tạo khối cho vật. Đèn phụ (fill) làm vùng tối đỡ đen. Ở nhà, đèn phụ có thể chỉ là một tờ giấy trắng hắt sáng lại.'], terms: {'Đèn chính (key light)': 'nguồn sáng mạnh nhất, tạo hình khối', 'Hắt sáng (reflector)': 'mặt sáng màu dội ánh sáng vào vùng tối'}},
        {title: 'Góc chụp mini trên bàn', text: ['Không cần studio đắt tiền.'], code: '        đèn bàn (chếch 45°, cao hơn cốc)\n              ↘\n   [giấy trắng cong làm nền]\n              ☕ cốc\n   tờ giấy trắng ↗ hắt sáng bên phải\n\n          📱 điện thoại'},
        {title: 'Bóng cứng, bóng mềm', text: ['Nguồn sáng càng lớn so với vật thì bóng càng mềm. Đưa đèn lại gần hoặc che đèn bằng giấy nến để làm mềm. Đèn ở xa cho bóng sắc cạnh.'], tip: 'Nhiều đèn hơn chưa chắc đẹp hơn; mỗi đèn phải có việc rõ, nếu không sẽ có nhiều bóng chồng chéo.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi cách làm cho bóng cứng hơn hay mềm hơn?', groups: ['Bóng mềm hơn', 'Bóng cứng hơn'],
        items: [
          {text: 'Che đèn bằng một tờ giấy nến mỏng.', group: 'Bóng mềm hơn', why: 'Nguồn sáng to ra.'},
          {text: 'Đưa đèn ra xa gấp đôi.', group: 'Bóng cứng hơn', why: 'Nguồn sáng nhỏ đi so với vật.'},
          {text: 'Chụp cạnh cửa sổ có rèm trắng.', group: 'Bóng mềm hơn', why: 'Cửa sổ là nguồn sáng lớn.'},
          {text: 'Chụp dưới nắng trưa gắt.', group: 'Bóng cứng hơn', why: 'Mặt trời là điểm sáng nhỏ.'},
          {text: 'Đưa đèn lại gần vật.', group: 'Bóng mềm hơn', why: 'Nguồn sáng lớn hơn so với vật.'},
        ]},
    },
    quiz: [
      q('Đèn chính dùng để?', ['Tạo hình khối cho vật', 'Làm nền đen', 'Tắt bóng hoàn toàn'], 0, 'Nguồn sáng mạnh nhất.'),
      q('Muốn bóng mềm hơn nên?', ['Làm nguồn sáng to hơn, gần hơn', 'Đưa đèn ra xa', 'Dùng đèn pin nhỏ'], 0, 'Như vòi sen rộng.'),
      q('Không có đèn phụ thì có thể dùng?', ['Tờ giấy trắng hắt sáng', 'Giấy đen', 'Không cần gì'], 0, 'Hắt sáng vào vùng tối.'),
    ],
  },
  2: {
    minutes: '25–35 phút',
    steps: ['Biết khẩu độ và số f.', 'Biết độ sâu trường ảnh.', 'Tạo nền mờ bằng khoảng cách.', 'Biết chế độ chân dung là phần mềm.'],
    guided: {
      outcome: 'Hiểu khẩu độ và độ sâu trường ảnh, làm nền mờ bằng khoảng cách và chế độ chân dung, biết lỗi xóa phông của điện thoại.',
      analogy: 'Khẩu độ giống con ngươi mắt mèo: tối thì mở to, sáng thì khép nhỏ. Mở to thì chỉ một vùng mỏng rõ nét, giống khi em nhìn sát ngón tay, phía sau mờ hẳn.',
      walkthrough: [
        {title: 'Số f', text: ['Số f nhỏ (f/1.8) là mở lớn: vùng nét mỏng, nền mờ. Số f lớn (f/11) là khép nhỏ: từ trước ra sau đều nét.'], terms: {'Khẩu độ': 'độ mở của ống kính, ghi là f/số', 'Độ sâu trường ảnh': 'khoảng từ gần đến xa trông rõ nét'}},
        {title: 'Ba cách làm nền mờ', text: ['Điện thoại thường có khẩu độ cố định, nên dùng khoảng cách.'], code: '1. Chủ thể đứng xa nền (nền cách 4 m mờ hơn 1 m)\n2. Điện thoại lại gần chủ thể hoặc dùng ống tele 2x–3x\n3. Chế độ Chân dung (Portrait): phần mềm làm mờ nền'},
        {title: 'Chế độ chân dung có thể sai', text: ['Phần mềm đoán đâu là người, đâu là nền, nên hay cắt nhầm viền tóc, gọng kính, quai cốc. Phóng to kiểm tra viền.'], tip: 'Điện thoại “xóa phông” bằng phần mềm, nên viền tóc, gọng kính dễ bị làm mờ nhầm.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào giúp nền mờ hơn khi chụp ảnh hồ sơ CLB?', groups: ['Nền mờ hơn', 'Nền rõ hơn'],
        items: [
          {text: 'Cho bạn đứng cách bức tường 4 m thay vì 1 m.', group: 'Nền mờ hơn', why: 'Nền xa hơn.'},
          {text: 'Khép khẩu độ xuống f/11.', group: 'Nền rõ hơn', why: 'Vùng nét sâu.'},
          {text: 'Bật chế độ Chân dung.', group: 'Nền mờ hơn', why: 'Phần mềm làm mờ.'},
          {text: 'Đứng thật xa chụp góc rộng 0,5x.', group: 'Nền rõ hơn', why: 'Góc rộng, mọi thứ nét.'},
          {text: 'Mở khẩu độ f/1.8 trên máy ảnh.', group: 'Nền mờ hơn', why: 'Vùng nét mỏng.'},
        ]},
    },
    quiz: [
      q('Số f nhỏ (f/1.8) cho?', ['Nền mờ, vùng nét mỏng', 'Mọi thứ đều nét', 'Ảnh đen trắng'], 0, 'Mở lớn.'),
      q('Điện thoại làm nền mờ dễ nhất bằng?', ['Cho chủ thể đứng xa nền', 'Đứng xa chủ thể', 'Bật đèn flash'], 0, 'Khoảng cách.'),
      q('Chế độ chân dung hay lỗi ở đâu?', ['Viền tóc, gọng kính', 'Màu áo', 'Ánh sáng'], 0, 'Phần mềm đoán viền.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Biết tốc độ màn trập.', 'Chụp nhanh để đóng băng chuyển động.', 'Chụp chậm để tạo vệt.', 'Giữ máy chắc tay.'],
    guided: {
      outcome: 'Chọn tốc độ màn trập để đóng băng bạn đang nhảy hoặc tạo vệt mờ chuyển động có chủ đích, và chống rung tay.',
      analogy: 'Màn trập giống chớp mắt: chớp thật nhanh thì thấy quả bóng đứng yên giữa không trung; mở mắt lâu thì quả bóng thành một vệt.',
      walkthrough: [
        {title: 'Tốc độ màn trập', text: ['Thời gian cảm biến nhận sáng: 1/1000 giây rất nhanh, 1/30 giây chậm, 1 giây rất chậm.'], terms: {'Tốc độ màn trập': 'thời gian máy “mở mắt” nhận ánh sáng', 'Rung tay': 'ảnh mờ do tay rung khi chụp chậm'}},
        {title: 'Chọn tốc độ', text: ['Chọn tốc độ theo việc em muốn chụp.'], code: 'Bạn nhảy cao, bóng bay  → 1/1000 s (đóng băng)\nNgười đi bộ              → 1/250 s\nCầm tay, đủ sáng         → từ 1/60 s trở lên\nVệt đèn xe, dòng nước mượt → 1–2 s, BẮT BUỘC kê máy'},
        {title: 'Điện thoại', text: ['Chế độ Chuyên nghiệp (Pro) cho chỉnh tốc độ. Chế độ chụp liên tục (giữ nút) giúp bắt khoảnh khắc nhảy.'], tip: 'Ảnh mờ không phải lúc nào cũng hỏng; vệt chuyển động có chủ đích làm ảnh sinh động.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi cảnh nên chụp nhanh hay chậm?', groups: ['Tốc độ nhanh (đóng băng)', 'Tốc độ chậm (tạo vệt, cần kê máy)'],
        items: [
          {text: 'Bạn đang bật nhảy trong giờ thể dục.', group: 'Tốc độ nhanh (đóng băng)', why: 'Bắt khoảnh khắc.'},
          {text: 'Vệt đèn xe trên đường buổi tối.', group: 'Tốc độ chậm (tạo vệt, cần kê máy)', why: 'Tạo vệt sáng.'},
          {text: 'Giọt nước rơi từ vòi.', group: 'Tốc độ nhanh (đóng băng)', why: 'Rất nhanh.'},
          {text: 'Thác nước mượt như lụa.', group: 'Tốc độ chậm (tạo vệt, cần kê máy)', why: 'Nước thành vệt.'},
          {text: 'Cầu thủ sút bóng.', group: 'Tốc độ nhanh (đóng băng)', why: 'Chuyển động nhanh.'},
        ]},
    },
    quiz: [
      q('Muốn chụp bạn đang nhảy rõ nét, dùng tốc độ?', ['Nhanh, khoảng 1/1000 s', 'Chậm 1 giây', 'Không quan trọng'], 0, 'Chớp mắt nhanh.'),
      q('Chụp chậm 1–2 giây cần?', ['Kê máy chắc chắn', 'Cầm một tay', 'Bật flash'], 0, 'Tránh rung tay.'),
      q('Ảnh có vệt mờ có luôn là hỏng?', ['Không, có thể có chủ đích', 'Luôn hỏng', 'Chỉ khi đen trắng'], 0, 'Tạo cảm giác chuyển động.'),
    ],
  },
  4: {
    minutes: '20–30 phút',
    steps: ['Biết ISO.', 'Biết nhiễu hạt.', 'Thêm ánh sáng trước khi tăng ISO.', 'Biết chế độ ban đêm.'],
    guided: {
      outcome: 'Hiểu ISO và nhiễu ảnh, ưu tiên thêm ánh sáng thật trước khi tăng ISO, và dùng chế độ ban đêm đúng cách.',
      analogy: 'Tăng ISO giống vặn to loa khi nhạc quá nhỏ: nghe rõ hơn, nhưng tiếng rè cũng to theo. Tốt hơn là đứng gần loa (thêm ánh sáng).',
      walkthrough: [
        {title: 'ISO là gì?', text: ['ISO là độ nhạy sáng. ISO 100 sạch, ISO 3200 sáng hơn nhưng nhiều hạt nhiễu, mất chi tiết.'], terms: {'ISO': 'mức khuếch đại ánh sáng của cảm biến', 'Nhiễu (noise)': 'hạt lấm tấm, màu lạ trong ảnh tối'}},
        {title: 'Ba cách làm sáng ảnh', text: ['Thử lần lượt theo thứ tự dưới đây.'], code: '1. Thêm ánh sáng thật: ra gần cửa sổ, bật đèn\n2. Chụp chậm hơn (kê máy)\n3. Mới tăng ISO\nĐiện thoại: chế độ Ban đêm chụp nhiều ảnh rồi ghép,\n            cần đứng yên 1–3 giây'},
        {title: 'Đừng làm mịn quá tay', text: ['Ứng dụng khử nhiễu mạnh làm da như sáp, mất chi tiết tóc, vải.'], tip: 'Ảnh tối rồi kéo sáng bằng ứng dụng sẽ còn nhiều nhiễu hơn chụp đủ sáng từ đầu.'},
      ],
      lab: {type: 'order', intro: 'Lớp học hơi tối, em muốn chụp ảnh nhóm rõ đẹp. Xếp các cách theo thứ tự nên thử.', items: ['Mở rèm, bật thêm đèn trong lớp', 'Cho nhóm đứng gần cửa sổ', 'Kê điện thoại lên bàn để chụp chậm hơn', 'Mới tăng ISO nếu vẫn còn tối'], explain: 'Ánh sáng thật trước, ISO sau cùng.'},
    },
    quiz: [
      q('Tăng ISO cao thì?', ['Ảnh sáng hơn nhưng nhiều nhiễu', 'Ảnh nét hơn', 'Không đổi gì'], 0, 'Vặn to loa, rè cũng to.'),
      q('Ảnh tối nên thử gì trước?', ['Thêm ánh sáng thật', 'Tăng ISO tối đa', 'Kéo sáng bằng ứng dụng'], 0, 'Đứng gần loa.'),
      q('Chế độ ban đêm của điện thoại cần?', ['Đứng yên 1–3 giây', 'Lắc máy', 'Bật flash'], 0, 'Ghép nhiều ảnh.'),
    ],
  },
  5: {
    minutes: '20–30 phút',
    steps: ['Biết nhiệt độ màu.', 'Nhận ra ảnh ám vàng, ám xanh.', 'Chỉnh cân bằng trắng.', 'Không trộn nhiều loại đèn.'],
    guided: {
      outcome: 'Nhận ra ảnh bị ám màu và chỉnh cân bằng trắng để màu sản phẩm đúng như thật.',
      analogy: 'Cân bằng trắng giống đeo kính râm màu: đeo kính vàng thì nhìn cái gì cũng vàng. Chỉnh cân bằng trắng là tháo kính ra để thấy màu thật.',
      walkthrough: [
        {title: 'Ánh sáng có màu', text: ['Đèn sợi đốt vàng ấm, bóng râm buổi trưa xanh lạnh, đèn tuýp có thể ám xanh lá.'], terms: {'Cân bằng trắng (WB)': 'chỉnh để vật màu trắng trông trắng thật', 'Kelvin (K)': 'đơn vị đo nhiệt độ màu của ánh sáng'}},
        {title: 'Chỉnh thế nào?', text: ['Đặt tờ giấy trắng vào khung để kiểm tra.'], code: 'Ảnh ám vàng (đèn sợi đốt ~3000K) → kéo WB về lạnh hơn\nẢnh ám xanh (bóng râm ~7000K)    → kéo WB về ấm hơn\nĐiện thoại: chế độ Pro → WB, hoặc ứng dụng chỉnh ảnh\n            → Nhiệt độ màu / dùng ống hút chạm vào giấy trắng'},
        {title: 'Không trộn đèn', text: ['Cửa sổ (xanh) và đèn bàn vàng cùng lúc làm một bên ám xanh, một bên ám vàng. Tắt bớt một nguồn.'], tip: 'Ảnh sản phẩm sai màu khiến khách nhận hàng thấy khác ảnh; màu đúng quan trọng hơn màu “đẹp”.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi ảnh nên chỉnh cân bằng trắng về phía nào?', groups: ['Kéo về lạnh hơn (bớt vàng)', 'Kéo về ấm hơn (bớt xanh)'],
        items: [
          {text: 'Áo trắng chụp dưới đèn sợi đốt trông vàng cam.', group: 'Kéo về lạnh hơn (bớt vàng)', why: 'Ám vàng.'},
          {text: 'Ảnh chụp trong bóng râm, da trông tái xanh.', group: 'Kéo về ấm hơn (bớt xanh)', why: 'Ám xanh.'},
          {text: 'Ảnh bánh chụp dưới đèn ngủ vàng.', group: 'Kéo về lạnh hơn (bớt vàng)', why: 'Ám vàng.'},
          {text: 'Ảnh tuyết, giấy trắng hơi xanh lam.', group: 'Kéo về ấm hơn (bớt xanh)', why: 'Ám xanh.'},
          {text: 'Ảnh lớp học dưới đèn vàng buổi tối.', group: 'Kéo về lạnh hơn (bớt vàng)', why: 'Ám vàng.'},
        ]},
    },
    quiz: [
      q('Cân bằng trắng dùng để?', ['Làm màu trắng trông trắng thật', 'Làm ảnh sáng hơn', 'Xóa phông'], 0, 'Tháo kính râm màu.'),
      q('Ảnh dưới đèn sợi đốt thường ám?', ['Vàng', 'Xanh', 'Tím'], 0, 'Đèn ấm.'),
      q('Vì sao không nên trộn đèn cửa sổ và đèn vàng?', ['Ảnh ám hai màu khác nhau', 'Tốn điện', 'Không sao'], 0, 'Một nguồn sáng một màu.'),
    ],
  },
  6: {
    minutes: '20–30 phút',
    steps: ['Bật lưới trên điện thoại.', 'Đặt chủ thể ở điểm giao.', 'Để khoảng trống phía nhìn.', 'Giữ đường chân trời thẳng.'],
    guided: {
      outcome: 'Bố cục ảnh bằng quy tắc một phần ba với lưới điện thoại, biết khi nào nên phá quy tắc.',
      analogy: 'Quy tắc một phần ba giống xếp bàn ghế trong phòng: đặt hết vào giữa phòng thì chật và cứng; xếp lệch về một bên thì phòng có chỗ thở.',
      walkthrough: [
        {title: 'Bật lưới', text: ['Cài đặt Camera → Lưới (Grid). Màn hình chia 9 ô bằng 2 đường dọc, 2 đường ngang.'], terms: {'Quy tắc một phần ba': 'đặt chủ thể trên đường hoặc điểm giao của lưới 3×3', 'Khoảng thở': 'khoảng trống phía chủ thể đang nhìn hoặc đi tới'}},
        {title: 'Đặt chủ thể', text: ['Mắt người ở đường ngang trên; người nhìn sang phải thì đặt ở cột trái.'], code: '┌───────┬───────┬───────┐\n│       │       │       │\n├───────●───────┼───────┤  ● mắt người ở điểm giao\n│   🧒→ │       │       │  → nhìn về phía còn trống\n├───────┼───────┼───────┤\n│       │       │       │  chân trời ở đường ngang dưới\n└───────┴───────┴───────┘'},
        {title: 'Khi nào phá quy tắc', text: ['Vật đối xứng (cổng trường, gương mặt nhìn thẳng) đặt chính giữa lại mạnh.'], tip: 'Quy tắc là điểm khởi đầu; biết vì sao phá thì ảnh mới có chủ đích.'},
      ],
      lab: {type: 'sort', intro: 'Bố cục nào hợp lý?', groups: ['Hợp lý', 'Nên sửa'],
        items: [
          {text: 'Bạn nhìn sang phải, đứng ở cột trái, phía phải còn trống.', group: 'Hợp lý', why: 'Có khoảng thở.'},
          {text: 'Bạn nhìn sang phải nhưng mặt sát mép phải khung.', group: 'Nên sửa', why: 'Không có khoảng thở.'},
          {text: 'Cổng trường đối xứng đặt chính giữa.', group: 'Hợp lý', why: 'Đối xứng mạnh.'},
          {text: 'Đường chân trời nghiêng, cắt ngang giữa khung.', group: 'Nên sửa', why: 'Nghiêng, chia đôi ảnh.'},
          {text: 'Chân trời ở đường ngang dưới, trời chiếm 2/3.', group: 'Hợp lý', why: 'Nhấn bầu trời.'},
        ]},
    },
    quiz: [
      q('Quy tắc một phần ba đặt chủ thể ở?', ['Đường hoặc điểm giao của lưới 3×3', 'Luôn chính giữa', 'Sát mép'], 0, 'Lưới 9 ô.'),
      q('Người nhìn sang phải nên chừa khoảng trống ở?', ['Bên phải', 'Bên trái', 'Không cần'], 0, 'Khoảng thở.'),
      q('Khi nào đặt chính giữa vẫn đẹp?', ['Vật đối xứng', 'Không bao giờ', 'Khi trời mưa'], 0, 'Phá quy tắc có chủ đích.'),
    ],
  },
  7: {
    minutes: '40–60 phút',
    steps: ['Chụp 3 góc: thẳng, 45°, từ trên.', 'Chọn góc hợp với vật.', 'Kiểm tra sáng, màu, bố cục.', 'Nộp bộ ảnh và giải thích.'],
    guided: {
      outcome: 'Chụp một sản phẩm ở 3 góc chuẩn, chọn góc hợp với từng loại vật, và áp dụng ánh sáng, màu, bố cục đã học.',
      analogy: 'Góc chụp sản phẩm giống cách giới thiệu bạn mới: chụp thẳng như ảnh thẻ cho thấy rõ mặt; góc 45° như ảnh chân dung tự nhiên; chụp từ trên như nhìn cả bàn học.',
      walkthrough: [
        {title: 'Ba góc chuẩn', text: ['Mỗi góc hợp với một loại vật.'], code: 'Thẳng (0°)       → chai, hộp có nhãn, sách đứng\nChéo 45°         → cốc, giày, đồ chơi (thấy cả mặt và đỉnh)\nTừ trên (90°)    → đĩa thức ăn, bộ dụng cụ bày phẳng', terms: {'Flat lay': 'chụp từ trên xuống, đồ vật bày phẳng'}},
        {title: 'Kiểm tra trước khi nộp', text: ['Đủ sáng, màu đúng, vật nằm trong lưới hợp lý, nền gọn, không có ngón tay hay dây điện lọt vào.']},
        {title: 'Giải thích lựa chọn', text: ['Mỗi ảnh ghi một câu: vì sao chọn góc này, đèn đặt ở đâu.'], tip: 'Một góc chụp không hợp mọi vật; đĩa cơm chụp thẳng ngang thì không thấy món gì.'},
      ],
      lab: {type: 'sort', intro: 'Vật nào nên chụp góc nào?', groups: ['Thẳng (0°)', 'Chéo 45°', 'Từ trên (90°)'],
        items: [
          {text: 'Chai nước có nhãn tên to.', group: 'Thẳng (0°)', why: 'Thấy rõ nhãn.'},
          {text: 'Đôi giày thể thao.', group: 'Chéo 45°', why: 'Thấy hình dáng.'},
          {text: 'Đĩa bánh cuốn.', group: 'Từ trên (90°)', why: 'Thấy cả đĩa.'},
          {text: 'Bộ bút màu bày thẳng hàng.', group: 'Từ trên (90°)', why: 'Bày phẳng.'},
          {text: 'Chiếc cốc gốm.', group: 'Chéo 45°', why: 'Thấy miệng và thân cốc.'},
        ]},
    },
    quiz: [
      q('Đĩa thức ăn thường chụp góc nào?', ['Từ trên xuống', 'Thẳng ngang', 'Từ dưới lên'], 0, 'Thấy cả đĩa.'),
      q('Chai có nhãn chụp góc nào để đọc nhãn?', ['Thẳng', 'Từ trên', 'Từ phía sau'], 0, 'Như ảnh thẻ.'),
      q('Trước khi nộp ảnh cần kiểm tra?', ['Sáng, màu, bố cục, vật thừa', 'Chỉ tên tệp', 'Không cần'], 0, 'Kiểm tra đủ.'),
    ],
  },
  8: {
    minutes: '20–30 phút',
    steps: ['Chọn nền không tranh chú ý.', 'Dùng giấy cong làm nền liền.', 'Chọn màu nền hợp sản phẩm.', 'Dọn sạch nền.'],
    guided: {
      outcome: 'Chọn và dựng phông nền gọn, hợp màu sản phẩm, không làm khách nhìn nhầm chỗ.',
      analogy: 'Phông nền giống sân khấu: sân khấu gọn thì khán giả nhìn ca sĩ; sân khấu đầy đồ lộn xộn thì khán giả nhìn lung tung.',
      walkthrough: [
        {title: 'Nền liền không mép', text: ['Uốn cong một tờ giấy A3 trắng từ bàn lên tường, không có nếp gấp ngang: nền trông liền mạch.'], terms: {'Nền liền (sweep)': 'nền uốn cong không thấy góc giữa bàn và tường'}},
        {title: 'Chọn màu nền', text: ['Nền phải tách sản phẩm ra.'], code: 'Sản phẩm sáng (cốc trắng)  → nền xám nhạt hoặc màu nhẹ\nSản phẩm tối (tai nghe đen) → nền trắng, sáng\nĐồ thủ công, gỗ             → nền vải lanh, gỗ mộc\nTránh: nền cùng màu vật, nền hoa văn rối'},
        {title: 'Dọn nền', text: ['Lau bụi, bỏ dây điện, vỏ bánh, ngón tay khỏi khung. Phóng to kiểm tra góc ảnh.'], tip: 'Nền đẹp mà rối mắt vẫn là nền xấu: phông phải làm sản phẩm nổi lên, không tranh chú ý.'},
      ],
      lab: {type: 'sort', intro: 'Phông nền nào hợp?', groups: ['Hợp', 'Không hợp'],
        items: [
          {text: 'Tai nghe đen trên giấy trắng uốn cong.', group: 'Hợp', why: 'Tương phản, gọn.'},
          {text: 'Cốc trắng trên nền khăn trắng có nếp nhăn.', group: 'Không hợp', why: 'Lẫn màu, rối.'},
          {text: 'Vòng tay gỗ trên vải lanh mộc.', group: 'Hợp', why: 'Hợp chất liệu.'},
          {text: 'Bánh trên bàn còn vỏ kẹo và dây sạc.', group: 'Không hợp', why: 'Vật thừa.'},
          {text: 'Hộp quà đỏ trên nền xám nhạt.', group: 'Hợp', why: 'Nổi bật.'},
        ]},
    },
    quiz: [
      q('Phông nền tốt cần?', ['Làm sản phẩm nổi lên', 'Thật nhiều hoa văn', 'Cùng màu sản phẩm'], 0, 'Sân khấu gọn.'),
      q('Nền liền không mép làm bằng?', ['Giấy uốn cong từ bàn lên tường', 'Giấy gấp góc vuông', 'Không làm được'], 0, 'Sweep.'),
      q('Sản phẩm màu đen nên dùng nền?', ['Sáng', 'Đen', 'Hoa văn rối'], 0, 'Tách khỏi nền.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Biết vòng màu cơ bản.', 'Chọn màu tương phản hoặc tương đồng.', 'Thêm chất liệu tạo cảm giác.', 'Giữ màu chính 1–3 màu.'],
    guided: {
      outcome: 'Phối màu và chất liệu đạo cụ quanh sản phẩm để ảnh hài hòa, đúng cảm xúc, không rối.',
      analogy: 'Phối màu giống chọn quần áo đi chơi: áo xanh với quần trắng dễ nhìn; mặc 7 màu cùng lúc thì ai cũng nhìn bộ đồ chứ không nhìn mặt em.',
      walkthrough: [
        {title: 'Tương phản và tương đồng', text: ['Màu đối nhau trên vòng màu (xanh dương – cam) làm vật nổi bật. Màu cạnh nhau (vàng – cam) cho cảm giác êm dịu.'], terms: {'Màu tương phản': 'màu đối diện trên vòng màu', 'Màu tương đồng': 'màu nằm cạnh nhau trên vòng màu', 'Đạo cụ': 'đồ vật đặt kèm để kể chuyện cho sản phẩm'}},
        {title: 'Chất liệu kể chuyện', text: ['Cùng một hũ mật ong, ba cách kể chuyện.'], code: 'Vải lanh + thìa gỗ + hoa khô → mộc, tự nhiên\nĐá cẩm thạch + kim loại       → sang trọng\nGiấy kraft + dây cói           → thủ công, quà tặng\nQuy tắc: tối đa 1–3 màu chính, đạo cụ không lớn hơn sản phẩm'},
        {title: 'Đạo cụ phải phục vụ sản phẩm', text: ['Đạo cụ đẹp hơn sản phẩm là đạo cụ sai.'], tip: 'Càng nhiều đạo cụ càng không đẹp hơn; khách phải nhận ra ngay đâu là thứ đang bán.'},
      ],
      lab: {type: 'sort', intro: 'Cách phối nào giúp ảnh hũ mật ong hài hòa?', groups: ['Hài hòa', 'Rối hoặc lạc đề'],
        items: [
          {text: 'Vải lanh màu kem, thìa gỗ, vài bông hoa khô.', group: 'Hài hòa', why: 'Cùng tông mộc.'},
          {text: 'Nền nhiều màu cầu vồng và 10 món đạo cụ.', group: 'Rối hoặc lạc đề', why: 'Quá nhiều.'},
          {text: 'Nền xanh dương nhạt làm mật ong vàng nổi lên.', group: 'Hài hòa', why: 'Tương phản.'},
          {text: 'Bình hoa to hơn và sặc sỡ hơn hũ mật.', group: 'Rối hoặc lạc đề', why: 'Đạo cụ lấn át.'},
          {text: 'Giấy kraft và dây cói cho bộ quà Tết.', group: 'Hài hòa', why: 'Đúng cảm xúc.'},
        ]},
    },
    quiz: [
      q('Màu tương phản làm vật?', ['Nổi bật', 'Chìm vào nền', 'Mờ đi'], 0, 'Đối nhau trên vòng màu.'),
      q('Ảnh sản phẩm nên có khoảng bao nhiêu màu chính?', ['1–3 màu', '7 màu trở lên', 'Không có màu'], 0, 'Không rối.'),
      q('Đạo cụ nổi hơn sản phẩm là?', ['Sai, lấn át sản phẩm', 'Tốt', 'Bắt buộc'], 0, 'Đạo cụ phục vụ sản phẩm.'),
    ],
  },
  10: {
    minutes: '30–40 phút',
    steps: ['Đèn chính chếch 45°.', 'Đèn phụ phía đối diện, yếu hơn.', 'Đèn viền phía sau tách nền.', 'Bật từng đèn một để kiểm tra.'],
    guided: {
      outcome: 'Dựng sơ đồ ánh sáng ba điểm (chính, phụ, viền) cho chân dung hoặc sản phẩm, bật từng đèn để biết đèn nào làm gì.',
      analogy: 'Ba đèn giống ba bạn trong đội kịch: bạn chính nói to nhất, bạn phụ nói đỡ lời, bạn đứng sau hắt ánh đèn viền. Cả ba cùng nói to thì loạn sân khấu.',
      walkthrough: [
        {title: 'Sơ đồ ba điểm', text: ['Sơ đồ nhìn từ trên trần nhà xuống.'], code: '            [ĐÈN VIỀN] (sau, chếch, chiếu vào viền tóc/vai)\n                 ↘\n                 🧒 chủ thể\n   [ĐÈN CHÍNH] ↗      ↖ [ĐÈN PHỤ / giấy hắt]\n   45°, mạnh nhất        đối diện, yếu bằng nửa\n                 📱', terms: {'Đèn viền (rim light)': 'đèn phía sau tạo đường sáng quanh viền chủ thể', 'Tỉ lệ sáng': 'độ chênh giữa đèn chính và đèn phụ'}},
        {title: 'Bật từng đèn', text: ['Chỉ đèn chính → thêm đèn phụ → thêm đèn viền. Chụp một ảnh sau mỗi bước để thấy vai trò từng đèn.']},
        {title: 'Đèn ở nhà', text: ['Đèn chính: cửa sổ hoặc đèn bàn. Đèn phụ: giấy trắng. Đèn viền: đèn pin điện thoại của bạn đặt phía sau, không chĩa vào ống kính.'], tip: 'Đèn phụ mạnh bằng đèn chính làm mặt phẳng lì, mất khối; đèn phụ nên yếu hơn.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước dựng ánh sáng ba điểm.', items: ['Đặt đèn chính chếch 45°, cao hơn mặt', 'Chụp thử chỉ với đèn chính', 'Thêm đèn phụ hoặc giấy hắt ở phía đối diện', 'Thêm đèn viền phía sau để tách nền', 'Chụp lại, so sánh ảnh từng bước'], explain: 'Từng đèn một, kiểm tra sau mỗi bước.'},
    },
    quiz: [
      q('Đèn viền đặt ở đâu?', ['Phía sau chủ thể', 'Ngay trước ống kính', 'Dưới chân'], 0, 'Tách khỏi nền.'),
      q('Đèn phụ nên?', ['Yếu hơn đèn chính', 'Mạnh hơn đèn chính', 'Bằng đèn chính'], 0, 'Giữ khối.'),
      q('Vì sao bật từng đèn một?', ['Biết mỗi đèn làm gì', 'Cho nhanh', 'Không cần'], 0, 'Kiểm tra vai trò.'),
    ],
  },
  11: {
    minutes: '30–40 phút',
    steps: ['Biết vật bóng phản chiếu môi trường.', 'Dùng nguồn sáng lớn, mềm.', 'Thêm bìa đen tạo viền.', 'Kiểm tra bóng em trong ảnh.'],
    guided: {
      outcome: 'Chụp vật phản quang (chai thủy tinh, đồ kim loại, màn hình) không lóa chói, không phản chiếu em và điện thoại.',
      analogy: 'Chụp vật bóng loáng giống chụp một chiếc gương: em không chụp cái gương, em chụp những gì gương phản chiếu. Muốn gương đẹp thì phải sắp xếp thứ nó soi thấy.',
      walkthrough: [
        {title: 'Vật bóng soi mọi thứ', text: ['Chai thủy tinh soi thấy đèn, cửa sổ, cả em và điện thoại.'], terms: {'Vật phản quang': 'vật có bề mặt bóng phản chiếu như gương', 'Lóa (glare)': 'vệt sáng chói làm mất chi tiết'}},
        {title: 'Cách làm', text: ['Nguồn sáng lớn, mềm, và bìa đen tạo viền.'], code: 'Chai thủy tinh:\n  sau chai: giấy nến trắng + đèn phía sau → chai trong veo\n  hai bên: 2 bìa đen dựng đứng → viền chai đen sắc nét\nĐồ kim loại: lều tản sáng (hộp giấy trắng khoét lỗ)\nMàn hình: tắt đèn trần, nghiêng nhẹ để tránh vệt đèn'},
        {title: 'Phản chiếu em', text: ['Đứng lệch sang một bên, dùng tele 2x từ xa hơn, mặc áo tối, phóng to kiểm tra.'], tip: 'Tăng thêm đèn không làm hết lóa; phải đổi vị trí và kích thước nguồn sáng.'},
      ],
      lab: {type: 'sort', intro: 'Cách nào giúp ảnh chai nước hoa thủy tinh đẹp hơn?', groups: ['Giúp ích', 'Làm tệ hơn'],
        items: [
          {text: 'Đặt giấy nến trắng và đèn phía sau chai.', group: 'Giúp ích', why: 'Chai trong veo.'},
          {text: 'Bật đèn flash điện thoại chĩa thẳng vào chai.', group: 'Làm tệ hơn', why: 'Vệt lóa chói.'},
          {text: 'Dựng hai tấm bìa đen hai bên chai.', group: 'Giúp ích', why: 'Viền đen sắc nét.'},
          {text: 'Mặc áo đỏ đứng ngay trước chai.', group: 'Làm tệ hơn', why: 'Chai soi thấy em.'},
          {text: 'Lùi xa, dùng ống tele 2x.', group: 'Giúp ích', why: 'Ít phản chiếu em.'},
        ]},
    },
    quiz: [
      q('Chụp vật bóng loáng thực chất là chụp?', ['Những gì vật phản chiếu', 'Màu của vật', 'Nền phía sau'], 0, 'Như chụp gương.'),
      q('Bìa đen hai bên chai giúp?', ['Tạo viền sắc nét', 'Làm chai sáng hơn', 'Không gì'], 0, 'Viền đen.'),
      q('Bật flash thẳng vào chai thủy tinh thì?', ['Có vệt lóa chói', 'Đẹp hơn', 'Mờ nền'], 0, 'Lóa.'),
    ],
  },
  12: {
    minutes: '30–40 phút',
    steps: ['Xin phép người được chụp.', 'Ánh sáng mềm từ cửa sổ.', 'Lấy nét vào mắt, ngang tầm mắt.', 'Hướng dẫn tư thế thoải mái.'],
    guided: {
      outcome: 'Chụp chân dung bạn bè tự nhiên với ánh sáng cửa sổ, lấy nét mắt, góc ngang tầm mắt, và luôn xin phép trước.',
      analogy: 'Chụp chân dung giống trò chuyện: người được chụp thoải mái thì nụ cười thật. Em chỉ đưa ống kính vào mặt và ra lệnh thì ai cũng cứng đơ.',
      walkthrough: [
        {title: 'Xin phép trước', text: ['Hỏi bạn có muốn chụp không, ảnh dùng làm gì, có đăng lên đâu không. Bạn không muốn thì không chụp.'], terms: {'Chân dung': 'ảnh tập trung vào một người', 'Lấy nét mắt': 'chạm vào mắt trên màn hình để mắt rõ nét nhất'}},
        {title: 'Thiết lập', text: ['Đơn giản mà hiệu quả.'], code: 'Ánh sáng: cửa sổ bên cạnh (không nắng trực tiếp)\nĐèn phụ:  giấy trắng phía đối diện\nGóc máy:  ngang tầm mắt bạn\nỐng kính: 2x hoặc Chân dung, đứng cách ~1,5 m\nLấy nét:  chạm vào mắt gần máy hơn'},
        {title: 'Tư thế thoải mái', text: ['Trò chuyện, cho bạn xoay vai chếch nhẹ, cằm hơi đưa ra trước. Chụp nhiều kiểu rồi cùng chọn.'], tip: 'Chụp từ dưới lên hoặc góc rộng quá gần làm mặt bị méo; lùi lại và dùng 2x.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào nên làm khi chụp chân dung bạn?', groups: ['Nên làm', 'Không nên'],
        items: [
          {text: 'Hỏi bạn ảnh sẽ dùng làm gì trước khi chụp.', group: 'Nên làm', why: 'Tôn trọng.'},
          {text: 'Chụp góc rộng sát mặt từ dưới lên.', group: 'Không nên', why: 'Méo mặt.'},
          {text: 'Chạm lấy nét vào mắt.', group: 'Nên làm', why: 'Mắt là điểm nhìn đầu tiên.'},
          {text: 'Đăng ảnh bạn khi bạn chưa đồng ý.', group: 'Không nên', why: 'Xâm phạm quyền hình ảnh.'},
          {text: 'Đứng cạnh cửa sổ, tránh nắng gắt.', group: 'Nên làm', why: 'Ánh sáng mềm.'},
        ]},
    },
    quiz: [
      q('Chụp chân dung nên lấy nét vào?', ['Mắt', 'Tai', 'Nền'], 0, 'Điểm nhìn đầu tiên.'),
      q('Trước khi chụp và đăng ảnh bạn cần?', ['Xin phép bạn', 'Không cần gì', 'Hỏi người lạ'], 0, 'Quyền hình ảnh.'),
      q('Chụp góc rộng quá gần mặt thì?', ['Mặt bị méo', 'Mặt đẹp hơn', 'Nền mờ đẹp'], 0, 'Lùi lại, dùng 2x.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Phân biệt chỉnh thường và chỉnh bằng AI.', 'Biết chỉnh nào làm đổi sự thật.', 'Ghi nhãn ảnh chỉnh bằng AI.', 'Không làm ảnh sản phẩm sai sự thật.'],
    guided: {
      outcome: 'Dùng công cụ AI trong ứng dụng ảnh có trách nhiệm: biết chỉnh nào là bình thường, chỉnh nào đổi sự thật, khi nào phải ghi nhãn.',
      analogy: 'Chỉnh ảnh giống trang điểm: dặm phấn cho tươi tắn là bình thường; vẽ thêm một cái mũi khác rồi nói “mặt mình vốn vậy” là nói dối.',
      walkthrough: [
        {title: 'Công cụ AI trên điện thoại', text: ['Xóa vật thể (vết bẩn, người qua đường), làm nét ảnh mờ, đổi bầu trời, mở rộng khung, vẽ thêm chi tiết theo lời nhắn. Nhiều máy tự ghi “đã chỉnh bằng AI” vào thông tin ảnh.'], terms: {'Xóa vật thể (AI eraser)': 'AI xóa vật và tự vẽ lại phần nền phía sau', 'Ghi nhãn AI': 'ghi rõ ảnh đã được tạo hoặc chỉnh bằng AI'}},
        {title: 'Ba mức chỉnh', text: ['Hỏi: người xem có hiểu sai sự thật không?'], code: 'Chỉnh thoải mái: sáng, màu, cắt khung, xóa vết bụi trên bàn\nPhải ghi nhãn:   đổi bầu trời, thêm/bớt người, ghép cảnh\nKhông được làm:  ảnh sản phẩm thêm chi tiết hàng không có\n                 (bánh thêm dâu, áo đổi chất liệu),\n                 ảnh giả về người thật để trêu chọc'},
        {title: 'Luật và trung thực', text: ['Luật Trí tuệ nhân tạo của Việt Nam (hiệu lực từ 1/3/2026) yêu cầu nội dung tạo bằng AI có thể gây hiểu nhầm phải được gắn nhãn. Ảnh bán hàng sai sự thật còn là quảng cáo gian dối.'], tip: 'Ảnh sản phẩm “đẹp hơn thật” bằng AI làm khách hiểu sai về hàng; đó là quảng cáo sai sự thật, không chỉ là chỉnh ảnh.'},
      ],
      lab: {type: 'sort', intro: 'Ảnh bánh kem cho tiệm bánh: việc chỉnh nào được phép?', groups: ['Chỉnh thoải mái', 'Được, nhưng phải ghi nhãn AI', 'Không được làm'],
        items: [
          {text: 'Tăng sáng, chỉnh màu cho đúng màu bánh thật.', group: 'Chỉnh thoải mái', why: 'Không đổi sự thật.'},
          {text: 'Xóa vết bẩn trên mặt bàn.', group: 'Chỉnh thoải mái', why: 'Không liên quan sản phẩm.'},
          {text: 'Vẽ thêm dâu tây mà bánh thật không có.', group: 'Không được làm', why: 'Khách hiểu sai hàng.'},
          {text: 'Ghép bánh vào khung cảnh bãi biển cho ảnh quảng cáo.', group: 'Được, nhưng phải ghi nhãn AI', why: 'Cảnh dựng, cần minh bạch.'},
          {text: 'Làm bánh to gấp đôi kích thước thật.', group: 'Không được làm', why: 'Sai sự thật về sản phẩm.'},
        ]},
    },
    quiz: [
      q('Chỉnh nào là bình thường, không cần ghi nhãn?', ['Sáng, màu, cắt khung', 'Thêm người vào ảnh', 'Đổi bầu trời'], 0, 'Như dặm phấn.'),
      q('Vẽ thêm chi tiết mà sản phẩm thật không có là?', ['Quảng cáo sai sự thật', 'Chỉnh ảnh bình thường', 'Bắt buộc'], 0, 'Khách hiểu sai.'),
      q('Ảnh ghép cảnh bằng AI đăng lên mạng nên?', ['Ghi rõ đã chỉnh bằng AI', 'Giấu đi', 'Ghi là ảnh chụp thật'], 0, 'Luật Trí tuệ nhân tạo.'),
    ],
  },
  14: {
    minutes: '40–60 phút',
    steps: ['Chỉnh theo thứ tự: cắt, sáng, màu.', 'Chỉnh vừa phải, so trước–sau.', 'Xuất đúng kích thước.', 'Giữ bản gốc.'],
    guided: {
      outcome: 'Hoàn thiện ảnh sản phẩm bằng ứng dụng chỉnh ảnh theo thứ tự chuẩn, so trước–sau, xuất đúng kích thước và luôn giữ bản gốc.',
      analogy: 'Chỉnh ảnh theo thứ tự giống sơn tường: trát phẳng tường trước, sơn lót, rồi mới sơn màu. Làm ngược thì phải làm lại từ đầu.',
      walkthrough: [
        {title: 'Thứ tự chỉnh', text: ['Dùng ứng dụng ảnh có sẵn hoặc Snapseed, Lightroom Mobile.'], code: '1. Cắt, xoay thẳng (đường chân trời, cạnh bàn)\n2. Phơi sáng, tương phản (vùng sáng không cháy trắng)\n3. Cân bằng trắng (màu đúng thật)\n4. Bão hòa vừa phải (không rực quá)\n5. Làm nét nhẹ\n6. So trước–sau, nhìn trên điện thoại khác', terms: {'Bão hòa (saturation)': 'độ rực của màu', 'Bản gốc': 'tệp ảnh chưa chỉnh, giữ để làm lại khi cần'}},
        {title: 'Xuất ảnh', text: ['Ảnh bán hàng thường vuông 1080×1080 hoặc dọc 1080×1350; ảnh in cần độ phân giải cao. Đặt tên rõ: banh-kem-dau_1080.jpg.']},
        {title: 'Giữ bản gốc', text: ['Chỉnh trên bản sao. Ảnh đã nén nhiều lần thì càng ngày càng mờ, vỡ.'], tip: 'Kéo bão hòa, làm nét quá tay làm ảnh giả và sai màu; chỉnh xong để 5 phút rồi xem lại.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước chỉnh một ảnh sản phẩm.', items: ['Nhân bản ảnh, giữ bản gốc', 'Cắt khung và xoay thẳng', 'Chỉnh sáng và tương phản', 'Chỉnh cân bằng trắng cho đúng màu thật', 'So trước–sau rồi xuất đúng kích thước'], explain: 'Bản sao, khung, sáng, màu, kiểm tra, xuất.'},
    },
    quiz: [
      q('Bước đầu tiên khi chỉnh ảnh?', ['Giữ bản gốc, cắt và xoay thẳng', 'Kéo bão hòa tối đa', 'Thêm khung viền'], 0, 'Trát tường trước.'),
      q('Kéo bão hòa quá tay thì?', ['Ảnh giả, sai màu', 'Ảnh đẹp hơn', 'Không đổi'], 0, 'Chỉnh vừa phải.'),
      q('Vì sao giữ bản gốc?', ['Để làm lại khi cần', 'Cho đầy máy', 'Không cần'], 0, 'Ảnh nén nhiều lần sẽ vỡ.'),
    ],
  },
};
