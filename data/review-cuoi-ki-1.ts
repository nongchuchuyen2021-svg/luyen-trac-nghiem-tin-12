import type { Question, TFQuestion, EssayQuestion } from "@/lib/types";
import mc1 from "@/data/questions/bai-01";
import ex1 from "@/data/extra/bai-01";
import mc2 from "@/data/questions/bai-02";
import ex2 from "@/data/extra/bai-02";
import mc3 from "@/data/questions/bai-03";
import ex3 from "@/data/extra/bai-03";
import mc4 from "@/data/questions/bai-04";
import ex4 from "@/data/extra/bai-04";
import mc5 from "@/data/questions/bai-05";
import ex5 from "@/data/extra/bai-05";
import mc6 from "@/data/questions/bai-06";
import ex6 from "@/data/extra/bai-06";
import mc7 from "@/data/questions/bai-07";
import ex7 from "@/data/extra/bai-07";
import mc8 from "@/data/questions/bai-08";
import ex8 from "@/data/extra/bai-08";
import mc9 from "@/data/questions/bai-09";
import ex9 from "@/data/extra/bai-09";
import mc10 from "@/data/questions/bai-10";
import ex10 from "@/data/extra/bai-10";
import mc11 from "@/data/questions/bai-11";
import ex11 from "@/data/extra/bai-11";
import mc12 from "@/data/questions/bai-12";
import ex12 from "@/data/extra/bai-12";
import mc13 from "@/data/questions/bai-13";
import ex13 from "@/data/extra/bai-13";
import mc14 from "@/data/questions/bai-14";
import ex14 from "@/data/extra/bai-14";

export type CK1Level = "nhan-biet" | "thong-hieu" | "van-dung" | "van-dung-cao";
export const CK1_VERSION = "tin12-cuoi-ki-1-v1";
export const REVIEW_VERSION = CK1_VERSION;
export const CK1_LEVELS: Record<CK1Level, string> = {
  "nhan-biet": "Nhận biết",
  "thong-hieu": "Thông hiểu",
  "van-dung": "Vận dụng",
  "van-dung-cao": "Vận dụng cao",
};

export const CK1_LESSONS = [
  "Làm quen với Trí tuệ nhân tạo",
  "AI trong khoa học và đời sống",
  "Một số thiết bị mạng thông dụng",
  "Giao thức mạng",
  "Chia sẻ tài nguyên trên mạng",
  "Giao tiếp và ứng xử trên mạng",
  "HTML và cấu trúc trang web",
  "Định dạng văn bản HTML",
  "Tạo danh sách, bảng",
  "Tạo liên kết",
  "Chèn đa phương tiện và khung nội tuyến",
  "Tạo biểu mẫu (HTML Form)",
  "Khái niệm, vai trò của CSS",
  "Định dạng văn bản bằng CSS",
];

type Meta = { id: string; sourceId: string; lesson: number; level: CK1Level };
export type CK1MC = Omit<Question, "difficulty"> & Meta & { kind: "mc" };
export type CK1TF = TFQuestion & Meta & { kind: "tf" };
export type CK1Essay = EssayQuestion & Meta & { kind: "essay"; rubric: string[] };
export type CK1Question = CK1MC | CK1TF | CK1Essay;

const banks = [mc1, mc2, mc3, mc4, mc5, mc6, mc7, mc8, mc9, mc10, mc11, mc12, mc13, mc14];
const extras = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9, ex10, ex11, ex12, ex13, ex14];

// PHẦN I: 60 CÂU TNKQ
// - Bài 1–8 (đã thi giữa kì 1): ĐÚNG 12 câu = 20%
// - Bài 9–14 (nội dung mới sau giữa kì 1): ĐÚNG 48 câu = 80% (8 câu/bài)
const mcSelection: Record<number, Record<CK1Level, number[]>> = {
  // Nhóm Bài 1–8 (12 câu = 20%)
  1: { "nhan-biet": [1], "thong-hieu": [6], "van-dung": [], "van-dung-cao": [] },
  2: { "nhan-biet": [1], "thong-hieu": [12], "van-dung": [], "van-dung-cao": [] },
  3: { "nhan-biet": [3], "thong-hieu": [9], "van-dung": [], "van-dung-cao": [] },
  4: { "nhan-biet": [1], "thong-hieu": [13], "van-dung": [], "van-dung-cao": [] },
  5: { "nhan-biet": [2], "thong-hieu": [], "van-dung": [], "van-dung-cao": [] },
  6: { "nhan-biet": [], "thong-hieu": [6], "van-dung": [], "van-dung-cao": [] },
  7: { "nhan-biet": [2], "thong-hieu": [], "van-dung": [], "van-dung-cao": [] },
  8: { "nhan-biet": [], "thong-hieu": [8], "van-dung": [], "van-dung-cao": [] },
  // Nhóm Bài 9–14 (48 câu = 80%, mỗi bài 8 câu)
  9: { "nhan-biet": [1, 3, 5], "thong-hieu": [7, 9], "van-dung": [11, 14], "van-dung-cao": [16] },
  10: { "nhan-biet": [1, 3, 5], "thong-hieu": [7, 9], "van-dung": [11, 13], "van-dung-cao": [15] },
  11: { "nhan-biet": [1, 3, 5], "thong-hieu": [7, 9], "van-dung": [11, 13], "van-dung-cao": [15] },
  12: { "nhan-biet": [1, 3, 5], "thong-hieu": [7, 9], "van-dung": [11, 13], "van-dung-cao": [15] },
  13: { "nhan-biet": [1, 2, 4], "thong-hieu": [6, 8], "van-dung": [10, 12], "van-dung-cao": [14] },
  14: { "nhan-biet": [1, 2, 4], "thong-hieu": [6, 8], "van-dung": [10, 12], "van-dung-cao": [14] },
};

