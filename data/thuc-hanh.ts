// Bài tập ở Phòng thực hành HTML & CSS. Thêm bài: chép một khối { … } rồi sửa.
// yeuCau: từng tiêu chí chấm. kiem(d, css) nhận tài liệu HTML của học sinh và
// hàm css("bộ chọn") trả về kiểu dáng trình duyệt đã áp dụng cho phần tử đó.
type XemCss = (boChon: string) => CSSStyleDeclaration | null;
export type BaiTap = {
  id: string;
  bai: string;
  nhom: string;
  ten: string;
  de: string;
  mau: string;
  nhap?: string;
  goiY: string;
  loiGiai: string;
  yeuCau: { ten: string; kiem: (d: Document, css: XemCss) => boolean }[];
};

export const CAU_HINH = {
  tieuDe: "Phòng thực hành HTML và CSS",
  moTa: "Gõ mã bên trên, trang web hiện ra ngay bên dưới. Bấm Chấm bài để xem đã đủ yêu cầu chưa.",
  thut: "  ",
};

const co = (d: Document, bo: string, n = 1) => d.querySelectorAll(bo).length >= n;
const chu = (d: Document, bo: string) => d.querySelector(bo)?.textContent?.trim() ?? "";
const DO = "rgb(255, 0, 0)";
const XANH = "rgb(0, 0, 255)";

