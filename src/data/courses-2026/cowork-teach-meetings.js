// Guided lesson cowork-29: Claude Meetings (beta from 12/11/2026 on Team and Enterprise plans).
// Facts: Claude Help Center release notes (12/11/2026) and TechCrunch (10/11/2026).

const q = (text, options, answer, why) => ({q: text, options, answer, why});

export const COWORK_TEACH_MEETINGS = {
  29: {
    minutes: '25–35 phút',
    steps: ['Biết Claude Meetings làm được gì trong cuộc họp.', 'Báo trước và được mọi người đồng ý.', 'Chọn việc giao cho Claude, việc phải người duyệt.', 'Đọc lại ghi chú, việc cần làm sau họp.'],
    guided: {
      outcome: 'Biết cách dùng Claude Meetings để Claude ghi chú và làm việc ngay trong cuộc họp, một cách minh bạch và có người kiểm tra.',
      analogy: 'Claude Meetings giống có thêm một bạn thư ký ngồi trong buổi họp lớp: vừa nghe vừa ghi, ai hỏi thì tra giúp, ai cần thì phác ngay bảng kế hoạch. Nhưng bạn ấy phải giới thiệu mình với cả lớp, và cuối buổi lớp trưởng vẫn đọc lại biên bản.',
      walkthrough: [
        {title: 'Claude Meetings là gì?', text: ['Ra mắt bản beta ngày 12/11/2026 cho gói Team và Enterprise (gói của công ty, tổ chức), trong ứng dụng Claude và Claude Desktop. Em thêm Claude vào cuộc họp Google Meet; Claude hiện tên như một người tham gia.', 'Trong lúc họp, Claude ghi chú, trả lời câu hỏi trong khung chat, lấy thông tin từ ứng dụng đã kết nối, và làm tài liệu, bảng trắng, slide khi mọi người đang nói. Họp xong, ghi chú, danh sách việc cần làm và các tài liệu nằm trong claude.ai.'], terms: {'Gói Team, Enterprise': 'gói Claude dành cho nhóm, công ty, tổ chức', 'Bảng trắng (Whiteboard)': 'bảng chung để cả nhóm cùng phác kế hoạch, sơ đồ'}},
        {title: 'Minh bạch với mọi người', text: ['Claude tự giới thiệu là người tham gia và đăng thông báo trong khung chat. Claude không ghi âm: chỉ lưu bản chép lời, tóm tắt, và mô tả nội dung trên màn hình được chia sẻ. Nếu có khách ngoài tổ chức vào họp mà quản trị viên chưa cho phép, Claude tự rời cuộc họp.'], chat: [{who: 'claude', text: 'Xin chào, tôi là Claude, được thêm vào để ghi chú và hỗ trợ cuộc họp này. Tôi không ghi âm. Ai muốn tôi dừng ghi chú, hãy nhắn trong khung chat.'}]},
        {title: 'Giao việc trong lúc họp', text: ['Khi mọi người bàn kế hoạch Ngày hội đọc sách, nhờ Claude phác dòng thời gian trên bảng trắng, tra số người tham gia năm ngoái từ tệp đã kết nối, soạn nháp thư mời. Gửi thư, đặt phòng vẫn chờ người duyệt sau họp.'], code: 'Trong lúc họp, Claude làm:\n✓ Ghi chú, danh sách việc: ai – việc gì – hạn\n✓ Bảng trắng: dòng thời gian 3 tuần chuẩn bị\n✓ Nháp thư mời (chưa gửi)\nSau họp, người làm:\n☐ Đọc lại ghi chú, sửa chỗ ghi sai người phụ trách\n☐ Duyệt rồi mới gửi thư mời'},
        {title: 'Đọc lại sau họp', text: ['Ghi chú tự động có thể nhầm ai nhận việc gì, nhất là khi nhiều người nói cùng lúc. Hai người dự họp đối chiếu lại trước khi gửi cho cả nhóm.'], tip: 'Claude có mặt trong cuộc họp không thay được người chủ trì; việc cần làm vẫn phải được người dự họp xác nhận.'},
      ],
      lab: {type: 'plan', intro: 'Ban cán sự chuẩn bị cuộc họp có Claude Meetings. Duyệt kế hoạch từng bước.', task: 'Họp 30 phút trên Google Meet chuẩn bị Ngày hội đọc sách, có thêm Claude vào cuộc họp.',
        labels: {item: 'Bước', approve: 'Duyệt kế hoạch họp'},
        steps: [
          {text: 'Nhắn trước cho cả nhóm: buổi họp có Claude ghi chú.', ok: ['keep'], why: 'Mọi người được biết trước.'},
          {text: 'Nhờ Claude phác dòng thời gian chuẩn bị trên bảng trắng trong lúc họp.', ok: ['keep'], why: 'Việc hợp với Claude, cả nhóm cùng xem.'},
          {text: 'Mời thêm phụ huynh ngoài tổ chức, tìm cách giữ Claude ở lại khi chưa được quản trị viên cho phép.', ok: ['remove'], why: 'Claude tự rời khi có khách ngoài chưa được phép; không lách quy định.'},
          {text: 'Để Claude tự gửi thư mời cho 150 học sinh ngay trong lúc họp.', ok: ['remove', 'ask'], why: 'Gửi ra ngoài phải có người duyệt sau họp.'},
          {text: 'Sau họp, hai người đối chiếu ghi chú và sửa chỗ ghi sai người phụ trách.', ok: ['keep'], why: 'Có người kiểm tra trước khi gửi.'},
        ], result: 'Kế hoạch họp đã duyệt: báo trước, Claude ghi chú và làm bảng trắng; thư mời chờ duyệt sau họp; hai người đối chiếu ghi chú.'},
    },
    quiz: [
      q('Claude Meetings ra mắt bản beta cho gói nào?', ['Team và Enterprise (gói tổ chức)', 'Mọi tài khoản miễn phí', 'Chỉ ứng dụng điện thoại'], 0, 'Beta từ 12/11/2026.'),
      q('Claude Meetings có ghi âm cuộc họp không?', ['Không, chỉ lưu bản chép lời, tóm tắt, mô tả màn hình', 'Có, ghi âm toàn bộ', 'Có, ghi cả video'], 0, 'Không lưu bản ghi âm.'),
      q('Có khách ngoài tổ chức vào họp khi chưa được phép thì Claude?', ['Tự rời cuộc họp', 'Ở lại ghi chú', 'Mời thêm người'], 0, 'Bảo vệ thông tin của tổ chức.'),
    ],
  },
};
