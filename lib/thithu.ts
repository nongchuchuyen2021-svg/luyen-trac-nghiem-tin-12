import type { Question, TFQuestion } from "./types";
import { CURRICULUM } from "@/data/curriculum";
import { QUESTION_BANK } from "./questions";
import { EXTRA_BANK } from "./extras";
import {
  CSDL_MCQ,
  CSDL_TF_LY_THUYET,
  CSDL_TF_BA_BANG,
  CSDL_TF_SQL_KHAC,
} from "@/data/thithu-csdl";
import { LAP_TRINH_MCQ } from "@/data/thithu-laptrinh";

// Chế độ Thi thử — mô phỏng cấu trúc đề thi tốt nghiệp THPT môn Tin học theo
// Quyết định 764/QĐ-BGDĐT, định hướng Tin học ứng dụng (ICT).
//
// Cấu trúc cố định (theo QĐ 764): 50 phút; Phần I 24 câu nhiều lựa chọn × 0,25đ;
// Phần II 4 câu Đúng/Sai × 1,0đ — đánh số đúng phiếu tô: Câu 1, 2, 5, 6.
//
// Tỉ lệ chủ đề giữa các năm có thay đổi, nên web KHÔNG gắn cố định với một mã đề.
// Có hai ma trận THAM CHIẾU, xây dựng từ các đề chính thức năm 2025 và năm 2026:
//   • Mẫu 2025 (Đề 1–5 và đề trộn ngẫu nhiên): 8 HTML/CSS · 4 AI · 4 Mạng · 3 Đạo đức
//     · 3 Hướng nghiệp · 2 Python/C++. Phần II: Mạng – CSDL – Phần mềm tạo web – SQL.
//   • Mẫu 2026 (Đề 6–10 và đề trộn ngẫu nhiên): 5 HTML/CSS · 4 AI · 3 Mạng · 3 Đạo đức
//     · 4 Hướng nghiệp · 3 Python/C++ · 2 CSDL. Phần II: HTML/CSS – Mạng – CSDL (truy vấn
//     liên kết 3 bảng) – Phần mềm tạo web.
// Khi đề chính thức đổi tỉ lệ, chỉ cần chỉnh bảng MA_TRAN bên dưới.

export const THOI_GIAN_GIAY = 50 * 60; // 50 phút, đúng theo QĐ 764
export const SO_CAU_D1 = 24;
export const SO_CAU_D2 = 4;

export const DIEM_MOI_CAU_D1 = 0.25; // 24 × 0,25 = 6,0đ
export const DIEM_TOI_DA_D1 = SO_CAU_D1 * DIEM_MOI_CAU_D1;

export const DIEM_D2_THEO_SO_Y_DUNG = [0, 0.1, 0.25, 0.5, 1.0] as const;
export const DIEM_TOI_DA_D2 = SO_CAU_D2 * 1.0;
export const DIEM_TOI_DA = DIEM_TOI_DA_D1 + DIEM_TOI_DA_D2; // 10,0đ

export type MaTranId = "2025" | "2026";

// ───────────────────────── Nguồn câu hỏi theo chủ đề ─────────────────────────

type KhoaD1 = "html" | "ai" | "mang" | "daoduc" | "huongnghiep" | "python" | "csdl";
type KhoaD2 = "mang" | "html" | "web" | "csdl-ly-thuyet" | "csdl-ba-bang" | "csdl-sql";

const NGUON_D1: Record<KhoaD1, { ten: string; chuDeIds?: string[]; nguon?: "lap-trinh" | "csdl" }> = {
  html: { ten: "HTML & CSS", chuDeIds: ["chu-de-4"] },
  ai: { ten: "Trí tuệ nhân tạo", chuDeIds: ["chu-de-1"] },
  mang: { ten: "Mạng máy tính", chuDeIds: ["chu-de-2", "chu-de-6"] },
  daoduc: { ten: "Đạo đức số", chuDeIds: ["chu-de-3"] },
  huongnghiep: { ten: "Hướng nghiệp CNTT", chuDeIds: ["chu-de-5"] },
  python: { ten: "Đọc hiểu Python/C++", nguon: "lap-trinh" },
  csdl: { ten: "Cơ sở dữ liệu", nguon: "csdl" },
};

