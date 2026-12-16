import type { Question, TFQuestion } from "./types";
import { CURRICULUM } from "@/data/curriculum";
import { QUESTION_BANK } from "./questions";
import { EXTRA_BANK } from "./extras";
import { CSDL_TF_LY_THUYET, CSDL_TF_THUC_HANH } from "@/data/thithu-csdl";
import { LAP_TRINH_MCQ } from "@/data/thithu-laptrinh";

// Chế độ Thi thử — mô phỏng CHUẨN 100% ma trận đề thi chính thức tốt nghiệp THPT
// môn Tin học theo Quyết định 764/QĐ-BGDĐT (đối chiếu trực tiếp đề chính thức mã 0501),
// định hướng Tin học ứng dụng (ICT).
//
// Ma trận Phần I (24 câu × 0,25đ = 6,0đ):
//   - 8 câu Tạo trang web (HTML & CSS)        [Chủ đề 4]
//   - 4 câu Trí tuệ nhân tạo (AI)             [Chủ đề 1]
//   - 4 câu Mạng máy tính & Thiết bị số       [Chủ đề 2 & 6]
//   - 3 câu Đạo đức, pháp luật, văn hoá số    [Chủ đề 3]
//   - 3 câu Hướng nghiệp CNTT                 [Chủ đề 5]
//   - 2 câu Đọc hiểu chương trình Python/C++  [Lập trình lớp 10]
//
// Ma trận Phần II (4 câu Đúng/Sai × 1,0đ = 4,0đ — đúng vị trí phiếu tô thật):
//   - Câu 1 (Phần chung): Mạng máy tính       [Chủ đề 2 & 6]
//   - Câu 2 (Phần chung): Cơ sở dữ liệu       [CSDL 11E lý thuyết]
//   - Câu 5 (Phần riêng ICT): Phần mềm tạo web [Chủ đề 7]
//   - Câu 6 (Phần riêng ICT): Quản trị CSDL & SQL [CSDL 11E thực hành]

export const THOI_GIAN_GIAY = 50 * 60; // 50 phút, đúng theo QĐ 764
export const SO_CAU_D1 = 24;
export const SO_CAU_D2 = 4;

export const DIEM_MOI_CAU_D1 = 0.25; // 24 × 0,25 = 6,0đ
export const DIEM_TOI_DA_D1 = SO_CAU_D1 * DIEM_MOI_CAU_D1;

export const DIEM_D2_THEO_SO_Y_DUNG = [0, 0.1, 0.25, 0.5, 1.0] as const;
export const DIEM_TOI_DA_D2 = SO_CAU_D2 * 1.0;
export const DIEM_TOI_DA = DIEM_TOI_DA_D1 + DIEM_TOI_DA_D2; // 10,0đ

type NguonChuDe =
  | { ma: string; ten: string; soCau: number; chuDeIds: string[] }
  | { ma: string; ten: string; soCau: number; nguon: "lap-trinh" };

const CHU_DE_D1: NguonChuDe[] = [
  { ma: "12E", ten: "HTML & CSS (8 câu)", soCau: 8, chuDeIds: ["chu-de-4"] },
  { ma: "12A", ten: "Trí tuệ nhân tạo (4 câu)", soCau: 4, chuDeIds: ["chu-de-1"] },
  { ma: "12B", ten: "Mạng máy tính (4 câu)", soCau: 4, chuDeIds: ["chu-de-2", "chu-de-6"] },
  { ma: "12D", ten: "Đạo đức số (3 câu)", soCau: 3, chuDeIds: ["chu-de-3"] },
  { ma: "12G", ten: "Hướng nghiệp CNTT (3 câu)", soCau: 3, chuDeIds: ["chu-de-5"] },
  { ma: "10F", ten: "Lập trình Python/C++ (2 câu)", soCau: 2, nguon: "lap-trinh" },
];

export const NHAN_CAU_D2 = [
  { soPhieu: 1, ngan: "Câu 1", nhom: "Phần chung", ten: "Câu 1 (Chung) · Mạng máy tính" },
  { soPhieu: 2, ngan: "Câu 2", nhom: "Phần chung", ten: "Câu 2 (Chung) · Cơ sở dữ liệu" },
  { soPhieu: 5, ngan: "Câu 5", nhom: "Riêng ICT", ten: "Câu 5 (ICT) · Phần mềm tạo trang web" },
  { soPhieu: 6, ngan: "Câu 6", nhom: "Riêng ICT", ten: "Câu 6 (ICT) · Quản trị CSDL & SQL" },
] as const;

