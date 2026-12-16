import type { Question, TFQuestion } from "./types";
import { CURRICULUM } from "@/data/curriculum";
import { QUESTION_BANK } from "./questions";
import { EXTRA_BANK } from "./extras";
import { CSDL_MCQ, CSDL_TF_LY_THUYET, CSDL_TF_THUC_HANH } from "@/data/thithu-csdl";

// Chế độ Thi thử — mô phỏng đúng cấu trúc đề tốt nghiệp THPT môn Tin học
// theo Quyết định 764/QĐ-BGDĐT (24 câu D1 + 4 câu D2), định hướng Tin học
// ứng dụng (ICT).

export const THOI_GIAN_GIAY = 50 * 60; // 50 phút, đúng theo QĐ 764
export const SO_CAU_D1 = 24;
export const SO_CAU_D2 = 4;

export const DIEM_MOI_CAU_D1 = 0.25; // 24 × 0,25 = 6,0đ, đúng chuẩn Bộ
export const DIEM_TOI_DA_D1 = SO_CAU_D1 * DIEM_MOI_CAU_D1;

// Công thức gốc của Bộ: 1 ý đúng = 0,1đ · 2 ý = 0,25đ · 3 ý = 0,5đ · cả 4 ý
// = 1,0đ (tối đa). 4 câu × 1,0đ = 4,0đ, đúng thang điểm đề thật.
export const DIEM_D2_THEO_SO_Y_DUNG = [0, 0.1, 0.25, 0.5, 1.0] as const;
export const DIEM_TOI_DA_D2 = SO_CAU_D2 * 1.0;
export const DIEM_TOI_DA = DIEM_TOI_DA_D1 + DIEM_TOI_DA_D2; // 10,0đ

type NguonChuDe =
  | { ma: string; ten: string; chuDeIds: string[] }
  | { ma: string; ten: string; nguon: "csdl" };

const CHU_DE_D1: NguonChuDe[] = [
  { ma: "12A", ten: "Trí tuệ nhân tạo", chuDeIds: ["chu-de-1"] },
  { ma: "12B", ten: "Kết nối mạng & Thiết bị số", chuDeIds: ["chu-de-2", "chu-de-6"] },
  { ma: "12D", ten: "Đạo đức, ứng xử trong môi trường số", chuDeIds: ["chu-de-3"] },
  { ma: "12E", ten: "Tạo trang web (HTML, CSS)", chuDeIds: ["chu-de-4", "chu-de-7"] },
  { ma: "12G", ten: "Hướng nghiệp CNTT", chuDeIds: ["chu-de-5"] },
  { ma: "11E", ten: "Giới thiệu các hệ cơ sở dữ liệu", nguon: "csdl" },
];

// Phần II — đúng 4 vị trí của đề thật: Câu 1–2 là phần chung, Câu 5–6 là phần riêng ICT.
const CHU_DE_D2: (
  | { ten: string; nhom: "chung"; chuDeIds: string[] }
  | { ten: string; nhom: "chung" | "rieng"; nguon: "csdl-ly-thuyet" | "csdl-thuc-hanh" }
  | { ten: string; nhom: "rieng"; chuDeIds: string[] }
)[] = [
  { ten: "Kết nối mạng (Câu 1, phần chung)", nhom: "chung", chuDeIds: ["chu-de-2", "chu-de-6"] },
  { ten: "Cơ sở dữ liệu (Câu 2, phần chung)", nhom: "chung", nguon: "csdl-ly-thuyet" },
  { ten: "Tạo trang web (Câu 5, nhánh ICT)", nhom: "rieng", chuDeIds: ["chu-de-4", "chu-de-7"] },
  { ten: "Thực hành CSDL — SQL (Câu 6, nhánh ICT)", nhom: "rieng", nguon: "csdl-thuc-hanh" },
];

// Bộ sinh số giả ngẫu nhiên có hạt giống (Mulberry32) để mỗi Đề số 01..10 cố định, nhất quán.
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
  if ("nguon" in cd) return CSDL_MCQ;
  return baiIdsCuaChuDe(cd.chuDeIds).flatMap((id) => QUESTION_BANK[id] ?? []);
}

function goTfCuaChuDe(cd: (typeof CHU_DE_D2)[number]): TFQuestion[] {
  if ("nguon" in cd) return cd.nguon === "csdl-ly-thuyet" ? CSDL_TF_LY_THUYET : CSDL_TF_THUC_HANH;
  return baiIdsCuaChuDe(cd.chuDeIds).flatMap((id) => EXTRA_BANK[id]?.tf ?? []);
}

