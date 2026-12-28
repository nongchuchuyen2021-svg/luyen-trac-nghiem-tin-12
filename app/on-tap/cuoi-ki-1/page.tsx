import type { Metadata } from "next";
import ReviewCuoiKi1Client from "@/components/ReviewCuoiKi1Client";

export const metadata: Metadata = {
  title: "Ôn tập cuối kì 1 (Bài 1–14) | Tin học 12",
  description:
    "Đề cương ôn tập cuối kì 1 Tin học 12 (Bài 1–14, tỉ trọng Bài 1–8 tối đa 20%): 60 câu TNKQ, 15 câu Đúng/Sai và 10 câu Tự luận. Chấm ngay, giải thích chi tiết và lưu Google Sheets.",
};

export default function Page() {
  return <ReviewCuoiKi1Client />;
}