const CHU_DE_D2: (
  | { ten: string; nhom: "chung" | "rieng"; chuDeIds: string[] }
  | { ten: string; nhom: "chung" | "rieng"; nguon: "csdl-ly-thuyet" | "csdl-thuc-hanh" }
)[] = [
  { ten: "Câu 1 (Chung) · Mạng máy tính", nhom: "chung", chuDeIds: ["chu-de-2", "chu-de-6"] },
  { ten: "Câu 2 (Chung) · Cơ sở dữ liệu", nhom: "chung", nguon: "csdl-ly-thuyet" },
  { ten: "Câu 5 (ICT) · Phần mềm tạo trang web", nhom: "rieng", chuDeIds: ["chu-de-7"] },
  { ten: "Câu 6 (ICT) · Quản trị CSDL & SQL", nhom: "rieng", nguon: "csdl-thuc-hanh" },
];

function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWith<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffle<T>(arr: T[]): T[] {
  return shuffleWith(arr, Math.random);
}

function baiIdsCuaChuDe(chuDeIds: string[]): string[] {
  return chuDeIds.flatMap((cid) => {
    const chuDe = CURRICULUM.find((t) => t.id === cid);
    return chuDe ? chuDe.lessons.filter((l) => l.available).map((l) => l.id) : [];
  });
}

function goMcqCuaChuDe(cd: NguonChuDe): Question[] {
  if ("nguon" in cd) return LAP_TRINH_MCQ;
  return baiIdsCuaChuDe(cd.chuDeIds).flatMap((id) => QUESTION_BANK[id] ?? []);
}

function goTfCuaChuDe(cd: (typeof CHU_DE_D2)[number]): TFQuestion[] {
  if ("nguon" in cd) return cd.nguon === "csdl-ly-thuyet" ? CSDL_TF_LY_THUYET : CSDL_TF_THUC_HANH;
  return baiIdsCuaChuDe(cd.chuDeIds).flatMap((id) => EXTRA_BANK[id]?.tf ?? []);
}

export type ThongTinDeThi = {
  id: string;
  soDe: number;
  maDe: string;
  ten: string;
  moTa: string;
  mucDo: "Cơ bản" | "Chuẩn Bộ" | "Khá – Giỏi" | "Vận dụng cao";
  seed: number;
};

export const BO_DE_TOT_NGHIEP: ThongTinDeThi[] = [
  {
    id: "de-01",
    soDe: 1,
    maDe: "0101",
    ten: "Đề số 01",
    moTa: "Chuẩn ma trận đề chính thức Bộ GDĐT (8 HTML/CSS · 4 AI · 4 Mạng · 3 Đạo đức · 3 Hướng nghiệp · 2 Python/C++)",
    mucDo: "Chuẩn Bộ",
    seed: 202601,
  },
  {
    id: "de-02",
    soDe: 2,
    maDe: "0102",
    ten: "Đề số 02",
    moTa: "Tổng ôn kiến thức nền tảng toàn chương trình THPT (định hướng ICT)",
    mucDo: "Cơ bản",
    seed: 202602,
  },
  {
    id: "de-03",
    soDe: 3,
    maDe: "0103",
    ten: "Đề số 03",
    moTa: "Trọng tâm đọc hiểu code HTML/CSS, Python/C++ & Hệ CSDL quan hệ",
    mucDo: "Chuẩn Bộ",
    seed: 202603,
  },
  {
    id: "de-04",
    soDe: 4,
    maDe: "0104",
    ten: "Đề số 04",
    moTa: "Trọng tâm Phần mềm tạo trang web (Câu 5) & SQL INNER JOIN (Câu 6)",
    mucDo: "Chuẩn Bộ",
    seed: 202604,
  },
  {
    id: "de-05",
    soDe: 5,
    maDe: "0105",
    ten: "Đề số 05",
    moTa: "Rèn tốc độ phòng thi 50 phút — hạn chế bẫy câu Đúng/Sai",
    mucDo: "Chuẩn Bộ",
    seed: 202605,
  },
  {
    id: "de-06",
    soDe: 6,
    maDe: "0106",
    ten: "Đề số 06",
    moTa: "Đề khảo sát chất lượng lần 1 — phủ đều 6 mạch Phần I & 4 câu Phần II",
    mucDo: "Khá – Giỏi",
    seed: 202606,
  },
  {
    id: "de-07",
    soDe: 7,
    maDe: "0107",
    ten: "Đề số 07",
    moTa: "Đề khảo sát chất lượng lần 2 — tăng cường câu tình huống thực tế",
    mucDo: "Khá – Giỏi",
    seed: 202607,
  },
  {
    id: "de-08",
    soDe: 8,
    maDe: "0108",
    ten: "Đề số 08",
    moTa: "Đề phân hoá 8+ — xoáy sâu liên kết CSDL 3 bảng & đọc hiểu mã lệnh",
    mucDo: "Vận dụng cao",
    seed: 202608,
  },
  {
    id: "de-09",
    soDe: 9,
    maDe: "0109",
    ten: "Đề số 09",
    moTa: "Đề tổng duyệt trước kì thi — bấm giờ chuẩn phòng thi thật",
    mucDo: "Chuẩn Bộ",
    seed: 202609,
  },
  {
    id: "de-10",
    soDe: 10,
    maDe: "0110",
    ten: "Đề số 10",
    moTa: "Đề về đích mục tiêu 9+ kì thi tốt nghiệp THPT môn Tin học",
    mucDo: "Vận dụng cao",
    seed: 202610,
  },
];

