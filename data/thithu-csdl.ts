import type { Question, TFQuestion } from "@/lib/types";

// Ngân hàng câu hỏi chủ đề "11E — Giới thiệu các hệ cơ sở dữ liệu", SGK Tin
// học 11 ICT (Kết nối tri thức): CSDL_MCQ bám Bài 10–15 (trang 49–77),
// CSDL_TF_THUC_HANH bám Bài 17 (trang 81–85, MySQL/HeidiSQL).
//
// Soạn RIÊNG cho tính năng Thi thử QĐ 764 (xem lib/thithu.ts) — đây là chủ đề
// duy nhất trong ma trận D1/D2 mà web này (chỉ dạy lớp 12) không có sẵn.
// KHÔNG đăng ký vào data/curriculum.ts / lib/questions.ts / lib/extras.ts vì
// không phải một bài luyện tập độc lập của chương trình lớp 12 — chỉ dùng
// làm nguồn trộn đề cho /thi-thu, không hiện thành thẻ bài trên trang chủ.
//
// Quy mô "vừa đủ dùng" (đã bàn với giáo viên 2026-08-07): không soạn đầy đủ
// từng bài theo khuôn 16-19 câu/bài như lớp 12, mà gộp thành một ngân hàng
// chung đủ đa dạng để trộn ngẫu nhiên 4 câu D1 và 1 câu D2 mỗi lần thi.

