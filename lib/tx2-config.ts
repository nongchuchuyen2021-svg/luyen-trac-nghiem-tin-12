export const TX2_ID = "kiem-tra-tx2-12";
export const TX2_MC_COUNT = 16;
export const TX2_TF_COUNT = 2;
export const TX2_COUNT = TX2_MC_COUNT + TX2_TF_COUNT;
export const TX2_MINUTES = 20;
export const TX2_TITLE = "Kiểm tra thường xuyên 2 — Tin học 12";
export const TX2_SUBTITLE =
  "Phạm vi: Bài 7–11 · 16 câu TNKQ (8,0 điểm) + 2 câu Đúng/Sai (2,0 điểm)";
export const TX2_TAB = "TX2";
export const TX2_HEADERS = [
  "Thời gian",
  "Họ tên",
  "Lớp",
  "Mã bài",
  "Tên bài",
  "Dạng",
  "Điểm /10",
  "Số câu đúng",
  "Tổng số câu",
];

/**
 * Thang điểm câu Trắc nghiệm đúng sai (4 ý) theo quy chuẩn Bộ GD&ĐT:
 * đúng 1 ý = 0.1đ, 2 ý = 0.25đ, 3 ý = 0.5đ, 4 ý = 1.0đ.
 */
export function tinhDiemMotCauTfTx2(soYChinhXac: number): number {
  if (soYChinhXac >= 4) return 1.0;
  if (soYChinhXac === 3) return 0.5;
  if (soYChinhXac === 2) return 0.25;
  if (soYChinhXac === 1) return 0.1;
  return 0;
}

export function diemTx2(mcCorrect: number, tfScores: readonly number[]): number {
  const mcScore = mcCorrect * 0.5;
  const tfScore = tfScores.reduce((sum, s) => sum + s, 0);
  return Math.round((mcScore + tfScore) * 100) / 100;
}
