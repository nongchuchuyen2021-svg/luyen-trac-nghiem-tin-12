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
export const CK1_VERSION = "tin12-cuoi-ki-1-v4";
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
// - Bài 1–8 (đã thi giữa kì 1): 24 câu (3 câu/bài)
// - Bài 9–14: 36 câu (6 câu/bài)
// Toàn bộ câu hỏi lấy nguyên văn từ data/questions và data/extra của Bài 1–14.
const mcSelection: Record<number, Record<CK1Level, number[]>> = {
  1: {"nhan-biet": [4, 12], "thong-hieu": [10], "van-dung": [], "van-dung-cao": []},
  2: {"nhan-biet": [1], "thong-hieu": [12], "van-dung": [4], "van-dung-cao": []},
  3: {"nhan-biet": [1, 7, 12], "thong-hieu": [], "van-dung": [], "van-dung-cao": []},
  4: {"nhan-biet": [1, 12], "thong-hieu": [13], "van-dung": [], "van-dung-cao": []},
  5: {"nhan-biet": [7], "thong-hieu": [13], "van-dung": [10], "van-dung-cao": []},
  6: {"nhan-biet": [], "thong-hieu": [12], "van-dung": [15, 17], "van-dung-cao": []},
  7: {"nhan-biet": [8, 9], "thong-hieu": [12], "van-dung": [], "van-dung-cao": []},
  8: {"nhan-biet": [10, 13], "thong-hieu": [], "van-dung": [15], "van-dung-cao": []},
  9: {"nhan-biet": [1, 3], "thong-hieu": [7, 16], "van-dung": [5, 12], "van-dung-cao": []},
  10: {"nhan-biet": [7], "thong-hieu": [13, 14], "van-dung": [5, 6, 11], "van-dung-cao": []},
  11: {"nhan-biet": [1, 7, 11, 13], "thong-hieu": [4], "van-dung": [15], "van-dung-cao": []},
  12: {"nhan-biet": [3, 5, 10], "thong-hieu": [7, 9, 11], "van-dung": [], "van-dung-cao": []},
  13: {"nhan-biet": [2, 4, 5], "thong-hieu": [3, 7, 10], "van-dung": [], "van-dung-cao": []},
  14: {"nhan-biet": [], "thong-hieu": [2, 6, 9, 10, 12, 14], "van-dung": [], "van-dung-cao": []},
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
// Bài 9–14: 15 câu
const tfPicks: [number, number, CK1Level][] = [
  [9, 1, "nhan-biet"],
  [9, 2, "thong-hieu"],
  [9, 3, "van-dung"],
  [10, 1, "nhan-biet"],
  [10, 3, "van-dung"],
  [11, 1, "nhan-biet"],
  [11, 2, "thong-hieu"],
  [12, 1, "nhan-biet"],
  [12, 2, "thong-hieu"],
  [13, 1, "nhan-biet"],
  [13, 2, "thong-hieu"],
  [13, 4, "van-dung"],
  [14, 1, "nhan-biet"],
  [14, 2, "thong-hieu"],
  [14, 3, "van-dung"],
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
  [3, 1, "thong-hieu", ["Nêu đúng cách hoạt động của hub", "Nêu đúng cách hoạt động của switch", "Nêu đúng chức năng của thiết bị thu phát Wi-Fi (WAP)", "Chỉ ra được điểm khác nhau giữa ba thiết bị"]],
  [7, 1, "thong-hieu", ["Nêu được điểm giống nhau", "Giải thích đúng thẻ HTML", "Giải thích đúng phần tử HTML (gồm thẻ và nội dung)", "Có ví dụ minh hoạ đúng"]],
  [9, 2, "thong-hieu", ["Dùng đúng thẻ <table>, <tr>, <td>, <th>", "Nêu được cách thêm tiêu đề bảng và tạo viền", "Nêu được cách chỉnh kích thước và gộp ô", "Có ví dụ minh hoạ đúng"]],
  [10, 1, "thong-hieu", ["Phân biệt đúng siêu văn bản và siêu liên kết", "Viết đúng cú pháp <a href=\"...\">", "Phân biệt đúng đường dẫn tuyệt đối và tương đối", "Có ví dụ cho mỗi loại đường dẫn"]],
  [11, 1, "thong-hieu", ["Dùng đúng thẻ <img> và thuộc tính src", "Nêu được alt, width, height", "Nêu được lưu ý về định dạng, kích thước ảnh", "Có ví dụ mã đúng"]],
  [11, 2, "thong-hieu", ["Chèn đúng video và âm thanh bằng <video>, <audio>", "Tạo đúng khung nội tuyến bằng <iframe>", "Nêu được điểm khác nhau giữa <video> và <audio>", "Có ví dụ mã đúng"]],
  [12, 1, "thong-hieu", ["Nêu đúng thẻ <form> và <label>", "Nêu đúng phần tử nhập liệu <input>", "Nêu đúng phần tử chọn và vùng văn bản", "Có cú pháp và ví dụ cho mỗi loại"]],
  [12, 2, "thong-hieu", ["Phân biệt đúng text và password", "Phân biệt đúng radio và checkbox", "Nêu đúng tác dụng của submit", "Có ví dụ mã cho mỗi loại"]],
  [13, 1, "thong-hieu", ["Nêu đúng cấu trúc: bộ chọn và vùng mô tả", "Viết đúng quy định dạng thuộc tính: giá trị;", "Viết đúng ví dụ chữ xanh cho thẻ <p>", "Giải thích được các thành phần trong ví dụ"]],
  [14, 2, "thong-hieu", ["Giải thích đúng tính kế thừa", "Giải thích đúng tính ưu tiên (cascading)", "Nêu đúng vị trí và tác dụng của !important", "Có ví dụ !important đúng cú pháp"]],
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