export const CSDL_MCQ: Question[] = [
  {
    id: "csdl-01",
    q: "Theo SGK, cơ sở dữ liệu (CSDL) là gì?",
    options: [
      "Tập dữ liệu liên quan, lưu trữ có tổ chức trên máy tính",
      "Phần mềm chuyên dụng dùng để quản lí và khai thác dữ liệu",
      "Toàn bộ các tệp văn bản được lưu trữ trên máy tính cá nhân",
      "Một ngôn ngữ lập trình dùng riêng để truy vấn dữ liệu",
    ],
    answer: 0,
    explain:
      "SGK định nghĩa: **CSDL là một tập hợp dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính**. Phần mềm quản lí dữ liệu là hệ quản trị CSDL, không phải CSDL.",
  },
  {
    id: "csdl-02",
    q: "Hạn chế việc lưu trữ trùng lặp cùng một dữ liệu ở nhiều nơi thể hiện thuộc tính nào của CSDL?",
    options: ["Tính độc lập dữ liệu", "Tính không dư thừa", "Tính toàn vẹn", "Tính nhất quán"],
    answer: 1,
    explain:
      "**Tính không dư thừa** yêu cầu hạn chế lưu trữ dữ liệu trùng lặp — dữ liệu trùng lặp vừa tốn dung lượng vừa dễ dẫn tới ghi nhầm, sai lệch giữa các bản sao.",
  },
  {
    id: "csdl-03",
    q: "Khả năng phần mềm ứng dụng không cần sửa lại khi cách tổ chức, lưu trữ dữ liệu bên trong CSDL thay đổi, gọi là gì?",
    options: ["Tính cấu trúc", "Tính toàn vẹn", "Tính độc lập dữ liệu", "Tính bảo mật"],
    answer: 2,
    explain:
      "**Tính độc lập dữ liệu**: các mô đun phần mềm ứng dụng không cần biết chi tiết kĩ thuật lưu trữ, nên không phải sửa lại khi cách tổ chức dữ liệu bên trong CSDL thay đổi.",
  },
  {
    id: "csdl-04",
    q: "Yêu cầu \"điểm đánh giá phải là số không âm và nhỏ hơn hoặc bằng 10\" là ví dụ của thuộc tính nào?",
    options: ["Tính nhất quán", "Tính toàn vẹn", "Tính cấu trúc", "Tính không dư thừa"],
    answer: 1,
    explain:
      "**Tính toàn vẹn** yêu cầu các giá trị dữ liệu lưu trữ phải thoả mãn những ràng buộc cụ thể tuỳ thực tế mà nó phản ánh — như giới hạn điểm số không âm và không vượt quá thang điểm.",
  },
  {
    id: "csdl-05",
    q: "Hiện tượng tiền đã bị trừ ở tài khoản chuyển đi nhưng chưa cộng vào tài khoản nhận là vi phạm thuộc tính nào?",
    options: ["Tính nhất quán", "Tính độc lập dữ liệu", "Tính cấu trúc", "Tính bảo mật và an toàn"],
    answer: 0,
    explain:
      "**Tính nhất quán** đòi hỏi dữ liệu phải đúng đắn sau các thao tác cập nhật, kể cả khi có sự cố xảy ra giữa chừng — ví dụ giao dịch chuyển tiền phải hoàn tất trọn vẹn ở cả hai tài khoản.",
  },
  {
    id: "csdl-06",
    q: "Việc chỉ cho phép người có thẩm quyền mới được truy xuất, sửa đổi số dư tài khoản ngân hàng thể hiện thuộc tính nào của CSDL?",
    options: ["Tính bảo mật và an toàn", "Tính không dư thừa", "Tính cấu trúc", "Tính độc lập dữ liệu"],
    answer: 0,
    explain:
      "**Tính bảo mật và an toàn** yêu cầu dữ liệu được bảo vệ, ngăn chặn truy xuất trái phép; đồng thời dữ liệu phải được bảo vệ để không dễ bị sai lạc, mất mát.",
  },
  {
    id: "csdl-07",
    q: "Hệ quản trị CSDL (hệ QTCSDL) là gì?",
    options: [
      "Là chính bản thân tập dữ liệu được lưu trữ trong hệ thống",
      "Là phần mềm chuyên dụng hỗ trợ tạo lập, cập nhật và truy xuất CSDL",
      "Là một mô hình tổ chức dữ liệu dưới dạng các bảng có quan hệ",
      "Là thiết bị phần cứng chuyên dùng để lưu trữ cơ sở dữ liệu",
    ],
    answer: 1,
    explain:
      "Hệ QTCSDL (Database Management System) là **phần mềm chuyên dụng** giúp người dùng tạo lập, cập nhật, truy xuất, bảo mật và an toàn CSDL — không phải bản thân dữ liệu hay thiết bị lưu trữ.",
  },
  {
    id: "csdl-08",
    q: "Cho phép khai báo CSDL, tạo lập và sửa đổi cấu trúc bên trong mỗi CSDL là công việc của nhóm chức năng nào?",
    options: [
      "Nhóm chức năng định nghĩa dữ liệu",
      "Nhóm chức năng cập nhật, truy xuất dữ liệu",
      "Nhóm chức năng bảo mật, an toàn CSDL",
      "Nhóm chức năng giao diện lập trình ứng dụng",
    ],
    answer: 0,
    explain:
      "**Nhóm chức năng định nghĩa dữ liệu** cho phép khai báo CSDL, tạo lập và sửa đổi kiến trúc bên trong mỗi CSDL, cùng cài đặt các ràng buộc để kiểm soát tính đúng đắn của dữ liệu.",
  },
  {
    id: "csdl-09",
    q: "Chức năng thêm, xoá, sửa dữ liệu và lấy dữ liệu ra theo các tiêu chí khác nhau thuộc nhóm nào của hệ QTCSDL?",
    options: [
      "Nhóm chức năng định nghĩa dữ liệu",
      "Nhóm chức năng cập nhật, truy xuất dữ liệu",
      "Nhóm chức năng bảo mật, an toàn CSDL",
      "Nhóm chức năng giao diện lập trình ứng dụng",
    ],
    answer: 1,
    explain:
      "**Nhóm chức năng cập nhật, truy xuất dữ liệu** gồm chức năng cập nhật dữ liệu (thêm, xoá, sửa) và chức năng truy xuất dữ liệu theo những tiêu chí khác nhau.",
  },
  {
    id: "csdl-10",
    q: "Cung cấp phương tiện sao lưu dự phòng (backup) để khôi phục dữ liệu khi có sự cố là chức năng thuộc nhóm nào?",
    options: [
      "Nhóm chức năng định nghĩa dữ liệu",
      "Nhóm chức năng giao diện lập trình ứng dụng",
      "Nhóm chức năng cập nhật, truy xuất dữ liệu",
      "Nhóm chức năng bảo mật, an toàn CSDL",
    ],
    answer: 3,
    explain:
      "**Nhóm chức năng bảo mật, an toàn CSDL** kiểm soát quyền truy cập, kiểm soát giao dịch tranh chấp, và cung cấp phương tiện sao lưu dự phòng để khôi phục dữ liệu khi cần.",
  },
  {
    id: "csdl-11",
    q: "Một hệ CSDL gồm những thành phần nào?",
    options: [
      "Chỉ gồm duy nhất bản thân tập dữ liệu được lưu trữ",
      "CSDL, hệ quản trị CSDL và các phần mềm ứng dụng CSDL",
      "Chỉ gồm hệ quản trị CSDL và phần cứng máy chủ",
      "Máy chủ lưu trữ, mạng máy tính và người quản trị hệ thống",
    ],
    answer: 1,
    explain:
      "SGK nêu: một hệ thống gồm **ba thành phần — CSDL, hệ quản trị CSDL (hệ QTCSDL) và các phần mềm ứng dụng CSDL** — được gọi là một hệ CSDL.",
  },
  {
    id: "csdl-12",
    q: "Hệ CSDL mà toàn bộ CSDL được lưu trữ tập trung trên một máy tính, được gọi là gì?",
    options: ["Hệ CSDL phân tán", "Hệ CSDL tập trung", "Hệ CSDL trực tuyến", "Hệ CSDL cục bộ"],
    answer: 1,
    explain:
      "**Hệ CSDL tập trung** là hệ CSDL mà CSDL được lưu trữ tập trung trên một máy tính — bao gồm cả các CSDL một người dùng như CSDL của Microsoft Access.",
  },
  {
    id: "csdl-13",
    q: "So với hệ CSDL tập trung, hệ CSDL phân tán có ưu điểm nổi bật nào?",
    options: [
      "Chi phí duy trì luôn thấp hơn hẳn hệ CSDL tập trung",
      "Không bao giờ xảy ra sự cố mất dữ liệu ở bất kì trạm nào",
      "Dễ dàng mở rộng, tính sẵn sàng và độ tin cậy được nâng cao",
      "Việc bảo đảm tính nhất quán dữ liệu trở nên đơn giản hơn",
    ],
    answer: 2,
    explain:
      "Hệ CSDL phân tán **dễ dàng mở rộng** (bổ sung trạm mới mà không ảnh hưởng trạm đang hoạt động) và có **tính sẵn sàng, độ tin cậy cao hơn** nhờ dữ liệu được sao lưu ở nhiều trạm khác nhau.",
  },
  {
    id: "csdl-14",
    q: "Trong CSDL quan hệ, mỗi hàng của một bảng được gọi là gì?",
    options: ["Trường (field)", "Bản ghi (record)", "Khoá chính", "Kiểu dữ liệu"],
    answer: 1,
    explain:
      "Mỗi hàng của bảng được gọi là một **bản ghi (record)** — tập hợp các thông tin về một đối tượng cụ thể. Mỗi cột mới là **trường (field)**, thể hiện một thuộc tính.",
  },
  {
    id: "csdl-15",
    q: "Trường hay nhóm trường có giá trị không trùng nhau tại các bản ghi, dùng để xác định duy nhất một bản ghi, được gọi là gì?",
    options: ["Khoá ngoài của bảng", "Kiểu dữ liệu của trường", "Khoá của bảng", "Liên kết dữ liệu"],
    answer: 2,
    explain:
      "SGK định nghĩa: trường hay nhóm trường mà giá trị của chúng tại các bản ghi không trùng nhau, xác định duy nhất một bản ghi, được gọi là **khoá của bảng**.",
  },
  {
    id: "csdl-16",
    q: "Trường hay nhóm trường của một bảng A trở thành khoá chính ở một bảng B khác, được gọi là gì đối với bảng A?",
    options: ["Khoá chính của bảng A", "Khoá ngoài của bảng A", "Bản ghi của bảng A", "Kiểu dữ liệu của bảng A"],
    answer: 1,
    explain:
      "Khi trường (hay nhóm trường) của bảng A làm thành khoá chính ở một bảng khác (B), trường đó được gọi là **khoá ngoài** của bảng A. Nhờ khoá ngoài, hai bảng A và B có quan hệ với nhau.",
  },
  {
    id: "csdl-17",
    q: "Việc dùng khoá ngoài để ghép nối dữ liệu giữa hai bảng trong CSDL quan hệ được gọi là gì?",
    options: ["Chuẩn hoá dữ liệu", "Sao lưu dữ liệu", "Liên kết (join) dữ liệu", "Phân quyền dữ liệu"],
    answer: 2,
    explain:
      "Việc dùng khoá ngoài của bảng để ghép nối dữ liệu giữa các bảng với nhau được gọi là **liên kết (join) dữ liệu theo khoá**.",
  },
  {
    id: "csdl-18",
    q: "Ngôn ngữ truy vấn có cấu trúc dùng phổ biến để định nghĩa, cập nhật, truy xuất dữ liệu trong các hệ QTCSDL quan hệ có tên gọi là gì?",
    options: ["HTML", "SQL", "CSS", "Python"],
    answer: 1,
    explain:
      "**SQL (Structured Query Language)** là ngôn ngữ truy vấn chuẩn được hầu hết các hệ QTCSDL quan hệ sử dụng, gồm ba thành phần: DDL (định nghĩa dữ liệu), DML (thao tác dữ liệu) và DCL (kiểm soát dữ liệu).",
  },
  {
    id: "csdl-19",
    q: "Trong SQL, câu lệnh nào dùng để khai báo khoá chính cho một bảng?",
    options: ["FOREIGN KEY", "SELECT", "PRIMARY KEY", "DELETE FROM"],
    answer: 2,
    explain:
      "**PRIMARY KEY** dùng để khai báo khoá chính. `FOREIGN KEY … REFERENCES …` dùng khai báo khoá ngoài, `SELECT` để truy xuất dữ liệu, `DELETE FROM` để xoá dòng dữ liệu.",
  },
  {
    id: "csdl-20",
    q: "Câu lệnh SQL nào dùng để thêm một dòng dữ liệu mới vào bảng?",
    options: ["UPDATE … SET", "DELETE FROM", "INSERT INTO … VALUES", "CREATE TABLE"],
    answer: 2,
    explain:
      "**INSERT INTO <tên bảng> VALUES <danh sách giá trị>** thêm dữ liệu mới vào bảng. `UPDATE` dùng để sửa, `DELETE FROM` dùng để xoá, `CREATE TABLE` dùng để khởi tạo bảng mới.",
  },
  {
    id: "csdl-21",
    q: "Trong câu lệnh SELECT của SQL, mệnh đề WHERE có tác dụng gì?",
    options: [
      "Sắp xếp các dòng kết quả theo thứ tự chỉ định",
      "Chỉ định chọn ra các dòng thoả mãn điều kiện xác định",
      "Liên kết dữ liệu các bảng theo khoá tương ứng",
      "Chỉ định tên bảng cần lấy dữ liệu ra",
    ],
    answer: 1,
    explain:
      "**WHERE <điều kiện chọn>** chỉ định chọn ra chỉ các dòng thoả mãn điều kiện xác định. Sắp xếp là việc của `ORDER BY`, liên kết bảng là `INNER JOIN`, còn tên bảng khai báo ở `FROM`.",
  },
  {
    id: "csdl-22",
    q: "Trong SQL, cặp câu lệnh nào dùng để cấp quyền và thu hồi quyền truy cập CSDL của người dùng?",
    options: ["SELECT và DELETE", "CREATE và ALTER", "GRANT và REVOKE", "INSERT và UPDATE"],
    answer: 2,
    explain:
      "Thành phần DCL của SQL dùng **GRANT** (cấp quyền cho người dùng) và **REVOKE** (thu hồi quyền đối với người dùng) để kiểm soát quyền truy cập CSDL.",
  },
  {
    id: "csdl-23",
    q: "Xây dựng chính sách phân quyền: một số người chỉ được xem dữ liệu, một số khác được thêm/sửa/xoá, là biện pháp thuộc nội dung nào?",
    options: ["Bảo mật hệ CSDL", "Chuẩn hoá cấu trúc bảng", "Tối ưu hoá truy vấn dữ liệu", "Sao lưu dữ liệu định kì"],
    answer: 0,
    explain:
      "Xây dựng danh sách nhóm người dùng với quyền hạn khác nhau (chỉ xem, được thêm, được xoá/sửa, toàn quyền) chính là công việc **xây dựng chính sách bảo mật CSDL**.",
  },
  {
    id: "csdl-24",
    q: "Vì sao các hệ CSDL cần được sao lưu dữ liệu định kì?",
    options: [
      "Để tăng tốc độ truy vấn dữ liệu của hệ QTCSDL",
      "Để phòng ngừa mất dữ liệu khi thiết bị lưu trữ gặp sự cố",
      "Để giảm dung lượng lưu trữ mà CSDL đang chiếm dụng",
      "Để tự động cấp quyền truy cập cho người dùng mới",
    ],
    answer: 1,
    explain:
      "Thiết bị lưu trữ có thể gặp sự cố (quá tuổi thọ, hư hỏng…) khiến dữ liệu khó khôi phục. **Sao lưu định kì** ra thiết bị dự phòng giúp phục hồi dữ liệu từ bản sao lưu gần nhất khi sự cố xảy ra.",
  },
  {
    id: "csdl-25",
    q: "Thuộc tính nào của CSDL yêu cầu dữ liệu phải được tổ chức theo một cấu trúc xác định (như dạng bảng gồm hàng và cột)?",
    options: ["Tính cấu trúc", "Tính không dư thừa", "Tính độc lập dữ liệu", "Tính bảo mật"],
    answer: 0,
    explain:
      "**Tính cấu trúc** yêu cầu dữ liệu được lưu trữ theo một cấu trúc rõ ràng, thống nhất (ví dụ mô hình quan hệ lưu dưới dạng bảng), giúp việc tìm kiếm và xử lí hiệu quả.",
  },
  {
    id: "csdl-26",
    q: "Trong CSDL quan hệ, một bảng có thể có tối đa bao nhiêu khoá chính (PRIMARY KEY)?",
    options: ["Không giới hạn số lượng khoá chính", "Tối đa 2 khoá chính", "Chỉ có duy nhất 1 khoá chính (có thể gồm 1 hoặc nhiều trường)", "Bắt buộc phải có ít nhất 2 khoá chính"],
    answer: 2,
    explain:
      "Mỗi bảng trong CSDL quan hệ chỉ có **duy nhất một khoá chính**, nhưng khoá chính đó có thể là một trường đơn (VD: `MaHS`) hoặc một nhóm nhiều trường gộp lại (khoá ghép, VD: `MaHS, MaMon`).",
  },
  {
    id: "csdl-27",
    q: "Giá trị của trường làm khoá chính (PRIMARY KEY) trong một bảng phải thoả mãn điều kiện nào sau đây?",
    options: [
      "Có thể để trống (NULL) nhưng không được trùng nhau",
      "Không được trùng nhau và không được để trống (NOT NULL)",
      "Bắt buộc phải là kiểu số nguyên tự tăng",
      "Có thể trùng nhau nếu hai bản ghi khác ngày tạo",
    ],
    answer: 1,
    explain:
      "Khoá chính dùng để định danh duy nhất mỗi bản ghi nên giá trị của nó **không được trùng lặp** giữa các dòng và **không được để trống (NULL)**.",
  },
  {
    id: "csdl-28",
    q: "Trong câu lệnh SQL SELECT, mệnh đề ORDER BY dùng để làm gì?",
    options: [
      "Lọc các dòng dữ liệu thoả mãn điều kiện",
      "Sắp xếp các dòng kết quả theo thứ tự tăng dần hoặc giảm dần",
      "Xoá các dòng bị trùng lặp trong kết quả",
      "Gộp hai bảng dữ liệu theo khoá ngoài",
    ],
    answer: 1,
    explain:
      "**ORDER BY <tên trường> [ASC | DESC]** dùng để sắp xếp kết quả truy vấn theo thứ tự tăng dần (`ASC`, mặc định) hoặc giảm dần (`DESC`).",
  },
  {
    id: "csdl-29",
    q: "Để sắp xếp danh sách học sinh theo điểm trung bình từ cao xuống thấp trong SQL, ta viết mệnh đề nào?",
    options: [
      "ORDER BY DiemTB ASC",
      "ORDER BY DiemTB DESC",
      "SORT BY DiemTB HIGH",
      "GROUP BY DiemTB DESC",
    ],
    answer: 1,
    explain:
      "Từ khoá **DESC** (Descending) sắp xếp theo thứ tự giảm dần (từ cao xuống thấp), còn `ASC` (Ascending) sắp xếp tăng dần.",
  },
  {
    id: "csdl-30",
    q: "Trong SQL, nhóm câu lệnh DDL (Data Definition Language) bao gồm những lệnh nào sau đây?",
    options: [
      "SELECT, INSERT, UPDATE",
      "GRANT, REVOKE",
      "CREATE, ALTER, DROP",
      "JOIN, WHERE, ORDER BY",
    ],
    answer: 2,
    explain:
      "**DDL (Ngôn ngữ định nghĩa dữ liệu)** gồm `CREATE` (tạo mới), `ALTER` (sửa đổi cấu trúc), `DROP` (xoá CSDL/bảng). `SELECT/INSERT/UPDATE` thuộc DML; `GRANT/REVOKE` thuộc DCL.",
  },
  {
    id: "csdl-31",
    q: "Câu lệnh nào trong SQL dùng để sửa đổi dữ liệu của các bản ghi đã tồn tại trong bảng?",
    options: ["INSERT INTO", "ALTER TABLE", "UPDATE ... SET", "CREATE TABLE"],
    answer: 2,
    explain:
      "**UPDATE <tên bảng> SET <trường = giá trị> WHERE <điều kiện>** dùng để cập nhật giá trị dữ liệu cho các bản ghi đã có. Lưu ý: `ALTER TABLE` sửa cấu trúc cột, không sửa dữ liệu.",
  },
  {
    id: "csdl-32",
    q: "Nếu chạy lệnh `DELETE FROM HocSinh;` mà quên mệnh đề `WHERE`, điều gì sẽ xảy ra?",
    options: [
      "Hệ QTCSDL chỉ xoá dòng đầu tiên của bảng",
      "Hệ QTCSDL xoá toàn bộ các bản ghi trong bảng HocSinh",
      "Hệ QTCSDL xoá luôn cấu trúc bảng HocSinh khỏi CSDL",
      "Câu lệnh không có tác dụng gì",
    ],
    answer: 1,
    explain:
      "Thiếu mệnh đề `WHERE` trong `DELETE FROM` sẽ làm **xoá toàn bộ dữ liệu (mọi bản ghi)** trong bảng (cấu trúc bảng vẫn còn, khác với `DROP TABLE`).",
  },
  {
    id: "csdl-33",
    q: "Ràng buộc toàn vẹn tham chiếu (khoá ngoài) bảo đảm điều gì giữa bảng con và bảng cha?",
    options: [
      "Hai bảng phải có cùng số lượng bản ghi",
      "Giá trị khoá ngoài ở bảng con phải khớp với một giá trị khoá chính đã tồn tại ở bảng cha (hoặc NULL)",
      "Mọi cột trong bảng con đều phải xuất hiện ở bảng cha",
      "Bảng cha không bao giờ được phép thêm bản ghi mới",
    ],
    answer: 1,
    explain:
      "**Toàn vẹn tham chiếu** bảo đảm không xuất hiện bản ghi 'mồ côi': mọi giá trị khoá ngoài phải tương ứng với một khoá chính hợp lệ ở bảng được tham chiếu.",
  },
  {
    id: "csdl-34",
    q: "Kiểu dữ liệu nào trong SQL phù hợp nhất để lưu trữ ngày sinh của học sinh?",
    options: ["INT", "VARCHAR(50)", "DATE", "BOOLEAN"],
    answer: 2,
    explain:
      "Kiểu **DATE** (định dạng chuẩn `YYYY-MM-DD`) dùng chuyên biệt để lưu ngày tháng năm, cho phép so sánh thời gian và tính tuổi chính xác.",
  },
  {
    id: "csdl-35",
    q: "Trong SQL, sự khác nhau cơ bản giữa kiểu `CHAR(10)` và `VARCHAR(10)` là gì?",
    options: [
      "CHAR(10) chỉ lưu được số, còn VARCHAR(10) lưu được chữ",
      "CHAR(10) có độ dài cố định 10 kí tự, còn VARCHAR(10) có độ dài thay đổi tối đa 10 kí tự",
      "VARCHAR(10) luôn tốn nhiều dung lượng hơn CHAR(10)",
      "Không có sự khác nhau nào giữa hai kiểu dữ liệu này",
    ],
    answer: 1,
    explain:
      "**CHAR(n)** luôn cấp phát cố định đúng `n` kí tự (phù hợp mã cố định như mã lớp, CCCD); **VARCHAR(n)** cấp phát linh hoạt theo độ dài thực tế của xâu (tối đa `n` kí tự).",
  },
  {
    id: "csdl-36",
    q: "Mệnh đề nào trong SQL dùng để kết nối hai bảng dựa trên điều kiện khớp giá trị khoá giữa chúng?",
    options: ["INNER JOIN ... ON", "ORDER BY ... ASC", "INSERT INTO ... VALUES", "DROP TABLE ... IF"],
    answer: 0,
    explain:
      "**INNER JOIN <bảng 2> ON <điều kiện khớp khoá>** ghép nối các bản ghi có giá trị khoá trùng khớp ở cả hai bảng.",
  },
  {
    id: "csdl-37",
    q: "Khó khăn lớn nhất khi xây dựng và vận hành một hệ CSDL phân tán so với hệ CSDL tập trung là gì?",
    options: [
      "Không thể phục vụ nhiều người dùng cùng lúc",
      "Thiết kế phức tạp hơn, chi phí cao hơn và khó bảo đảm tính nhất quán, bảo mật đồng bộ giữa các trạm",
      "Không thể mở rộng thêm trạm lưu trữ mới",
      "Tốc độ truy xuất tại từng địa phương luôn chậm hơn",
    ],
    answer: 1,
    explain:
      "Hệ CSDL phân tán có ưu điểm mở rộng tốt và sẵn sàng cao, nhưng **nhược điểm** là thiết kế/vận hành phức tạp, chi phí cao và khó đảm bảo nhất quán dữ liệu giữa các trạm.",
  },
  {
    id: "csdl-38",
    q: "Trong bảo mật hệ CSDL, việc ghi lại lịch sử thao tác (ai đăng nhập, khi nào, đã sửa/xoá dữ liệu gì) được gọi là gì?",
    options: ["Mã hoá dữ liệu", "Ghi nhật kí hệ thống (Log)", "Chuẩn hoá bảng", "Lập chỉ mục (Index)"],
    answer: 1,
    explain:
      "**Nhật kí hệ thống (Audit Log)** ghi vết mọi truy cập và thay đổi dữ liệu, giúp phát hiện hành vi bất thường và truy cứu trách nhiệm khi có sự cố.",
  },
  {
    id: "csdl-39",
    q: "Biện pháp mã hoá (encryption) dữ liệu nhạy cảm như mật khẩu trong CSDL nhằm mục đích chính là gì?",
    options: [
      "Giúp câu lệnh SELECT chạy nhanh hơn gấp nhiều lần",
      "Ngăn kẻ xấu đọc được nội dung thật ngay cả khi đánh cắp được tệp CSDL",
      "Tự động sửa lỗi dữ liệu khi người dùng nhập sai",
      "Giảm bớt số lượng bảng cần tạo trong CSDL",
    ],
    answer: 1,
    explain:
      "**Mã hoá** biến đổi dữ liệu sang dạng không đọc trực tiếp được nếu không có khoá giải mã, bảo vệ thông tin nhạy cảm kể cả khi tệp lưu trữ bị rò rỉ.",
  },
  {
    id: "csdl-40",
    q: "Trong hệ QTCSDL MySQL, thuộc tính `AUTO_INCREMENT` gắn cho cột khoá chính kiểu số nguyên có tác dụng gì?",
    options: [
      "Tự động tăng giá trị thêm 1 mỗi khi thêm một bản ghi mới",
      "Tự động sắp xếp lại toàn bộ bảng theo bảng chữ cái",
      "Tự động xoá các bản ghi cũ hơn 1 năm",
      "Tự động sao lưu bảng sang máy chủ khác",
    ],
    answer: 0,
    explain:
      "**AUTO_INCREMENT** tự động sinh số nguyên tăng dần duy nhất (1, 2, 3…) cho mỗi dòng mới được chèn vào bảng, giúp tránh trùng khoá chính.",
  },
  {
    id: "csdl-41",
    q: "Trong SQL, câu lệnh nào dùng để lấy ra tất cả các cột của bảng `BanDoc`?",
    options: [
      "SELECT ALL FROM BanDoc;",
      "SELECT * FROM BanDoc;",
      "GET * FROM BanDoc;",
      "SHOW ROWS FROM BanDoc;",
    ],
    answer: 1,
    explain:
      "Kí tự đại diện `*` trong **SELECT * FROM BanDoc;** có nghĩa là chọn toàn bộ các trường (cột) có trong bảng `BanDoc`.",
  },
  {
    id: "csdl-42",
    q: "Ràng buộc `UNIQUE` áp dụng cho một cột (như cột `SoCCCD` hoặc `Email`) trong SQL có ý nghĩa gì?",
    options: [
      "Cột đó bắt buộc phải chứa số nguyên dương",
      "Các giá trị trong cột đó không được phép trùng nhau giữa các bản ghi",
      "Cột đó không thể thay đổi tên sau khi tạo bảng",
      "Cột đó tự động trở thành khoá ngoài",
    ],
    answer: 1,
    explain:
      "Ràng buộc **UNIQUE** (cấm trùng lặp) bảo đảm mỗi giá trị trong cột là duy nhất trong toàn bộ bảng, ngăn nhập trùng số CCCD hay email.",
  },
  {
    id: "csdl-43",
    q: "Trong một bảng quản lí điểm thi có các cột `(MaHS, MaMon, DiemSo)`, cặp trường nào nên chọn làm khoá chính ghép?",
    options: [
      "(DiemSo)",
      "(MaHS, DiemSo)",
      "(MaHS, MaMon)",
      "(MaMon, DiemSo)",
    ],
    answer: 2,
    explain:
      "Một học sinh có điểm nhiều môn và một môn có nhiều học sinh học, nhưng cặp **(MaHS, MaMon)** xác định duy nhất điểm của một học sinh ở một môn cụ thể.",
  },
  {
    id: "csdl-44",
    q: "Câu lệnh `ALTER TABLE HocSinh ADD DiaChi VARCHAR(200);` thực hiện công việc gì?",
    options: [
      "Thêm một bản ghi mới có địa chỉ vào bảng HocSinh",
      "Bổ sung thêm cột mới tên DiaChi kiểu xâu tối đa 200 kí tự vào cấu trúc bảng HocSinh",
      "Xoá cột DiaChi khỏi bảng HocSinh",
      "Đổi tên bảng HocSinh thành DiaChi",
    ],
    answer: 1,
    explain:
      "**ALTER TABLE ... ADD ...** thuộc nhóm DDL, dùng để bổ sung thêm một trường (cột) mới vào cấu trúc bảng đã tồn tại.",
  },
];