const NGUON_D2: Record<KhoaD2, { chuDeIds?: string[]; kho?: TFQuestion[] }> = {
  mang: { chuDeIds: ["chu-de-2", "chu-de-6"] },
  html: { chuDeIds: ["chu-de-4"] },
  web: { chuDeIds: ["chu-de-7"] },
  "csdl-ly-thuyet": { kho: CSDL_TF_LY_THUYET },
  "csdl-ba-bang": { kho: CSDL_TF_BA_BANG },
  "csdl-sql": { kho: CSDL_TF_SQL_KHAC },
};

const THU_TU_KHOA_D1: KhoaD1[] = ["html", "ai", "mang", "daoduc", "huongnghiep", "python", "csdl"];
const THU_TU_KHOA_D2: KhoaD2[] = ["mang", "html", "web", "csdl-ly-thuyet", "csdl-ba-bang", "csdl-sql"];

// ───────────────────────── Hai ma trận tham chiếu ─────────────────────────

export type NhanCauD2 = {
  soPhieu: 1 | 2 | 5 | 6;
  ngan: string;
  nhom: "Phần chung" | "Riêng ICT";
  ten: string;
};

type MaTran = {
  nhan: string; // "Mẫu 2025"
  d1: { khoa: KhoaD1; soCau: number }[];
  d2: { khoa: KhoaD2; nhan: NhanCauD2 }[];
};

export const MA_TRAN: Record<MaTranId, MaTran> = {
  "2025": {
    nhan: "Mẫu 2025",
    d1: [
      { khoa: "html", soCau: 8 },
      { khoa: "ai", soCau: 4 },
      { khoa: "mang", soCau: 4 },
      { khoa: "daoduc", soCau: 3 },
      { khoa: "huongnghiep", soCau: 3 },
      { khoa: "python", soCau: 2 },
    ],
    d2: [
      { khoa: "mang", nhan: { soPhieu: 1, ngan: "Câu 1", nhom: "Phần chung", ten: "Câu 1 (Chung) · Mạng máy tính" } },
      { khoa: "csdl-ly-thuyet", nhan: { soPhieu: 2, ngan: "Câu 2", nhom: "Phần chung", ten: "Câu 2 (Chung) · Cơ sở dữ liệu" } },
      { khoa: "web", nhan: { soPhieu: 5, ngan: "Câu 5", nhom: "Riêng ICT", ten: "Câu 5 (ICT) · Phần mềm tạo trang web" } },
      { khoa: "csdl-sql", nhan: { soPhieu: 6, ngan: "Câu 6", nhom: "Riêng ICT", ten: "Câu 6 (ICT) · Quản trị CSDL & SQL" } },
    ],
  },
  "2026": {
    nhan: "Mẫu 2026",
    d1: [
      { khoa: "html", soCau: 5 },
      { khoa: "ai", soCau: 4 },
      { khoa: "mang", soCau: 3 },
      { khoa: "daoduc", soCau: 3 },
      { khoa: "huongnghiep", soCau: 4 },
      { khoa: "python", soCau: 3 },
      { khoa: "csdl", soCau: 2 },
    ],
    d2: [
      { khoa: "html", nhan: { soPhieu: 1, ngan: "Câu 1", nhom: "Phần chung", ten: "Câu 1 (Chung) · Tạo trang web (HTML & CSS)" } },
      { khoa: "mang", nhan: { soPhieu: 2, ngan: "Câu 2", nhom: "Phần chung", ten: "Câu 2 (Chung) · Mạng máy tính" } },
      { khoa: "csdl-ba-bang", nhan: { soPhieu: 5, ngan: "Câu 5", nhom: "Riêng ICT", ten: "Câu 5 (ICT) · Cơ sở dữ liệu & truy vấn liên kết" } },
      { khoa: "web", nhan: { soPhieu: 6, ngan: "Câu 6", nhom: "Riêng ICT", ten: "Câu 6 (ICT) · Phần mềm tạo trang web" } },
    ],
  },
};

