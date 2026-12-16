"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { EssayQuestion, LessonGame, LessonReview, LessonTheory, Question, TFQuestion } from "@/lib/types";
import { getLessonProgress, theoryKey } from "@/lib/progress";
import QuizClient from "@/components/QuizClient";
import TrueFalseQuiz from "@/components/TrueFalseQuiz";
import EssayViewer from "@/components/EssayViewer";
import TheoryViewer from "@/components/TheoryViewer";
import GameHub from "@/components/GameHub";
import ReviewViewer from "@/components/ReviewViewer";
import ClassroomWorkshop from "@/components/ClassroomWorkshop";
import { CLASSROOM_ACTIVITIES } from "@/data/classroom";

type Mode = "menu" | "theory" | "mcq" | "tf" | "essay" | "sgk" | "games" | "review" | "slides" | "activities";

// Số "thẻ chơi" của 1 game, dùng chung để hiện gợi ý ở màn menu — mỗi loại
// game lưu danh sách nội dung dưới tên trường khác nhau (items/nodes/questions).
function gameItemCount(g: LessonGame): number {
  switch (g.kind) {
    case "mission":
      return g.rounds.length;
    case "sort":
    case "timeline":
      return g.items.length;
    case "topology":
      return g.nodes.length;
    case "encapsulation":
    case "classify":
      return g.items.length;
    case "routing":
    case "menupath":
      return g.questions.length;
    case "arena":
      return g.waves.length;
    case "team-battle":
      return g.questions.length;
    case "group-battle":
      return 15;
  }
}

