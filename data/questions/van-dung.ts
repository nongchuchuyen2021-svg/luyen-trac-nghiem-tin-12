// Câu vận dụng bổ sung của Tin 12 (Bài 14–28). Chỉ dùng cho phần luyện theo bài
// (hàm getQuestions trong lib/questions.ts). Không thêm vào QUESTION_BANK vì 10
// đề thi thử cố định rút câu theo thứ tự trong đó, thêm vào sẽ làm đổi đề.
import type { Question } from "@/lib/types";

// c(câu hỏi, đáp án đúng, 3 phương án nhiễu, giải thích, mã minh hoạ nếu có)
type C = [q: string, dung: string, nhieu: [string, string, string], giaiThich: string, code?: string];

const CAU: Record<string, C[]> = {
  "bai-14": [
    ["Với đoạn mã sau, chữ trong thẻ `<p>` có cỡ bao nhiêu?", "32px", ["16px", "2px", "18px"], "Đơn vị em tính theo cỡ chữ của phần tử cha: 2 × 16px = 32px.", "<style>\n  div { font-size: 16px; }\n  div p { font-size: 2em; }\n</style>\n<div><p>Tin học</p></div>"],
    ["Đoạn văn cần thụt dòng đầu 30px và các dòng cách nhau gấp rưỡi cỡ chữ. Khai báo nào đúng?", "text-indent: 30px; line-height: 1.5;", ["line-height: 30px; text-indent: 1.5;", "text-align: 30px; line-height: 1.5;", "margin-left: 30px; font-size: 1.5;"], "text-indent thụt dòng đầu; line-height nhận số không đơn vị là bội của cỡ chữ. margin-left dời cả đoạn."],
  ],
  "bai-15": [
    ["Với CSS sau, những đoạn văn nào có chữ màu đỏ?", "Chỉ đoạn B", ["Đoạn A và B", "Đoạn B và C", "Cả ba đoạn"], "`h2 + p` chỉ chọn thẻ p đứng liền ngay sau h2, cùng phần tử cha.", "<style> h2 + p { color: red; } </style>\n<p>A</p>\n<h2>Tiêu đề</h2>\n<p>B</p>\n<p>C</p>"],
    ["Màu `rgb(0, 128, 0)` viết ở dạng thập lục phân là gì?", "#008000", ["#080000", "#000080", "#012800"], "128 trong hệ thập lục phân là 80. Thứ tự là đỏ, xanh lá, xanh dương nên được 00 80 00."],
  ],
  "bai-16": [
    ["Một khối có `width: 200px; padding: 10px; border: 5px solid black; margin: 20px;` và box-sizing mặc định. Chiều rộng tính cả viền là bao nhiêu?", "230px", ["200px", "270px", "215px"], "200 + 2 × 10 + 2 × 5 = 230px. margin nằm ngoài viền nên không tính. Chiều rộng 270px là khi cộng cả margin."],
    ["Với đoạn mã sau, dòng chữ có định dạng thế nào?", "Chữ đỏ, nền vàng", ["Chỉ chữ đỏ", "Chỉ nền vàng", "Không định dạng gì vì trùng thuộc tính class"], "Một phần tử thuộc nhiều lớp thì nhận định dạng của tất cả các lớp, viết cách nhau bằng dấu cách.", "<style>\n  .do { color: red; }\n  .vang { background-color: yellow; }\n</style>\n<p class=\"do vang\">Chú ý</p>"],
  ],
  "bai-17": [
    ["Chữ “Tin học” có màu gì?", "Xanh dương", ["Đỏ", "Xanh lá", "Đen"], "Trọng số của #a p là 101, của div .b là 11, của p là 1. Bộ chọn có trọng số lớn nhất thắng, không phụ thuộc thứ tự viết.", "<style>\n  #a p { color: blue; }\n  div .b { color: red; }\n  p { color: green; }\n</style>\n<div id=\"a\"><p class=\"b\">Tin học</p></div>"],
    ["Hai quy tắc `.menu a { color: red; }` rồi `.nav a { color: blue; }` cùng áp dụng cho một liên kết. Liên kết có màu gì và vì sao?", "Xanh dương, vì quy tắc viết sau thắng", ["Đỏ, vì quy tắc viết trước luôn được ưu tiên", "Đỏ, vì menu đứng trước nav trong bảng chữ cái", "Đen, vì hai quy tắc loại trừ nhau"], "Cả hai có trọng số 11. Khi bằng nhau, quy tắc xuất hiện sau cùng được áp dụng."],
  ],
  "bai-18": [
    ["Ba ô slogan đặt trong khối `.row` có `display: flex; flex-wrap: wrap;`. Mỗi ô có `width: 50%`. Các ô hiển thị thế nào?", "Hai ô hàng trên, một ô hàng dưới", ["Ba ô tự co lại trên cùng một hàng", "Mỗi ô một hàng", "Ô thứ ba bị ẩn"], "Tổng chiều rộng ba ô là 150%, vượt một hàng. flex-wrap: wrap cho phép ô thừa xuống hàng mới."],
    ["Trang chủ hiển thị đúng định dạng, nhưng trang `thanhvien/ds.html` thì không, dù chép nguyên dòng `<link rel=\"stylesheet\" href=\"css/style.css\">`. Vì sao?", "Đường dẫn sai, phải sửa thành ../css/style.css", ["Mỗi trang phải có một tệp CSS riêng của mình", "Thẻ link chỉ dùng được ở trang chủ", "Tệp CSS phải đổi tên khi dùng lần hai"], "Từ thư mục con phải lùi ra một cấp bằng ../ mới tới thư mục css."],
  ],
  "bai-19": [
    ["Máy tính bật lên nghe tiếng quạt nhưng màn hình đen. Người sửa chữa nên kiểm tra gì trước?", "Dây nối và nguồn của màn hình", ["Hệ điều hành, bằng cách cài lại ngay", "Thay bo mạch chủ", "Quét virus"], "Kiểm tra từ nguyên nhân đơn giản, dễ thử tới phức tạp. Chưa thấy hình thì chưa thể cài đặt hay quét virus."],
    ["Khách mang máy chạy chậm tới, trong máy có dữ liệu quan trọng. Trước khi cài lại hệ điều hành, kĩ thuật viên bắt buộc phải làm gì?", "Hỏi khách và sao lưu dữ liệu cần giữ", ["Xoá sạch ổ đĩa để cài cho nhanh", "Tự mở xem các tệp của khách để chọn giúp", "Nâng cấp RAM trước"], "Cài lại có thể làm mất dữ liệu. Tôn trọng riêng tư nghĩa là không tự ý xem tệp của khách."],
  ],
  "bai-20": [
    ["Máy chủ web của trường nhận hàng trăm nghìn yêu cầu mỗi giây từ nhiều địa chỉ lạ, học sinh không vào được. Đây là dấu hiệu của gì?", "Tấn công từ chối dịch vụ", ["Mất dữ liệu do hỏng ổ đĩa", "Lộ mật khẩu quản trị", "Lỗi trình duyệt của học sinh"], "Tấn công từ chối dịch vụ gửi lượng lớn yêu cầu làm máy chủ quá tải, người dùng thật không truy cập được."],
    ["Công ty yêu cầu: khi có sự cố, hệ thống phải chạy lại trong 1 giờ và chỉ mất tối đa dữ liệu của 1 ngày. Người quản trị hệ thống cần chuẩn bị gì?", "Sao lưu hằng ngày và diễn tập khôi phục", ["Sao lưu mỗi tháng một lần", "Mua máy chủ đắt tiền để không bao giờ hỏng", "Chờ sự cố xảy ra rồi lập kế hoạch"], "Mất tối đa 1 ngày dữ liệu đòi hỏi sao lưu hằng ngày. Có bản sao nhưng chưa thử thì chưa biết khôi phục mất bao lâu."],
  ],
  "bai-21": [
    ["Bạn Vân thích vẽ, học khá Toán và muốn làm việc với giao diện phần mềm. Hướng tìm hiểu nào phù hợp nhất để đưa vào bài trình bày hướng nghiệp?", "Thiết kế giao diện người dùng", ["Quản trị mạng", "Sửa chữa và bảo trì phần cứng", "Quản trị cơ sở dữ liệu"], "UX/UI kết hợp thẩm mĩ và tư duy logic, gần nhất với sở thích và mong muốn của bạn."],
    ["Khi tìm số liệu về nhu cầu nhân lực CNTT cho hội thảo, nguồn nào đáng tin cậy nhất?", "Báo cáo khảo sát có ghi năm và cách khảo sát", ["Bài đăng có nhiều lượt thích trên mạng xã hội", "Quảng cáo tuyển sinh của một trung tâm", "Bình luận trên diễn đàn"], "Số liệu cần có nguồn rõ ràng, có thời điểm và cách thu thập. Quảng cáo thường nêu số có lợi cho người bán."],
  ],
  "bai-22": [
    ["Thầy giáo muốn chiếu bài trình chiếu cho lớp xem trên máy chiếu, còn ghi chú chỉ hiện trên máy tính của thầy. Chọn chế độ hiển thị nào?", "Extend", ["Duplicate", "PC screen only", "Second screen only"], "Extend mở rộng thành hai màn hình có nội dung khác nhau. Duplicate chiếu y hệt nên lớp thấy cả ghi chú."],
    ["Ổ cắm thông minh đã cài đặt ở nhà. Em đang ở trường, điện thoại dùng 4G vẫn tắt được. Điều kiện nào bắt buộc phải có?", "Ổ cắm ở nhà đang được kết nối Internet", ["Điện thoại đang bật Bluetooth", "Điện thoại phải dùng Wi-Fi của trường", "Ổ cắm phải ở gần điện thoại"], "Lệnh đi từ điện thoại qua Internet, qua máy chủ của nhà cung cấp rồi tới ổ cắm. Bluetooth chỉ dùng được ở khoảng cách gần."],
  ],
  "bai-23": [
    ["Lớp em làm trang web giới thiệu du lịch Na Rì cho khách nước ngoài. Bước nào nên làm trước khi chọn màu và phông chữ?", "Xác định người xem cần thông tin gì", ["Mua tên miền", "Chèn thật nhiều ảnh đẹp vào trang chủ", "Viết chân trang"], "Mục đích và đối tượng quyết định nội dung; nội dung quyết định cách trình bày."],
    ["Trang web chọn chữ màu xám nhạt trên nền trắng cho “nhẹ nhàng”. Nhận xét nào hợp lí nhất?", "Khó đọc vì độ tương phản thấp", ["Đẹp vì ít màu", "Tốt vì màu nhạt giúp tiết kiệm điện", "Chỉ cần tăng số lượng ảnh"], "Chữ và nền phải tương phản đủ rõ, nhất là khi xem trên điện thoại ngoài trời."],
  ],
  "bai-24": [
    ["Ảnh nền phần đầu trang bị cắt mất đỉnh núi khi xem trên Google Sites. Cách xử lí phù hợp nhất là gì?", "Đổi điểm neo của ảnh lên phía trên", ["Đổi tên trang web", "Thêm favicon", "Tắt chế độ xem trước rồi mở lại trang"], "Điểm neo quyết định phần nào của ảnh được giữ lại khi khung bị thu hẹp."],
    ["Em đã sửa tiêu đề trang nhưng bạn mở địa chỉ trang web vẫn thấy tiêu đề cũ. Vì sao?", "Chưa xuất bản lại sau khi sửa", ["Google Sites không cho sửa tiêu đề", "Bạn phải có quyền chỉnh sửa", "Phải tạo trang web mới"], "Thay đổi trong bản nháp chỉ người chỉnh sửa thấy. Phải bấm Xuất bản (Công bố) để người xem thấy bản mới."],
  ],
  "bai-25": [
    ["Trang giới thiệu trường cần cho phụ huynh xem vị trí và bấm để chỉ đường. Chèn đối tượng nào?", "Bản đồ đã chọn đúng địa điểm trường", ["Ảnh chụp màn hình bản đồ khu vực trường", "Đường kẻ phân cách", "Mục lục"], "Bản đồ nhúng cho phép phóng to, mở chỉ đường. Ảnh chụp chỉ để nhìn."],
    ["Trong phần thân trang, em muốn các câu hỏi thường gặp chỉ hiện câu trả lời khi người xem bấm vào. Nên chèn thành phần nào?", "Văn bản thu gọn được", ["Băng chuyền hình ảnh", "Mục lục", "Nút có đường liên kết ra ngoài"], "Văn bản thu gọn được cho phép mở, đóng từng phần nội dung ngay trên trang."],
  ],
  "bai-26": [
    ["Trang web có Trang chủ, Địa điểm (gồm Động Nàng Tiên, Thác Nà Đăng) và Liên hệ. Tổ chức nào hợp lí?", "Động Nàng Tiên, Thác Nà Đăng là trang con của Địa điểm", ["Cả năm trang ngang cấp nhau trên thanh điều hướng chính", "Địa điểm là trang con của Động Nàng Tiên", "Liên hệ là trang con của Thác Nà Đăng"], "Trang con thể hiện nội dung chi tiết thuộc về trang cha, giúp thanh điều hướng gọn và dễ tìm."],
    ["Liên kết “Đọc tiếp” ở trang chủ mở nhầm sang trang khác. Cần sửa ở đâu?", "Ở liên kết gắn với cụm từ “Đọc tiếp”", ["Ở tên và địa chỉ của trang chủ", "Ở nội dung trang con, xoá đi rồi viết lại", "Ở ảnh nền phần đầu trang"], "Chỉ địa chỉ đích của liên kết sai nên chỉ cần sửa liên kết."],
  ],
  "bai-27": [
    ["Biểu mẫu cần hỏi “Em thích những môn nào?”, cho chọn nhiều môn. Chọn loại câu hỏi nào trong Google Forms?", "Hộp kiểm", ["Trắc nghiệm", "Menu thả xuống", "Trả lời ngắn"], "Trắc nghiệm và menu thả xuống chỉ chọn được một. Hộp kiểm cho chọn nhiều đáp án và dễ thống kê hơn trả lời tự do."],
    ["Lớp thu 45 phản hồi qua Forms và cần tính tỉ lệ hài lòng theo từng khối lớp. Cách làm thuận tiện nhất là gì?", "Liên kết với trang tính rồi lọc theo khối", ["Mở từng câu trả lời ở mục Cá nhân và ghi tay", "Yêu cầu mọi người làm lại", "Chụp màn hình phần Tóm tắt trong Forms"], "Trang tính cho phép lọc và tính toán theo nhóm, trong khi phần Tóm tắt chỉ gộp chung mọi người."],
  ],
  "bai-28": [
    ["Nhóm em xem trước trang web trên điện thoại thì thấy bảng số liệu bị tràn, phải kéo ngang rất khó đọc. Hướng xử lí tốt nhất là gì?", "Chia nhỏ bảng hoặc đổi thành danh sách", ["Ghi chú “chỉ xem trên máy tính”", "Giảm cỡ chữ xuống thật nhỏ cho vừa bảng", "Xoá toàn bộ số liệu"], "Nhiều người xem bằng điện thoại nên nội dung phải đọc được trên màn hình nhỏ."],
    ["Trước khi nộp trang web nhóm, việc kiểm tra nào phát hiện được lỗi quyền truy cập?", "Mở địa chỉ trang bằng cửa sổ ẩn danh, không đăng nhập", ["Xem trong giao diện chỉnh sửa", "Hỏi bạn cùng nhóm đang có quyền chỉnh sửa", "Đếm số trang con"], "Người trong nhóm luôn xem được. Cửa sổ ẩn danh cho thấy đúng những gì người lạ nhìn thấy."],
  ],
};

export const VAN_DUNG: Record<string, Question[]> = Object.fromEntries(
  Object.entries(CAU).map(([bai, ds]) => [
    bai,
    ds.map(([q, dung, nhieu, explain, code], i) => ({
      id: `${bai}-vd${i + 1}`,
      difficulty: "van-dung" as const,
      q,
      ...(code ? { code } : {}),
      options: [dung, ...nhieu] as Question["options"],
      answer: 0 as const, // phương án được trộn khi hiển thị
      explain,
    })),
  ])
);