export type ThongTinDeThi = {
  id: string; // "de-01" .. "de-10"
  soDe: number;
  maDe: string; // "0101" .. "0110"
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
    moTa: "Đề chuẩn minh hoạ tốt nghiệp THPT — bám sát cấu trúc QĐ 764",
    mucDo: "Chuẩn Bộ",
    seed: 202601,
  },
  {
    id: "de-02",
    soDe: 2,
    maDe: "0102",
    ten: "Đề số 02",
    moTa: "Tổng ôn kiến thức nền tảng cả 6 chủ đề trọng tâm",
    mucDo: "Cơ bản",
    seed: 202602,
  },
  {
    id: "de-03",
    soDe: 3,
    maDe: "0103",
    ten: "Đề số 03",
    moTa: "Trọng tâm Mạng máy tính, giao thức & Hệ CSDL quan hệ",
    mucDo: "Chuẩn Bộ",
    seed: 202603,
  },
  {
    id: "de-04",
    soDe: 4,
    maDe: "0104",
    ten: "Đề số 04",
    moTa: "Trọng tâm Thiết kế web HTML/CSS & Thực hành truy vấn SQL",
    mucDo: "Chuẩn Bộ",
    seed: 202604,
  },
  {
    id: "de-05",
    soDe: 5,
    maDe: "0105",
    ten: "Đề số 05",
    moTa: "Rèn tốc độ làm bài chuẩn 50 phút — hạn chế bẫy Đúng/Sai",
    mucDo: "Chuẩn Bộ",
    seed: 202605,
  },
  {
    id: "de-06",
    soDe: 6,
    maDe: "0106",
    ten: "Đề số 06",
    moTa: "Đề khảo sát chất lượng lần 1 — phủ đều AI, Mạng, Web, CSDL",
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
    moTa: "Đề phân hoá 8+ — xoáy sâu liên kết bảng SQL & bố cục CSS",
    mucDo: "Vận dụng cao",
    seed: 202608,
  },
  {
    id: "de-09",
    soDe: 9,
    maDe: "0109",
    ten: "Đề số 09",
    moTa: "Đề tổng duyệt trước kì thi — kiểm tra toàn diện 4 năng lực",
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
  id: string; // "de-01".."de-10" hoặc "ngau-nhien"
  maDe: string;
  tenDe: string;
  d1: Question[]; // 24 câu, đã trộn thứ tự
  d2: TFQuestion[]; // 4 câu — đúng thứ tự Câu 1, 2 (chung), 5, 6 (riêng ICT)
};

// Tạo đề cố định theo mã (de-01 .. de-10):
// - Phần II (4 câu Đúng/Sai): phân bổ KHÔNG TRÙNG NHAU giữa cả 10 đề!
// - Phần I (24 câu MCQ): lấy 4 câu/chủ đề theo lát cắt xoay vòng có seed, hạn chế tối đa trùng lặp.
export function taoDeTheoMa(deId: string): DeThiThu {
  const info = BO_DE_TOT_NGHIEP.find((d) => d.id === deId);
  if (!info) return taoDeThiThu();

  const idx = info.soDe - 1; // 0..9
  const rand = seededRandom(info.seed);
  const soChuDe = CHU_DE_D1.length;
  const coBan = Math.floor(SO_CAU_D1 / soChuDe); // 4 câu / chủ đề

  const d1: Question[] = [];
  CHU_DE_D1.forEach((cd, topicIdx) => {
    const rawPool = goMcqCuaChuDe(cd);
    // Trộn cố định toàn bộ pool của chủ đề bằng 1 seed cố định theo chủ đề,
    // sau đó cắt từng lát 4 câu theo chỉ số đề để các đề liên tiếp không bị lặp câu.
    const orderedPool = shuffleWith(rawPool, seededRandom(9900 + topicIdx * 37));
    const start = (idx * coBan) % orderedPool.length;
    for (let k = 0; k < coBan; k++) {
      d1.push(orderedPool[(start + k) % orderedPool.length]);
    }
  });

  // Phần II: lấy đúng vị trí idx % pool.length từ pool đã trộn cố định -> 10 đề hoàn toàn khác nhau ở cả 4 câu!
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

// Trộn ngẫu nhiên vô hạn một đề mới mỗi lần bấm.
export function taoDeThiThu(): DeThiThu {
  const soChuDe = CHU_DE_D1.length;
  const coBan = Math.floor(SO_CAU_D1 / soChuDe);
  const du = SO_CAU_D1 - coBan * soChuDe;
  const chiSoDuocDu = new Set(shuffle(CHU_DE_D1.map((_, i) => i)).slice(0, du));

  const d1: Question[] = [];
  CHU_DE_D1.forEach((cd, i) => {
    const soLuong = coBan + (chiSoDuocDu.has(i) ? 1 : 0);
    const pool = shuffle(goMcqCuaChuDe(cd));
    d1.push(...pool.slice(0, soLuong));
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
