"use client";

// Hai lối vào ở trang từng bài: sổ câu sai và phòng thực hành.
import { useEffect, useState } from "react";
import Link from "next/link";
import { idCauSai } from "@/lib/cau-sai";
import { BAI_TAP, CAU_HINH } from "@/data/thuc-hanh";
import type { Question, TFQuestion } from "@/lib/types";

export type OnCauSai = { loai: "mcq"; ds: Question[] } | { loai: "tf"; ds: TFQuestion[] };

export default function LoiVaoThem({ lessonId, mcq, tf, onOn }: {
  lessonId: string;
  mcq: Question[];
  tf: TFQuestion[];
  onOn: (x: OnCauSai) => void;
}) {
  const [sai, setSai] = useState<{ mcq: Question[]; tf: TFQuestion[] }>({ mcq: [], tf: [] });
  useEffect(() => {
    const a = new Set(idCauSai(lessonId, "mcq"));
    const b = new Set(idCauSai(lessonId, "tf"));
    setSai({ mcq: mcq.filter((q) => a.has(q.id)), tf: tf.filter((q) => b.has(q.id)) });
  }, [lessonId, mcq, tf]);

  const soBai = BAI_TAP.filter((b) => b.bai === lessonId).length;
  const tong = sai.mcq.length + sai.tf.length;
  if (!soBai && !tong) return null;

  const nut = "rounded-full bg-amber-400/15 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/25";
  return (
    <div className="mt-3 space-y-3">
      {soBai > 0 && (
        <Link
          href={`/thuc-hanh?bai=${lessonId}`}
          className="group flex w-full items-center gap-4 rounded-2xl border border-cyan-500/30 bg-panel p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:border-cyan-400"
        >
          <span className="text-3xl" aria-hidden="true">⌨️</span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-base font-semibold text-ink">{CAU_HINH.tieuDe}</span>
            <span className="mt-0.5 block text-sm text-ink-soft">{soBai} bài tập của bài này · gõ mã, chạy và chấm ngay</span>
          </span>
          <span className="shrink-0 text-ink-soft transition group-hover:translate-x-0.5" aria-hidden="true">→</span>
        </Link>
      )}
      {tong > 0 && (
        <div className="rounded-2xl border border-amber-400/30 bg-panel p-5 shadow-card">
          <p className="font-display text-base font-semibold text-ink">Sổ câu sai: còn {tong} câu cần ôn lại</p>
          <p className="mt-0.5 text-sm text-ink-soft">Làm đúng câu nào thì câu đó được gỡ khỏi sổ.</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {sai.mcq.length > 0 && (
              <button className={nut} onClick={() => onOn({ loai: "mcq", ds: sai.mcq })}>
                Ôn {sai.mcq.length} câu trắc nghiệm
              </button>
            )}
            {sai.tf.length > 0 && (
              <button className={nut} onClick={() => onOn({ loai: "tf", ds: sai.tf })}>
                Ôn {sai.tf.length} câu đúng/sai
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
