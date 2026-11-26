// Guided lessons 1–14 for “Thiết kế & Video ngắn”. Beginner format for learners aged 11–15, with side-by-side
// poster pictures (games/guided-design.js posterPicture) so learners SEE the difference between weak and good design.
// Tool-neutral: any free design/video editor the school allows.

const q = (text, options, answer, why) => ({q: text, options, answer, why});
const A = 'ai';

const FLAT = {label: 'Chưa tốt: mọi chữ cùng cỡ', bg: '#ffffff', fg: '#333', title: 'Đêm văn nghệ lớp 8A', titleSize: 0.8, lines: ['19h thứ Sáu 6/12', 'Hội trường tầng 2', 'Tiết mục 1: Múa quạt', 'Tiết mục 2: Hát tốp ca', 'Tiết mục 3: Kịch ngắn', 'Tiết mục 4: Nhảy hiện đại'], crowded: true};
const RANKED = {label: 'Tốt: có thứ bậc rõ', bg: '#1f2a44', fg: '#f4ece6', accent: '#ffd166', title: 'ĐÊM VĂN NGHỆ 8A', titleSize: 1.25, sub: '19h · Thứ Sáu 6/12', lines: ['Hội trường tầng 2', '12 tiết mục đặc sắc']};

export const DESIGN_TEACH_1 = {
  1: {
    minutes: '25–35 phút',
    steps: ['Chọn thông tin quan trọng nhất.', 'Cho nó to và đậm nhất.', 'Xếp chi tiết ở mức thứ hai.', 'Thử nhìn 3 giây xem nhớ được gì.'],
    guided: {
      outcome: 'Sắp xếp thứ bậc thông tin trên poster để người xem nhìn 3 giây là nhớ điều quan trọng nhất.',
      analogy: 'Phân cấp thông tin giống báo giấy: tít lớn đọc từ xa, đoạn mở đầu đọc khi lại gần, chữ nhỏ đọc khi cần. Nếu tất cả cùng cỡ, chẳng ai biết đọc từ đâu.',
      walkthrough: [
        {title: 'Cùng cỡ chữ thì không ai đọc', text: ['Poster văn nghệ có tên chương trình, giờ, địa điểm, 12 tiết mục cùng một cỡ chữ: mắt không biết nhìn đâu trước.'], posters: [FLAT, RANKED]},
        {title: '3 mức thứ bậc', text: ['Mức 1 (to, đậm nhất): tên sự kiện. Mức 2: thời gian, địa điểm. Mức 3 (nhỏ): chi tiết như danh sách tiết mục. Tạo thứ bậc bằng cỡ chữ, độ đậm, màu và vị trí.'], terms: {'Phân cấp thông tin': 'sắp xếp thông tin từ quan trọng nhất đến phụ'}},
        {title: 'Thử 3 giây', text: ['Cho bạn nhìn poster 3 giây rồi úp lại, hỏi nhớ gì. Nhớ đúng tên và giờ là thứ bậc tốt.'], tip: 'Làm mọi thứ nổi bật bằng màu sáng và chữ to nghĩa là không có gì nổi bật cả.'},
      ],
      lab: {type: 'sort', intro: 'Poster “Đêm văn nghệ 8A”: mỗi thông tin nên ở mức thứ bậc nào?', groups: ['Mức 1: to, đậm nhất', 'Mức 2: vừa', 'Mức 3: nhỏ'],
        items: [
          {text: 'ĐÊM VĂN NGHỆ 8A', group: 'Mức 1: to, đậm nhất', why: 'Thông tin quan trọng nhất.'},
          {text: '19h · Thứ Sáu 6/12', group: 'Mức 2: vừa', why: 'Cần thấy rõ, sau tên sự kiện.'},
          {text: 'Hội trường tầng 2', group: 'Mức 2: vừa', why: 'Thông tin cần biết để đến.'},
          {text: 'Danh sách 12 tiết mục', group: 'Mức 3: nhỏ', why: 'Chi tiết phụ.'},
          {text: 'Logo nhà tài trợ', group: 'Mức 3: nhỏ', why: 'Thông tin phụ.'},
        ]},
    },
    quiz: [
      q('Trên poster, thông tin nào nên to, đậm nhất?', ['Tên sự kiện', 'Danh sách tiết mục', 'Logo nhà tài trợ'], 0, 'Mức 1 của thứ bậc.'),
      q('Làm mọi chữ đều to và màu nổi thì?', ['Không có gì nổi bật', 'Mọi thứ đều nổi bật', 'Poster đẹp hơn'], 0, 'Thứ bậc mất đi.'),
      q('Cách thử thứ bậc nhanh nhất?', ['Cho người khác nhìn 3 giây rồi hỏi nhớ gì', 'Đếm số màu', 'Hỏi AI'], 0, 'Người xem thật cho biết.'),
    ],
  },
  2: {
    minutes: '25–35 phút',
    steps: ['Phân biệt phông có chân và không chân.', 'Chọn 1–2 phông cho một thiết kế.', 'Kiểm tra phông có đủ dấu tiếng Việt.', 'In thử, đọc từ 3 mét.'],
    guided: {
      outcome: 'Chọn cặp phông đọc rõ, đủ dấu tiếng Việt, hợp với tinh thần sự kiện.',
      analogy: 'Phông chữ giống giọng nói: giọng trang trọng cho lễ khai giảng, giọng vui cho hội trại. Nhưng nói lắp bắp (phông lỗi dấu) thì giọng nào cũng khó nghe.',
      walkthrough: [
        {title: 'Có chân và không chân', text: ['Phông có chân (serif) có nét nhỏ ở đầu chữ, cảm giác trang trọng. Phông không chân (sans-serif) gọn, hiện đại, dễ đọc trên màn hình. Một thiết kế chỉ cần 1–2 phông: một cho tiêu đề, một cho nội dung.'], terms: {'Phông có chân (serif)': 'phông có nét nhỏ ở đầu nét chữ', 'Phông không chân (sans-serif)': 'phông nét trơn, không có chân'}},
        {title: 'Kiểm tra dấu tiếng Việt', text: ['Gõ thử “Tiếng Việt ữ ặ ỗ ẫ ỡ” bằng phông đó. Nhiều phông miễn phí bị lỗi: dấu chồng lên nhau, mất dấu, đổi sang phông khác.'], code: 'Gõ thử: “Ngày hội Đọc sách – Trường THCS Nguyễn Trãi”\n✓ Dấu đặt đúng, không chồng\n✗ Chữ “ữ” biến thành “u?” → phông lỗi dấu'},
        {title: 'Đọc từ 3 mét', text: ['Bảng tên gian hàng dùng phông viết tay cầu kỳ, đứng xa 3 mét không đọc được. In thử ở cỡ thật, lùi lại 3 bước.'], tip: 'Phông đẹp trên máy tính chưa chắc hiển thị đúng dấu “ữ, ặ, ỗ”.'},
      ],
      lab: {type: 'sort', intro: 'Lựa chọn phông nào tốt cho bảng tên gian hàng hội chợ?', groups: ['Tốt', 'Chưa tốt'],
        items: [
          {text: 'Phông không chân, đậm, đủ dấu tiếng Việt cho tên gian hàng.', group: 'Tốt', why: 'Đọc rõ từ xa.'},
          {text: 'Phông viết tay uốn lượn cho cả bảng.', group: 'Chưa tốt', why: 'Khó đọc từ xa.'},
          {text: 'Dùng 5 phông khác nhau cho vui mắt.', group: 'Chưa tốt', why: '1–2 phông là đủ.'},
          {text: 'Phông đẹp nhưng chữ “ữ” hiển thị sai.', group: 'Chưa tốt', why: 'Lỗi dấu tiếng Việt.'},
          {text: 'In thử cỡ thật và đọc từ 3 mét trước khi in chính thức.', group: 'Tốt', why: 'Kiểm tra thực tế.'},
        ]},
    },
    quiz: [
      q('Một thiết kế thường cần bao nhiêu phông?', ['1–2 phông', '5–6 phông', 'Càng nhiều càng tốt'], 0, 'Gọn và thống nhất.'),
      q('Kiểm tra phông có hợp tiếng Việt bằng cách?', ['Gõ thử các chữ có dấu như ữ, ặ, ỗ', 'Xem tên phông', 'Hỏi bạn bè'], 0, 'Nhiều phông lỗi dấu.'),
      q('Phông viết tay cầu kỳ hợp với?', ['Trang trí nhỏ, không phải thông tin chính cần đọc xa', 'Bảng tên đọc từ 3 mét', 'Mọi thông tin'], 0, 'Khó đọc ở xa.'),
    ],
  },
  3: {
    minutes: '25–35 phút',
    steps: ['Chọn 1 màu chủ đạo, 1–2 màu phụ, 1 màu nhấn.', 'Kiểm tra độ tương phản chữ và nền.', 'Không chỉ dùng màu để truyền thông tin.', 'In thử trước khi in nhiều.'],
    guided: {
      outcome: 'Xây bảng màu 4 màu cho sự kiện và đảm bảo chữ đủ tương phản để ai cũng đọc được.',
      analogy: 'Chữ vàng nhạt trên nền trắng giống nói thì thầm trong phòng ồn: có nói nhưng không ai nghe thấy. Tương phản cao giống nói to, rõ.',
      walkthrough: [
        {title: 'Bảng màu', text: ['1 màu chủ đạo (chiếm nhiều nhất), 1–2 màu phụ, 1 màu nhấn (dùng ít, cho nút “Đăng ký”).'], terms: {'Màu nhấn': 'màu nổi bật dùng ít để thu hút vào điểm quan trọng'}},
        {title: 'Tương phản', text: ['Chữ và nền phải chênh lệch đủ sáng tối. Tỉ lệ tương phản khoảng 4,5:1 trở lên cho chữ thường. Dùng công cụ kiểm tra tương phản miễn phí trên mạng.'], posters: [{label: 'Chưa tốt: tương phản kém', bg: '#ffffff', fg: '#f4e3a1', title: 'THIỆP MỜI', titleSize: 1.1, lines: ['Lễ tri ân thầy cô', '8h · 20/11 · Sân trường']}, {label: 'Tốt: tương phản cao', bg: '#fdf6ec', fg: '#3a2a20', accent: '#7b1e3a', title: 'THIỆP MỜI', titleSize: 1.1, lines: ['Lễ tri ân thầy cô', '8h · 20/11 · Sân trường']}], terms: {'Độ tương phản': 'mức chênh sáng tối giữa chữ và nền'}},
        {title: 'In thử', text: ['Màu trên màn hình điện thoại sáng hơn khi in. In thử một bản trước khi in 200 bản.'], tip: 'Người khó phân biệt màu đỏ–xanh lá vẫn đọc được nếu tương phản sáng tối đủ cao.'},
      ],
      lab: {type: 'sort', intro: 'Cặp chữ – nền nào dễ đọc, cặp nào khó đọc?', groups: ['Dễ đọc', 'Khó đọc'],
        items: [
          {text: 'Chữ đen trên nền trắng.', group: 'Dễ đọc', why: 'Tương phản rất cao.'},
          {text: 'Chữ vàng nhạt trên nền trắng.', group: 'Khó đọc', why: 'Gần như cùng độ sáng.'},
          {text: 'Chữ trắng trên nền xanh đậm.', group: 'Dễ đọc', why: 'Tương phản cao.'},
          {text: 'Chữ đỏ trên nền xanh lá cùng độ sáng.', group: 'Khó đọc', why: 'Người khó phân biệt màu không đọc được.'},
          {text: 'Chữ xám nhạt trên nền xám vừa.', group: 'Khó đọc', why: 'Tương phản thấp.'},
        ]},
    },
    quiz: [
      q('Bảng màu tốt cho sự kiện gồm?', ['1 màu chủ đạo, 1–2 màu phụ, 1 màu nhấn', '10 màu khác nhau', 'Chỉ màu trắng'], 0, 'Gọn, có điểm nhấn.'),
      q('Chữ vàng nhạt trên nền trắng có vấn đề gì?', ['Tương phản thấp, khó đọc', 'Quá nổi bật', 'Không vấn đề'], 0, 'Tăng tương phản.'),
      q('Vì sao nên in thử trước khi in nhiều?', ['Màu in khác màu trên màn hình', 'Cho vui', 'Không cần'], 0, 'Tránh in hỏng hàng loạt.'),
    ],
  },
  4: {
    minutes: '25–35 phút',
    steps: ['Dựng lưới cột.', 'Căn lề đều.', 'Nhóm thông tin liên quan gần nhau.', 'Để khoảng trắng cho mắt nghỉ.'],
    guided: {
      outcome: 'Dùng lưới, căn lề và khoảng trắng để trang bản tin gọn gàng, dễ đọc.',
      analogy: 'Khoảng trắng giống khoảng cách giữa các bàn trong lớp: xếp sát rạt thì chen chúc, không ai đi lại được. Có lối đi thì lớp gọn và dễ chịu.',
      walkthrough: [
        {title: 'Lưới (grid)', text: ['Chia trang thành cột (ví dụ 3 cột), đặt chữ và ảnh thẳng theo cột. Mọi thứ thẳng hàng trông chuyên nghiệp hơn.'], terms: {'Lưới (grid)': 'các cột, hàng vô hình để căn thẳng các phần tử', 'Khoảng trắng': 'phần trống quanh chữ và hình'}},
        {title: 'Khoảng trắng không phải lãng phí', text: ['Bản tin nhét kín từ mép này sang mép kia nhìn rối. Thêm khoảng trắng giúp nhóm thông tin và cho mắt nghỉ.'], posters: [{label: 'Chưa tốt: nhét kín', bg: '#ffffff', fg: '#333', title: 'BẢN TIN CLB', titleSize: 0.85, lines: ['Tin 1: Hội thảo sách tháng 12, đăng ký tại phòng 204 trước ngày 5/12', 'Tin 2: Tuyển thành viên ban truyền thông', 'Tin 3: Kết quả thi kể chuyện', 'Tin 4: Lịch sinh hoạt', 'Tin 5: Góc sách mới'], crowded: true}, {label: 'Tốt: có lưới và khoảng trắng', bg: '#f7f3ee', fg: '#2b2b2b', accent: '#2e6fa7', title: 'BẢN TIN CLB', titleSize: 1.05, sub: 'Tháng 12', lines: ['Hội thảo sách · 5/12', 'Tuyển ban truyền thông', 'Góc sách mới']}]},
        {title: 'Nhóm gần nhau', text: ['Thông tin liên quan đặt gần nhau (giờ và địa điểm), thông tin khác nhóm đặt cách xa hơn.'], tip: 'Lấp đầy mọi khoảng trống để “không phí chỗ” làm người xem không biết đọc từ đâu.'},
      ],
      lab: {type: 'sort', intro: 'Việc nào giúp trang bản tin gọn, việc nào làm rối?', groups: ['Làm gọn', 'Làm rối'],
        items: [
          {text: 'Căn mọi khối chữ theo lưới 3 cột.', group: 'Làm gọn', why: 'Thẳng hàng, có trật tự.'},
          {text: 'Nhét thêm ảnh vào mọi chỗ trống.', group: 'Làm rối', why: 'Mất khoảng trắng.'},
          {text: 'Đặt giờ và địa điểm sự kiện cạnh nhau.', group: 'Làm gọn', why: 'Nhóm thông tin liên quan.'},
          {text: 'Mỗi khối chữ căn lề một kiểu.', group: 'Làm rối', why: 'Thiếu nhất quán.'},
          {text: 'Để lề đều 4 phía trang.', group: 'Làm gọn', why: 'Khung gọn gàng.'},
        ]},
    },
    quiz: [
      q('Lưới (grid) dùng để?', ['Căn các phần tử thẳng hàng', 'Tô màu nền', 'Chọn phông'], 0, 'Tạo trật tự.'),
      q('Khoảng trắng trong thiết kế là?', ['Giúp nhóm thông tin và cho mắt nghỉ', 'Chỗ lãng phí', 'Lỗi thiết kế'], 0, 'Không phải lãng phí.'),
      q('Thông tin liên quan nên đặt?', ['Gần nhau', 'Xa nhau', 'Ngẫu nhiên'], 0, 'Nhóm theo ý nghĩa.'),
    ],
  },
  5: {
    minutes: '40–60 phút',
    steps: ['Đủ 5 thông tin: Cái gì, Khi nào, Ở đâu, Ai, Đăng ký thế nào.', 'Một hình ảnh chủ đạo.', 'Lời kêu gọi hành động rõ.', 'Thử thu nhỏ 25% vẫn đọc được.'],
    guided: {
      outcome: 'Thiết kế poster sự kiện A4 có đủ 5 thông tin, một hình chủ đạo và lời kêu gọi hành động rõ ràng.',
      analogy: 'Poster giống biển báo trên đường cao tốc: người lái chỉ nhìn 3 giây, nên phải nói rõ đi đâu, bao xa, rẽ chỗ nào.',
      walkthrough: [
        {title: '5 câu hỏi poster phải trả lời', text: ['Cái gì? (Hiến máu nhân đạo) Khi nào? Ở đâu? Ai tham gia? Làm sao đăng ký? (mã QR)'], terms: {'Lời kêu gọi hành động': 'câu ngắn bảo người xem làm gì, ví dụ “Quét mã để đăng ký”'}},
        {title: 'Một hình chủ đạo', text: ['Một hình lớn, rõ ý (giọt máu, trái tim) thay vì nhiều hình nhỏ.'], posters: [{label: 'Chưa tốt: hiệu ứng che thông tin', bg: '#ff4d6d', fg: '#ffffff', title: '❤ HIẾN MÁU ❤', titleSize: 1.0, lines: ['✨✨✨ Cùng nhau ✨✨✨', '…', '(ngày giờ nhỏ ở góc)'], crowded: true}, {label: 'Tốt: đủ 5 thông tin, rõ', bg: '#fff5f5', fg: '#3a2a20', accent: '#c1121f', title: 'HIẾN MÁU NHÂN ĐẠO', titleSize: 1.05, sub: '7h–11h · Chủ nhật 15/12', lines: ['Sân trường · Học sinh từ 18 tuổi, giáo viên, phụ huynh', 'Quét mã QR để đăng ký']}]},
        {title: 'Thử thu nhỏ', text: ['Thu poster còn 25% (cỡ ảnh trên điện thoại): vẫn đọc được tên, ngày, giờ thì đạt.'], tip: 'Hiệu ứng và hình trang trí dễ che mất thông tin quan trọng nhất là ngày giờ và địa điểm.'},
      ],
      lab: {type: 'brief', who: A, intro: 'Viết nội dung poster cho một sự kiện ở trường em (đủ 5 thông tin).', sendLabel: '🎨 Kiểm tra nội dung poster (mô phỏng)', exampleLabel: 'Xem mẫu', resultTitle: 'Kiểm tra: poster có đủ thông tin', doneText: '✓ Đủ 5 thông tin, người xem biết ngay cần làm gì.',
        fields: [
          {key: 'what', label: '1. Cái gì (tên sự kiện)', placeholder: 'Ví dụ: Ngày hội đọc sách', minLen: 6, any: ['ngày hội', 'hội', 'giải', 'cuộc thi', 'buổi', 'lễ', 'chương trình', 'hiến'], ask: 'Sự kiện tên là gì?'},
          {key: 'when', label: '2. Khi nào', placeholder: 'Ví dụ: 8h–11h thứ Bảy 14/12', minLen: 6, any: ['h', 'thứ', 'ngày', '/'], ask: 'Diễn ra lúc nào?'},
          {key: 'where', label: '3. Ở đâu, ai tham gia', placeholder: 'Ví dụ: thư viện trường, học sinh khối 6–9', minLen: 8, any: ['phòng', 'sân', 'thư viện', 'hội trường', 'khối', 'học sinh', 'lớp'], ask: 'Ở đâu, ai được tham gia?'},
          {key: 'action', label: '4. Đăng ký thế nào (lời kêu gọi)', placeholder: 'Ví dụ: quét mã QR trước 10/12', minLen: 8, any: ['quét', 'đăng ký', 'liên hệ', 'gửi', 'qr'], ask: 'Người xem cần làm gì để tham gia?'},
        ],
        example: {what: 'Giải bóng đá mini khối 7', when: '15h chiều thứ Tư 18/12', where: 'Sân trường, các lớp khối 7', action: 'Đăng ký với lớp trưởng trước 13/12'},
        plan: v => [`Cái gì: ${v.what}`, `Khi nào: ${v.when}`, `Ở đâu, ai: ${v.where}`, `Lời kêu gọi: ${v.action}`]},
    },
    quiz: [
      q('Poster sự kiện phải trả lời được?', ['Cái gì, khi nào, ở đâu, ai, đăng ký thế nào', 'Chỉ tên sự kiện', 'Tên người thiết kế'], 0, '5 thông tin cốt lõi.'),
      q('“Quét mã QR để đăng ký” là?', ['Lời kêu gọi hành động', 'Tiêu đề', 'Trang trí'], 0, 'Bảo người xem làm gì.'),
      q('Thu poster còn 25% để kiểm tra?', ['Thông tin chính vẫn đọc được trên điện thoại', 'Màu có đẹp không', 'Không cần'], 0, 'Nhiều người xem trên điện thoại.'),
    ],
  },
  6: {
    minutes: '30–45 phút',
    steps: ['Thiết kế logo đơn giản.', 'Chọn 3 màu và 2 phông.', 'Ghi cách dùng ảnh, giọng văn.', 'Làm ví dụ dùng đúng và dùng sai.'],
    guided: {
      outcome: 'Làm hướng dẫn nhận diện 1 trang để mọi ấn phẩm của CLB trông thống nhất.',
      analogy: 'Bộ nhận diện giống đồng phục của trường: nhìn là biết học sinh trường nào, dù mỗi bạn một khuôn mặt.',
      walkthrough: [
        {title: 'Bộ nhận diện gồm', text: ['Logo (bản màu và đen trắng), bảng màu, phông chữ, cách dùng ảnh, giọng văn.'], terms: {'Bộ nhận diện': 'quy tắc chung để mọi ấn phẩm của nhóm trông thống nhất'}},
        {title: 'Logo đơn giản', text: ['Logo nhiều chi tiết không rõ khi thu nhỏ thành ảnh đại diện hoặc in lên huy hiệu. Thử thu logo về cỡ 32×32 điểm ảnh.']},
        {title: 'Đúng và sai', text: ['Trang hướng dẫn có 2 ví dụ dùng đúng, 2 ví dụ dùng sai.'], code: '✓ Logo trên nền trắng, có khoảng trống xung quanh\n✓ Tiêu đề dùng phông chính, màu chủ đạo\n✗ Kéo méo logo cho vừa khung\n✗ Đổi màu logo sang tím vì “thích”', tip: 'CLB mỗi năm đổi logo, mỗi người làm một kiểu thì không ai nhận ra CLB.'},
      ],
      lab: {type: 'sort', intro: 'Cách dùng nào đúng với bộ nhận diện CLB, cách nào sai?', groups: ['Dùng đúng', 'Dùng sai'],
        items: [
          {text: 'Logo đặt trên nền trắng, có khoảng trống xung quanh.', group: 'Dùng đúng', why: 'Rõ, đúng quy tắc.'},
          {text: 'Kéo méo logo cho vừa ô vuông.', group: 'Dùng sai', why: 'Làm hỏng hình logo.'},
          {text: 'Bài đăng dùng đúng 3 màu của CLB.', group: 'Dùng đúng', why: 'Thống nhất.'},
          {text: 'Mỗi bài đăng một phông khác nhau.', group: 'Dùng sai', why: 'Mất thống nhất.'},
          {text: 'Dùng bản logo đen trắng khi in photo.', group: 'Dùng đúng', why: 'Có bản phù hợp.'},
        ]},
    },
    quiz: [
      q('Bộ nhận diện giúp gì?', ['Mọi ấn phẩm trông thống nhất, dễ nhận ra', 'Thiết kế lâu hơn', 'Tốn tiền hơn'], 0, 'Như đồng phục.'),
      q('Logo nhiều chi tiết có vấn đề gì?', ['Không rõ khi thu nhỏ', 'Quá đơn giản', 'Không vấn đề'], 0, 'Thử ở cỡ nhỏ.'),
      q('Kéo méo logo cho vừa khung là?', ['Dùng sai bộ nhận diện', 'Cách làm chuẩn', 'Tùy ý'], 0, 'Giữ đúng tỉ lệ logo.'),
    ],
  },
  7: {
    minutes: '2 buổi',
    steps: ['Làm poster A4 theo bộ nhận diện.', 'Chuyển sang bài đăng vuông.', 'Thuyết minh 5 lựa chọn thiết kế.', 'Hỏi ý kiến 3 người xem.'],
    guided: {
      outcome: 'Hoàn thành poster A4 và bài đăng vuông tuyển thành viên CLB, thống nhất và được người xem thật góp ý.',
      analogy: 'Một thiết kế ở nhiều định dạng giống một bài hát hát ở nhiều nơi: lớp học, sân khấu, karaoke; giai điệu giữ nguyên, cách trình bày thay đổi cho hợp chỗ.',
      walkthrough: [
        {title: 'Từ A4 sang bài đăng vuông', text: ['Poster A4 dọc có nhiều chỗ. Bài đăng vuông nhỏ hơn: giữ tiêu đề, thời gian, lời kêu gọi; bỏ bớt chi tiết.']},
        {title: 'Thuyết minh lựa chọn', text: ['Viết vì sao chọn màu, phông, hình, bố cục, lời kêu gọi.'], code: '1. Màu xanh dương: màu chủ đạo của CLB Tiếng Anh\n2. Phông không chân: đọc rõ trên điện thoại\n3. Hình bóng nói chuyện: gợi ý “giao tiếp”\n4. Tiêu đề chiếm 1/3 trang: mức 1 thứ bậc\n5. “Quét mã đăng ký trước 15/9”: lời kêu gọi rõ'},
        {title: 'Hỏi người xem thật', text: ['Hỏi 3 bạn lớp 6 (người xem mục tiêu): nhớ gì sau 3 giây? Có muốn tham gia không? Sửa theo góp ý.'], tip: 'Thiết kế đẹp theo ý mình chưa chắc hiệu quả; chỉ người xem mục tiêu mới cho biết thông điệp có rõ không.'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm đồ án poster và bài đăng tuyển thành viên CLB.', items: ['Xác định người xem và thông điệp chính', 'Phác bố cục đen trắng theo thứ bậc', 'Áp màu, phông theo bộ nhận diện', 'Làm poster A4 hoàn chỉnh', 'Chuyển sang bài đăng vuông, sắp xếp lại', 'Hỏi ý kiến 3 người xem và sửa'], explain: 'Thông điệp trước, trang trí sau, người xem kiểm tra cuối.'},
    },
    quiz: [
      q('Chuyển poster A4 sang bài đăng vuông nên?', ['Giữ thông tin chính, bỏ bớt chi tiết', 'Thu nhỏ y nguyên', 'Thêm nhiều chữ'], 0, 'Khung nhỏ hơn.'),
      q('Ai cho biết thông điệp poster có rõ không?', ['Người xem mục tiêu', 'Chính người thiết kế', 'Máy in'], 0, 'Hỏi người xem thật.'),
      q('Bước nào nên làm trước khi tô màu?', ['Phác bố cục đen trắng theo thứ bậc', 'Chọn hiệu ứng', 'In thử'], 0, 'Thông điệp trước.'),
    ],
  },
  8: {
    minutes: '25–35 phút',
    steps: ['Chọn mẫu, đọc giấy phép.', 'Thay ít nhất 5 yếu tố theo bộ nhận diện.', 'So sánh với mẫu gốc.', 'Ghi nguồn khi cần.'],
    guided: {
      outcome: 'Dùng mẫu thiết kế để bắt đầu nhanh nhưng biến nó thành sản phẩm riêng, đúng giấy phép.',
      analogy: 'Mẫu thiết kế giống bột bánh làm sẵn: tiện, nhưng ai cũng mua cùng loại bột thì bánh giống nhau. Thêm nhân, hình dáng, trang trí riêng mới thành bánh của em.',
      walkthrough: [
        {title: 'Ba lớp cùng một mẫu', text: ['Ba lớp dùng cùng mẫu poster miễn phí nên poster Hội trại nhìn giống hệt nhau.'], terms: {'Mẫu (template)': 'thiết kế làm sẵn để sửa lại', 'Giấy phép': 'điều kiện được dùng tác phẩm'}},
        {title: 'Thay 5 yếu tố', text: ['Bố cục, màu (theo bộ nhận diện lớp), hình ảnh, phông, chữ tiêu đề.'], code: 'Mẫu gốc            → Sau khi sửa\nBố cục 2 cột        → 1 cột, ảnh lớn ở trên\nMàu hồng–tím        → xanh lá–kem (màu lớp 8A)\nẢnh người mẫu nước ngoài → ảnh lớp tự chụp\nPhông viết tay      → phông không chân đủ dấu\n“SUMMER PARTY”      → “HỘI TRẠI 8A”'},
        {title: 'Đọc giấy phép', text: ['Mẫu “miễn phí” có thể có hình, phông, nhạc chỉ dùng cá nhân hoặc phải ghi nguồn.'], tip: 'Mẫu miễn phí không có nghĩa mọi hình, phông, nhạc trong đó đều được dùng cho mục đích thương mại.'},
      ],
      lab: {type: 'sort', intro: 'Thay đổi nào giúp poster khác mẫu gốc, thay đổi nào gần như không đáng kể?', groups: ['Tạo khác biệt thật', 'Gần như không khác'],
        items: [
          {text: 'Đổi bố cục từ 2 cột thành 1 cột ảnh lớn.', group: 'Tạo khác biệt thật', why: 'Thay cấu trúc.'},
          {text: 'Chỉ đổi chữ “SUMMER” thành “HÈ”.', group: 'Gần như không khác', why: 'Vẫn y nguyên mẫu.'},
          {text: 'Thay ảnh mẫu bằng ảnh lớp tự chụp.', group: 'Tạo khác biệt thật', why: 'Nội dung riêng.'},
          {text: 'Đổi màu theo bộ nhận diện của lớp.', group: 'Tạo khác biệt thật', why: 'Thống nhất với lớp.'},
          {text: 'Dịch vị trí logo sang trái 2 mm.', group: 'Gần như không khác', why: 'Thay đổi quá nhỏ.'},
        ]},
    },
    quiz: [
      q('Dùng mẫu thiết kế nên?', ['Thay nhiều yếu tố theo bộ nhận diện riêng', 'Giữ y nguyên', 'Chỉ đổi một chữ'], 0, 'Biến thành sản phẩm riêng.'),
      q('Mẫu “miễn phí” thì?', ['Vẫn cần đọc giấy phép từng thành phần', 'Dùng thoải mái mọi mục đích', 'Không cần ghi nguồn'], 0, 'Có điều khoản riêng.'),
      q('Ba lớp dùng cùng mẫu không sửa thì?', ['Poster giống hệt nhau', 'Poster đẹp hơn', 'Tiết kiệm giấy'], 0, 'Mất bản sắc.'),
    ],
  },
  9: {
    minutes: '25–35 phút',
    steps: ['Biết các tỉ lệ khung: 1:1, 4:5, 9:16, 16:9.', 'Đánh dấu vùng an toàn.', 'Sắp xếp lại bố cục cho từng tỉ lệ.', 'Kiểm tra trên điện thoại thật.'],
    guided: {
      outcome: 'Chuyển một thiết kế sang nhiều tỉ lệ khung mà không bị cắt chữ hay che thông tin.',
      analogy: 'Giống xếp đồ vào vali, ba lô, túi xách: cùng đồ nhưng mỗi túi một hình dạng, phải xếp lại cho vừa, không nhét bừa.',
      walkthrough: [
        {title: 'Các tỉ lệ khung', text: ['Vuông 1:1 và dọc 4:5 cho bài đăng. 9:16 cho tin (story) và video ngắn. 16:9 cho slide, ảnh bìa, video ngang.'], code: '1:1   ■   bài đăng vuông\n4:5   ▮   bài đăng dọc\n9:16  ▯   story, video ngắn\n16:9  ▬   slide, ảnh bìa, video ngang', terms: {'Tỉ lệ khung': 'tỉ lệ chiều ngang so với chiều cao'}},
        {title: 'Vùng an toàn', text: ['Trên story, phía trên có tên tài khoản, phía dưới có ô trả lời. Đặt chữ quan trọng ở giữa, tránh mép trên và mép dưới.'], terms: {'Vùng an toàn': 'phần khung không bị nút, chữ của ứng dụng che'}},
        {title: 'Sắp xếp lại, không chỉ co giãn', text: ['Ảnh bìa bị cắt mất tiêu đề vì chỉ kéo giãn. Phải sắp xếp lại tiêu đề, ảnh cho từng tỉ lệ.'], tip: 'Đổi kích thước tự động là chưa đủ; bố cục thường phải sắp xếp lại bằng tay.'},
      ],
      lab: {type: 'sort', intro: 'Mỗi nơi đăng nên dùng tỉ lệ khung nào?', groups: ['9:16 (dọc dài)', '1:1 hoặc 4:5', '16:9 (ngang)'],
        items: [
          {text: 'Story trên mạng xã hội.', group: '9:16 (dọc dài)', why: 'Toàn màn hình điện thoại dọc.'},
          {text: 'Slide thuyết trình trên máy chiếu.', group: '16:9 (ngang)', why: 'Màn hình ngang.'},
          {text: 'Bài đăng ảnh trên trang của CLB.', group: '1:1 hoặc 4:5', why: 'Bài đăng thường.'},
          {text: 'Video ngắn quay dọc.', group: '9:16 (dọc dài)', why: 'Video dọc.'},
          {text: 'Ảnh bìa video YouTube.', group: '16:9 (ngang)', why: 'Khung ngang.'},
        ]},
    },
    quiz: [
      q('Story và video ngắn thường dùng tỉ lệ nào?', ['9:16', '16:9', '1:1'], 0, 'Dọc toàn màn hình.'),
      q('Vùng an toàn để làm gì?', ['Tránh chữ bị nút giao diện che', 'Tô màu đẹp', 'Đặt logo'], 0, 'Chữ quan trọng ở giữa.'),
      q('Đổi kích thước tự động xong thì?', ['Vẫn phải kiểm tra, sắp xếp lại', 'Đăng ngay', 'Không cần xem'], 0, 'Dễ bị cắt chữ.'),
    ],
  },
  10: {
    minutes: '30–40 phút',
    steps: ['Viết mô tả: chủ thể, hành động, bối cảnh.', 'Thêm ánh sáng, góc máy, phong cách, tỉ lệ.', 'Ghi điều cần tránh.', 'Sửa lỗi chi tiết bằng chỉnh sửa vùng.'],
    guided: {
      outcome: 'Viết mô tả hình ảnh rõ ràng để AI tạo ảnh minh họa đúng ý, và biết sửa lỗi ảnh AI hay gặp.',
      analogy: 'Mô tả ảnh cho AI giống tả cho bạn vẽ tranh qua điện thoại: chỉ nói “vẽ cái cây” thì bạn vẽ cây gì cũng được; tả rõ “cây phượng đỏ, sân trường, buổi trưa” mới đúng ý.',
      walkthrough: [
        {title: '7 phần của mô tả', text: ['Chủ thể, hành động, bối cảnh, ánh sáng, góc máy, phong cách, tỉ lệ khung. Thêm điều cần tránh.'], code: 'Đơn giản: “học sinh đọc sách”\nChi tiết: “Một học sinh tiểu học ngồi đọc sách dưới gốc cây phượng\nđỏ trong sân trường, nắng sớm xiên qua lá, góc nhìn ngang tầm mắt,\ntranh minh họa màu nước tươi sáng, khung dọc 4:5.\nTránh: chữ viết trong ảnh, bàn tay méo.”', terms: {'Mô tả hình ảnh (prompt ảnh)': 'câu mô tả để AI tạo ảnh'}},
        {title: 'Lỗi ảnh AI hay gặp', text: ['Bàn tay thừa ngón, chữ viết trong ảnh vô nghĩa, chi tiết nhỏ méo. Dùng chỉnh sửa vùng (chọn vùng lỗi, mô tả lại) để sửa.']},
        {title: 'Không bắt chước họa sĩ', text: ['Thêm tên họa sĩ nổi tiếng còn sống để bắt chước phong cách có thể vi phạm quyền và đạo đức sáng tạo. Mô tả phong cách bằng lời: “màu nước, nét mềm”.'], tip: 'Ghi “ảnh do AI tạo” khi dùng ảnh AI trên poster.'},
      ],
      lab: {type: 'brief', who: A, intro: 'Viết mô tả để AI tạo hình minh họa cho poster “Ngày Sách”.', sendLabel: '🖼️ Gửi mô tả cho AI (mô phỏng)', exampleLabel: 'Xem mô tả mẫu', resultTitle: 'AI: “Tôi sẽ tạo ảnh với các yếu tố:”', doneText: '✓ Mô tả đủ rõ: ảnh sẽ gần đúng ý ngay lần đầu.',
        fields: [
          {key: 'subject', label: '1. Chủ thể và hành động', placeholder: 'Ví dụ: hai bạn học sinh cùng đọc một cuốn sách', minLen: 12, any: ['học sinh', 'bạn', 'em', 'người', 'con', 'đọc', 'ngồi'], ask: 'Trong ảnh có ai, đang làm gì?'},
          {key: 'scene', label: '2. Bối cảnh và ánh sáng', placeholder: 'Ví dụ: góc thư viện, nắng chiều qua cửa sổ', minLen: 10, any: ['thư viện', 'sân', 'lớp', 'vườn', 'nắng', 'sáng', 'chiều', 'đèn'], ask: 'Ở đâu, ánh sáng thế nào?'},
          {key: 'style', label: '3. Phong cách và tỉ lệ khung', placeholder: 'Ví dụ: tranh minh họa phẳng, màu ấm, khung dọc 4:5', minLen: 10, any: ['tranh', 'minh họa', 'màu', 'khung', 'phong cách', '4:5', '1:1', '9:16'], ask: 'Phong cách nào, khung tỉ lệ nào?'},
          {key: 'avoid', label: '4. Điều cần tránh', placeholder: 'Ví dụ: không có chữ trong ảnh, không khuôn mặt người thật', minLen: 8, any: ['không', 'tránh'], ask: 'Có điều gì cần tránh?'},
        ],
        example: {subject: 'Một bạn nhỏ ôm chồng sách, cười tươi.', scene: 'Sân trường buổi sáng, nắng nhẹ, có cây phượng.', style: 'Tranh minh họa màu nước, tươi sáng, khung vuông 1:1.', avoid: 'Không có chữ viết trong ảnh, không giống người thật.'},
        plan: v => [`Chủ thể: ${v.subject}`, `Bối cảnh: ${v.scene}`, `Phong cách: ${v.style}`, `Tránh: ${v.avoid}`]},
    },
    quiz: [
      q('Mô tả ảnh tốt cho AI cần có?', ['Chủ thể, bối cảnh, ánh sáng, phong cách, tỉ lệ', 'Chỉ một từ', 'Tên họa sĩ nổi tiếng'], 0, 'Rõ thì ảnh đúng ý.'),
      q('Lỗi ảnh AI hay gặp là?', ['Bàn tay méo, chữ viết vô nghĩa', 'Màu quá đẹp', 'Ảnh quá nét'], 0, 'Phải kiểm tra chi tiết.'),
      q('Muốn sửa một chỗ lỗi trong ảnh AI, dùng?', ['Chỉnh sửa vùng', 'Tạo lại hoàn toàn mới mọi lần', 'Bỏ ảnh'], 0, 'Sửa đúng chỗ.'),
    ],
  },
  11: {
    minutes: '25–35 phút',
    steps: ['Biết AI xóa nền, xóa vật, mở rộng khung.', 'Phân biệt ảnh kỷ niệm, tin tức, quảng cáo.', 'Viết quy tắc chỉnh sửa của nhóm.', 'Ghi chú khi chỉnh ảnh để đưa tin.'],
    guided: {
      outcome: 'Dùng AI chỉnh sửa ảnh và biết chỉnh sửa nào được phép cho ảnh kỷ niệm, ảnh tin tức, ảnh quảng cáo.',
      analogy: 'Chỉnh ảnh giống trang điểm: trang điểm nhẹ cho đẹp là bình thường, nhưng đeo mặt nạ người khác rồi bảo là mình thì là nói dối.',
      walkthrough: [
        {title: 'AI chỉnh ảnh làm được gì?', text: ['Xóa nền, xóa vật thể (thùng rác phía sau), mở rộng khung ảnh, tăng độ nét.'], terms: {'Xóa nền': 'tách chủ thể khỏi phông phía sau'}},
        {title: 'Ba loại ảnh, ba quy tắc', text: ['Ảnh kỷ niệm lớp: xóa thùng rác phía sau thì được. Ảnh tin tức: không thêm, bớt người hay đổi bối cảnh. Ảnh quảng cáo: chỉnh đẹp được nhưng không làm sai sản phẩm.'], code: 'Chỉnh sửa            | Kỷ niệm | Tin tức | Quảng cáo\nXóa thùng rác sau lưng |   ✓     |   ✗     |    ✓\nThêm người không có mặt |   ✗     |   ✗     |    ✗\nLàm món ăn to gấp đôi |   –     |   ✗     |    ✗'},
        {title: 'Ghi chú', text: ['Ảnh dùng để đưa tin mà đã chỉnh bằng AI thì phải ghi chú, dù chỉnh nhỏ.'], tip: 'Chỉnh làm thay đổi sự thật (thêm người, đổi bối cảnh) trong ảnh tin tức là không trung thực.'},
      ],
      lab: {type: 'sort', intro: 'Chỉnh sửa nào được phép cho ảnh tin tức về buổi lễ của trường?', groups: ['Được phép', 'Không được phép'],
        items: [
          {text: 'Chỉnh độ sáng cho ảnh bớt tối.', group: 'Được phép', why: 'Không đổi sự thật.'},
          {text: 'Thêm thầy hiệu trưởng vào ảnh dù thầy vắng mặt.', group: 'Không được phép', why: 'Tạo sự kiện không có thật.'},
          {text: 'Cắt khung cho gọn.', group: 'Được phép', why: 'Không đổi nội dung.'},
          {text: 'Xóa băng rôn có lỗi chính tả trên sân khấu.', group: 'Không được phép', why: 'Thay đổi sự thật trong ảnh tin.'},
          {text: 'Ghép thêm đám đông cho “đông vui”.', group: 'Không được phép', why: 'Đánh lừa người xem.'},
        ]},
    },
    quiz: [
      q('Thêm người không có mặt vào ảnh tin tức là?', ['Không trung thực', 'Chỉnh sửa bình thường', 'Được nếu ảnh đẹp'], 0, 'Thay đổi sự thật.'),
      q('Ảnh kỷ niệm lớp, xóa thùng rác phía sau được không?', ['Được', 'Không được', 'Phải xin phép nhà trường'], 0, 'Không đổi sự thật quan trọng.'),
      q('Ảnh đưa tin đã chỉnh bằng AI thì?', ['Cần ghi chú', 'Không cần nói', 'Phải xóa'], 0, 'Minh bạch với người xem.'),
    ],
  },
  12: {
    minutes: '25–35 phút',
    steps: ['Biết tác phẩm có bản quyền ngay khi tạo ra.', 'Hiểu các điều kiện Creative Commons.', 'Lập bảng nguồn tài nguyên.', 'Thay tài nguyên không rõ giấy phép.'],
    guided: {
      outcome: 'Lập bảng nguồn cho ảnh, phông, nhạc trong dự án và chỉ dùng tài nguyên có giấy phép rõ ràng.',
      analogy: 'Dùng bài hát của người khác giống mượn xe đạp: phải hỏi chủ và theo điều kiện chủ đặt ra. Ghi “xe lấy trên mạng” không biến việc lấy xe thành hợp lệ.',
      walkthrough: [
        {title: 'Bản quyền có ngay khi tạo ra', text: ['Một bức ảnh, bài hát, phông chữ được bảo hộ ngay khi tác giả làm ra, không cần đăng ký.'], terms: {'Quyền tác giả': 'quyền của người sáng tạo với tác phẩm của mình'}},
        {title: 'Creative Commons', text: ['Giấy phép mở có điều kiện: BY (ghi công tác giả), NC (không dùng thương mại), ND (không sửa), SA (chia sẻ cùng giấy phép).'], code: 'Tài nguyên     | Tác giả  | Giấy phép   | Cách ghi công\nẢnh cây phượng | Nguyễn A | CC BY       | “Ảnh: Nguyễn A, CC BY”\nNhạc nền       | Kho X    | Miễn phí*   | *đọc điều khoản kho\nPhông chữ      | Google   | OFL         | không bắt buộc ghi'},
        {title: 'Bị tắt tiếng', text: ['Video giới thiệu trường dùng bài hát đang thịnh hành và bị nền tảng tắt tiếng. Dùng nhạc từ kho có giấy phép rõ ràng.'], tip: 'Ghi “nguồn: Internet” hay “không nhằm mục đích thương mại” không làm việc dùng trái phép trở thành hợp pháp.'},
      ],
      lab: {type: 'sort', intro: 'Tài nguyên nào dùng được cho video giới thiệu trường?', groups: ['Dùng được (đúng điều kiện)', 'Không nên dùng'],
        items: [
          {text: 'Nhạc từ kho miễn phí, giấy phép cho phép dùng trong video, có ghi công.', group: 'Dùng được (đúng điều kiện)', why: 'Giấy phép rõ ràng.'},
          {text: 'Bài hát đang thịnh hành tải từ mạng.', group: 'Không nên dùng', why: 'Có bản quyền, dễ bị tắt tiếng.'},
          {text: 'Ảnh CC BY, ghi tên tác giả đúng cách.', group: 'Dùng được (đúng điều kiện)', why: 'Đúng điều kiện ghi công.'},
          {text: 'Ảnh tìm trên mạng, ghi “nguồn: Internet”.', group: 'Không nên dùng', why: 'Không rõ giấy phép.'},
          {text: 'Ảnh lớp tự chụp, các bạn đã đồng ý.', group: 'Dùng được (đúng điều kiện)', why: 'Của mình, có đồng ý.'},
        ]},
    },
    quiz: [
      q('Tác phẩm có bản quyền khi nào?', ['Ngay khi tác giả tạo ra', 'Khi đăng ký ở nhà nước', 'Sau 10 năm'], 0, 'Không cần đăng ký.'),
      q('CC BY yêu cầu điều gì?', ['Ghi công tác giả', 'Không được dùng', 'Trả tiền'], 0, 'BY = ghi công.'),
      q('Ghi “nguồn: Internet” cho ảnh thì?', ['Chưa hợp lệ, cần giấy phép rõ', 'Hợp lệ', 'Đủ rồi'], 0, 'Phải biết giấy phép.'),
    ],
  },
  13: {
    minutes: '25–35 phút',
    steps: ['Chữ đủ lớn, tương phản cao.', 'Không chỉ dùng màu để truyền thông tin.', 'Viết alt text cho ảnh.', 'Thêm phụ đề cho video.'],
    guided: {
      outcome: 'Làm thiết kế mà nhiều người dùng được, kể cả người khiếm thị, khó phân biệt màu: chữ rõ, alt text, phụ đề.',
      analogy: 'Thiết kế dễ tiếp cận giống làm thêm lối đi cho xe lăn ở cổng trường: người đi bộ vẫn đi được, mà bạn ngồi xe lăn cũng vào được.',
      walkthrough: [
        {title: 'Thông tin nằm hết trong ảnh', text: ['Một bạn khiếm thị dùng trình đọc màn hình nhưng không biết bài đăng lịch thi nói gì, vì toàn bộ thông tin nằm trong ảnh.'], terms: {'Trình đọc màn hình': 'phần mềm đọc to nội dung trên màn hình cho người khiếm thị', 'Alt text': 'chữ mô tả ảnh, trình đọc màn hình đọc lên'}},
        {title: 'Viết alt text', text: ['Alt text nói thông tin mà ảnh truyền tải, không ghi “ảnh minh họa”.'], code: 'Ảnh lịch thi:\n✗ “Ảnh lịch thi”\n✓ “Lịch thi học kỳ 1: Toán thứ Hai 16/12, Văn thứ Ba 17/12,\n   Anh thứ Tư 18/12, thi lúc 7h30 tại phòng học của lớp.”\nẢnh trang trí (hoa lá): để alt text trống'},
        {title: 'Không chỉ dùng màu', text: ['Bảng “đỏ là chưa nộp, xanh là đã nộp” thì người khó phân biệt màu không đọc được. Thêm chữ hoặc ký hiệu ✓ ✗. Kiểm tra bằng chế độ xem thang xám.'], tip: 'Alt text không phải là “ảnh minh họa” hay lặp lại tiêu đề; nó phải nói được thông tin mà ảnh truyền tải.'},
      ],
      lab: {type: 'sort', intro: 'Alt text nào tốt, alt text nào chưa tốt?', groups: ['Tốt', 'Chưa tốt'],
        items: [
          {text: 'Ảnh biểu đồ: “Số học sinh đi xe đạp tăng từ 120 năm 2024 lên 180 năm 2026.”', group: 'Tốt', why: 'Nói thông tin chính.'},
          {text: 'Ảnh biểu đồ: “Biểu đồ”.', group: 'Chưa tốt', why: 'Không cho biết thông tin.'},
          {text: 'Ảnh poster: “Ngày hội đọc sách, 8h thứ Bảy 14/12 tại thư viện, quét mã để đăng ký.”', group: 'Tốt', why: 'Đủ thông tin trong poster.'},
          {text: 'Ảnh poster: “Ảnh minh họa”.', group: 'Chưa tốt', why: 'Vô nghĩa với người khiếm thị.'},
          {text: 'Ảnh lịch thi: lặp lại tiêu đề bài đăng “Lịch thi”.', group: 'Chưa tốt', why: 'Thiếu nội dung lịch.'},
        ]},
    },
    quiz: [
      q('Alt text dùng để?', ['Mô tả thông tin của ảnh cho người khiếm thị', 'Trang trí ảnh', 'Đặt tên tệp'], 0, 'Trình đọc màn hình đọc lên.'),
      q('Bảng chỉ dùng màu đỏ, xanh để báo trạng thái có vấn đề gì?', ['Người khó phân biệt màu không đọc được', 'Quá đẹp', 'Không vấn đề'], 0, 'Thêm chữ hoặc ký hiệu.'),
      q('Ảnh chỉ để trang trí (hoa lá) thì alt text?', ['Để trống', 'Viết thật dài', '“Ảnh minh họa”'], 0, 'Không mang thông tin.'),
    ],
  },
  14: {
    minutes: '2–3 buổi',
    steps: ['Làm 4 ấn phẩm cho một sự kiện.', 'Ghi chú ảnh AI, lập bảng nguồn.', 'Viết alt text cho mỗi ảnh.', 'Hỏi 3 người xem, sửa 2 điểm.'],
    guided: {
      outcome: 'Hoàn thành bộ 4 ấn phẩm truyền thông cho một sự kiện, đúng bản quyền, có ghi chú AI và dễ tiếp cận.',
      analogy: 'Bộ ấn phẩm giống bộ quần áo đi dự tiệc: áo, quần, giày, mũ khác nhau nhưng phải hợp nhau. Một món lạc tông là cả bộ kém đi.',
      walkthrough: [
        {title: '4 ấn phẩm', text: ['Tuần lễ “Đổi giấy vụn lấy cây xanh”: poster A4, bài đăng vuông, ảnh bìa 16:9, story 9:16. Cùng màu, phông, thông điệp.']},
        {title: 'Bảng nguồn và ghi chú AI', text: ['Mỗi tài nguyên một dòng: tên, tác giả, giấy phép. Ảnh AI ghi “ảnh minh họa do AI tạo”.'], tip: 'Dùng nhiều ảnh AI cho đẹp có thể làm người xem nghi ngờ tính xác thực của sự kiện có thật; ưu tiên ảnh thật của trường.'},
        {title: 'Dễ tiếp cận và người xem thật', text: ['Alt text cho mỗi ảnh, kiểm tra tương phản. Hỏi 3 người xem, sửa ít nhất 2 điểm theo góp ý.'], code: 'Góp ý 1: “Không thấy hạn đổi giấy ở đâu” → phóng to dòng ngày\nGóp ý 2: “Story bị nút trả lời che chữ” → dời chữ vào vùng an toàn'},
      ],
      lab: {type: 'order', intro: 'Xếp các bước làm bộ ấn phẩm truyền thông.', items: ['Xác định thông điệp và người xem', 'Làm poster A4 theo bộ nhận diện', 'Chuyển sang bài đăng, ảnh bìa, story', 'Lập bảng nguồn, ghi chú ảnh AI', 'Viết alt text, kiểm tra tương phản', 'Hỏi 3 người xem, sửa theo góp ý'], explain: 'Thông điệp, sản phẩm, minh bạch, dễ tiếp cận, người xem.'},
    },
    quiz: [
      q('Bộ ấn phẩm cho một sự kiện cần?', ['Thống nhất màu, phông, thông điệp', 'Mỗi ấn phẩm một kiểu', 'Càng nhiều hiệu ứng càng tốt'], 0, 'Như bộ quần áo hợp tông.'),
      q('Sự kiện có thật nên ưu tiên ảnh nào?', ['Ảnh thật của trường', 'Ảnh AI thật đẹp', 'Ảnh mạng'], 0, 'Tránh nghi ngờ tính xác thực.'),
      q('Story bị nút trả lời che chữ, cách sửa?', ['Dời chữ vào vùng an toàn', 'Làm chữ nhỏ lại', 'Bỏ story'], 0, 'Vùng an toàn.'),
    ],
  },
};