export default function LessonClient({
  lessonId,
  lessonTitle,
  topicName,
  theory,
  mcq,
  tf,
  essay,
  sgkUrl,
  games,
  review,
  slideUrl,
}: {
  lessonId: string;
  lessonTitle: string;
  topicName: string;
  theory: LessonTheory | null;
  mcq: Question[];
  tf: TFQuestion[];
  essay: EssayQuestion[];
  sgkUrl?: string | null;
  games?: LessonGame[];
  review?: LessonReview | null;
  slideUrl?: string | null;
}) {
  const [mode, setMode] = useState<Mode>("menu");
  const [bestMcq, setBestMcq] = useState<number | null>(null);
  const [bestTf, setBestTf] = useState<number | null>(null);
  const [readTheory, setReadTheory] = useState(false);
  const [showActivities, setShowActivities] = useState(false);
  const activities = CLASSROOM_ACTIVITIES[lessonId] ?? [];

  useEffect(() => {
    if (mode === "menu") {
      setBestMcq(getLessonProgress(lessonId)?.best ?? null);
      setBestTf(getLessonProgress(`${lessonId}:ds`)?.best ?? null);
      setReadTheory(getLessonProgress(theoryKey(lessonId)) !== null);
    }
  }, [mode, lessonId]);

  // Rời khỏi bài lí thuyết (bài đó cuộn dài) thì đưa trang về đầu, tránh mở
  // phần luyện tập ở lưng chừng màn hình.
  function leaveTheory(next: Mode) {
    window.scrollTo({ top: 0 });
    setMode(next);
  }

  if (mode === "slides" && slideUrl) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0B131A]">
        <div className="fixed left-3 top-3 z-10 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-2">
          <button
            onClick={() => setMode("menu")}
            className="rounded-full border border-white/20 bg-black/70 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur transition hover:border-white/40 hover:bg-black/90"
          >
            ← Quay lại bài học
          </button>
          <a
            href={slideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-sea/40 bg-sea/80 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur transition hover:bg-sea"
          >
            ↗ Mở toàn màn hình tab mới
          </a>
          {activities.length > 0 && <button
            onClick={() => setShowActivities(value => !value)}
            aria-expanded={showActivities}
            className="rounded-full bg-amber-200 px-3.5 py-1.5 text-xs font-bold text-slate-950"
          >{showActivities ? "Đóng hoạt động" : "👥 Kịch bản học sinh hoạt động"}</button>}
        </div>
        <iframe
          src={slideUrl}
          title={`Trình chiếu · ${lessonTitle}`}
          className="h-full w-full border-0 pt-24 sm:pt-14"
        />
        {showActivities && <div className="absolute inset-x-0 bottom-0 top-28 overflow-y-auto bg-slate-50 px-5 pb-12 sm:top-16" role="region" aria-label="Hoạt động trong giờ trình chiếu">
          <div className="mx-auto max-w-5xl"><ClassroomWorkshop lessonId={lessonId} /></div>
        </div>}
      </div>
    );
  }

  if (mode === "activities") {
    return <main className="playground min-h-screen px-5 py-8"><div className="mx-auto max-w-4xl">
      <button onClick={() => leaveTheory("menu")} className="rounded-full border bg-white px-4 py-2 text-sm">← Quay lại bài học</button>
      <h1 className="mt-5 font-display text-2xl font-bold">{lessonTitle}</h1>
      <ClassroomWorkshop lessonId={lessonId} />
    </div></main>;
  }

  if (mode === "theory" && theory) {
    return (
      <main className="playground min-h-screen pb-16">
        <TheoryViewer
          lessonId={lessonId}
          lessonTitle={lessonTitle}
          topicName={topicName}
          theory={theory}
          slideUrl={slideUrl}
          onBack={() => leaveTheory("menu")}
          onGoQuiz={() => leaveTheory("mcq")}
        />
      </main>
    );
  }

  if (mode === "mcq") {
    // QuizClient tự bọc <main> riêng nên không bọc thêm ở đây
    return (
      <QuizClient
        lessonId={lessonId}
        lessonTitle={lessonTitle}
        topicName={topicName}
        questions={mcq}
        onBack={() => setMode("menu")}
      />
    );
  }

  if (mode === "tf") {
    return (
      <main className="playground min-h-screen pb-16">
        <TrueFalseQuiz
          lessonId={lessonId}
          lessonTitle={lessonTitle}
          questions={tf}
          onBack={() => setMode("menu")}
        />
      </main>
    );
  }

  if (mode === "essay") {
    return (
      <main className="playground min-h-screen pb-16">
        <EssayViewer
          lessonTitle={lessonTitle}
          questions={essay}
          onBack={() => setMode("menu")}
        />
      </main>
    );
  }

  if (mode === "games" && games && games.length > 0) {
    return <GameHub lessonId={lessonId} games={games} onBack={() => setMode("menu")} />;
  }

  if (mode === "review" && review) {
    return <ReviewViewer lessonTitle={lessonTitle} review={review} onBack={() => setMode("menu")} />;
  }

  const options = [
    {
      key: "activities" as Mode,
      emoji: "👥",
      name: "Kịch bản hoạt động học sinh",
      desc: `${activities.length} nhiệm vụ · phân vai, sản phẩm, phản biện và phiếu tự đánh giá`,
      best: null, done: false, enabled: activities.length > 0,
    },
    {
      key: "theory" as Mode,
      emoji: "📖",
      name: "Lý thuyết",
      desc: theory
        ? `~${theory.minutes} phút đọc · ${theory.sections.length} mục, có hình vẽ và ví dụ minh hoạ`
        : "",
      best: null,
      done: readTheory,
      enabled: theory !== null,
    },
    ...(slideUrl
      ? [
          {
            key: "slides" as Mode,
            emoji: "📽️",
            name: "Slide Trình chiếu",
            desc: lessonId === "bai-07"
              ? "20 slide tương tác · Tự viết, tự sửa HTML, kiểm tra từng yêu cầu, lắp khung trang và cây theo mã"
              : lessonId === "bai-08"
              ? "19 slide tương tác · kịch bản 45 phút, sửa lỗi và xưởng thiết kế bản tin"
              : "Bài giảng tương tác · mở kịch bản hoạt động ngay trên màn trình chiếu",
            best: null,
            done: false,
            enabled: true,
          },
        ]
      : []),
    ...(games && games.length > 0
      ? [
          {
            key: "games" as Mode,
            emoji: "🎮",
            name: games.length === 1 ? games[0].title : "Trò chơi ôn bài",
            desc: `${games.length} trò chơi tương tác · ${new Set(games.map(g => g.kind)).size} dạng chơi · luyện và vận dụng kiến thức`,
            best: null,
            done: false,
            enabled: true,
          },
        ]
      : []),
    {
      key: "mcq" as Mode,
      emoji: "🎯",
      name: "Trắc nghiệm",
      desc: `${mcq.length} câu · chọn 1 trong 4 phương án, chấm ngay từng câu`,
      best: bestMcq,
      done: false,
      enabled: mcq.length > 0,
    },
    {
      key: "tf" as Mode,
      emoji: "⚖️",
      name: "Đúng / Sai",
      desc: `${tf.length} câu tình huống · mỗi câu 4 ý, chấm điểm như thi tốt nghiệp`,
      best: bestTf,
      done: false,
      enabled: tf.length > 0,
    },
    {
      key: "essay" as Mode,
      emoji: "✍️",
      name: "Tự luận",
      desc: `${essay.length} câu · tự trả lời rồi đối chiếu gợi ý đáp án`,
      best: null,
      done: false,
      enabled: essay.length > 0,
    },
    ...(review
      ? [
          {
            key: "review" as Mode,
            emoji: "📋",
            name: "Ôn tập tổng kết",
            desc: "Thẻ ghi nhớ, lỗi hay gặp, mẹo nhớ nhanh trước khi kiểm tra",
            best: null,
            done: false,
            enabled: true,
          },
        ]
      : []),
  ];

  return (
    <main className="playground min-h-screen pb-16">
      <div className="mx-auto max-w-2xl px-5 pt-10 sm:px-8">
        <Link
          href="/"
          className="rounded-full border border-ink/10 bg-white px-3 py-1.5 font-mono text-xs text-ink-soft transition hover:border-sea/40 hover:text-sea-deep"
        >
          ← Trang chủ
        </Link>
        <h1 className="mt-5 font-display text-2xl font-bold leading-snug text-ink">
          {lessonTitle}
        </h1>
        <p className="mt-1 font-mono text-xs text-ink-soft/60">{topicName}</p>

        <div className="mt-6 space-y-3">
          {options
            .filter((o) => o.enabled)
            .map((o) => (
              <button
                key={o.key}
                onClick={() => setMode(o.key)}
                className="group flex w-full items-start gap-4 rounded-2xl border border-ink/5 bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:border-sea/30 hover:shadow-card-hover"
              >
                <span className="shrink-0 text-3xl leading-none">{o.emoji}</span>
                {/* Huy hiệu nằm CÙNG HÀNG với tên phần và được phép xuống dòng,
                    còn dòng mô tả chiếm trọn bề ngang. Trước đây huy hiệu đứng
                    riêng một cột nên trên điện thoại nó bóp dòng mô tả còn vài
                    kí tự, chữ tràn thành cả chục dòng. */}
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-display text-base font-semibold text-ink group-hover:text-sea-deep">
                      {o.name}
                    </span>
                    {o.done && (
                      <span className="rounded-full bg-leaf/15 px-2.5 py-0.5 font-mono text-xs font-medium text-leaf-deep">
                        ✓ đã đọc
                      </span>
                    )}
                    {o.best !== null && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${
                          o.best >= 80
                            ? "bg-leaf/15 text-leaf-deep"
                            : o.best >= 50
                              ? "bg-gold/15 text-gold-deep"
                              : "bg-berry/10 text-berry"
                        }`}
                      >
                        {o.best >= 80 ? "⭐ " : ""}
                        {o.best}%
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{o.desc}</span>
                </span>
                <span className="shrink-0 self-center text-ink-soft/40 transition group-hover:translate-x-0.5 group-hover:text-sea">
                  →
                </span>
              </button>
            ))}
        </div>

        <div className="mt-6 rounded-xl border border-ink/10 bg-white/70 px-4 py-3 text-center font-mono text-xs text-ink-soft/75">
          <span>Cần đối chiếu sách giáo khoa bản gốc? </span>
          <a
            href="https://hanhtrangso.nxbgd.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sea-deep underline decoration-sea/40 underline-offset-2 hover:text-sea"
          >
            Mở Hành Trang Số (NXB Giáo dục VN) ↗
          </a>
        </div>
      </div>
    </main>
  );
}
