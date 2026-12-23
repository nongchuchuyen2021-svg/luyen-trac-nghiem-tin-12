import type { Metadata } from "next";
import KiemTraTx3Client from "@/components/KiemTraTx3Client";

export const metadata: Metadata = {
  title: "Kiểm tra thường xuyên 3 (Bài 12–13) — Tin học 12",
  description:
    "Bài 12–13: 12 câu TNKQ (7,0 điểm) + 3 câu Đúng/Sai (3,0 điểm), 15 phút, đổi đề khi chuyển tab và lưu điểm Google Sheets.",
};

export default function Page() {
  return <KiemTraTx3Client />;
}