export const CK1_MC: CK1MC[] = Object.entries(mcSelection).flatMap(([n, groups]) =>
  Object.entries(groups).flatMap(([level, ids]) =>
    ids.map((num) => {
      const lesson = Number(n);
      const sourceId = `b${lesson}-${String(num).padStart(2, "0")}`;
      const q = banks[lesson - 1].find((item) => item.id === sourceId);
      if (!q) throw new Error(`Missing MCQ ${sourceId}`);
      return {
        ...q,
        kind: "mc" as const,
        id: `ck1-${sourceId}`,
        sourceId,
        lesson,
        level: level as CK1Level,
      };
    })
  )
);

// PHẦN II: 15 CÂU ĐÚNG / SAI (60 ý)
// - Bài 1–8 (đã thi giữa kì 1): ĐÚNG 3 câu = 20%
// - Bài 9–14 (nội dung mới): ĐÚNG 12 câu = 80% (2 câu/bài)
const tfPicks: [number, number, CK1Level][] = [
  // Bài 1–8 (3 câu = 20%)
  [2, 1, "nhan-biet"],
  [4, 1, "thong-hieu"],
  [8, 1, "van-dung"],
  // Bài 9–14 (12 câu = 80%)
  [9, 1, "nhan-biet"],
  [9, 2, "van-dung"],
  [10, 1, "nhan-biet"],
  [10, 2, "van-dung"],
  [11, 1, "thong-hieu"],
  [11, 2, "van-dung"],
  [12, 1, "thong-hieu"],
  [12, 2, "van-dung-cao"],
  [13, 1, "nhan-biet"],
  [13, 2, "thong-hieu"],
  [14, 1, "thong-hieu"],
  [14, 2, "van-dung-cao"],
];

export const CK1_TF: CK1TF[] = tfPicks.map(([lesson, num, level]) => {
  const sourceId = `b${lesson}-tf${num}`;
  const q = extras[lesson - 1].tf.find((item) => item.id === sourceId);
  if (!q) throw new Error(`Missing TF ${sourceId}`);
  return {
    ...q,
    statements: q.statements.map((s) => ({ ...s })),
    id: `ck1-${sourceId}`,
    sourceId,
    lesson,
    level,
    kind: "tf" as const,
  };
});

