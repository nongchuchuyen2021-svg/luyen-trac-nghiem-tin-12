import { TX2_MINUTES } from "./tx2-config";

export const TX2_OPENING_LABEL = "Đang mở tự do (cả ngày)";
export const TX2_SUBMIT_GRACE_MS = 90_000;

export function tx2DailyWindow(now = Date.now()) {
  const day = new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
  return {
    opensAt: Date.parse(day + "T00:00:00+07:00"),
    closesAt: Date.parse(day + "T23:59:59.999+07:00"),
  };
}

export function tx2Access(now = Date.now()) {
  const window = tx2DailyWindow(now);
  return {
    ok: true,
    open: true,
    serverNow: now,
    ...window,
    label: TX2_OPENING_LABEL,
    message: "Bài kiểm tra đang mở. Em có thể bắt đầu làm bài ngay.",
  };
}

export function tx2Deadline(now = Date.now()): number | null {
  return now + TX2_MINUTES * 60_000;
}

export function tx2CanSubmit(_now = Date.now()): boolean {
  return true;
}

export type Tx2Access = ReturnType<typeof tx2Access>;
