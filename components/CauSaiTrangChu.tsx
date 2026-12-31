"use client";

// Ở trang chủ: nhắc học sinh những bài còn câu sai chưa ôn.
import { useEffect, useState } from "react";
import Link from "next/link";
import { CURRICULUM } from "@/data/curriculum";
import { demCauSai } from "@/lib/cau-sai";

export default function CauSaiTrangChu() {
  const [dem, setDem] = useState<Record<string, number>>({});
  useEffect(() => setDem(demCauSai()), []);
  const bai = CURRICULUM.flatMap((t) => t.lessons)
    .filter((l) => dem[l.id])
    .sort((a, b) => dem[b.id] - dem[a.id]);
  if (!bai.length) return null;
  return (
    <section className="mt-4 rounded-3xl border border-amber-400/30 bg-panel/80 p-5 shadow-card">
      <h2 className="font-display text-base font-semibold text-ink">Sổ câu sai của em</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {bai.slice(0, 8).map((l) => (
          <li key={l.id}>
            <Link href={`/luyen/${l.id}`} className="inline-block rounded-full bg-amber-400/15 px-3.5 py-2 text-sm text-amber-200 transition hover:bg-amber-400/25">
              {l.title.split(".")[0]}: {dem[l.id]} câu
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