function tomTatD1(m: MaTran): string {
  return m.d1.map((c) => `${c.soCau} ${NGUON_D1[c.khoa].ten}`).join(" · ");
}
function tomTatD2(m: MaTran): string {
  return m.d2.map((c) => c.nhan.ten.replace(/^Câu \d \((Chung|ICT)\) · /, `${c.nhan.ngan}: `)).join(" · ");
}

// Dùng cho màn giới thiệu của phòng thi thử.
export const TOM_TAT_MA_TRAN: { id: MaTranId; ten: string; d1: string; d2: string }[] = (
  ["2025", "2026"] as MaTranId[]
).map((id) => ({ id, ten: MA_TRAN[id].nhan, d1: tomTatD1(MA_TRAN[id]), d2: tomTatD2(MA_TRAN[id]) }));

// ───────────────────────── Tiện ích ─────────────────────────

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

function khoMcq(khoa: KhoaD1): Question[] {
  const n = NGUON_D1[khoa];
  if (n.nguon === "lap-trinh") return LAP_TRINH_MCQ;
  if (n.nguon === "csdl") return CSDL_MCQ;
  return baiIdsCuaChuDe(n.chuDeIds ?? []).flatMap((id) => QUESTION_BANK[id] ?? []);
}

function khoTf(khoa: KhoaD2): TFQuestion[] {
  const n = NGUON_D2[khoa];
  if (n.kho) return n.kho;
  return baiIdsCuaChuDe(n.chuDeIds ?? []).flatMap((id) => EXTRA_BANK[id]?.tf ?? []);
}

// ───────────────────────── Bộ 10 đề cố định ─────────────────────────

export type ThongTinDeThi = {
  id: string;
  soDe: number;
  maDe: string;
  ten: string;
  moTa: string;
  matran: MaTranId;
  seed: number;
};

function moTaDe(matran: MaTranId): string {
  const m = MA_TRAN[matran];
  return `Theo ma trận tham chiếu đề ${matran}. Phần I: ${tomTatD1(m)}. Phần II: ${tomTatD2(m)}.`;
}

// Đề 1–5 theo mẫu 2025, Đề 6–10 theo mẫu 2026.
export const BO_DE_TOT_NGHIEP: ThongTinDeThi[] = Array.from({ length: 10 }, (_, i) => {
  const soDe = i + 1;
  const matran: MaTranId = soDe <= 5 ? "2025" : "2026";
  const hai = String(soDe).padStart(2, "0");
  return {
    id: `de-${hai}`,
    soDe,
    maDe: `01${hai}`,
    ten: `Đề số ${hai}`,
    moTa: moTaDe(matran),
    matran,
    seed: 202600 + soDe,
  };
});

export type DeThiThu = {
  id: string;
  maDe: string;
  tenDe: string;
  matran: MaTranId;
  nhanD2: NhanCauD2[]; // nhãn 4 câu Phần II đúng thứ tự phiếu tô (Câu 1, 2, 5, 6)
  d1: Question[]; // 24 câu theo ma trận của đề
  d2: TFQuestion[]; // 4 câu Đúng/Sai
};

// Với đề cố định: các đề lấy lần lượt các "cửa sổ" liền nhau trên danh sách đã trộn cố định
// của từng nguồn, nên không trùng câu giữa các đề chừng nào kho câu hỏi còn đủ lớn.
function viTriBatDauD1(khoa: KhoaD1, soDe: number): number {
  let tong = 0;
  for (let de = 1; de < soDe; de++) {
    const m = MA_TRAN[de <= 5 ? "2025" : "2026"];
    tong += m.d1.find((c) => c.khoa === khoa)?.soCau ?? 0;
  }
  return tong;
}