// Dùng riêng cho Câu 2 (phần chung) — nội dung khái niệm CSDL / hệ QTCSDL,
// bám Bài 10–15.
export const CSDL_TF_LY_THUYET: TFQuestion[] = [
  {
    id: "csdl-tf-01",
    context:
      "Trường học đang chuyển từ ghi sổ điểm giấy sang lưu điểm trên máy tính bằng một phần mềm quản lí điểm. Cô giáo chủ nhiệm thắc mắc: phần mềm mới có thực sự khác gì so với việc gõ lại sổ điểm thành một tệp Word không? Nhà trường giải thích rằng phần mềm được xây dựng dựa trên một cơ sở dữ liệu (CSDL) điểm, có hệ quản trị CSDL đứng phía sau.",
    statements: [
      {
        text: "CSDL điểm chỉ đơn thuần là việc chuyển sổ điểm giấy thành một tệp văn bản trên máy tính.",
        answer: false,
        explain: "Sai. SGK nêu rõ việc tổ chức dữ liệu theo CSDL không đơn thuần là chuyển văn bản giấy thành tệp văn bản trên máy — mà phải tổ chức lưu trữ khoa học, hạn chế dư thừa và không nhất quán.",
      },
      {
        text: "Hệ quản trị CSDL là phần mềm chuyên dụng hỗ trợ tạo lập, cập nhật và truy xuất CSDL điểm.",
        answer: true,
        explain: "Đúng. Hệ QTCSDL là phần mềm chuyên dụng với các nhóm chức năng định nghĩa dữ liệu, cập nhật/truy xuất dữ liệu, bảo mật và giao diện lập trình ứng dụng.",
      },
      {
        text: "Nếu hai giáo viên cùng lúc sửa điểm một học sinh mà hệ thống không kiểm soát, dữ liệu có thể mất tính nhất quán.",
        answer: true,
        explain: "Đúng. Đây chính là vấn đề tranh chấp dữ liệu mà nhóm chức năng bảo mật, an toàn của hệ QTCSDL phải kiểm soát để bảo đảm tính nhất quán.",
      },
      {
        text: "Vì đã dùng hệ QTCSDL, trường không còn cần sao lưu dữ liệu điểm định kì nữa.",
        answer: false,
        explain: "Sai. Hệ QTCSDL hỗ trợ chức năng sao lưu nhưng việc sao lưu định kì vẫn phải được thực hiện — thiết bị lưu trữ vẫn có thể hỏng, cần bản sao để khôi phục.",
      },
    ],
  },
  {
    id: "csdl-tf-02",
    context:
      "Một cửa hàng sách xây dựng CSDL quản lí gồm bảng Sách (mã sách, tên sách, giá) và bảng HoaDon (mã hoá đơn, mã sách, số lượng). Trường \"mã sách\" trong bảng HoaDon dùng để tham chiếu tới bảng Sách. Chủ cửa hàng muốn mỗi mã sách chỉ đại diện cho đúng một cuốn sách duy nhất, không được trùng.",
    statements: [
      {
        text: "Trường \"mã sách\" trong bảng Sách có thể chọn làm khoá chính của bảng này.",
        answer: true,
        explain: "Đúng. Khoá của bảng là trường có giá trị không trùng nhau tại các bản ghi, xác định duy nhất một bản ghi — \"mã sách\" là duy nhất cho mỗi cuốn sách nên có thể làm khoá chính.",
      },
      {
        text: "Trường \"mã sách\" trong bảng HoaDon là khoá ngoài, vì nó là khoá chính ở bảng Sách.",
        answer: true,
        explain: "Đúng. Trường của một bảng (HoaDon) trở thành khoá chính ở bảng khác (Sách) thì được gọi là khoá ngoài của bảng chứa nó.",
      },
      {
        text: "Mỗi hàng trong bảng Sách được gọi là một trường, còn mỗi cột được gọi là một bản ghi.",
        answer: false,
        explain: "Sai, bị đảo ngược. Mỗi hàng là một bản ghi (record), mỗi cột là một trường (field) thể hiện một thuộc tính.",
      },
      {
        text: "Muốn biết tên sách ứng với từng hoá đơn, có thể liên kết hai bảng Sách và HoaDon theo trường \"mã sách\".",
        answer: true,
        explain: "Đúng. Đây chính là liên kết (join) dữ liệu theo khoá — dùng khoá ngoài \"mã sách\" của bảng HoaDon để ghép nối với khoá chính cùng tên ở bảng Sách.",
      },
    ],
  },
  {
    id: "csdl-tf-05",
    context:
      "Một hệ thống đặt vé máy bay trực tuyến có hàng chục chi nhánh trên toàn quốc. Công ty cân nhắc giữa việc đặt toàn bộ dữ liệu trên một máy chủ duy nhất (hệ CSDL tập trung) hoặc đặt dữ liệu phân bổ tại nhiều máy chủ ở các vùng miền khác nhau kết nối qua mạng (hệ CSDL phân tán).",
    statements: [
      {
        text: "Với hệ CSDL phân tán, người dùng ở nhiều địa phương vẫn có thể khai thác dữ liệu như một CSDL thống nhất.",
        answer: true,
        explain: "Đúng. Hệ QTCSDL phân tán ẩn đi sự phức tạp của việc lưu trữ tại nhiều trạm, giúp người dùng truy cập thống nhất.",
      },
      {
        text: "Nếu một trạm dữ liệu trong hệ CSDL phân tán gặp sự cố, toàn bộ hệ thống chắc chắn ngừng hoạt động ngay lập tức.",
        answer: false,
        explain: "Sai. Ưu điểm lớn của hệ CSDL phân tán là tính sẵn sàng và độ tin cậy cao hơn: các trạm khác vẫn có thể tiếp tục phục vụ nhờ bản sao lưu.",
      },
      {
        text: "Chi phí đầu tư và độ phức tạp khi bảo đảm tính nhất quán ở hệ CSDL phân tán thường cao hơn hệ CSDL tập trung.",
        answer: true,
        explain: "Đúng. Đồng bộ hoá giao dịch đặt vé giữa nhiều máy chủ ở xa nhau phức tạp và tốn kém hơn hệ tập trung.",
      },
      {
        text: "Hệ CSDL tập trung chỉ có thể phục vụ duy nhất một người dùng tại một thời điểm.",
        answer: false,
        explain: "Sai. Hệ CSDL tập trung có cả mô hình khách–chủ (client–server) cho phép nhiều người dùng truy cập đồng thời qua mạng vào một máy chủ CSDL.",
      },
    ],
  },
  {
    id: "csdl-tf-06",
    context:
      "Một bệnh viện xây dựng CSDL quản lí khám chữa bệnh gồm 3 bảng: BenhNhan(MaBN, HoTen, NgaySinh, CCCD), BacSi(MaBS, HoTenBS, ChuyenKhoa) và PhieuKham(MaPhieu, MaBN, MaBS, NgayKham, ChanDoan).",
    statements: [
      {
        text: "Trường CCCD trong bảng BenhNhan có thể đặt ràng buộc cấm trùng lặp (UNIQUE) vì mỗi công dân có một số CCCD riêng.",
        answer: true,
        explain: "Đúng. Ràng buộc UNIQUE ngăn chặn việc nhập nhầm hai hồ sơ bệnh nhân có cùng một số CCCD.",
      },
      {
        text: "Bảng PhieuKham có hai khoá ngoài là MaBN (tham chiếu BenhNhan) và MaBS (tham chiếu BacSi).",
        answer: true,
        explain: "Đúng. MaBN là khoá chính ở BenhNhan và MaBS là khoá chính ở BacSi, nên cả hai đều là khoá ngoài trong PhieuKham.",
      },
      {
        text: "Để giảm số bảng, bệnh viện nên gộp toàn bộ thông tin bệnh nhân, bác sĩ và phiếu khám vào chung 1 bảng duy nhất.",
        answer: false,
        explain: "Sai. Gộp tất cả vào 1 bảng gây dư thừa dữ liệu nghiêm trọng (lặp lại họ tên, ngày sinh bệnh nhân và bác sĩ ở mỗi lần khám) và dễ sai lệch khi cập nhật.",
      },
      {
        text: "Yêu cầu chỉ bác sĩ điều trị mới được xem và sửa mục ChanDoan của bệnh nhân thể hiện tính bảo mật của CSDL.",
        answer: true,
        explain: "Đúng. Phân quyền truy cập theo vai trò là biện pháp cốt lõi để bảo mật dữ liệu nhạy cảm như hồ sơ bệnh án.",
      },
    ],
  },
  {
    id: "csdl-tf-07",
    context:
      "Ngân hàng X triển khai ứng dụng chuyển tiền nhanh 24/7. Khi khách hàng A chuyển 2 triệu đồng sang tài khoản khách hàng B, hệ thống thực hiện hai bước cập nhật liên tiếp: trừ 2 triệu ở tài khoản A và cộng 2 triệu vào tài khoản B.",
    statements: [
      {
        text: "Nếu mất điện ngay sau khi trừ tiền tài khoản A mà chưa cộng cho B, dữ liệu bị vi phạm tính nhất quán.",
        answer: true,
        explain: "Đúng. Tính nhất quán yêu cầu toàn bộ giao dịch phải hoàn tất trọn vẹn hoặc huỷ bỏ hoàn toàn để không làm sai lệch tổng số tiền.",
      },
      {
        text: "Ràng buộc số tiền chuyển phải lớn hơn 0 và không vượt quá số dư tài khoản là ví dụ của tính toàn vẹn dữ liệu.",
        answer: true,
        explain: "Đúng. Tính toàn vẹn bảo đảm dữ liệu thoả mãn các điều kiện ràng buộc hợp lệ của nghiệp vụ thực tế.",
      },
      {
        text: "Việc mã hoá mật khẩu đăng nhập và lưu nhật kí giao dịch thuộc nhóm chức năng định nghĩa dữ liệu.",
        answer: false,
        explain: "Sai. Mã hoá, phân quyền và ghi nhật kí hệ thống thuộc nhóm chức năng bảo mật và an toàn CSDL, không phải định nghĩa dữ liệu.",
      },
      {
        text: "Ngân hàng chỉ cần sao lưu dữ liệu một lần duy nhất mỗi năm để tiết kiệm chi phí lưu trữ.",
        answer: false,
        explain: "Sai. Với hệ thống giao dịch thay đổi liên tục như ngân hàng, cần sao lưu định kì thường xuyên (thậm chí theo giờ/ngày) để tránh mất dữ liệu khi gặp sự cố.",
      },
    ],
  },
  {
    id: "csdl-tf-08",
    context:
      "Thư viện trường THPT thiết kế CSDL quản lí mượn trả sách gồm bảng BanDoc(SoThe, HoTen, Lop), Sach(MaSach, TenSach, TacGia) và MuonTra(MaPhieu, SoThe, MaSach, NgayMuon, NgayTra).",
    statements: [
      {
        text: "Một bạn đọc có thể mượn nhiều lần khác nhau nên trường SoThe trong bảng MuonTra được phép lặp lại giá trị.",
        answer: true,
        explain: "Đúng. Trong bảng MuonTra, SoThe là khoá ngoài (không phải khoá chính) nên một bạn đọc có thể xuất hiện ở nhiều phiếu mượn khác nhau.",
      },
      {
        text: "Có thể nhập vào bảng MuonTra một giá trị MaSach chưa từng tồn tại trong bảng Sach mà vẫn bảo đảm toàn vẹn tham chiếu.",
        answer: false,
        explain: "Sai. Ràng buộc toàn vẹn tham chiếu yêu cầu mọi giá trị khoá ngoài MaSach trong MuonTra phải tồn tại trong khoá chính MaSach của bảng Sach.",
      },
      {
        text: "Mỗi bản ghi trong bảng Sach biểu diễn thông tin của một đầu sách cụ thể.",
        answer: true,
        explain: "Đúng. Mỗi hàng (bản ghi) trong bảng lưu trữ thông tin chi tiết về một đối tượng cụ thể.",
      },
      {
        text: "Nếu đổi tên cột TenSach thành TieuDe trong cấu trúc CSDL mà phần mềm tra cứu không phải viết lại toàn bộ mã nguồn, đó là biểu hiện của tính độc lập dữ liệu.",
        answer: true,
        explain: "Đúng. Tính độc lập dữ liệu giúp phần mềm ứng dụng ít hoặc không bị ảnh hưởng khi thay đổi cấu trúc lưu trữ bên trong CSDL.",
      },
    ],
  },
  {
    id: "csdl-tf-09",
    context:
      "Một công ty thương mại điện tử quản lí nhân sự gồm bảng PhongBan(MaPB, TenPB) và bảng NhanVien(MaNV, HoTen, MaPB, Luong). Công ty phân quyền: nhân viên chỉ được xem thông tin của chính mình; kế toán được xem và sửa cột Luong; quản trị viên có toàn quyền.",
    statements: [
      {
        text: "Hệ CSDL của công ty bao gồm 3 thành phần: CSDL nhân sự, hệ QTCSDL và các phần mềm ứng dụng quản lí nhân sự.",
        answer: true,
        explain: "Đúng. Một hệ CSDL hoàn chỉnh luôn gồm 3 thành phần cơ bản: CSDL, hệ QTCSDL và phần mềm ứng dụng khai thác CSDL.",
      },
      {
        text: "Trường MaPB là khoá chính của bảng NhanVien vì mỗi nhân viên đều thuộc một phòng ban.",
        answer: false,
        explain: "Sai. Nhiều nhân viên có thể cùng thuộc một phòng ban nên MaPB bị trùng lặp trong bảng NhanVien — nó là khoá ngoài, còn MaNV mới là khoá chính.",
      },
      {
        text: "Việc quy định rõ quyền hạn cho nhân viên, kế toán và quản trị viên là xây dựng chính sách bảo mật CSDL.",
        answer: true,
        explain: "Đúng. Phân quyền truy cập theo nhóm người dùng (xem, sửa, toàn quyền) là nội dung cốt lõi của chính sách bảo mật CSDL.",
      },
      {
        text: "Nếu không có trường MaPB trong bảng NhanVien, vẫn có thể dễ dàng liên kết (join) hai bảng để biết tên phòng ban của từng nhân viên.",
        answer: false,
        explain: "Sai. Phải có trường liên kết chung (khoá ngoài MaPB tham chiếu khoá chính MaPB ở PhongBan) mới ghép nối chính xác hai bảng được.",
      },
    ],
  },
  {
    id: "csdl-tf-10",
    context:
      "Sở Giáo dục tổ chức CSDL quản lí điểm thi học sinh giỏi gồm bảng ThiSinh(SBD, HoTen, Truong), MonThi(MaMon, TenMon) và KetQua(SBD, MaMon, DiemThi). Mỗi thí sinh có thể dự thi tối đa 2 môn khác nhau.",
    statements: [
      {
        text: "Trong bảng KetQua, chỉ riêng trường SBD không đủ làm khoá chính vì một thí sinh có thể dự thi 2 môn.",
        answer: true,
        explain: "Đúng. Vì SBD có thể lặp lại 2 lần trong bảng KetQua nên không đảm bảo tính duy nhất; cần dùng khoá chính ghép (SBD, MaMon).",
      },
      {
        text: "Cặp trường (SBD, MaMon) có thể chọn làm khoá chính ghép của bảng KetQua.",
        answer: true,
        explain: "Đúng. Mỗi thí sinh chỉ có một kết quả duy nhất cho một môn thi cụ thể nên cặp (SBD, MaMon) là duy nhất.",
      },
      {
        text: "Thao tác tìm danh sách thí sinh đạt điểm từ 16 trở lên thuộc nhóm chức năng định nghĩa dữ liệu của hệ QTCSDL.",
        answer: false,
        explain: "Sai. Tìm kiếm và lọc dữ liệu thuộc nhóm chức năng cập nhật và truy xuất dữ liệu (DML), không phải định nghĩa dữ liệu (DDL).",
      },
      {
        text: "Ràng buộc DiemThi nằm trong đoạn từ 0 đến 20 giúp đảm bảo tính toàn vẹn cho CSDL kết quả thi.",
        answer: true,
        explain: "Đúng. Ràng buộc miền giá trị hợp lệ là một phần quan trọng của tính toàn vẹn dữ liệu.",
      },
    ],
  },
  {
    id: "csdl-tf-11",
    context:
      "Siêu thị mini quản lí kho hàng bằng CSDL gồm bảng NhaCungCap(MaNCC, TenNCC, SDT), MatHang(MaHang, TenHang, DonGia, MaNCC) và PhieuNhap(MaPN, MaHang, SoLuong, NgayNhap).",
    statements: [
      {
        text: "Lưu tên nhà cung cấp (TenNCC) ở bảng NhaCungCap thay vì lặp lại ở mọi dòng của bảng MatHang giúp đảm bảo tính không dư thừa.",
        answer: true,
        explain: "Đúng. Tách bảng và dùng mã tham chiếu (MaNCC) giúp tránh lặp lại thông tin dài và khi đổi SĐT nhà cung cấp chỉ cần sửa ở 1 chỗ.",
      },
      {
        text: "Nếu một nhà cung cấp thay đổi số điện thoại, nhân viên chỉ cần sửa 1 bản ghi duy nhất trong bảng NhaCungCap.",
        answer: true,
        explain: "Đúng. Đây chính là lợi ích thực tế của việc thiết kế CSDL quan hệ chuẩn, hạn chế dư thừa và bất nhất.",
      },
      {
        text: "Trong bảng PhieuNhap, trường NgayNhap nên chọn kiểu dữ liệu số nguyên (INT) thay vì kiểu DATE.",
        answer: false,
        explain: "Sai. Kiểu DATE hỗ trợ kiểm tra ngày hợp lệ và truy vấn theo khoảng thời gian (tháng, quý, năm) chính xác hơn kiểu INT.",
      },
      {
        text: "Hệ quản trị CSDL quan hệ phổ biến chỉ có duy nhất một phần mềm là Microsoft Access.",
        answer: false,
        explain: "Sai. Có nhiều hệ QTCSDL quan hệ phổ biến như MySQL, PostgreSQL, Oracle, Microsoft SQL Server, SQLite…",
      },
    ],
  },
  {
    id: "csdl-tf-12",
    context:
      "Ban quản lí kí túc xá sinh viên xây dựng CSDL gồm bảng Phong(MaPhong, LoaiPhong, SucChua) và SinhVien(MaSV, HoTen, GioiTinh, MaPhong). Quản trị viên muốn bảo vệ dữ liệu tránh rủi ro hỏng ổ cứng và rò rỉ thông tin cá nhân sinh viên.",
    statements: [
      {
        text: "Sao lưu dự phòng định kì sang ổ đĩa ngoài hoặc đám mây giúp khôi phục dữ liệu nếu ổ cứng máy chủ bị hỏng.",
        answer: true,
        explain: "Đúng. Sao lưu (backup) ở vị trí lưu trữ độc lập là biện pháp an toàn dữ liệu bắt buộc.",
      },
      {
        text: "Không nên dùng chung một tài khoản quản trị (root) cho tất cả nhân viên trực kí túc xá.",
        answer: true,
        explain: "Đúng. Mỗi nhân viên cần tài khoản riêng với quyền vừa đủ để đảm bảo bảo mật và dễ truy vết qua nhật kí hệ thống.",
      },
      {
        text: "Mối liên kết giữa bảng Phong và bảng SinhVien được thiết lập thông qua trường HoTen.",
        answer: false,
        explain: "Sai. Hai bảng liên kết với nhau qua khoá ngoài MaPhong (trong bảng SinhVien) tham chiếu khoá chính MaPhong (trong bảng Phong).",
      },
      {
        text: "Dữ liệu lưu trong CSDL không cần tuân thủ cấu trúc bảng miễn là lưu đủ trên máy tính.",
        answer: false,
        explain: "Sai. Tính cấu trúc là thuộc tính cơ bản của CSDL; trong CSDL quan hệ, dữ liệu phải được tổ chức chặt chẽ theo bảng gồm các trường có kiểu dữ liệu xác định.",
      },
    ],
  },
];

