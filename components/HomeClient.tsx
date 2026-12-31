"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CURRICULUM } from "@/data/curriculum";
import { getProgress } from "@/lib/progress";
import CauSaiTrangChu from "@/components/CauSaiTrangChu";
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

// Các lối vào chính ở đầu trang chủ. Thêm hoặc bớt mục thì sửa ở đây.
const LOI_VAO: {
  href: string;
  icon: string;
  ten: string;
  mota: string;
  nhan?: string;
  mau: keyof typeof MAU;
  rong?: boolean;
}[] = [
  { href: "/on-tap/cuoi-ki-1", icon: "📘", ten: "Đề cương Ôn tập Cuối kì 1 — Bài 1–14", nhan: "MỚI · 20% Bài 1–8 · 80% Bài 9–14", mota: "60 TNKQ · 15 Đúng/Sai (60 ý) · 10 Tự luận · Lọc theo bài/mức độ · Lưu Google Sheets", mau: "cyan", rong: true },
  { href: "/kiem-tra/giua-ki-1", icon: "⏱️", ten: "Kiểm tra giữa kì 1", nhan: "CHÍNH THỨC", mota: "16 TNKQ · 3 Đúng/Sai · 2 Tự luận · 45 phút · Chống chuyển tab (tự load đề mới) · Lưu Google Sheets", mau: "vang" },
  { href: "/kiem-tra/thuong-xuyen-3", icon: "📝", ten: "Kiểm tra thường xuyên 3 — Bài 12–13", nhan: "MỚI", mota: "12 TNKQ (7,0đ) + 3 Đúng/Sai (3,0đ) · 15 phút · Chống chuyển tab · Lưu điểm Google Sheets", mau: "hong" },
  { href: "/kiem-tra/thuong-xuyen-2", icon: "📝", ten: "Kiểm tra thường xuyên 2 — Bài 7–11", mota: "16 TNKQ + 2 Đúng/Sai · Tối đa 15 phút · Đang mở làm bài · Lưu điểm Google Sheets", mau: "hong" },
  { href: "/on-tap/bai-1-8", icon: "📚", ten: "Đề cương ôn tập — Bài 1–8", mota: "60 TNKQ · 12 đúng–sai · 8 tự luận · Lưu kết quả Google Sheets", mau: "cyan" },
  { href: "/thi-thu", icon: "🎯", ten: "Bộ 10 Đề Thi Thử Tốt Nghiệp THPT (QĐ 764)", mota: "10 đề cố định có mã đề, lưu điểm từng đề + Trộn đề ngẫu nhiên vô hạn · Bấm giờ 50 phút", mau: "tim" },
  { href: "/dau-truong", icon: "🌐", ten: "Đấu Trường Trực Tuyến Nhiều Máy Tính", nhan: "MÃ PIN PHÒNG", mota: "Giáo viên làm Host trên máy chiếu · Các máy học sinh nhập mã PIN đấu trực tiếp thời gian thực", mau: "tim" },
  { href: "/thuc-hanh", icon: "⌨️", ten: "Phòng thực hành HTML và CSS", nhan: "MỚI", mota: "12 bài tập · Gõ mã, xem trang web hiện ra ngay và chấm từng yêu cầu", mau: "cyan" },
];

const MAU = {
  cyan: "border-cyan-500/40 from-cyan-500/20 via-panel to-panel hover:border-cyan-400 hover:shadow-card-hover",
  vang: "border-amber-500/40 from-amber-500/20 via-panel to-panel hover:border-amber-400 hover:shadow-glow-amber",
  hong: "border-rose-500/40 from-rose-500/20 via-panel to-panel hover:border-rose-400 hover:shadow-glow-violet",
  tim: "border-violet-500/40 from-violet-500/25 via-panel to-panel hover:border-violet-400 hover:shadow-glow-violet",
};

// Bỏ dấu để gõ "bieu mau" vẫn tìm ra "biểu mẫu"
function boDau(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

function VongTienDo({ xong, tong }: { xong: number; tong: number }) {
  const r = 29;
  const chuVi = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 68 68" className="h-[68px] w-[68px] shrink-0" aria-hidden="true">
      <circle cx="34" cy="34" r={r} fill="none" stroke="#1E2B47" strokeWidth="6" />
      <circle
        className="vong-tien-do"
        cx="34"
        cy="34"
        r={r}
        fill="none"
        stroke="#22D3EE"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={chuVi}
        strokeDashoffset={chuVi * (1 - (tong ? xong / tong : 0))}
        opacity={xong ? 1 : 0}
        transform="rotate(-90 34 34)"
      />
      <text x="34" y="40" textAnchor="middle" fontSize="18" fontWeight="700" fill="#F1F5F9">
        {xong}
      </text>
    </svg>
  );
}

