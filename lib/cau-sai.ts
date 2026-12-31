// Sổ câu sai: ghi lại câu học sinh làm sai để hôm sau ôn lại.
// Chỉ lưu trên trình duyệt của học sinh, không gửi đi đâu.
// Mỗi câu ghi số lần sai; làm đúng câu đó trong lúc luyện hoặc ôn thì tự gỡ ra.

const KEY = "so-cau-sai:v1";

export type LoaiCau = "mcq" | "tf";
type SoCauSai = Record<string, Partial<Record<LoaiCau, Record<string, number>>>>;

function doc(): SoCauSai {
  if (typeof window === "undefined") return {};
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return d && typeof d === "object" ? d : {};
  } catch {
    return {};
  }
}

export function ghiKetQua(lessonId: string, loai: LoaiCau, cauId: string, dung: boolean) {
  if (typeof window === "undefined") return;
  const so = doc();
  const kho = { ...(so[lessonId]?.[loai] ?? {}) };
  if (dung) {
    if (!(cauId in kho)) return;
    delete kho[cauId];
  } else {
    kho[cauId] = (kho[cauId] ?? 0) + 1;
  }
  so[lessonId] = { ...so[lessonId], [loai]: kho };
  try {
    localStorage.setItem(KEY, JSON.stringify(so));
  } catch {
    // Máy hết chỗ lưu hoặc chặn lưu trữ: bỏ qua, học sinh vẫn làm bài bình thường
  }
}

export function idCauSai(lessonId: string, loai: LoaiCau): string[] {
  return Object.keys(doc()[lessonId]?.[loai] ?? {});
}

// Số câu sai của từng bài, dùng cho trang chủ
export function demCauSai(): Record<string, number> {
  const kq: Record<string, number> = {};
  for (const [bai, v] of Object.entries(doc())) {
    const n = Object.keys(v?.mcq ?? {}).length + Object.keys(v?.tf ?? {}).length;
    if (n > 0) kq[bai] = n;
  }
  return kq;
}
