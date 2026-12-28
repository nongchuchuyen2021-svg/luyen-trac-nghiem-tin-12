"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CURRICULUM } from "@/data/curriculum";
import { getProgress } from "@/lib/progress";
import type { LessonCounts, ProgressMap } from "@/lib/types";

function ScoreBadge({ best }: { best: number }) {
  if (best >= 80) {
    return (
      <span className="rounded-full bg-leaf/15 px-2.5 py-1 font-mono text-xs font-medium text-leaf-deep">
        ⭐ {best}%
      </span>
    );
  }
  if (best >= 50) {
    return (
      <span className="rounded-full bg-gold/15 px-2.5 py-1 font-mono text-xs font-medium text-gold-deep">
        {best}%
      </span>
    );
  }
  return (
    <span className="rounded-full bg-berry/10 px-2.5 py-1 font-mono text-xs font-medium text-berry">
      {best}%
    </span>
  );
}

export default function HomeClient({ counts }: { counts: Record<string, LessonCounts> }) {
  const [progress, setProgress] = useState<ProgressMap>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(getProgress());
    setLoaded(true);
  }, []);

  const availableLessons = CURRICULUM.flatMap((t) => t.lessons).filter((l) => l.available);
  const doneCount = availableLessons.filter((l) => (progress[l.id]?.best ?? 0) >= 80).length;

  return (
    <main className="playground min-h-screen pb-16">
      <div className="mx-auto max-w-3xl px-5 pt-12 sm:px-8">
        <header className="text-center">
          <p className="inline-block rounded-full bg-gradient-to-r from-sea to-coral px-5 py-2 font-display text-base font-semibold text-white shadow-card sm:px-6 sm:py-2.5 sm:text-xl">
            🏫 Trường THPT Na Rì - Tỉnh Thái Nguyên
          </p>
          <p className="mt-5 text-5xl">📚✨</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Ôn luyện{" "}
            <span className="bg-gradient-to-r from-sea to-coral bg-clip-text text-transparent">
              Tin học 12
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">
            Mỗi bài có phần lý thuyết tự học kèm hình vẽ minh hoạ, rồi tới trắc nghiệm,
            đúng/sai và tự luận — làm đến đâu chấm đến đó, có giải thích từng câu. Đạt từ
            80% trở lên sẽ nhận sao ⭐. Tiến độ được lưu ngay trên máy của em.
          </p>
          {loaded && (
            <p className="mt-4 inline-block rounded-full border border-sea/20 bg-white px-4 py-1.5 font-mono text-sm text-sea-deep shadow-card">
              🏆 Đã chinh phục {doneCount}/{availableLessons.length} bài
            </p>
          )}
        </header>

                <Link
          href="/on-tap/cuoi-ki-1"
          className="mt-6 flex items-center justify-between gap-4 rounded-2xl border-2 border-teal-500/40 bg-gradient-to-r from-teal-50 via-emerald-50/70 to-sky-50 p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover sm:p-6"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                MỚI · CUỐI HỌC KÌ I
              </span>
              <span className="rounded-full bg-teal-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal-800">
                20% Bài 1–8 · 80% Bài 9–14
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-ink">
              📘 Đề cương Ôn tập Cuối kì 1 — Bài 1–14
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              60 TNKQ · 15 Đúng/Sai (60 ý) · 10 Tự luận · Lọc theo bài/mức độ · Lưu Google Sheets
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white">
            Ôn tập →
          </span>
        </Link>

        <Link href="/on-tap/bai-1-8" className="mt-8 flex items-center justify-between gap-4 rounded-2xl border-2 border-sea/30 bg-white p-5 shadow-card sm:p-6">
          <div><p className="font-display text-lg font-bold text-ink">📚 Đề cương ôn tập — Bài 1–8</p><p className="mt-1 text-sm text-ink-soft">60 TNKQ · 12 đúng–sai · 8 tự luận · Lưu kết quả Google Sheets</p></div>
          <span className="shrink-0 rounded-full bg-sea-deep px-4 py-2 text-sm font-medium text-white">Ôn tập →</span>
        </Link>
        <Link href="/kiem-tra/giua-ki-1" className="mt-4 flex items-center justify-between gap-4 rounded-2xl border-2 border-amber-500/40 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-sea/10 p-5 shadow-card transition hover:-translate-y-0.5 sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-display text-lg font-bold text-ink">⏱️ Kiểm tra giữa kì 1 — Tin học 12</p>
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800">
                CHÍNH THỨC
              </span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              16 TNKQ · 3 Đúng/Sai · 2 Tự luận · 45 phút · Chống chuyển tab (tự load đề mới) · Lưu Google Sheets
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-4 py-2 text-sm font-bold text-white shadow">
            Vào thi →
          </span>
        </Link>
        <Link href="/kiem-tra/thuong-xuyen-3" className="mt-4 flex items-center justify-between gap-4 rounded-2xl border-2 border-coral/40 bg-gradient-to-r from-coral/10 via-sea/10 to-leaf/10 p-5 shadow-card transition hover:-translate-y-0.5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-lg font-bold text-ink">📝 Kiểm tra thường xuyên 3 — Bài 12–13</p>
              <span className="rounded-full bg-coral/20 px-2 py-0.5 font-mono text-[11px] font-bold text-coral">
                MỚI
              </span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              12 TNKQ (7,0đ) + 3 Đúng/Sai (3,0đ) · 15 phút · Chống chuyển tab · Lưu điểm Google Sheets
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-gradient-to-r from-coral to-sea px-4 py-2 text-sm font-bold text-white shadow">Làm bài →</span>
        </Link>
        <Link href="/kiem-tra/thuong-xuyen-2" className="mt-4 flex items-center justify-between gap-4 rounded-2xl border-2 border-sea/30 bg-gradient-to-r from-sea/10 to-coral/10 p-5 shadow-card transition hover:-translate-y-0.5 sm:p-6">
          <div><p className="font-display text-lg font-bold text-ink">📝 Kiểm tra thường xuyên 2 — Bài 7–11</p><p className="mt-1 text-sm text-ink-soft">16 TNKQ + 2 Đúng/Sai · Tối đa 15 phút · Đang mở làm bài · Lưu điểm Google Sheets</p></div>
          <span className="shrink-0 rounded-full bg-sea px-4 py-2 text-sm font-medium text-white">Làm bài →</span>
        </Link>

        <Link
          href="/thi-thu"
          className="mt-8 flex items-center justify-between gap-4 rounded-2xl border-2 border-coral/30 bg-gradient-to-r from-coral/10 to-sea/10 p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover sm:p-6"
        >
          <div>
            <p className="font-display text-lg font-bold text-ink">
              🎯 Bộ 10 Đề Thi Thử Tốt Nghiệp THPT (QĐ 764)
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              10 đề cố định có mã đề, lưu điểm từng đề + Trộn đề ngẫu nhiên vô hạn · Bấm giờ 50 phút
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-gradient-to-r from-sea to-coral px-4 py-2 text-sm font-medium text-white">
            Bắt đầu →
          </span>
        </Link>

        <Link
          href="/dau-truong"
          className="mt-4 flex items-center justify-between gap-4 rounded-2xl border-2 border-cyan-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-5 text-white shadow-xl transition hover:-translate-y-0.5 hover:border-cyan-400 hover:shadow-cyan-500/20 sm:p-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-2xl sm:text-3xl">
              🌐
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-base sm:text-lg font-bold text-white">
                  Đấu Trường Trực Tuyến Nhiều Máy Tính
                </p>
                <span className="rounded-full bg-cyan-400/25 border border-cyan-400/40 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                  MÃ PIN PHÒNG
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Giáo viên làm Host trên máy chiếu · Các máy học sinh nhập mã PIN đấu trực tiếp thời gian thực
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block shrink-0 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-4 py-2 font-mono text-xs font-bold text-cyan-300">
            Vào đấu trường →
          </span>
        </Link>

        <div className="mt-8 space-y-8">
          {CURRICULUM.map((topic) => {
            const hasAvailable = topic.lessons.some((l) => l.available);
            return (
              <section key={topic.id}>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <span>{topic.emoji}</span> {topic.name}
                </h2>
                <ul className="mt-3 space-y-2">
                  {topic.lessons.map((lesson) => {
                    const p = progress[lesson.id];
                    if (!lesson.available) {
                      return (
                        <li
                          key={lesson.id}
                          className="flex items-center justify-between rounded-xl border border-dashed border-ink/10 bg-white/40 px-4 py-3 text-sm text-ink-soft/50"
                        >
                          <span>{lesson.title}</span>
                          <span className="shrink-0 font-mono text-xs">sắp có</span>
                        </li>
                      );
                    }
                    // Dòng thông tin phụ ghép từ các mảnh có thật, ngăn nhau
                    // bởi dấu chấm giữa — bài nào thiếu dạng nào thì bỏ qua
                    // mảnh đó chứ không hiện "0 tự luận".
                    const c = counts[lesson.id];
                    const meta = [
                      `${c.mcq} trắc nghiệm`,
                      c.tf > 0 ? `${c.tf} đúng/sai` : "",
                      c.essay > 0 ? `${c.essay} tự luận` : "",
                      c.theory ? "📖 có lý thuyết" : "",
                      c.hasArena
                        ? "⚔️ Đấu trường game"
                        : c.games && c.games > 0
                        ? `🎮 ${c.games} game`
                        : "",
                      p ? `đã làm ${p.attempts} lần` : "",
                    ]
                      .filter(Boolean)
                      .join(" · ");
                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/luyen/${lesson.id}`}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-ink/5 bg-white px-4 py-3 shadow-card transition hover:-translate-y-0.5 hover:border-sea/30 hover:shadow-card-hover"
                        >
                          {/* Tên bài để tự xuống dòng, KHÔNG cắt bằng truncate —
                              trên điện thoại tên bài dài bị cắt còn "Bài 1. L…" */}
                          <div className="min-w-0">
                            <p className="text-sm font-medium leading-snug text-ink group-hover:text-sea-deep">
                              {lesson.title}
                            </p>
                            <p className="mt-0.5 font-mono text-xs leading-relaxed text-ink-soft/70">
                              {meta}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {loaded && p && <ScoreBadge best={p.best} />}
                            <span className="text-ink-soft/40 transition group-hover:translate-x-0.5 group-hover:text-sea">
                              →
                            </span>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {!hasAvailable && null}
              </section>
            );
          })}
        </div>

        <footer className="mt-12 space-y-1.5 text-center font-mono text-xs text-ink-soft/55">
          <p>© Bản quyền thuộc về: Nông Chu Chuyền - Tổ Tự nhiên 1; Nguyễn Tiến Lượng - Tổ trưởng Tổ Văn phòng (Trường THPT Na Rì, tỉnh Thái Nguyên)</p>
          <p>
            Học liệu tương tác tự biên soạn bám sát Chương trình GDPT 2018 · Phục vụ dạy học phi thương mại, không lưu trữ nguyên văn SGK.
          </p>
          <p>
            Tiến độ lưu trên trình duyệt của bạn ·{" "}
            <a
              href="https://hanhtrangso.nxbgd.vn/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/20 underline-offset-2 hover:text-sea-deep"
            >
              Xem SGK chính thức tại Hành Trang Số (NXBGD) ↗
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
