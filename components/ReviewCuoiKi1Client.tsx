"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CK1_QUESTIONS,
  CK1_MC,
  CK1_LESSONS,
  CK1_LEVELS,
  CK1_VERSION,
  type CK1Level,
} from "@/data/review-cuoi-ki-1";
import {
  emptyCK1Answers,
  ck1StorageKey,
  ck1Summary,
  validateCK1Answers,
  type CK1Answers,
} from "@/lib/review-cuoi-ki-1";
import { chuanHoa, getHocSinh, hopLe, saveHocSinh, type HocSinh } from "@/lib/hocsinh";
import { tronPhuongAn } from "@/lib/tron-phuong-an";

const button = "rounded-xl bg-sea-deep px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40";
const input = "w-full rounded-xl border border-ink/15 bg-panel p-3 text-ink focus:outline-sea";

function done(a: CK1Answers, q: (typeof CK1_QUESTIONS)[number]) {
  return q.kind === "mc" ? !!a.mc[q.id]?.checked : q.kind === "tf" ? !!a.tf[q.id]?.checked : !!a.essays[q.id]?.reviewed;
}

export default function ReviewCuoiKi1Client() {
  const [answers, setAnswers] = useState<CK1Answers>(emptyCK1Answers);
  const [student, setStudent] = useState<HocSinh | null>(null);
  const [draft, setDraft] = useState<HocSinh>({ hoTen: "", lop: "" });
  const [kind, setKind] = useState<"mc" | "tf" | "essay">("mc");
  const [lesson, setLesson] = useState("all");
  const [level, setLevel] = useState("all");
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const [storageNotice, setStorageNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [showEssay, setShowEssay] = useState(false);
  const [ready, setReady] = useState(false);
  const saving = useRef(false);
  const snapshot = useRef({ json: "", id: "", saved: "" });
  const identity = useRef(0);
  const [orders, setOrders] = useState<Record<string, number[]>>({});

  useEffect(() => {
    setOrders(
      Object.fromEntries(
        CK1_MC.map((q) => [q.id, tronPhuongAn(q).shuffledOptions.map((option) => q.options.indexOf(option))])
      )
    );
    const hs = getHocSinh();
    if (hs) setDraft(hs);
    setReady(true);
  }, []);

  const summary = useMemo(() => ck1Summary(answers), [answers]);
  const questions = useMemo(
    () =>
      CK1_QUESTIONS.filter(
        (q) => q.kind === kind && (lesson === "all" || q.lesson === Number(lesson)) && (level === "all" || q.level === level)
      ),
    [kind, lesson, level]
  );
  const q = questions[Math.min(index, Math.max(0, questions.length - 1))];

  useEffect(() => {
    setIndex(0);
    setShowEssay(false);
  }, [kind, lesson, level]);
  useEffect(() => {
    setShowEssay(false);
  }, [index]);

  useEffect(() => {
    if (!student) return;
    try {
      localStorage.setItem(ck1StorageKey(student.hoTen, student.lop), JSON.stringify({ version: CK1_VERSION, answers }));
    } catch {
      setStorageNotice("Trình duyệt không lưu được tiến độ. Em nên giữ trang này và dùng nút lưu Google Sheets.");
    }
  }, [answers, student]);

  function activate() {
    if (!hopLe(draft)) {
      setNotice("Em nhập đầy đủ họ tên (ít nhất hai tiếng) và lớp.");
      return;
    }
    const hs = chuanHoa(draft);
    let restored = emptyCK1Answers();
    try {
      const raw = localStorage.getItem(ck1StorageKey(hs.hoTen, hs.lop));
      if (raw) {
        const data = JSON.parse(raw);
        if (data.version === CK1_VERSION) restored = validateCK1Answers(data.answers) ?? restored;
      }
      saveHocSinh(hs);
    } catch {
      setStorageNotice("Không thể đọc bộ nhớ trình duyệt; kết quả mới vẫn có thể lưu lên Sheets.");
    }
    identity.current++;
    snapshot.current = { json: "", id: "", saved: "" };
    setAnswers(restored);
    setStudent(hs);
    setDraft(hs);
    setNotice("Đã mở tiến độ ôn cuối kì 1 của " + hs.hoTen + " — " + hs.lop);
  }

  async function save() {
    if (!student || !summary.completed || saving.current) return;
    const json = JSON.stringify(answers);
    if (snapshot.current.saved === json) {
      setNotice("Kết quả này đã được lưu vào Google Sheets.");
      return;
    }
    if (snapshot.current.json !== json) snapshot.current = { json, id: crypto.randomUUID(), saved: snapshot.current.saved };
    const current = { ...snapshot.current };
    const owner = identity.current;
    saving.current = true;
    setBusy(true);
    setNotice("Đang lưu kết quả vào Google Sheets…");
    try {
      const response = await fetch("/api/on-tap-ck1", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...student, version: CK1_VERSION, saveId: current.id, answers }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw Error(result.loi || "Máy chủ chưa xác nhận lưu kết quả.");
      if (owner === identity.current) {
        snapshot.current.saved = json;
        setNotice("Đã lưu điểm Google Sheets lúc " + result.thoiGian + ".");
      }
    } catch (error) {
      if (owner === identity.current)
        setNotice((error instanceof Error ? error.message : "Chưa lưu được kết quả.") + " Tiến độ trên máy vẫn được giữ; em có thể thử lưu lại.");
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!student || !summary.completed) return;
    const timer = setTimeout(() => void save(), 20000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, student]);

  function updateMC(choice: number, checked = false) {
    if (!q || q.kind !== "mc") return;
    setAnswers((a) => ({ ...a, mc: { ...a.mc, [q.id]: { choice, checked } } }));
  }

  return (
    <main className="min-h-screen playground pb-16 text-ink">
      <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-8">
        <Link href="/" className="text-sm font-semibold text-sea-deep">
          ← Trang chủ Tin học 12
        </Link>
        <header className="mt-6 rounded-3xl bg-gradient-to-r from-sea-deep via-sea to-teal-700 p-6 text-white sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/85 sm:text-sm">
            Đề cương Ôn tập Cuối học kì I · Bài 1 – Bài 14
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Ôn tập Cuối kì 1 — Tin học 12
          </h1>
          <p className="mt-3 max-w-3xl text-white/95">
            <strong>60 câu trắc nghiệm khách quan · 15 câu Đúng/Sai (60 ý) · 10 câu tự luận</strong>.
            Luyện theo từng bài hoặc mức độ, chấm điểm tức thì, có giải thích chi tiết và tự động lưu Google Sheets.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-white/20 px-3 py-1">
              Bài 1–8 (đã kiểm tra GK1): đúng 20% (24 TNKQ · 2 Tự luận)
            </span>
            <span className="rounded-full bg-white/20 px-3 py-1">
              Bài 9–14 (HTML nâng cao & CSS): 80% (36 TNKQ · 15 Đ/S · 8 Tự luận)
            </span>
          </div>
        </header>

        <section aria-label="Thông tin học sinh" className="mt-6 rounded-2xl border bg-panel p-5">
          <div className="grid items-end gap-3 sm:grid-cols-[2fr_1fr_auto]">
            <label className="text-sm font-semibold">
              Họ và tên
              <input
                className={input + " mt-2"}
                value={draft.hoTen}
                maxLength={60}
                onChange={(e) => setDraft({ ...draft, hoTen: e.target.value })}
                autoComplete="name"
              />
            </label>
            <label className="text-sm font-semibold">
              Lớp
              <input
                className={input + " mt-2"}
                value={draft.lop}
                maxLength={12}
                onChange={(e) => setDraft({ ...draft, lop: e.target.value })}
                placeholder="12A1"
              />
            </label>
            <button className={button} disabled={busy || !ready} onClick={activate}>
              {student ? "Mở / đổi học sinh" : "Bắt đầu ôn tập"}
            </button>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            Tiến độ lưu riêng theo họ tên và lớp trên máy này. Xác nhận thông tin trước khi làm bài.
          </p>
        </section>

        {student && (
          <>
            <section aria-label="Kết quả ôn tập" className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                ["Đã hoàn thành", `${summary.completed}/${summary.totalQ} câu`],
                ["TNKQ đúng", `${summary.mcCorrect}/60`],
                ["Ý Đúng/Sai đúng", `${summary.tfCorrect}/60`],
                ["Tự luận đã đối chiếu", `${summary.essayDone}/10`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border bg-panel p-4">
                  <p className="text-sm text-ink-soft">{label}</p>
                  <p className="mt-1 text-xl font-bold text-sea-deep">{value}</p>
                </div>
              ))}
            </section>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-sea/15" role="progressbar" aria-valuenow={summary.completed} aria-valuemin={0} aria-valuemax={85}>
              <div className="h-full bg-sea" style={{ width: summary.completion + "%" }} />
            </div>

            <section className="mt-4 rounded-2xl border bg-panel p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">
                    {student.hoTen} · {student.lop}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    Điểm khách quan toàn đề: <strong>{summary.objectiveScore.toFixed(2)}/10</strong> ({summary.correct}/120 ý đúng).
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    Tự luận: {summary.essaySelf === null ? "chưa tự đánh giá" : `${summary.essaySelf.toFixed(2)}/10 tự đánh giá`}.
                  </p>
                </div>
                <button className={button} onClick={() => void save()} disabled={busy || summary.completed === 0}>
                  {busy ? "Đang lưu…" : "Lưu kết quả Google Sheets"}
                </button>
              </div>
            </section>

            <div className="mt-6 grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
              <aside className="self-start rounded-2xl border bg-panel p-4">
                <h2 className="font-bold">Chọn nội dung ôn</h2>
                <label className="mt-4 block text-sm">
                  Bài học (1–14)
                  <select className={input + " mt-2"} value={lesson} onChange={(e) => setLesson(e.target.value)}>
                    <option value="all">Tất cả bài 1–14</option>
                    {CK1_LESSONS.map((title, i) => (
                      <option key={i} value={i + 1}>
                        Bài {i + 1}. {title} {i < 8 ? "(GK1)" : "(Mới)"}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="mt-4 block text-sm">
                  Mức độ
                  <select className={input + " mt-2"} value={level} onChange={(e) => setLevel(e.target.value)}>
                    <option value="all">Tất cả mức độ</option>
                    {Object.entries(CK1_LEVELS).map(([id, title]) => (
                      <option key={id} value={id}>
                        {title}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="mt-5 text-xs leading-relaxed text-ink-soft">
                  Không giới hạn thời gian. Nội dung Giữa kì 1 (Bài 1–8) chiếm <strong>20%</strong>, nội dung mới (Bài 9–14) chiếm <strong>80%</strong> số ý trắc nghiệm và số câu tự luận.
                </p>
              </aside>

              <section className="min-w-0">
                <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Dạng câu hỏi">
                  {(
                    [
                      ["mc", "TNKQ · 60"],
                      ["tf", "Đúng–sai · 15"],
                      ["essay", "Tự luận · 10"],
                    ] as const
                  ).map(([id, title]) => (
                    <button
                      key={id}
                      aria-pressed={kind === id}
                      className={
                        "shrink-0 rounded-xl px-4 py-3 text-sm font-semibold " +
                        (kind === id ? "bg-sea-deep text-white" : "border bg-panel text-ink")
                      }
                      onClick={() => setKind(id)}
                    >
                      {title}
                    </button>
                  ))}
                </div>

                {q ? (
                  <article key={q.id} className="mt-3 rounded-2xl border bg-panel p-3.5 sm:p-7">
                    <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-sea-deep">
                      <span>
                        Bài {q.lesson} ({q.lesson <= 8 ? "Ôn GK1 · 20%" : "Trọng tâm CK1 · 80%"}) · {CK1_LEVELS[q.level as CK1Level]}
                      </span>
                      <span>
                        Câu {Math.min(index + 1, questions.length)}/{questions.length}
                      </span>
                    </div>
                    <h2 className="mt-2.5 whitespace-pre-wrap text-sm font-semibold leading-snug sm:mt-4 sm:text-lg sm:leading-relaxed">
                      {q.kind === "tf" ? q.context : q.q}
                    </h2>
                    {q.code && (
                      <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-900 p-2.5 font-mono text-xs text-slate-100 sm:mt-4 sm:p-4 sm:text-sm">
                        <code>{q.code}</code>
                      </pre>
                    )}

                    {q.kind === "mc" && (
                      <div className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-3">
                        {(orders[q.id] ?? [0, 1, 2, 3]).map((original, i) => {
                          const a = answers.mc[q.id];
                          const checked = a?.checked;
                          return (
                            <label
                              key={original}
                              className={
                                "flex cursor-pointer gap-2.5 rounded-xl border p-2.5 text-xs leading-snug sm:gap-3 sm:p-4 sm:text-sm sm:leading-relaxed " +
                                (checked && original === q.answer
                                  ? "border-emerald-500 bg-emerald-500/10"
                                  : a?.choice === original
                                    ? "border-sea bg-sea/10"
                                    : "border-ink/15")
                              }
                            >
                              <input
                                type="radio"
                                name={q.id}
                                checked={a?.choice === original}
                                disabled={checked}
                                onChange={() => updateMC(original)}
                                className="mt-0.5 shrink-0"
                              />
                              <span>
                                <strong>{String.fromCharCode(65 + i)}.</strong> {q.options[original]}
                              </span>
                            </label>
                          );
                        })}
                        <button
                          className={button + " mt-3"}
                          disabled={answers.mc[q.id]?.choice == null || answers.mc[q.id]?.checked}
                          onClick={() => updateMC(answers.mc[q.id].choice!, true)}
                        >
                          Kiểm tra đáp án
                        </button>
                        {answers.mc[q.id]?.checked && (
                          <div className="rounded-xl bg-sea/10 p-3 sm:p-4" role="status">
                            <p className="text-xs font-bold sm:text-sm">
                              {answers.mc[q.id].choice === q.answer ? "Chính xác!" : "Chưa đúng. Em xem lại lời giải nhé."}
                            </p>
                            <p className="mt-2 whitespace-pre-wrap text-xs sm:text-sm">{q.explain}</p>
                            <button className="mt-3 text-xs font-semibold underline sm:text-sm" onClick={() => updateMC(answers.mc[q.id].choice!)}>
                              Làm lại câu này
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {q.kind === "tf" && (
                      <div className="mt-3 space-y-2 sm:mt-5 sm:space-y-4">
                        {q.statements.map((s, i) => {
                          const a = answers.tf[q.id];
                          return (
                            <fieldset key={i} className="rounded-xl border p-2.5 sm:p-4">
                              <legend className="px-1 text-xs font-bold sm:text-sm">Ý {String.fromCharCode(97 + i)}</legend>
                              <p className="whitespace-pre-wrap text-xs leading-snug sm:text-sm sm:leading-relaxed">{s.text}</p>
                              <div className="mt-2.5 flex gap-4 sm:gap-6">
                                {[true, false].map((v) => (
                                  <label key={String(v)} className="flex items-center gap-1.5 text-xs sm:text-sm">
                                    <input
                                      type="radio"
                                      name={q.id + i}
                                      checked={a?.choices[i] === v}
                                      disabled={a?.checked}
                                      onChange={() =>
                                        setAnswers((old) => {
                                          const choices = [...(old.tf[q.id]?.choices ?? [null, null, null, null])];
                                          choices[i] = v;
                                          return { ...old, tf: { ...old.tf, [q.id]: { choices, checked: false } } };
                                        })
                                      }
                                    />
                                    {v ? "Đúng" : "Sai"}
                                  </label>
                                ))}
                              </div>
                              {a?.checked && (
                                <p className="mt-2.5 rounded-lg bg-sea/10 p-2.5 text-xs sm:p-3 sm:text-sm">
                                  {a.choices[i] === s.answer ? "✓ Đúng đáp án." : "Chưa đúng."} Đáp án: {s.answer ? "Đúng" : "Sai"}. {s.explain}
                                </p>
                              )}
                            </fieldset>
                          );
                        })}
                        <button
                          className={button}
                          disabled={!answers.tf[q.id] || answers.tf[q.id].choices.includes(null) || answers.tf[q.id].checked}
                          onClick={() => setAnswers((a) => ({ ...a, tf: { ...a.tf, [q.id]: { ...a.tf[q.id], checked: true } } }))}
                        >
                          Kiểm tra 4 ý
                        </button>
                        {answers.tf[q.id]?.checked && (
                          <button
                            className="ml-4 text-xs font-semibold underline sm:text-sm"
                            onClick={() => setAnswers((a) => ({ ...a, tf: { ...a.tf, [q.id]: { ...a.tf[q.id], checked: false } } }))}
                          >
                            Làm lại câu này
                          </button>
                        )}
                      </div>
                    )}

                    {q.kind === "essay" && (
                      <div className="mt-3 sm:mt-5">
                        <label className="text-xs font-semibold sm:text-sm">
                          Bài làm của em
                          <textarea
                            className={input + " mt-1.5 min-h-[140px] font-mono text-xs sm:mt-2 sm:min-h-[200px] sm:text-sm"}
                            maxLength={2000}
                            value={answers.essays[q.id]?.text ?? ""}
                            placeholder="Viết câu trả lời hoặc mã HTML/CSS tại đây…"
                            onChange={(e) =>
                              setAnswers((a) => ({
                                ...a,
                                essays: { ...a.essays, [q.id]: { text: e.target.value, rubric: [false, false, false, false], reviewed: false } },
                              }))
                            }
                          />
                        </label>
                        <p className="mt-1 text-right text-xs text-ink-soft">{answers.essays[q.id]?.text.length ?? 0}/2000 ký tự</p>
                        <button
                          className={button + " mt-3"}
                          disabled={(answers.essays[q.id]?.text.trim().length ?? 0) < 20}
                          onClick={() => setShowEssay(true)}
                        >
                          Đối chiếu đáp án gợi ý
                        </button>
                        {(showEssay || answers.essays[q.id]?.reviewed) && (
                          <div className="mt-4 rounded-xl bg-sea/10 p-3.5 sm:mt-5 sm:p-4">
                            <h3 className="text-xs font-bold sm:text-sm">Gợi ý trả lời</h3>
                            <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed sm:mt-3 sm:text-sm">{q.answer}</pre>
                            <h3 className="mt-4 text-xs font-bold sm:mt-5 sm:text-sm">Em tự đối chiếu 4 tiêu chí</h3>
                            {q.rubric.map((text, i) => (
                              <label key={i} className="mt-2.5 flex gap-2.5 text-xs sm:mt-3 sm:text-sm">
                                <input
                                  type="checkbox"
                                  className="mt-0.5 shrink-0"
                                  checked={answers.essays[q.id]?.rubric[i] ?? false}
                                  onChange={(e) =>
                                    setAnswers((a) => {
                                      const entry = a.essays[q.id];
                                      const rubric = [...entry.rubric];
                                      rubric[i] = e.target.checked;
                                      return { ...a, essays: { ...a.essays, [q.id]: { ...entry, rubric, reviewed: false } } };
                                    })
                                  }
                                />
                                <span>{text}</span>
                              </label>
                            ))}
                            <button
                              className={button + " mt-3 sm:mt-4"}
                              onClick={() =>
                                setAnswers((a) => ({ ...a, essays: { ...a.essays, [q.id]: { ...a.essays[q.id], reviewed: true } } }))
                              }
                            >
                              {answers.essays[q.id]?.reviewed ? "Đã ghi nhận tự đánh giá" : "Ghi nhận tự đánh giá"}
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    <nav className="mt-5 flex justify-between gap-3" aria-label="Chuyển câu">
                      <button className="rounded-xl border px-4 py-3 disabled:opacity-30" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
                        ← Câu trước
                      </button>
                      <button className={button} disabled={index >= questions.length - 1} onClick={() => setIndex((i) => i + 1)}>
                        Câu tiếp →
                      </button>
                    </nav>
                  </article>
                ) : (
                  <p className="mt-4 rounded-xl border bg-panel p-6">Không có câu thuộc bộ lọc này. Em hãy đổi bài hoặc mức độ.</p>
                )}

                <div className="mt-4 flex flex-wrap gap-2" aria-label="Danh sách câu">
                  {questions.map((item, i) => (
                    <button
                      key={item.id}
                      aria-label={`Câu ${i + 1}${done(answers, item) ? ", đã hoàn thành" : ""}`}
                      aria-current={q?.id === item.id ? "true" : undefined}
                      className={
                        "h-10 min-w-10 rounded-lg border text-sm " +
                        (q?.id === item.id
                          ? "border-sea bg-sea-deep text-white"
                          : done(answers, item)
                            ? "border-emerald-500 bg-emerald-500/10 text-emerald-300"
                            : "bg-panel")
                      }
                      onClick={() => setIndex(i)}
                    >
                      {i + 1}
                      {done(answers, item) ? " ✓" : ""}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}

        <p role="status" aria-live="polite" className="mt-5 whitespace-pre-wrap rounded-xl bg-panel p-4 text-sm text-sea-deep">
          {notice || "Nhập họ tên và lớp để bắt đầu. Kết quả chỉ gửi lên Google Sheets khi đã hoàn thành câu hỏi."}
        </p>
        {storageNotice && (
          <p role="alert" className="mt-3 text-sm text-rose-300">
            {storageNotice}
          </p>
        )}
      </div>
    </main>
  );
}
