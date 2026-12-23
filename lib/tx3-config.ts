export const TX3_ID = "kiem-tra-tx3-12";
export const TX3_MC_COUNT = 12;
export const TX3_TF_COUNT = 3;
export const TX3_COUNT = TX3_MC_COUNT + TX3_TF_COUNT;
export const TX3_MINUTES = 15;
export const TX3_MC_MAX_SCORE = 7;
export const TX3_TF_MAX_SCORE = 3;
export const TX3_TITLE = "Kiểm tra thường xuyên 3 — Tin học 12";
export const TX3_SUBTITLE =
  "Phạm vi: Bài 12–13 · 12 câu TNKQ (7,0 điểm) + 3 câu Đúng/Sai (3,0 điểm)";
export const TX3_TAB = "TX3";
export const TX3_HEADERS = [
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
export function tinhDiemMotCauTfTx3(soYChinhXac: number): number {
  if (soYChinhXac >= 4) return 1.0;
  if (soYChinhXac === 3) return 0.5;
  if (soYChinhXac === 2) return 0.25;
  if (soYChinhXac === 1) return 0.1;
  return 0;
}

export function diemMcTx3(mcCorrect: number): number {
  return Math.round(((mcCorrect * TX3_MC_MAX_SCORE) / TX3_MC_COUNT) * 100) / 100;
}

export function diemTx3(mcCorrect: number, tfScores: readonly number[]): number {
  const tfScore = tfScores.reduce((sum, s) => sum + s, 0);
  return Math.round(((mcCorrect * TX3_MC_MAX_SCORE) / TX3_MC_COUNT + tfScore) * 100) / 100;
}