export default function HomeClient({ counts }: { counts: Record<string, LessonCounts> }) {
  const [progress, setProgress] = useState<ProgressMap>({});
  const [loaded, setLoaded] = useState(false);
  const [tim, setTim] = useState("");

  useEffect(() => {
    setProgress(getProgress());
    setLoaded(true);
  }, []);

  const tuKhoa = boDau(tim.trim());
  const khop = (ten: string) => boDau(ten).includes(tuKhoa);
  const coKetQua = CURRICULUM.some((t) => khop(t.name) || t.lessons.some((l) => khop(l.title)));

  const availableLessons = CURRICULUM.flatMap((t) => t.lessons).filter((l) => l.available);
  const doneCount = availableLessons.filter((l) => (progress[l.id]?.best ?? 0) >= 80).length;

  return (
    <main className="playground min-h-screen pb-16">
      <div className="mx-auto max-w-3xl px-5 pt-12 sm:px-8">
        <header className="text-center">
          <p className="inline-block rounded-full border border-sea/30 bg-sea/20 px-5 py-2 font-display text-sm font-semibold text-sea-deep shadow-card-hover sm:text-base">
            🏫 Trường THPT Na Rì - Tỉnh Thái Nguyên
          </p>
          <div className="mt-6 flex items-center justify-center gap-4" aria-hidden="true">
            {["💻", "✨", "🌐", "🤖"].map((e, i) => (
              <span
                key={e}
                className={`inline-block animate-float ${i % 2 ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {e}
              </span>
            ))}
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Ôn luyện{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-400 bg-clip-text text-transparent">
              Tin học 12
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink-soft">
            Mỗi bài có phần lý thuyết tự học kèm hình vẽ minh hoạ, rồi tới trắc nghiệm,
            đúng/sai và tự luận — làm đến đâu chấm đến đó, có giải thích từng câu. Đạt từ
            80% trở lên sẽ nhận sao ⭐. Tiến độ được lưu ngay trên máy của em.
          </p>
        </header>

        <div className="stagger mt-8 grid gap-3 sm:grid-cols-2">
          {LOI_VAO.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className={`group flex items-start gap-4 rounded-2xl border bg-gradient-to-br p-4 shadow-card transition duration-300 hover:-translate-y-1 ${MAU[m.mau]} ${m.rong ? "sm:col-span-2" : ""}`}
            >
              <span className="text-3xl transition duration-300 group-hover:scale-125" aria-hidden="true">
                {m.icon}
              </span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-base font-bold leading-snug text-ink">{m.ten}</span>
                  {m.nhan && (
                    <span className="rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                      {m.nhan}
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm text-ink-soft">{m.mota}</span>
              </span>
            </Link>
          ))}
        </div>

        {loaded && (
          <div className="mt-6 flex items-center justify-center gap-5 rounded-3xl border border-ink/10 bg-panel/80 p-5 shadow-card">
            <VongTienDo xong={doneCount} tong={availableLessons.length} />
            <div>
              <p className="font-display text-base font-semibold text-ink">🏆 Đã chinh phục</p>
              <p className="font-mono text-sm text-ink-soft">
                {doneCount}/{availableLessons.length} bài đạt sao ⭐ (từ 80%)
              </p>
            </div>
          </div>
        )}

        <CauSaiTrangChu />

        <div className="glow-line mx-auto mt-10 max-w-sm" />

        <label className="relative mt-8 block">
          <span className="sr-only">Tìm bài học</span>
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true">🔍</span>
          <input
            type="search"
            value={tim}
            onChange={(e) => setTim(e.target.value)}
            placeholder="Tìm bài học, ví dụ: CSS, biểu mẫu, mạng..."
            className="w-full rounded-2xl border border-ink/15 bg-panel py-3.5 pl-12 pr-4 text-base text-ink shadow-card outline-none transition placeholder:text-ink-soft/90 focus:border-sea focus:shadow-card-hover"
          />
        </label>
        {tuKhoa && !coKetQua && (
          <p className="mt-6 text-center text-ink-soft">Không có bài nào khớp với “{tim.trim()}”.</p>
        )}

        <div className="mt-8 space-y-8">
          {CURRICULUM.map((topic) => {
            // Khớp tên chủ đề thì hiện cả chủ đề, không thì chỉ hiện bài khớp
            const lessons = khop(topic.name) ? topic.lessons : topic.lessons.filter((l) => khop(l.title));
            if (lessons.length === 0) return null;
            const hasAvailable = topic.lessons.some((l) => l.available);
            return (
              <section key={topic.id}>
                <h2 className="flex items-center gap-3 font-display text-lg font-semibold text-ink">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sea to-coral shadow-card-hover">
                    {topic.emoji}
                  </span>{" "}
                  {topic.name}
                </h2>
                <ul className="stagger mt-3 space-y-2">
                  {lessons.map((lesson) => {
                    const p = progress[lesson.id];
                    if (!lesson.available) {
                      return (
                        <li
                          key={lesson.id}
                          className="flex items-center justify-between rounded-xl border border-dashed border-ink/10 bg-panel/40 px-4 py-3 text-sm text-ink-soft/80"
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
                          className="group flex items-center justify-between gap-3 rounded-xl border border-ink/5 bg-panel px-4 py-3 shadow-card transition hover:-translate-y-0.5 hover:border-sea/30 hover:shadow-card-hover"
                        >
                          {/* Tên bài để tự xuống dòng, KHÔNG cắt bằng truncate —
                              trên điện thoại tên bài dài bị cắt còn "Bài 1. L…" */}
                          <div className="min-w-0">
                            <p className="text-sm font-medium leading-snug text-ink group-hover:text-sea-deep">
                              {lesson.title}
                            </p>
                            <p className="mt-0.5 font-mono text-xs leading-relaxed text-ink-soft/90">
                              {meta}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {loaded && p && <ScoreBadge best={p.best} />}
                            <span className="text-ink-soft/80 transition group-hover:translate-x-0.5 group-hover:text-sea">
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

        <footer className="mt-12 space-y-1.5 text-center font-mono text-xs text-ink-soft/80">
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
