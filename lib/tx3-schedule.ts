import { TX3_MINUTES } from "./tx3-config";

export const TX3_OPENING_LABEL = "Đang mở tự do (cả ngày)";
export const TX3_SUBMIT_GRACE_MS = 90_000;

export function tx3DailyWindow(now = Date.now()) {
  const day = new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
  return {
    opensAt: Date.parse(day + "T00:00:00+07:00"),
    closesAt: Date.parse(day + "T23:59:59.999+07:00"),
  };
}

export function tx3Access(now = Date.now()) {
  const window = tx3DailyWindow(now);
  return {
    ok: true,
    open: true,
    serverNow: now,
    ...window,
    label: TX3_OPENING_LABEL,
    message: "Bài kiểm tra đang mở. Em có thể bắt đầu làm bài ngay.",
  };
}

export function tx3Deadline(now = Date.now()): number | null {
  return now + TX3_MINUTES * 60_000;
}

export function tx3CanSubmit(_now = Date.now()): boolean {
  return true;
}

export type Tx3Access = ReturnType<typeof tx3Access>;