function viTriBatDauD2(khoa: KhoaD2, soDe: number): number {
  let tong = 0;
  for (let de = 1; de < soDe; de++) {
    const m = MA_TRAN[de <= 5 ? "2025" : "2026"];
    if (m.d2.some((c) => c.khoa === khoa)) tong += 1;
  }
  return tong;
}

function cuaSo<T>(kho: T[], batDau: number, soCau: number): T[] {
  const ra: T[] = [];
  for (let k = 0; k < soCau && kho.length > 0; k++) ra.push(kho[(batDau + k) % kho.length]);
  return ra;
}

export function taoDeTheoMa(deId: string): DeThiThu {
  const info = BO_DE_TOT_NGHIEP.find((d) => d.id === deId);
  if (!info) return taoDeThiThu();

  const m = MA_TRAN[info.matran];
  const rand = seededRandom(info.seed);

  const d1: Question[] = [];
  for (const c of m.d1) {
    const idx = THU_TU_KHOA_D1.indexOf(c.khoa);
    const kho = shuffleWith(khoMcq(c.khoa), seededRandom(9900 + idx * 37));
    d1.push(...cuaSo(kho, viTriBatDauD1(c.khoa, info.soDe), c.soCau));
  }

  const d2: TFQuestion[] = m.d2
    .map((c) => {
      const idx = THU_TU_KHOA_D2.indexOf(c.khoa);
      const kho = shuffleWith(khoTf(c.khoa), seededRandom(7700 + idx * 53));
      return cuaSo(kho, viTriBatDauD2(c.khoa, info.soDe), 1)[0];
    })
    .filter((x): x is TFQuestion => Boolean(x));

  return {
    id: info.id,
    maDe: info.maDe,
    tenDe: `${info.ten} (Mã ${info.maDe} · ${m.nhan})`,
    matran: info.matran,
    nhanD2: m.d2.map((c) => c.nhan),
    d1: shuffleWith(d1, rand),
    d2,
  };
}

// Đề trộn ngẫu nhiên: chọn ngẫu nhiên một trong hai ma trận tham chiếu.
export function taoDeThiThu(): DeThiThu {
  const matran: MaTranId = Math.random() < 0.5 ? "2025" : "2026";
  const m = MA_TRAN[matran];

  const d1: Question[] = [];
  for (const c of m.d1) d1.push(...shuffle(khoMcq(c.khoa)).slice(0, c.soCau));

  const d2 = m.d2
    .map((c) => shuffle(khoTf(c.khoa))[0])
    .filter((x): x is TFQuestion => Boolean(x));

  const maNgauNhien = String(Math.floor(1000 + Math.random() * 9000));
  return {
    id: "ngau-nhien",
    maDe: maNgauNhien,
    tenDe: `Đề trộn ngẫu nhiên (Mã ${maNgauNhien} · ${m.nhan})`,
    matran,
    nhanD2: m.d2.map((c) => c.nhan),
    d1: shuffle(d1),
    d2,
  };
}

export function diemMotCauD2(soYDung: number): number {
  return DIEM_D2_THEO_SO_Y_DUNG[soYDung] ?? 0;
}

export function thongKeNganHangThiThu() {
  const mcq = new Set<string>();
  for (const k of THU_TU_KHOA_D1) khoMcq(k).forEach((q) => mcq.add(q.id));
  const tf = new Set<string>();
  for (const k of THU_TU_KHOA_D2) khoTf(k).forEach((q) => tf.add(q.id));
  return { tongMcq: mcq.size, tongTf: tf.size, soDeCoDinh: BO_DE_TOT_NGHIEP.length };
}