// Dùng riêng cho Câu 6 (nhánh Tin học ứng dụng, phần riêng) — nội dung thực
// hành tạo/khai thác CSDL bằng MySQL, HeidiSQL và SQL, bám Bài 14, 17.
export const CSDL_TF_THUC_HANH: TFQuestion[] = [
  {
    id: "csdl-tf-03",
    context:
      "Bạn An được giao thực hành tạo cơ sở dữ liệu quản lí thư viện trên máy tính bằng MySQL. An mở cửa sổ dòng lệnh, gõ lệnh để đăng nhập, sau đó dùng các câu lệnh SQL để khởi tạo cơ sở dữ liệu và bảng dữ liệu theo đúng hướng dẫn trong SGK.",
    statements: [
      {
        text: "MySQL là hệ quản trị CSDL có mã nguồn mở và miễn phí.",
        answer: true,
        explain: "Đúng. SGK nêu trong số các hệ QTCSDL phổ biến (Oracle, MySQL, Microsoft SQL Server…), chỉ MySQL là sản phẩm mã nguồn mở, miễn phí.",
      },
      {
        text: "Câu lệnh CREATE DATABASE dùng để khởi tạo một CSDL mới.",
        answer: true,
        explain: "Đúng. Theo Bảng câu truy vấn DDL trong SGK, CREATE DATABASE có ý nghĩa khởi tạo CSDL; CREATE TABLE dùng để khởi tạo bảng.",
      },
      {
        text: "Lệnh \"mysql -u root -p\" dùng để xoá toàn bộ dữ liệu trong CSDL hiện tại.",
        answer: false,
        explain: "Sai. Đây là lệnh mở cửa sổ làm việc của MySQL bằng dòng lệnh, đăng nhập với tên người dùng root (u = user) và có nhập mật khẩu (p = password) — không liên quan tới việc xoá dữ liệu.",
      },
      {
        text: "HeidiSQL là phần mềm giao diện đồ hoạ giúp thao tác với MySQL thuận tiện hơn dùng dòng lệnh.",
        answer: true,
        explain: "Đúng. SGK giới thiệu HeidiSQL là phần mềm mã nguồn mở, miễn phí, dùng giao diện đồ hoạ để kết nối và làm việc với các hệ QTCSDL như MySQL, thuận tiện hơn cho người dùng mới so với mysql.exe dòng lệnh.",
      },
    ],
  },
  {
    id: "csdl-tf-04",
    context:
      "Trong CSDL quản lí bán hàng, bạn Bình cần viết các câu truy vấn SQL để: lấy ra danh sách sản phẩm có giá trên 100 nghìn đồng, thêm một sản phẩm mới vào bảng, và xoá một sản phẩm đã ngừng kinh doanh.",
    statements: [
      {
        text: "Muốn lấy dữ liệu thoả mãn điều kiện giá > 100000, Bình cần dùng SELECT kết hợp với WHERE.",
        answer: true,
        explain: "Đúng. Cấu trúc SELECT <dữ liệu cần lấy> FROM <tên bảng> WHERE <điều kiện chọn> dùng để truy xuất các dòng thoả mãn điều kiện xác định.",
      },
      {
        text: "Câu lệnh DELETE FROM <tên bảng> WHERE <điều kiện> dùng để xoá các dòng thoả mãn điều kiện trong bảng.",
        answer: true,
        explain: "Đúng. Theo Bảng câu truy vấn cập nhật dữ liệu trong SGK, DELETE FROM ... WHERE ... xoá các dòng trong bảng thoả mãn điều kiện chỉ định.",
      },
      {
        text: "Để thêm sản phẩm mới, Bình phải dùng câu lệnh UPDATE kèm theo từ khoá VALUES.",
        answer: false,
        explain: "Sai. Thêm dữ liệu mới dùng INSERT INTO <tên bảng> VALUES <danh sách giá trị>. UPDATE ... SET ... dùng để cập nhật giá trị cho bản ghi đã có sẵn, không dùng để thêm mới.",
      },
      {
        text: "Kiểu dữ liệu VARCHAR(n) trong SQL dùng cho xâu kí tự có độ dài thay đổi, không vượt quá n kí tự.",
        answer: true,
        explain: "Đúng. Theo bảng kiểu dữ liệu SQL trong SGK, VARCHAR(n) là xâu kí tự có độ dài thay đổi, không vượt quá n kí tự — khác với CHAR(n) là xâu có độ dài cố định n kí tự.",
      },
    ],
  },
  {
    id: "csdl-tf-13",
    context:
      "Học sinh Nam thực hành tạo bảng `CaSi` và bảng `BanThuAm` trong CSDL `amnhac` bằng SQL:\n`CREATE TABLE CaSi (idCaSi INT AUTO_INCREMENT PRIMARY KEY, tenCaSi VARCHAR(100) NOT NULL);`\n`CREATE TABLE BanThuAm (idBTA INT AUTO_INCREMENT PRIMARY KEY, tenBaiHat VARCHAR(150), idCaSi INT, FOREIGN KEY (idCaSi) REFERENCES CaSi(idCaSi));`",
    statements: [
      {
        text: "Khi thêm một ca sĩ mới vào bảng CaSi, Nam không cần nhập giá trị cho cột idCaSi vì đã có thuộc tính AUTO_INCREMENT.",
        answer: true,
        explain: "Đúng. AUTO_INCREMENT tự động sinh giá trị số nguyên tăng dần duy nhất cho idCaSi khi chèn dòng mới.",
      },
      {
        text: "Cột tenCaSi được phép để giá trị trống (NULL) khi thêm bản ghi mới.",
        answer: false,
        explain: "Sai. Cột tenCaSi đã khai báo ràng buộc NOT NULL nên bắt buộc phải có giá trị.",
      },
      {
        text: "Bảng BanThuAm khai báo cột idCaSi là khoá ngoài tham chiếu tới khoá chính idCaSi của bảng CaSi.",
        answer: true,
        explain: "Đúng. Mệnh đề `FOREIGN KEY (idCaSi) REFERENCES CaSi(idCaSi)` thiết lập liên kết khoá ngoài giữa hai bảng.",
      },
      {
        text: "Có thể tạo bảng BanThuAm trước rồi mới tạo bảng CaSi mà không gặp lỗi tham chiếu khoá ngoài.",
        answer: false,
        explain: "Sai. Khi khai báo `REFERENCES CaSi(idCaSi)`, bảng cha `CaSi` phải tồn tại trước, nếu không hệ QTCSDL sẽ báo lỗi.",
      },
    ],
  },
  {
    id: "csdl-tf-14",
    context:
      "Cho bảng `HocSinh(MaHS, HoTen, Lop, DiemTB)` trong MySQL. Bạn Lan viết câu lệnh:\n`SELECT HoTen, DiemTB FROM HocSinh WHERE Lop = '12A1' AND DiemTB >= 8.0 ORDER BY DiemTB DESC;`",
    statements: [
      {
        text: "Câu lệnh trên chỉ hiển thị 2 cột là HoTen và DiemTB của các học sinh thoả mãn điều kiện.",
        answer: true,
        explain: "Đúng. Danh sách cột sau `SELECT` chỉ liệt kê `HoTen, DiemTB` nên kết quả chỉ gồm 2 cột này.",
      },
      {
        text: "Kết quả chỉ lấy học sinh thuộc lớp 12A1 có điểm trung bình từ 8.0 trở lên.",
        answer: true,
        explain: "Đúng. Phép toán `AND` yêu cầu đồng thời thoả mãn cả hai điều kiện `Lop = '12A1'` và `DiemTB >= 8.0`.",
      },
      {
        text: "Danh sách kết quả được sắp xếp theo điểm trung bình tăng dần từ thấp lên cao.",
        answer: false,
        explain: "Sai. Từ khoá `DESC` sắp xếp giảm dần (từ cao xuống thấp). Muốn tăng dần phải dùng `ASC`.",
      },
      {
        text: "Câu lệnh SELECT trên làm thay đổi thứ tự lưu trữ gốc của dữ liệu trong bảng HocSinh.",
        answer: false,
        explain: "Sai. `SELECT` chỉ truy xuất và hiển thị kết quả tạm thời, không làm thay đổi dữ liệu lưu trong bảng.",
      },
    ],
  },
  {
    id: "csdl-tf-15",
    context:
      "Cho hai bảng `Sach(MaSach, TenSach, MaTG)` và `TacGia(MaTG, TenTG)`. Để lấy danh sách tên sách kèm tên tác giả tương ứng, bạn Minh viết truy vấn:\n`SELECT Sach.TenSach, TacGia.TenTG FROM Sach INNER JOIN TacGia ON Sach.MaTG = TacGia.MaTG;`",
    statements: [
      {
        text: "Câu lệnh dùng phép nối INNER JOIN để ghép mỗi cuốn sách với đúng tác giả dựa trên trường MaTG.",
        answer: true,
        explain: "Đúng. Điều kiện `ON Sach.MaTG = TacGia.MaTG` ghép nối các dòng khớp mã tác giả ở hai bảng.",
      },
      {
        text: "Nếu muốn chỉ lấy sách của tác giả 'Tô Hoài', Minh có thể bổ sung thêm `WHERE TacGia.TenTG = 'Tô Hoài'` ở cuối lệnh.",
        answer: true,
        explain: "Đúng. Mệnh đề `WHERE` đặt sau `INNER JOIN ... ON ...` sẽ lọc kết quả nối theo tên tác giả.",
      },
      {
        text: "Trong câu lệnh trên, nếu bỏ mệnh đề `ON Sach.MaTG = TacGia.MaTG`, MySQL vẫn tự động ghép đúng từng sách với tác giả của nó.",
        answer: false,
        explain: "Sai. Thiếu điều kiện nối `ON`, hệ thống sẽ ghép tổ hợp (tích Đề-các) mọi sách với mọi tác giả, cho kết quả sai.",
      },
      {
        text: "Để phân biệt hai cột trùng tên ở hai bảng khác nhau trong SQL, ta viết dạng `TenBang.TenCot`.",
        answer: true,
        explain: "Đúng. Cách viết `Sach.MaTG` và `TacGia.MaTG` giúp hệ QTCSDL xác định rõ cột thuộc bảng nào.",
      },
    ],
  },
  {
    id: "csdl-tf-16",
    context:
      "Trong CSDL bán hàng có bảng `SanPham(MaSP, TenSP, GiaBan, TonKho)`. Quản lí muốn tăng giá bán thêm 10% cho sản phẩm có mã 'SP05', và xoá các sản phẩm đã hết hàng (`TonKho = 0`).",
    statements: [
      {
        text: "Lệnh `UPDATE SanPham SET GiaBan = GiaBan * 1.1 WHERE MaSP = 'SP05';` thực hiện đúng yêu cầu tăng giá sản phẩm SP05.",
        answer: true,
        explain: "Đúng. `UPDATE ... SET ... WHERE ...` cập nhật đúng cột `GiaBan` của riêng bản ghi có `MaSP = 'SP05'`.",
      },
      {
        text: "Nếu quên viết `WHERE MaSP = 'SP05'` trong lệnh UPDATE trên, toàn bộ sản phẩm trong bảng đều bị tăng giá 10%.",
        answer: true,
        explain: "Đúng. Lệnh `UPDATE` không có `WHERE` sẽ áp dụng phép gán `SET` cho tất cả các dòng trong bảng.",
      },
      {
        text: "Lệnh `DROP TABLE SanPham WHERE TonKho = 0;` dùng để xoá các sản phẩm đã hết hàng.",
        answer: false,
        explain: "Sai. `DROP TABLE` dùng để xoá cả bảng và không có mệnh đề `WHERE`. Xoá dòng phải dùng `DELETE FROM SanPham WHERE TonKho = 0;`.",
      },
      {
        text: "Sau khi chạy `DELETE FROM SanPham WHERE TonKho = 0;`, cấu trúc bảng SanPham vẫn được giữ nguyên.",
        answer: true,
        explain: "Đúng. `DELETE FROM` chỉ xoá các bản ghi (dòng) thoả mãn điều kiện, không xoá cấu trúc bảng.",
      },
    ],
  },
  {
    id: "csdl-tf-17",
    context:
      "Bạn Hùng mở HeidiSQL kết nối tới máy chủ MySQL cục bộ để quản lí CSDL `quanly_thuvien`. Hùng cần thêm cột `Email` vào bảng `BanDoc`, đồng thời tạo một bản sao lưu toàn bộ CSDL ra tệp `.sql`.",
    statements: [
      {
        text: "Trong HeidiSQL, Hùng có thể thêm cột mới bằng giao diện đồ hoạ hoặc chạy câu lệnh `ALTER TABLE BanDoc ADD Email VARCHAR(100);`.",
        answer: true,
        explain: "Đúng. HeidiSQL hỗ trợ cả thao tác trực quan bằng chuột lẫn tab Truy vấn (Query) để chạy lệnh SQL trực tiếp.",
      },
      {
        text: "Xuất CSDL ra tệp `.sql` (Export database as SQL) là một cách sao lưu dữ liệu và cấu trúc bảng hiệu quả.",
        answer: true,
        explain: "Đúng. Tệp `.sql` chứa đầy đủ câu lệnh `CREATE TABLE` và `INSERT INTO`, cho phép khôi phục lại toàn bộ CSDL khi cần.",
      },
      {
        text: "Để nhập một bản ghi mới vào bảng `BanDoc(SoThe, HoTen, Lop)`, lệnh `INSERT INTO BanDoc VALUES ('BD01', 'Lê An', '12A2');` là hợp lệ.",
        answer: true,
        explain: "Đúng. Thứ tự và kiểu dữ liệu của 3 giá trị khớp với 3 cột của bảng `BanDoc`.",
      },
      {
        text: "Khi làm việc trên HeidiSQL, mọi thay đổi trên bảng sẽ không bao giờ ảnh hưởng tới dữ liệu thật trong MySQL.",
        answer: false,
        explain: "Sai. HeidiSQL kết nối trực tiếp tới máy chủ MySQL, nên mọi thao tác thêm/sửa/xoá đều ghi trực tiếp vào CSDL thật.",
      },
    ],
  },
  {
    id: "csdl-tf-18",
    context:
      "Quản trị viên CSDL trường học thực hiện phân quyền cho tài khoản giáo viên `gv_tin` trên CSDL `diem_thpt` bằng ngôn ngữ kiểm soát dữ liệu (DCL) trong MySQL:\n`GRANT SELECT, UPDATE ON diem_thpt.BangDiem TO 'gv_tin'@'localhost';`",
    statements: [
      {
        text: "Câu lệnh trên cấp quyền xem (SELECT) và sửa (UPDATE) dữ liệu trên bảng BangDiem cho tài khoản gv_tin.",
        answer: true,
        explain: "Đúng. `GRANT` cấp đúng các quyền được liệt kê trên đối tượng `diem_thpt.BangDiem`.",
      },
      {
        text: "Với câu lệnh trên, tài khoản gv_tin được phép dùng lệnh DROP TABLE để xoá bảng BangDiem.",
        answer: false,
        explain: "Sai. Tài khoản chỉ được cấp quyền `SELECT` và `UPDATE`, không có quyền `DROP` hay `DELETE`.",
      },
      {
        text: "Khi giáo viên chuyển công tác, quản trị viên dùng câu lệnh `REVOKE` để thu hồi các quyền đã cấp.",
        answer: true,
        explain: "Đúng. `REVOKE <quyền> ON <đối tượng> FROM <tài khoản>` dùng để thu hồi quyền truy cập đã cấp trước đó.",
      },
      {
        text: "Cặp câu lệnh GRANT và REVOKE thuộc nhóm ngôn ngữ thao tác dữ liệu (DML).",
        answer: false,
        explain: "Sai. `GRANT` và `REVOKE` thuộc nhóm ngôn ngữ kiểm soát dữ liệu (**DCL** — Data Control Language).",
      },
    ],
  },
  {
    id: "csdl-tf-19",
    context:
      "Cho bảng `NhanVien(MaNV, HoTen, Phong, Luong)` trong MySQL. Kế toán muốn thống kê dữ liệu nhân sự bằng các câu lệnh SQL kết hợp điều kiện lọc và sắp xếp.",
    statements: [
      {
        text: "Lệnh `SELECT * FROM NhanVien WHERE Phong = 'Kế toán' OR Luong > 15000000;` chọn những người thuộc phòng Kế toán hoặc có lương trên 15 triệu.",
        answer: true,
        explain: "Đúng. Toán tử logic `OR` chỉ cần thoả mãn ít nhất một trong hai điều kiện.",
      },
      {
        text: "Lệnh `SELECT * FROM NhanVien WHERE HoTen LIKE 'Nguyễn%';` dùng để tìm tất cả nhân viên có họ bắt đầu bằng 'Nguyễn'.",
        answer: true,
        explain: "Đúng. Toán tử `LIKE` kết hợp kí tự đại diện `%` (khớp chuỗi bất kì) giúp tìm kiếm gần đúng theo mẫu xâu.",
      },
      {
        text: "Trong SQL, muốn kiểm tra một cột có bị bỏ trống hay không, ta viết `WHERE Phong = NULL`.",
        answer: false,
        explain: "Sai. Trong SQL phải dùng `IS NULL` hoặc `IS NOT NULL`, không dùng toán tử `=` để so sánh với `NULL`.",
      },
      {
        text: "Mệnh đề `LIMIT 5` đặt cuối câu lệnh SELECT trong MySQL giúp chỉ lấy ra tối đa 5 dòng kết quả đầu tiên.",
        answer: true,
        explain: "Đúng. `ORDER BY Luong DESC LIMIT 5` là cách rất phổ biến để lấy Top 5 nhân viên có lương cao nhất.",
      },
    ],
  },
  {
    id: "csdl-tf-20",
    context:
      "Trong CSDL quản lí lớp học có bảng `Lop(MaLop, TenLop)` và `HocSinh(MaHS, HoTen, MaLop)` với khoá ngoài `MaLop` tham chiếu bảng `Lop`. Quản trị viên thực hiện một số thao tác kiểm tra toàn vẹn dữ liệu trong MySQL.",
    statements: [
      {
        text: "Nếu lớp '12A1' đang có 40 học sinh trong bảng HocSinh, việc xoá trực tiếp bản ghi '12A1' ở bảng Lop mặc định sẽ bị hệ QTCSDL từ chối.",
        answer: true,
        explain: "Đúng. Ràng buộc khoá ngoài (mặc định RESTRICT) ngăn xoá bản ghi cha đang được bảng con tham chiếu để tránh tạo bản ghi mồ côi.",
      },
      {
        text: "Có thể chèn một học sinh mới với `MaLop = '12A9'` ngay cả khi mã lớp '12A9' chưa tồn tại trong bảng Lop.",
        answer: false,
        explain: "Sai. Vi phạm ràng buộc toàn vẹn tham chiếu khoá ngoài: phải thêm lớp '12A9' vào bảng `Lop` trước.",
      },
      {
        text: "Lệnh `SELECT HocSinh.HoTen, Lop.TenLop FROM HocSinh INNER JOIN Lop ON HocSinh.MaLop = Lop.MaLop;` giúp hiển thị tên học sinh kèm tên lớp.",
        answer: true,
        explain: "Đúng. Phép `INNER JOIN` ghép hai bảng theo `MaLop` để lấy được `TenLop` từ bảng `Lop`.",
      },
      {
        text: "Khoá ngoài `MaLop` trong bảng `HocSinh` bắt buộc phải có kiểu dữ liệu tương thích với khoá chính `MaLop` của bảng `Lop`.",
        answer: true,
        explain: "Đúng. Hai trường tham chiếu khoá chính – khoá ngoài phải cùng kiểu dữ liệu (VD: cùng là `VARCHAR(10)`).",
      },
    ],
  },
  {
    id: "csdl-tf-21",
    context:
      "Cục Thống kê xây dựng CSDL quản lí sản lượng lúa theo vùng với 3 bảng:\n• VUNG (maVung, tenVung): mỗi vùng có một mã vùng duy nhất.\n• TINH (maTinh, tenTinh, maVung): mỗi tỉnh thuộc một vùng, một vùng có nhiều tỉnh.\n• SANLUONG (maTinh, nam, sanLuongTan): sản lượng lúa (tấn) của tỉnh theo từng năm.\nMột nhóm học sinh thảo luận về thiết kế và truy vấn CSDL trên:",
    statements: [
      {
        text: "Phần mềm bảng tính có thể lưu toàn bộ dữ liệu trên trong một trang tính duy nhất gồm các cột: maVung, tenVung, maTinh, tenTinh, nam, sanLuongTan.",
        answer: true,
        explain: "Đúng. Bảng tính hoàn toàn có thể lưu dữ liệu dạng phẳng trên 1 trang tính (dù sẽ bị lặp lại tên vùng, tên tỉnh nhiều lần).",
      },
      {
        text: "Khi tạo bảng SANLUONG trong hệ QTCSDL, chỉ cần chọn riêng trường maTinh làm khoá chính của bảng.",
        answer: false,
        explain: "Sai. Một tỉnh có số liệu sản lượng qua nhiều năm nên maTinh bị lặp lại; khoá chính phải là khoá ghép (maTinh, nam).",
      },
      {
        text: "Mối liên kết giữa 3 bảng được thiết lập từ VUNG đến TINH (qua maVung) và từ TINH đến SANLUONG (qua maTinh).",
        answer: true,
        explain: "Đúng. Bảng TINH đóng vai trò trung gian nối VUNG với SANLUONG theo đúng cặp khoá chính – khoá ngoài.",
      },
      {
        text: "Để lấy tên vùng, tên tỉnh, năm và sản lượng, có thể dùng truy vấn:\nSELECT VUNG.tenVung, TINH.tenTinh, SANLUONG.nam, SANLUONG.sanLuongTan\nFROM VUNG INNER JOIN (TINH INNER JOIN SANLUONG ON TINH.maTinh = SANLUONG.maTinh) ON VUNG.maVung = TINH.maVung",
        answer: true,
        explain: "Đúng. Phép INNER JOIN lồng nhau nối TINH với SANLUONG theo maTinh, sau đó nối tiếp với VUNG theo maVung để lấy đủ 4 cột yêu cầu.",
      },
    ],
  },
  {
    id: "csdl-tf-22",
    context:
      "Hệ thống quản lí bán lẻ toàn quốc lưu trữ doanh thu theo chi nhánh với 3 bảng:\n• KHUVUC (maKV, tenKV): thông tin mã và tên khu vực (Bắc, Trung, Nam).\n• CHINHANH (maCN, tenCN, maKV): mỗi chi nhánh thuộc một khu vực duy nhất.\n• DOANHTHU (maCN, quy, doanhThuTy): doanh thu (tỉ đồng) của chi nhánh theo từng quý trong năm.\nSau khi tìm hiểu lược đồ CSDL, các nhận định sau được đưa ra:",
    statements: [
      {
        text: "Trong bảng CHINHANH, trường maKV là khoá ngoài tham chiếu tới khoá chính maKV của bảng KHUVUC.",
        answer: true,
        explain: "Đúng. maKV là khoá chính ở KHUVUC nên khi xuất hiện trong CHINHANH nó đóng vai trò khoá ngoài.",
      },
      {
        text: "Nhóm hai trường (maCN, quy) là khoá chính phù hợp cho bảng DOANHTHU.",
        answer: true,
        explain: "Đúng. Mỗi chi nhánh có duy nhất một con số doanh thu cho mỗi quý, nên cặp (maCN, quy) không trùng lặp.",
      },
      {
        text: "Chỉ cần liên kết trực tiếp hai bảng KHUVUC và DOANHTHU là lấy được đầy đủ tên khu vực, tên chi nhánh và doanh thu.",
        answer: false,
        explain: "Sai. KHUVUC và DOANHTHU không có trường chung để liên kết trực tiếp; phải nối qua bảng trung gian CHINHANH.",
      },
      {
        text: "Câu lệnh SELECT CHINHANH.tenCN, DOANHTHU.doanhThuTy FROM CHINHANH INNER JOIN DOANHTHU ON CHINHANH.maCN = DOANHTHU.maCN WHERE DOANHTHU.quy = 4; lọc đúng doanh thu quý 4 của từng chi nhánh.",
        answer: true,
        explain: "Đúng. Câu lệnh nối hai bảng theo maCN và lọc đúng điều kiện `DOANHTHU.quy = 4`.",
      },
    ],
  },
  // ───── Nhóm câu truy vấn liên kết 3 bảng (dạng xuất hiện ở đề chính thức 2025 và 2026) ─────
  {
    id: "csdl-tf-23",
    context:
      "Hệ thống quản lí thư viện Trường THPT Na Rì dùng CSDL quan hệ gồm 3 bảng:\n• DOCGIA (MaDG, HoTen, Lop): mỗi độc giả có một mã duy nhất.\n• SACH (MaSach, TenSach, TheLoai): mỗi đầu sách có một mã duy nhất.\n• PHIEUMUON (MaPM, MaDG, MaSach, NgayMuon, DaTra): mỗi lần mượn lập một phiếu; DaTra là TRUE nếu đã trả sách, FALSE nếu chưa trả.\nSau khi tìm hiểu lược đồ CSDL, các nhận định sau được đưa ra:",
    statements: [
      {
        text: "Trong bảng PHIEUMUON, hai trường MaDG và MaSach là các khoá ngoài, lần lượt tham chiếu tới bảng DOCGIA và bảng SACH.",
        answer: true,
        explain: "Đúng. MaDG là khoá chính của DOCGIA và MaSach là khoá chính của SACH; khi xuất hiện trong PHIEUMUON, hai trường này đóng vai trò khoá ngoài.",
      },
      {
        text: "Để lấy danh sách họ tên độc giả kèm tên sách đã mượn, chỉ cần viết câu lệnh SELECT trên một mình bảng PHIEUMUON, không cần phép nối.",
        answer: false,
        explain: "Sai. PHIEUMUON chỉ lưu mã (MaDG, MaSach); họ tên nằm ở DOCGIA và tên sách nằm ở SACH nên phải nối cả 3 bảng.",
      },
      {
        text: "Câu lệnh sau trả về họ tên độc giả và tên sách mà độc giả đó chưa trả:\nSELECT DOCGIA.HoTen, SACH.TenSach FROM PHIEUMUON INNER JOIN DOCGIA ON PHIEUMUON.MaDG = DOCGIA.MaDG INNER JOIN SACH ON PHIEUMUON.MaSach = SACH.MaSach WHERE PHIEUMUON.DaTra = FALSE;",
        answer: true,
        explain: "Đúng. Hai phép INNER JOIN nối PHIEUMUON với DOCGIA theo MaDG và với SACH theo MaSach; mệnh đề WHERE giữ lại các phiếu chưa trả.",
      },
      {
        text: "Việc tách dữ liệu thành 3 bảng giúp giảm dư thừa: thông tin của một đầu sách chỉ lưu một lần dù sách đó được mượn nhiều lần.",
        answer: true,
        explain: "Đúng. Tên sách và thể loại chỉ nằm ở bảng SACH; các phiếu mượn chỉ lưu mã sách nên không lặp lại thông tin sách.",
      },
    ],
  },
  {
    id: "csdl-tf-24",
    context:
      "Một cửa hàng văn phòng phẩm quản lí bán hàng bằng CSDL gồm 3 bảng:\n• KHACHHANG (MaKH, TenKH, DiaChi): mỗi khách hàng có một mã duy nhất.\n• SANPHAM (MaSP, TenSP, DonGia): mỗi sản phẩm có một mã duy nhất.\n• DONHANG (MaDH, MaKH, MaSP, SoLuong, NgayDat): mỗi dòng ghi một mặt hàng mà một khách hàng đặt trong một lần đặt.\nCác bạn học sinh đưa ra những nhận xét sau khi viết truy vấn cho CSDL này:",
    statements: [
      {
        text: "Trường MaKH là khoá chính của bảng DONHANG, vì mỗi khách hàng chỉ đặt hàng một lần.",
        answer: false,
        explain: "Sai. Một khách hàng có thể đặt nhiều lần nên MaKH lặp lại trong DONHANG; MaKH ở đây là khoá ngoài tham chiếu tới KHACHHANG.",
      },
      {
        text: "Câu lệnh SELECT KHACHHANG.TenKH, SANPHAM.TenSP FROM DONHANG INNER JOIN KHACHHANG ON DONHANG.MaKH = KHACHHANG.MaKH INNER JOIN SANPHAM ON DONHANG.MaKH = SANPHAM.MaSP; nối đúng cả 3 bảng và cho kết quả đúng.",
        answer: false,
        explain: "Sai. Điều kiện nối thứ hai so sánh MaKH với MaSP — hai trường không cùng ý nghĩa; phải là DONHANG.MaSP = SANPHAM.MaSP.",
      },
      {
        text: "Muốn liệt kê tên khách hàng, tên sản phẩm và số lượng của những dòng đặt từ 5 sản phẩm trở lên, thêm WHERE DONHANG.SoLuong >= 5 sau các phép nối.",
        answer: true,
        explain: "Đúng. Mệnh đề WHERE đặt sau các phép INNER JOIN để lọc kết quả đã nối theo điều kiện số lượng.",
      },
      {
        text: "Nếu thiếu điều kiện nối giữa các bảng, kết quả truy vấn có thể gồm mọi tổ hợp dòng của các bảng, không chỉ những dòng khớp khoá.",
        answer: true,
        explain: "Đúng. Khi không có điều kiện nối, mỗi dòng của bảng này được ghép với mọi dòng của các bảng còn lại (tích Đề-các) nên kết quả sai và rất dài.",
      },
    ],
  },
  {
    id: "csdl-tf-25",
    context:
      "Nhà trường quản lí điểm trung bình môn bằng CSDL gồm 3 bảng:\n• HOCSINH (MaHS, HoTen, Lop): thông tin học sinh.\n• MONHOC (MaMH, TenMH): thông tin môn học.\n• DIEM (MaHS, MaMH, DiemTB): điểm trung bình của một học sinh ở một môn; khoá chính của bảng là (MaHS, MaMH).\nKhi thực hành truy vấn, nhóm học sinh đưa ra các nhận định:",
    statements: [
      {
        text: "Khoá chính của bảng DIEM là cặp (MaHS, MaMH), vì một học sinh có điểm ở nhiều môn và mỗi môn có điểm của nhiều học sinh.",
        answer: true,
        explain: "Đúng. Riêng MaHS hay riêng MaMH đều bị lặp lại; chỉ cặp hai trường mới xác định duy nhất một dòng điểm.",
      },
      {
        text: "Câu lệnh sau liệt kê học sinh đạt từ 8,0 điểm trở lên ở môn Tin học:\nSELECT HOCSINH.HoTen, MONHOC.TenMH, DIEM.DiemTB FROM HOCSINH INNER JOIN DIEM ON HOCSINH.MaHS = DIEM.MaHS INNER JOIN MONHOC ON DIEM.MaMH = MONHOC.MaMH WHERE MONHOC.TenMH = 'Tin học' AND DIEM.DiemTB > 8;",
        answer: false,
        explain: "Sai. Điều kiện DiemTB > 8 loại luôn những học sinh đạt đúng 8,0; muốn từ 8,0 trở lên phải dùng DiemTB >= 8.",
      },
      {
        text: "Chỉ cần nối trực tiếp HOCSINH với MONHOC theo một trường chung là lấy được họ tên học sinh và tên môn học của từng điểm.",
        answer: false,
        explain: "Sai. HOCSINH và MONHOC không có trường chung; hai bảng này chỉ liên hệ với nhau thông qua bảng trung gian DIEM.",
      },
      {
        text: "Với truy vấn nối 3 bảng bằng INNER JOIN, đổi thứ tự nối (nối MONHOC với DIEM trước rồi mới nối HOCSINH) và giữ nguyên các điều kiện ON, WHERE thì tập kết quả không thay đổi.",
        answer: true,
        explain: "Đúng. INNER JOIN chỉ giữ các dòng thoả mọi điều kiện khớp khoá nên thứ tự nối không làm thay đổi tập dòng kết quả.",
      },
    ],
  },
  {
    id: "csdl-tf-26",
    context:
      "Phòng khám đa khoa lưu thông tin khám bệnh bằng CSDL gồm 3 bảng:\n• BENHNHAN (MaBN, HoTen, NgaySinh): thông tin bệnh nhân.\n• BACSI (MaBS, HoTenBS, ChuyenKhoa): thông tin bác sĩ.\n• LANKHAM (MaLK, MaBN, MaBS, NgayKham, ChanDoan): mỗi lần khám ghi một bệnh nhân được một bác sĩ khám.\nSau khi tìm hiểu CSDL, một số nhận xét được đưa ra:",
    statements: [
      {
        text: "LANKHAM là bảng trung gian thể hiện mối liên hệ nhiều – nhiều giữa BENHNHAN và BACSI: một bệnh nhân có thể được nhiều bác sĩ khám và một bác sĩ có thể khám cho nhiều bệnh nhân.",
        answer: true,
        explain: "Đúng. Mỗi dòng LANKHAM nối một bệnh nhân với một bác sĩ; cùng một bệnh nhân hoặc bác sĩ có thể xuất hiện ở nhiều dòng.",
      },
      {
        text: "Câu lệnh sau trả về họ tên bệnh nhân và họ tên bác sĩ chuyên khoa Nhi đã khám cho bệnh nhân đó:\nSELECT BENHNHAN.HoTen, BACSI.HoTenBS FROM LANKHAM INNER JOIN BENHNHAN ON LANKHAM.MaBN = BENHNHAN.MaBN INNER JOIN BACSI ON LANKHAM.MaBS = BACSI.MaBS WHERE BACSI.ChuyenKhoa = 'Nhi';",
        answer: true,
        explain: "Đúng. Hai phép nối đưa họ tên bệnh nhân và bác sĩ về cùng một dòng; WHERE giữ lại các lần khám của bác sĩ chuyên khoa Nhi.",
      },
      {
        text: "Có thể xoá một bác sĩ khỏi bảng BACSI mà không cần quan tâm tới bảng LANKHAM, dù bác sĩ đó đã có các lần khám được ghi nhận.",
        answer: false,
        explain: "Sai. Các dòng LANKHAM còn tham chiếu MaBS của bác sĩ đó; xoá như vậy làm mất tính toàn vẹn tham chiếu (khoá ngoài trỏ tới dòng không còn tồn tại).",
      },
      {
        text: "Muốn sắp xếp kết quả của truy vấn ở ý b) theo họ tên bệnh nhân tăng dần, thêm ORDER BY BENHNHAN.HoTen ASC vào cuối câu lệnh.",
        answer: true,
        explain: "Đúng. Mệnh đề ORDER BY đặt sau WHERE; từ khoá ASC sắp xếp tăng dần.",
      },
    ],
  },
];

// ───── Phân nhóm nguồn Câu Đúng/Sai CSDL dùng cho phòng thi thử (xem lib/thithu.ts) ─────
// Nhóm "3 bảng": các câu có truy vấn liên kết (INNER JOIN) 3 bảng.
const ID_TF_BA_BANG = ["csdl-tf-21", "csdl-tf-23", "csdl-tf-24", "csdl-tf-25", "csdl-tf-26"];
export const CSDL_TF_BA_BANG: TFQuestion[] = CSDL_TF_THUC_HANH.filter((q) => ID_TF_BA_BANG.includes(q.id));
// Nhóm "SQL khác": thực hành tạo bảng, truy vấn đơn bảng, phân quyền, nối 2 bảng…
export const CSDL_TF_SQL_KHAC: TFQuestion[] = CSDL_TF_THUC_HANH.filter((q) => !ID_TF_BA_BANG.includes(q.id));