export type DeThiThu = {
  id: string;
  maDe: string;
  tenDe: string;
  d1: Question[]; // 24 câu đúng tỉ trọng 8-4-4-3-3-2
  d2: TFQuestion[]; // 4 câu đúng thứ tự phiếu tô: Câu 1, Câu 2, Câu 5, Câu 6
};

export function taoDeTheoMa(deId: string): DeThiThu {
  const info = BO_DE_TOT_NGHIEP.find((d) => d.id === deId);
  if (!info) return taoDeThiThu();

  const idx = info.soDe - 1;
  const rand = seededRandom(info.seed);

  const d1: Question[] = [];
  CHU_DE_D1.forEach((cd, topicIdx) => {
    const rawPool = goMcqCuaChuDe(cd);
    const orderedPool = shuffleWith(rawPool, seededRandom(9900 + topicIdx * 37));
    const start = (idx * cd.soCau) % orderedPool.length;
    for (let k = 0; k < cd.soCau; k++) {
      d1.push(orderedPool[(start + k) % orderedPool.length]);
    }
  });

  // Phần II: 10 đề hoàn toàn khác nhau ở cả 4 câu (Câu 1, Câu 2, Câu 5, Câu 6)!
  const d2: TFQuestion[] = CHU_DE_D2.map((cd, d2Idx) => {
    const rawPool = goTfCuaChuDe(cd);
    const orderedPool = shuffleWith(rawPool, seededRandom(7700 + d2Idx * 53));
    return orderedPool[idx % orderedPool.length];
  }).filter((x): x is TFQuestion => Boolean(x));

  return {
    id: info.id,
    maDe: info.maDe,
    tenDe: `${info.ten} (Mã ${info.maDe})`,
    d1: shuffleWith(d1, rand),
    d2,
  };
}

export function taoDeThiThu(): DeThiThu {
  const d1: Question[] = [];
  CHU_DE_D1.forEach((cd) => {
    const pool = shuffle(goMcqCuaChuDe(cd));
    d1.push(...pool.slice(0, cd.soCau));
  });

  const d2 = CHU_DE_D2.map((cd) => shuffle(goTfCuaChuDe(cd))[0]).filter(
    (x): x is TFQuestion => Boolean(x),
  );

  const maNgauNhien = String(Math.floor(1000 + Math.random() * 9000));
  return {
    id: "ngau-nhien",
    maDe: maNgauNhien,
    tenDe: `Đề trộn ngẫu nhiên (Mã ${maNgauNhien})`,
    d1: shuffle(d1),
    d2,
  };
}

export function diemMotCauD2(soYDung: number): number {
  return DIEM_D2_THEO_SO_Y_DUNG[soYDung] ?? 0;
}

export const TEN_CHU_DE_D1 = CHU_DE_D1.map((c) => c.ten);
export const TEN_CHU_DE_D2 = CHU_DE_D2.map((c) => c.ten);

export function thongKeNganHangThiThu() {
  const tongMcq = CHU_DE_D1.reduce((sum, cd) => sum + goMcqCuaChuDe(cd).length, 0);
  const tongTf = CHU_DE_D2.reduce((sum, cd) => sum + goTfCuaChuDe(cd).length, 0);
  return { tongMcq, tongTf, soDeCoDinh: BO_DE_TOT_NGHIEP.length };
}