// PHẦN III: 10 CÂU TỰ LUẬN
// - Bài 1–8 (đã thi giữa kì 1): ĐÚNG 2 câu = 20%
// - Bài 9–14 (nội dung mới): ĐÚNG 8 câu = 80%
const essayPicks: [number, number, CK1Level, string[]][] = [
  // Bài 1–8 (2 câu = 20%)
  [
    3,
    1,
    "thong-hieu",
    [
      "Nêu đúng tên và chức năng chính của các thiết bị mạng (Switch, Router, Access Point/Modem).",
      "Phân biệt được thiết bị kết nối trong mạng LAN với thiết bị định tuyến liên mạng.",
      "Trình bày ví dụ hoặc ngữ cảnh áp dụng phù hợp thực tế.",
      "Diễn đạt rõ ràng, đúng thuật ngữ Tin học.",
    ],
  ],
  [
    7,
    1,
    "nhan-biet",
    [
      "Viết đúng cấu trúc chuẩn một trang HTML5 (<!DOCTYPE html>, <html>, <head>, <body>).",
      "Đóng/mở thẻ đầy đủ, lồng thẻ đúng thứ tự.",
      "Khai báo đúng tiêu đề trang (<title>) và nội dung hiển thị trong <body>.",
      "Mã sạch sẽ, dễ đọc, đúng cú pháp.",
    ],
  ],
  // Bài 9–14 (8 câu = 80%)
  [
    9,
    1,
    "thong-hieu",
    [
      "Sử dụng đúng cặp thẻ danh sách (<ul>/<ol> và <li>) theo yêu cầu.",
      "Cấu trúc lồng thẻ đúng quy chuẩn HTML.",
      "Đủ các mục nội dung đề bài yêu cầu.",
      "Trình bày mã rõ ràng, không lỗi cú pháp.",
    ],
  ],
  [
    9,
    2,
    "van-dung",
    [
      "Sử dụng đúng cấu trúc bảng HTML (<table>, <tr>, <th>, <td>).",
      "Xác định đúng số hàng, số cột và thuộc tính gộp ô (colspan/rowspan) nếu có.",
      "Đặt đúng tiêu đề bảng/cột và nội dung ô.",
      "Đóng đầy đủ các thẻ bảng, không thừa/thiếu thẻ.",
    ],
  ],
  [
    10,
    1,
    "van-dung",
    [
      "Dùng đúng thẻ <a href=\"...\"> và nội dung hiển thị liên kết.",
      "Phân biệt chính xác liên kết ngoài, liên kết nội bộ hoặc liên kết đến phần tử cùng trang (#id).",
      "Sử dụng đúng thuộc tính bổ sung (target=\"_blank\" hoặc id đích) theo yêu cầu.",
      "Viết cú pháp URL/đường dẫn chuẩn xác.",
    ],
  ],
  [
    11,
    1,
    "van-dung",
    [
      "Sử dụng đúng thẻ chèn đa phương tiện (<img>, <audio>, <video> hoặc <iframe>).",
      "Khai báo đúng các thuộc tính bắt buộc (src, alt/controls/width/height).",
      "Giải thích hoặc áp dụng đúng ngữ cảnh hiển thị trên trang web.",
      "Cú pháp HTML đầy đủ, không thiếu dấu ngoặc kép.",
    ],
  ],
  [
    12,
    1,
    "thong-hieu",
    [
      "Dùng đúng thẻ <form> bọc các điều khiển nhập liệu.",
      "Chọn đúng loại <input type=\"...\"> (text, email, password, radio, checkbox, submit).",
      "Đặt đúng thuộc tính name (đặc biệt cùng name cho nhóm radio) và nhãn <label>.",
      "Đảm bảo biểu mẫu rõ ràng, đủ nút gửi dữ liệu.",
    ],
  ],
  [
    12,
    2,
    "van-dung-cao",
    [
      "Thiết kế đủ các thành phần biểu mẫu theo tình huống thực tế (<input>, <textarea>, <select>/<option>).",
      "Sử dụng đúng thuộc tính action/rows/cols/value theo yêu cầu.",
      "Nhóm radio hoặc danh sách chọn hoạt động đúng logic bài toán.",
      "Mã HTML chuẩn, dễ kiểm tra và triển khai trên trình duyệt.",
    ],
  ],
  [
    13,
    1,
    "thong-hieu",
    [
      "Nêu đúng vai trò của CSS (tách biệt nội dung HTML và hình thức trình bày).",
      "Phân biệt được 3 cách áp dụng CSS (Inline, Internal <style>, External <link>).",
      "Viết đúng cú pháp mẫu quy tắc CSS (bộ chọn { thuộc-tính: giá-trị; }).",
      "Trình bày ngắn gọn, có ví dụ minh họa hợp lí.",
    ],
  ],
  [
    14,
    1,
    "van-dung-cao",
    [
      "Sử dụng đúng các thuộc tính định dạng văn bản CSS (font-family, font-size, font-weight, font-style, text-align, line-height...).",
      "Chọn đúng bộ chọn (thẻ/lớp/id) khớp với cấu trúc HTML.",
      "Dùng đúng đơn vị kích thước (px, em, %) và dấu chấm phẩy kết thúc khai báo.",
      "Giải thích hoặc áp dụng chính xác hiệu ứng hiển thị trên trình duyệt.",
    ],
  ],
];

export const CK1_ESSAYS: CK1Essay[] = essayPicks.map(([lesson, num, level, rubric]) => {
  const sourceId = `b${lesson}-es${num}`;
  const q = extras[lesson - 1].essay.find((item) => item.id === sourceId);
  if (!q) throw new Error(`Missing Essay ${sourceId}`);
  return {
    ...q,
    id: `ck1-${sourceId}`,
    sourceId,
    lesson,
    level,
    rubric,
    kind: "essay" as const,
  };
});

export const CK1_QUESTIONS: CK1Question[] = [...CK1_MC, ...CK1_TF, ...CK1_ESSAYS];