export const BAI_TAP: BaiTap[] = [
  {
    id: "html-01", bai: "bai-07", nhom: "HTML (Bài 7–12)", ten: "Khung trang web đầu tiên",
    de: "Tạo trang web có tiêu đề trên thẻ trình duyệt là “Lớp 12”, một tiêu đề lớn `h1` và một đoạn văn `p`.",
    mau: "<html>\n  <head>\n    \n  </head>\n  <body>\n    \n  </body>\n</html>\n",
    goiY: "`<title>` đặt trong `<head>`; `<h1>` và `<p>` đặt trong `<body>`.",
    loiGiai: "<html>\n  <head>\n    <title>Lớp 12</title>\n  </head>\n  <body>\n    <h1>Chào mừng</h1>\n    <p>Đây là trang web của em.</p>\n  </body>\n</html>",
    yeuCau: [
      { ten: "Có <title> ghi Lớp 12", kiem: (d) => d.title.trim() === "Lớp 12" },
      { ten: "Có <h1> và có chữ bên trong", kiem: (d) => chu(d, "h1") !== "" },
      { ten: "Có <p> và có chữ bên trong", kiem: (d) => chu(d, "p") !== "" },
    ],
  },
  {
    id: "html-02", bai: "bai-08", nhom: "HTML (Bài 7–12)", ten: "Định dạng văn bản",
    de: "Trong đoạn văn cho sẵn: làm đậm chữ “Na Rì” bằng `strong`, in nghiêng chữ “Thái Nguyên” bằng `em`, và ngắt dòng trước chữ “Địa chỉ” bằng `br`.",
    mau: "<p>Trường THPT Na Rì, tỉnh Thái Nguyên. Địa chỉ: xã Na Rì.</p>\n",
    goiY: "Bọc đúng phần chữ cần định dạng: `<strong>Na Rì</strong>`. Thẻ `<br>` không có thẻ đóng.",
    loiGiai: "<p>Trường THPT <strong>Na Rì</strong>, tỉnh <em>Thái Nguyên</em>.<br> Địa chỉ: xã Na Rì.</p>",
    yeuCau: [
      { ten: "“Na Rì” nằm trong <strong>", kiem: (d) => chu(d, "strong") === "Na Rì" },
      { ten: "“Thái Nguyên” nằm trong <em>", kiem: (d) => chu(d, "em") === "Thái Nguyên" },
      { ten: "Có <br> ngay trước chữ “Địa chỉ”", kiem: (d) => (d.querySelector("p br")?.nextSibling?.textContent ?? "").trim().startsWith("Địa chỉ") },
    ],
  },
  {
    id: "html-03", bai: "bai-09", nhom: "HTML (Bài 7–12)", ten: "Danh sách có thứ tự",
    de: "Tạo danh sách có thứ tự gồm đúng ba mục, đánh số bằng chữ cái in hoa A, B, C.",
    mau: "<ul>\n  <li>Mạng máy tính</li>\n</ul>\n",
    goiY: "Danh sách có thứ tự là `ol`. Kiểu đánh số đặt bằng thuộc tính `type=\"A\"`.",
    loiGiai: "<ol type=\"A\">\n  <li>Mạng máy tính</li>\n  <li>HTML</li>\n  <li>CSS</li>\n</ol>",
    yeuCau: [
      { ten: "Dùng <ol>, không còn <ul>", kiem: (d) => co(d, "ol") && !co(d, "ul") },
      { ten: "Có đúng 3 mục <li>", kiem: (d) => d.querySelectorAll("ol > li").length === 3 },
      { ten: "Đánh số A, B, C", kiem: (_d, css) => css("ol")?.listStyleType === "upper-alpha" },
    ],
  },
  {
    id: "html-04", bai: "bai-09", nhom: "HTML (Bài 7–12)", ten: "Bảng có ô gộp",
    de: "Tạo bảng có đường viền. Hàng đầu là một ô tiêu đề `th` ghi “Thời khoá biểu” gộp 2 cột. Hàng thứ hai có 2 ô `td`.",
    mau: "<table border=\"1\">\n  <tr>\n    <th>Thời khoá biểu</th>\n  </tr>\n</table>\n",
    goiY: "Gộp cột dùng thuộc tính `colspan=\"2\"`. Mỗi hàng là một `<tr>`.",
    loiGiai: "<table border=\"1\">\n  <tr>\n    <th colspan=\"2\">Thời khoá biểu</th>\n  </tr>\n  <tr>\n    <td>Thứ Hai</td>\n    <td>Tin học</td>\n  </tr>\n</table>",
    yeuCau: [
      { ten: "Ô tiêu đề gộp 2 cột", kiem: (d) => d.querySelector<HTMLTableCellElement>("th")?.colSpan === 2 },
      { ten: "Hàng thứ hai có 2 ô <td>", kiem: (d) => d.querySelectorAll("tr:nth-of-type(2) > td").length === 2 },
    ],
  },
  {
    id: "html-05", bai: "bai-10", nhom: "HTML (Bài 7–12)", ten: "Liên kết ngoài và liên kết trong trang",
    de: "Tạo hai liên kết: một liên kết mở https://moet.gov.vn trong thẻ mới của trình duyệt, một liên kết nhảy tới phần tử có `id=\"lien-he\"` ở cuối trang.",
    mau: "<a>Bộ GDĐT</a>\n<a>Xuống phần liên hệ</a>\n\n<h2>Liên hệ</h2>\n",
    goiY: "Mở thẻ mới: `target=\"_blank\"`. Liên kết trong trang: `href=\"#lien-he\"` và phần tử đích phải có `id=\"lien-he\"`.",
    loiGiai: "<a href=\"https://moet.gov.vn\" target=\"_blank\">Bộ GDĐT</a>\n<a href=\"#lien-he\">Xuống phần liên hệ</a>\n\n<h2 id=\"lien-he\">Liên hệ</h2>",
    yeuCau: [
      { ten: "Có liên kết tới https://moet.gov.vn", kiem: (d) => co(d, 'a[href^="https://moet.gov.vn"]') },
      { ten: "Liên kết đó mở ở thẻ mới", kiem: (d) => co(d, 'a[href^="https://moet.gov.vn"][target="_blank"]') },
      { ten: "Có liên kết tới #lien-he", kiem: (d) => co(d, 'a[href="#lien-he"]') },
      { ten: "Có phần tử mang id lien-he", kiem: (d) => co(d, "#lien-he") },
    ],
  },
  {
    id: "html-06", bai: "bai-11", nhom: "HTML (Bài 7–12)", ten: "Chèn ảnh đúng cách",
    de: "Chèn ảnh từ địa chỉ `/icon.svg`, rộng 120 pixel, có lời mô tả thay thế khi ảnh không hiện được.",
    mau: "<img>\n",
    goiY: "Cần ba thuộc tính: `src`, `width` và `alt`.",
    loiGiai: "<img src=\"/icon.svg\" width=\"120\" alt=\"Biểu tượng trang ôn luyện Tin học 12\">",
    yeuCau: [
      { ten: "Đúng địa chỉ ảnh", kiem: (d) => d.querySelector("img")?.getAttribute("src") === "/icon.svg" },
      { ten: "Rộng 120 pixel", kiem: (d, css) => /^120(px)?$/.test(d.querySelector("img")?.getAttribute("width") ?? "") || css("img")?.width === "120px" },
      { ten: "Có lời mô tả alt", kiem: (d) => !!d.querySelector("img")?.getAttribute("alt")?.trim() },
    ],
  },
  {
    id: "html-07", bai: "bai-12", nhom: "HTML (Bài 7–12)", ten: "Biểu mẫu đăng kí",
    de: "Tạo biểu mẫu `form` gồm: ô nhập họ tên có nhãn gắn đúng với ô, hai nút chọn giới tính chỉ chọn được một, và nút gửi.",
    mau: "<form>\n  <label>Họ tên</label>\n  <input type=\"text\">\n\n</form>\n",
    goiY: "Nhãn gắn với ô khi `for` của `label` bằng `id` của `input`. Hai nút `type=\"radio\"` phải có cùng `name` thì mới chọn được một.",
    loiGiai: "<form>\n  <label for=\"hoten\">Họ tên</label>\n  <input type=\"text\" id=\"hoten\" name=\"hoten\">\n\n  <input type=\"radio\" name=\"gioitinh\" value=\"nam\"> Nam\n  <input type=\"radio\" name=\"gioitinh\" value=\"nu\"> Nữ\n\n  <input type=\"submit\" value=\"Đăng kí\">\n</form>",
    yeuCau: [
      { ten: "Nhãn gắn đúng với ô nhập", kiem: (d) => Array.from(d.querySelectorAll<HTMLLabelElement>("form label")).some((l) => (l.control as HTMLInputElement | null)?.type === "text") },
      { ten: "Hai nút radio có cùng name", kiem: (d) => { const r = Array.from(d.querySelectorAll<HTMLInputElement>('form input[type="radio"]')); return r.length === 2 && r[0].name !== "" && r[0].name === r[1].name; } },
      { ten: "Có nút gửi", kiem: (d) => co(d, 'form input[type="submit"], form button:not([type="button"]):not([type="reset"])') },
    ],
  },
  {
    id: "css-01", bai: "bai-13", nhom: "CSS (Bài 13–17)", ten: "CSS đầu tiên",
    de: "Dùng CSS trong thẻ `style` để mọi tiêu đề `h1` có chữ màu đỏ (red) và căn giữa. Không dùng thuộc tính `style` trong thẻ `h1`.",
    mau: "<style>\n  \n</style>\n\n<h1>Tin học 12</h1>\n",
    goiY: "Cú pháp: `h1 { color: red; text-align: center; }`. Mỗi thuộc tính kết thúc bằng dấu chấm phẩy.",
    loiGiai: "<style>\n  h1 {\n    color: red;\n    text-align: center;\n  }\n</style>\n\n<h1>Tin học 12</h1>",
    yeuCau: [
      { ten: "Chữ h1 màu đỏ", kiem: (_d, css) => css("h1")?.color === DO },
      { ten: "h1 căn giữa", kiem: (_d, css) => css("h1")?.textAlign === "center" },
      { ten: "Không viết style trong thẻ", kiem: (d) => co(d, "h1") && !co(d, "h1[style]") },
    ],
  },
  {
    id: "css-02", bai: "bai-14", nhom: "CSS (Bài 13–17)", ten: "Định dạng đoạn văn",
    de: "Đặt cho đoạn văn `p`: cỡ chữ 20px, thụt dòng đầu 40px và căn đều hai bên.",
    mau: "<style>\n  p {\n    \n  }\n</style>\n\n<p>Trang web gồm nội dung viết bằng HTML và phần trình bày viết bằng CSS. Tách hai phần giúp dễ sửa và dùng lại cho nhiều trang.</p>\n",
    goiY: "Ba thuộc tính cần dùng: `font-size`, `text-indent`, `text-align`.",
    loiGiai: "<style>\n  p {\n    font-size: 20px;\n    text-indent: 40px;\n    text-align: justify;\n  }\n</style>\n\n<p>Trang web gồm nội dung viết bằng HTML và phần trình bày viết bằng CSS. Tách hai phần giúp dễ sửa và dùng lại cho nhiều trang.</p>",
    yeuCau: [
      { ten: "Cỡ chữ 20px", kiem: (_d, css) => css("p")?.fontSize === "20px" },
      { ten: "Thụt dòng đầu 40px", kiem: (_d, css) => css("p")?.textIndent === "40px" },
      { ten: "Căn đều hai bên", kiem: (_d, css) => css("p")?.textAlign === "justify" },
    ],
  },
  {
    id: "css-03", bai: "bai-15", nhom: "CSS (Bài 13–17)", ten: "Bộ chọn con trực tiếp",
    de: "Chỉ tô màu xanh (blue) cho đoạn văn là con trực tiếp của `div`. Đoạn văn nằm trong `section` giữ nguyên màu. Không thêm class hay id.",
    mau: "<style>\n  div p { color: blue; }\n</style>\n\n<div>\n  <p>Đoạn 1: con trực tiếp của div</p>\n  <section>\n    <p>Đoạn 2: nằm trong section</p>\n  </section>\n</div>\n",
    goiY: "`div p` chọn mọi thẻ p nằm trong div, kể cả cháu. Dùng `div > p` để chỉ chọn con trực tiếp.",
    loiGiai: "<style>\n  div > p { color: blue; }\n</style>\n\n<div>\n  <p>Đoạn 1: con trực tiếp của div</p>\n  <section>\n    <p>Đoạn 2: nằm trong section</p>\n  </section>\n</div>",
    yeuCau: [
      { ten: "Đoạn 1 màu xanh", kiem: (_d, css) => css("div > p")?.color === XANH },
      { ten: "Đoạn 2 không đổi màu", kiem: (_d, css) => !!css("section p") && css("section p")?.color !== XANH },
      { ten: "Không thêm class, id hay style", kiem: (d) => !co(d, "p[class], p[id], p[style], section[class], section[id], section[style]") },
    ],
  },
  {
    id: "css-04", bai: "bai-16", nhom: "CSS (Bài 13–17)", ten: "Khung thông báo",
    de: "Tạo lớp `thongbao` có viền liền nét dày 2px, khoảng cách từ chữ tới viền là 15px, khoảng cách với bên ngoài là 20px.",
    mau: "<style>\n  \n</style>\n\n<div class=\"thongbao\">Lớp 12 nghỉ học chiều thứ Sáu.</div>\n",
    goiY: "Lớp bắt đầu bằng dấu chấm: `.thongbao`. Bên trong viền là `padding`, bên ngoài viền là `margin`.",
    loiGiai: "<style>\n  .thongbao {\n    border: 2px solid black;\n    padding: 15px;\n    margin: 20px;\n  }\n</style>\n\n<div class=\"thongbao\">Lớp 12 nghỉ học chiều thứ Sáu.</div>",
    yeuCau: [
      { ten: "Viền liền nét, dày 2px", kiem: (_d, css) => { const c = css(".thongbao"); return c?.borderTopStyle === "solid" && c.borderTopWidth === "2px" && c.borderLeftWidth === "2px"; } },
      { ten: "padding 15px cả bốn phía", kiem: (_d, css) => css(".thongbao")?.padding === "15px" },
      { ten: "margin 20px cả bốn phía", kiem: (_d, css) => css(".thongbao")?.margin === "20px" },
    ],
  },
  {
    id: "css-05", bai: "bai-17", nhom: "CSS (Bài 13–17)", ten: "Mức ưu tiên của bộ chọn",
    de: "Đoạn văn đang có màu xanh dù CSS đã đặt màu đỏ. Hãy sửa để chữ có màu đỏ (red) mà không xoá quy tắc `#noidung p` và không dùng `!important`.",
    mau: "<style>\n  #noidung p { color: blue; }\n  .nhan { color: red; }\n</style>\n\n<div id=\"noidung\">\n  <p class=\"nhan\">Chú ý</p>\n</div>\n",
    goiY: "Trọng số của `#noidung p` là 101, của `.nhan` là 10. Viết bộ chọn có trọng số cao hơn, ví dụ `#noidung .nhan` có trọng số 110.",
    loiGiai: "<style>\n  #noidung p { color: blue; }\n  #noidung .nhan { color: red; }\n</style>\n\n<div id=\"noidung\">\n  <p class=\"nhan\">Chú ý</p>\n</div>",
    yeuCau: [
      { ten: "Chữ “Chú ý” màu đỏ", kiem: (_d, css) => css("p.nhan")?.color === DO },
      { ten: "Vẫn còn quy tắc #noidung p", kiem: (d) => /#noidung\s+p\s*\{[^}]*blue/.test(Array.from(d.querySelectorAll("style")).map((s) => s.textContent).join("")) },
      { ten: "Không dùng !important hay style trong thẻ", kiem: (d) => !/!important/.test(Array.from(d.querySelectorAll("style")).map((s) => s.textContent).join("")) && !co(d, "[style]") },
    ],
  },
];
