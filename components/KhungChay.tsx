"use client";

import { useRef } from "react";
import type { BaiTap } from "@/data/thuc-hanh";

export type KetQuaCham = { dat: boolean; chiTiet: string[] };

// Khung xem trước cập nhật ngay khi gõ. Khung không cho chạy JavaScript
// (không có allow-scripts); allow-same-origin chỉ để trang đọc được kiểu dáng
// đã áp dụng khi chấm bài CSS.
export default function KhungChay({ bai, ma, onCham }: {
  bai: BaiTap;
  ma: string;
  nhap: string;
  onNhap: (v: string) => void;
  onCham: (k: KetQuaCham) => void;
}) {
  const khung = useRef<HTMLIFrameElement>(null);

  function cham() {
    const d = khung.current?.contentDocument;
    const w = khung.current?.contentWindow;
    if (!d || !w) return;
    const kq = bai.yeuCau.map((y) => {
      let dat = false;
      try {
        dat = y.kiem(d, (bo) => {
          const e = d.querySelector(bo);
          return e ? w.getComputedStyle(e) : null;
        });
      } catch {
        dat = false;
      }
      return { dat, ten: y.ten };
    });
    onCham({ dat: kq.every((k) => k.dat), chiTiet: kq.map((k) => `${k.dat ? "✓" : "✗"} ${k.ten}`) });
  }

  return (
    <div className="mt-3">
      <p className="text-sm font-semibold text-ink">Trình duyệt hiện ra</p>
      <iframe
        ref={khung}
        title="Kết quả hiển thị trang web của em"
        sandbox="allow-same-origin"
        srcDoc={`<!DOCTYPE html><base href="/"><style>a{pointer-events:none}</style>${ma}`}
        className="mt-1.5 h-[320px] w-full rounded-xl border-2 border-ink/20 bg-white"
      />
      <button onClick={cham} className="mt-3 rounded-full bg-emerald-700 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-600">
        Chấm bài
      </button>
    </div>
  );
}
