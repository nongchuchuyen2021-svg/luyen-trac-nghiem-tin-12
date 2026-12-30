"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  taoDeTx3,
  TX3_LESSONS,
  type Tx3Exam,
} from "@/data/de-kiem-tra/thuong-xuyen-3";
import {
  TX3_ID,
  TX3_COUNT,
  TX3_MC_COUNT,
  TX3_TF_COUNT,
  TX3_MINUTES,
  TX3_TITLE,
  TX3_SUBTITLE,
  tinhDiemMotCauTfTx3,
  diemMcTx3,
  diemTx3,
} from "@/lib/tx3-config";
import { soGiayTx2ConLai, theoDoiTabTx2 } from "@/lib/tx2-visibility";
import { getHocSinh, saveHocSinh, hopLe, chuanHoa } from "@/lib/hocsinh";
import { playCorrect, playWrong, playCelebration, playClick } from "@/lib/sound";
import { TX3_OPENING_LABEL, type Tx3Access } from "@/lib/tx3-schedule";
import Confetti from "@/components/Confetti";
import NopBai from "@/components/NopBai";

const OPTION_LABELS = ["A", "B", "C", "D"];
const STMT_LABELS = ["a", "b", "c", "d"];

function dinhDangGio(giay: number): string {
  const m = Math.floor(giay / 60);
  const s = giay % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function lamTronDiem(d: number): string {
  return (Math.round(d * 100) / 100).toFixed(2).replace(".", ",");
}

function layTatCaId(exam: Tx3Exam | null): string[] {
  if (!exam) return [];
  return [...exam.mc.map((q) => q.id), ...exam.tf.map((q) => q.id)];
}

export default function KiemTraTx3Client() {
  const [giaiDoan, setGiaiDoan] = useState<"gioi-thieu" | "dang-lam" | "da-nop">("gioi-thieu");
  const [hoTen, setHoTen] = useState("");
  const [lop, setLop] = useState("");
  const [de, setDe] = useState<Tx3Exam | null>(null);
  const [cauHienTai, setCauHienTai] = useState(0); // 0..(TX3_MC_COUNT - 1) là TNKQ, còn lại là TNĐS
  const [dapAnMc, setDapAnMc] = useState<(number | null)[]>([]);
  const [dapAnTf, setDapAnTf] = useState<(boolean | null)[][]>([]);
  const [giayConLai, setGiayConLai] = useState(TX3_MINUTES * 60);
  const [hoiXacNhanNop, setHoiXacNhanNop] = useState(false);
  const [thoiGianBatDau, setThoiGianBatDau] = useState<number>(0);
  const [thoiGianHoanThanh, setThoiGianHoanThanh] = useState<string>("");
  const [soLanDoiDe, setSoLanDoiDe] = useState(0);
  const [tabDangAn, setTabDangAn] = useState(false);

  const [access, setAccess] = useState<Tx3Access | null>(null);
  const [accessError, setAccessError] = useState("");
  const [starting, setStarting] = useState(false);
  const startingRef = useRef(false);

  useEffect(() => {
    if (giaiDoan !== "gioi-thieu") return;
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/tx3/access", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json();
        if (!response.ok || data.ok !== true) throw new Error();
        if (!controller.signal.aborted) {
          setAccess(data);
          setAccessError("");
        }
      } catch {
        if (!controller.signal.aborted) {
          setAccess(null);
          setAccessError("Chưa kiểm tra được giờ mở bài. Vui lòng kiểm tra kết nối mạng.");
        }
      }
    }
    void refresh();
    const timer = setInterval(() => void refresh(), 15000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [giaiDoan]);

  const cauHoiRef = useRef<HTMLDivElement>(null);
  const deHienTaiRef = useRef<Tx3Exam | null>(null);
  const hetGioLucRef = useRef(0);
  const daNopRef = useRef(false);

  useEffect(() => {
    const hs = getHocSinh();
    if (hs) {
      setHoTen(hs.hoTen);
      setLop(hs.lop);
    }
  }, []);

  useEffect(() => {
    if (giaiDoan !== "dang-lam") return;
    const timer = setInterval(() => {
      setGiayConLai(soGiayTx2ConLai(hetGioLucRef.current, performance.now()));
    }, 1000);
    return () => clearInterval(timer);
  }, [giaiDoan]);

  useEffect(() => {
    if (giaiDoan !== "dang-lam") return;
    return theoDoiTabTx2(document, (hidden) => {
      if (daNopRef.current) return;
      setTabDangAn(hidden);
      const remaining = soGiayTx2ConLai(hetGioLucRef.current, performance.now());
      setGiayConLai(remaining);
      if (!hidden || remaining === 0) return;
      const boDe = taoDeTx3(layTatCaId(deHienTaiRef.current));
      deHienTaiRef.current = boDe;
      setDe(boDe);
      setDapAnMc(new Array(boDe.mc.length).fill(null));
      setDapAnTf(boDe.tf.map(() => [null, null, null, null]));
      setCauHienTai(0);
      setHoiXacNhanNop(false);
      setSoLanDoiDe((n) => n + 1);
    });
  }, [giaiDoan]);

  useEffect(() => {
    if (giaiDoan === "dang-lam" && giayConLai === 0) {
      nopBai(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [giayConLai, giaiDoan, tabDangAn]);

  useEffect(() => {
    if (cauHoiRef.current) {
      cauHoiRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [cauHienTai]);

  const thongTinHopLe = hopLe({ hoTen, lop });

  async function batDauLamBai() {
    if (!thongTinHopLe || startingRef.current) return;
    startingRef.current = true;
    setStarting(true);
    setAccessError("");
    const hs = chuanHoa({ hoTen, lop });
    const requestBegan = performance.now();
    try {
      const response = await fetch("/api/tx3/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hs),
      });
      const data = await response.json();
      if (
        !response.ok ||
        data.ok !== true ||
        typeof data.deadline !== "number" ||
        typeof data.serverNow !== "number"
      ) {
        throw new Error(data.loi || "Chưa thể bắt đầu bài kiểm tra.");
      }
      const deadline = requestBegan + data.deadline - data.serverNow;
      if (deadline <= performance.now()) {
        throw new Error("Đã hết giờ bắt đầu bài kiểm tra.");
      }
      saveHocSinh(hs);
      setHoTen(hs.hoTen);
      setLop(hs.lop);
      playClick();
      const boDe = taoDeTx3();
      const batDauLuc = performance.now();
      deHienTaiRef.current = boDe;
      hetGioLucRef.current = deadline;
      daNopRef.current = false;
      setSoLanDoiDe(0);
      setTabDangAn(false);
      setDe(boDe);
      setDapAnMc(new Array(boDe.mc.length).fill(null));
      setDapAnTf(boDe.tf.map(() => [null, null, null, null]));
      setCauHienTai(0);
      setGiayConLai(soGiayTx2ConLai(deadline, batDauLuc));
      setThoiGianBatDau(batDauLuc);
      setHoiXacNhanNop(false);
      setGiaiDoan("dang-lam");
    } catch (error) {
      setAccessError(
        error instanceof Error ? error.message : "Không kết nối được máy chủ, em thử lại nhé."
      );
    } finally {
      startingRef.current = false;
      setStarting(false);
    }
  }

  function chonDapAnMc(phuongAnIndex: number) {
    playClick();
    setDapAnMc((prev) => {
      const copy = [...prev];
      copy[cauHienTai] = phuongAnIndex;
      return copy;
    });
  }

  function chonDapAnTf(tfIdx: number, stmtIdx: number, val: boolean) {
    playClick();
    setDapAnTf((prev) => {
      const copy = prev.map((row) => [...row]);
      copy[tfIdx][stmtIdx] = val;
      return copy;
    });
  }

  const soCauChuaLam = useMemo(() => {
    const mcMissing = dapAnMc.filter((a) => a === null).length;
    const tfMissing = dapAnTf.filter((row) => row.some((v) => v === null)).length;
    return mcMissing + tfMissing;
  }, [dapAnMc, dapAnTf]);

  const ketQua = useMemo(() => {
    if (!de) {
      return {
        mcCorrect: 0,
        mcScore: 0,
        tfScores: [] as number[],
        tfCorrectStatements: 0,
        tfFullCorrect: 0,
        tfScore: 0,
        soCauDung: 0,
        diem: 0,
      };
    }
    const mcCorrect = de.mc.filter((q, i) => dapAnMc[i] === q.correctIndex).length;
    const mcScore = diemMcTx3(mcCorrect);

    let tfCorrectStatements = 0;
    let tfFullCorrect = 0;
    const tfScores = de.tf.map((q, tfIdx) => {
      const chosen = dapAnTf[tfIdx] ?? [null, null, null, null];
      let dungTrongCau = 0;
      q.statements.forEach((stmt, sIdx) => {
        if (chosen[sIdx] !== null && chosen[sIdx] === stmt.answer) {
          dungTrongCau++;
          tfCorrectStatements++;
        }
      });
      if (dungTrongCau === 4) tfFullCorrect++;
      return tinhDiemMotCauTfTx3(dungTrongCau);
    });
    const tfScore = Math.round(tfScores.reduce((sum, s) => sum + s, 0) * 100) / 100;
    const diem = diemTx3(mcCorrect, tfScores);

    return {
      mcCorrect,
      mcScore,
      tfScores,
      tfCorrectStatements,
      tfFullCorrect,
      tfScore,
      soCauDung: mcCorrect + tfFullCorrect,
      diem,
    };
  }, [de, dapAnMc, dapAnTf]);

  function nopBai(tuDong = false) {
    if (giaiDoan !== "dang-lam" || (!tuDong && document.hidden) || daNopRef.current) return;
    daNopRef.current = true;
    playClick();
    const tgGiay = Math.max(1, Math.round((performance.now() - thoiGianBatDau) / 1000));
    setThoiGianHoanThanh(dinhDangGio(tgGiay));
    setGiaiDoan("da-nop");
    setHoiXacNhanNop(false);

    if (ketQua.diem >= 8.0) {
      playCelebration();
    } else if (ketQua.diem >= 5.0) {
      playCorrect();
    } else {
      playWrong();
    }
  }

  // =========================================================================
  // GIAI ĐOẠN 1: MÀN HÌNH GIỚI THIỆU VÀ NHẬP THÔNG TIN
  // =========================================================================
  if (giaiDoan === "gioi-thieu") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-panel px-3.5 py-1.5 font-mono text-xs font-medium text-ink-soft shadow-sm transition hover:border-ink/20 hover:text-ink"
          >
            ← Trang chủ
          </Link>
          <Link
            href="/thi-thu"
            className="inline-flex items-center gap-1.5 rounded-full border border-sea/20 bg-sea/5 px-3.5 py-1.5 font-mono text-xs font-semibold text-sea transition hover:bg-sea/10"
          >
            🎯 Thi thử tốt nghiệp
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl border border-ink/10 bg-panel p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/5 pb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sea/10 px-3 py-1 font-mono text-xs font-bold text-sea">
              📝 ĐÁNH GIÁ THƯỜNG XUYÊN SỐ 3
            </span>
            <span className="font-mono text-xs font-medium text-ink-soft">
              Tin học 12 · Bài 12–13
            </span>
          </div>

          <div className="mt-5">
            <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {TX3_TITLE}
            </h1>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed">
              {TX3_SUBTITLE}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-ink/5 bg-cream p-3 text-center">
              <span className="font-mono text-xs text-ink-soft">Cấu trúc đề</span>
              <p className="mt-0.5 font-display text-lg font-bold text-ink">
                {TX3_MC_COUNT} + {TX3_TF_COUNT}{" "}
                <span className="text-xs font-normal text-ink-soft">câu</span>
              </p>
            </div>
            <div className="rounded-2xl border border-ink/5 bg-cream p-3 text-center">
              <span className="font-mono text-xs text-ink-soft">Thời gian</span>
              <p className="mt-0.5 font-display text-xl font-bold text-ink">
                {TX3_MINUTES} <span className="text-xs font-normal text-ink-soft">phút</span>
              </p>
            </div>
            <div className="rounded-2xl border border-ink/5 bg-cream p-3 text-center">
              <span className="font-mono text-xs text-ink-soft">Thang điểm</span>
              <p className="mt-0.5 font-display text-xl font-bold text-leaf-deep">
                10,0 <span className="text-xs font-normal text-ink-soft">điểm</span>
              </p>
            </div>
            <div className="rounded-2xl border border-ink/5 bg-cream p-3 text-center">
              <span className="font-mono text-xs text-ink-soft">Lưu kết quả</span>
              <p className="mt-0.5 font-display text-xs font-bold text-sea">
                Google Sheets
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-ink/10 bg-panel-2/70 p-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink-soft">
              Phạm vi ma trận kiến thức (Bài 12–13 · Biểu mẫu HTML & CSS):
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-ink-soft">
              {TX3_LESSONS.map((lesson) => (
                <li key={lesson.id}>
                  • <strong>{lesson.title}</strong>: 2 nhận biết + 2 thông hiểu + 2 vận dụng, kèm câu Đúng/Sai.
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-2xl border border-sea/25 bg-gradient-to-br from-sea/[0.04] via-panel to-leaf/[0.04] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sea text-white text-base shadow-sm">
                  🎲
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink">
                    Cấu trúc 2 phần: TNKQ & Trắc nghiệm Đúng/Sai
                  </h3>
                  <p className="font-mono text-[11px] text-ink-soft">
                    Phần I: 12 câu TNKQ (7,0đ) · Phần II: 3 câu Đúng/Sai (3,0đ)
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-leaf/15 px-3 py-1 font-mono text-xs font-bold text-leaf-deep">
                🛡️ Chống chuyển tab
              </span>
            </div>

            <p className="mt-3 text-xs text-ink-soft leading-relaxed">
              • <strong>Phần I (12 câu TNKQ — 7,0 điểm, 7/12 ≈ 0,58đ/câu):</strong> mỗi bài 2 nhận biết, 2 thông hiểu và 2 vận dụng; thứ tự câu và đáp án A, B, C, D được đảo ngẫu nhiên.<br />
              • <strong>Phần II (3 câu Đúng/Sai — 3,0 điểm, tối đa 1,0đ/câu):</strong> gồm cả Bài 12 và Bài 13 (2 câu từ 1 bài + 1 câu từ bài còn lại). Mỗi câu gồm 4 ý a, b, c, d: đúng 1 ý = 0,1đ; 2 ý = 0,25đ; 3 ý = 0,5đ; 4 ý = 1,0đ.
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-berry/30 bg-berry/5 p-4 text-sm text-ink">
            <strong>Quy định chuyển tab:</strong> Khi đang làm bài, nếu chuyển sang tab khác hoặc thu nhỏ trình duyệt, hệ thống sẽ đổi sang đề mới hoàn toàn (không lặp câu cũ) và xóa toàn bộ câu trả lời đã chọn. Thời gian vẫn tính trong {TX3_MINUTES} phút ban đầu, không được cộng thêm.
          </div>

          <div className="mt-6 rounded-2xl border-2 border-sea/20 bg-sea/[0.03] p-5">
            <h3 className="font-display text-sm font-bold text-ink">
              Thông tin học sinh làm bài thi:
            </h3>
            <p className="mt-0.5 text-xs text-ink-soft">
              Họ tên và lớp sẽ được tự động ghi nhận vào bảng điểm Google Sheets của giáo viên.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
              <label className="block">
                <span className="font-mono text-xs font-semibold text-ink-soft">
                  Họ và tên học sinh *
                </span>
                <input
                  value={hoTen}
                  onChange={(e) => setHoTen(e.target.value)}
                  placeholder="Ví dụ: Hoàng Minh Châu"
                  className="mt-1 w-full rounded-xl border border-ink/15 bg-panel px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-ink-soft/80 focus:border-sea focus:outline-none focus:ring-2 focus:ring-sea/20"
                />
              </label>
              <label className="block sm:w-36">
                <span className="font-mono text-xs font-semibold text-ink-soft">
                  Lớp học *
                </span>
                <input
                  value={lop}
                  onChange={(e) => setLop(e.target.value)}
                  placeholder="Ví dụ: 12A1"
                  className="mt-1 w-full rounded-xl border border-ink/15 bg-panel px-3.5 py-2.5 text-sm font-medium uppercase text-ink placeholder:text-ink-soft/80 focus:border-sea focus:outline-none focus:ring-2 focus:ring-sea/20"
                />
              </label>
            </div>

            {!thongTinHopLe && (hoTen !== "" || lop !== "") && (
              <p className="mt-2 font-mono text-xs text-berry">
                ⚠️ Vui lòng ghi đầy đủ họ và tên (có dấu cách) và tên lớp (ví dụ: 12A1, 12A2)
              </p>
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-sea/20 bg-sea/5 p-4" role="status" aria-live="polite">
            <p className="font-semibold text-sea-deep">Lịch mở bài: {TX3_OPENING_LABEL}</p>
            <p className="mt-2 text-sm text-ink-soft">
              {accessError || access?.message || "Đang kiểm tra giờ mở bài từ máy chủ…"}
            </p>
            <p className="mt-2 text-xs text-ink-soft">
              Thời gian làm bài tối đa {TX3_MINUTES} phút tính từ lúc bấm bắt đầu.
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={batDauLamBai}
              disabled={!thongTinHopLe || !access?.open || starting}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sea to-coral py-4 font-display text-base font-bold text-white shadow-lg transition hover:opacity-95 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40 sm:text-lg"
            >
              {starting ? "Đang kiểm tra giờ mở bài…" : "Bắt đầu làm bài kiểm tra 🚀"}
            </button>
            {!thongTinHopLe && (
              <p className="mt-2 text-center font-mono text-xs text-ink-soft/90">
                Nhập đầy đủ Họ tên và Lớp để kích hoạt nút bắt đầu
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // GIAI ĐOẠN 2: ĐANG LÀM BÀI THI
  // =========================================================================
  if (giaiDoan === "dang-lam" && de) {
    const isMc = cauHienTai < de.mc.length;
    const mcQuestion = isMc ? de.mc[cauHienTai] : null;
    const tfIdx = isMc ? -1 : cauHienTai - de.mc.length;
    const tfQuestion = !isMc ? de.tf[tfIdx] : null;
    const sapHetGio = giayConLai <= 120;

    return (
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="sticky top-3 z-30 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-panel/95 px-4 py-3 shadow-card backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold text-ink sm:text-base">
              📝 TX3 · Bài 12–13
            </span>
            <span className="hidden rounded-full bg-cream px-2.5 py-0.5 font-mono text-xs font-semibold text-ink-soft sm:inline-block">
              {hoTen} · {lop}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-ink-soft">
              Đã làm:{" "}
              <strong className="text-ink">
                {TX3_COUNT - soCauChuaLam}/{TX3_COUNT}
              </strong>
            </span>

            <div
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold ${
                sapHetGio
                  ? "animate-pulse bg-berry/15 text-berry"
                  : "bg-sea/10 text-sea-deep"
              }`}
            >
              ⏱️ {dinhDangGio(giayConLai)}
            </div>

            <button
              onClick={() => setHoiXacNhanNop(true)}
              className="rounded-xl bg-gradient-to-r from-sea to-coral px-4 py-1.5 font-display text-xs font-bold text-white shadow transition hover:opacity-90 sm:text-sm"
            >
              Nộp bài
            </button>
          </div>
        </div>

        {soLanDoiDe > 0 && (
          <div
            role="status"
            className="mb-4 rounded-2xl border border-berry/30 bg-berry/5 px-4 py-3 text-sm text-ink"
          >
            Bạn vừa chuyển tab hoặc thu nhỏ trình duyệt ({soLanDoiDe} lần). Hệ thống đã đổi sang đề mới và xóa lựa chọn trước đó. Đồng hồ vẫn tiếp tục đếm ngược từ thời gian còn lại.
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-[1fr_240px]">
          <div ref={cauHoiRef}>
            {isMc && mcQuestion && (
              <div className="rounded-3xl border border-ink/10 bg-panel p-6 shadow-card sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/5 pb-3">
                  <span className="font-mono text-xs font-bold text-sea">
                    PHẦN I · TNKQ · CÂU {cauHienTai + 1}/{de.mc.length}
                  </span>
                  <span className="rounded-full bg-cream px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-soft">
                    {mcQuestion.lessonTitle}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-lg font-semibold leading-relaxed text-ink sm:text-xl">
                  {mcQuestion.q}
                </h2>

                {mcQuestion.code && (
                  <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{mcQuestion.code}</code>
                  </pre>
                )}

                <div className="mt-6 space-y-3">
                  {mcQuestion.shuffledOptions.map((opt, idx) => {
                    const selected = dapAnMc[cauHienTai] === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => chonDapAnMc(idx)}
                        className={`flex w-full items-start gap-3.5 rounded-2xl border-2 p-4 text-left transition ${
                          selected
                            ? "border-sea bg-sea/[0.06] shadow-sm"
                            : "border-ink/10 bg-panel hover:border-sea/40 hover:bg-cream/50"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition ${
                            selected
                              ? "bg-sea text-white"
                              : "bg-cream text-ink-soft"
                          }`}
                        >
                          {OPTION_LABELS[idx]}
                        </span>
                        <span className="pt-0.5 text-sm font-medium leading-relaxed text-ink sm:text-base">
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {!isMc && tfQuestion && (
              <div className="rounded-3xl border border-ink/10 bg-panel p-6 shadow-card sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/5 pb-3">
                  <span className="font-mono text-xs font-bold text-coral">
                    PHẦN II · ĐÚNG / SAI · CÂU {tfIdx + 1}/{de.tf.length}
                  </span>
                  <span className="rounded-full bg-cream px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-soft">
                    {tfQuestion.lessonTitle}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                  {tfQuestion.context}
                </p>

                {tfQuestion.code && (
                  <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{tfQuestion.code}</code>
                  </pre>
                )}

                <div className="mt-6 space-y-3">
                  {tfQuestion.statements.map((stmt, sIdx) => {
                    const current = dapAnTf[tfIdx]?.[sIdx] ?? null;
                    return (
                      <div
                        key={sIdx}
                        className="rounded-2xl border border-ink/10 bg-cream/40 p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <p className="text-sm font-medium leading-relaxed text-ink">
                            <span className="mr-1.5 font-mono font-bold text-sea-deep">
                              {STMT_LABELS[sIdx]})
                            </span>
                            {stmt.text}
                          </p>
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => chonDapAnTf(tfIdx, sIdx, true)}
                              className={`rounded-xl border-2 px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                                current === true
                                  ? "border-leaf-deep bg-leaf-deep text-white shadow-sm"
                                  : "border-ink/15 bg-panel text-ink-soft hover:border-leaf-deep/50"
                              }`}
                            >
                              Đúng
                            </button>
                            <button
                              type="button"
                              onClick={() => chonDapAnTf(tfIdx, sIdx, false)}
                              className={`rounded-xl border-2 px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                                current === false
                                  ? "border-berry bg-berry text-white shadow-sm"
                                  : "border-ink/15 bg-panel text-ink-soft hover:border-berry/50"
                              }`}
                            >
                              Sai
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => {
                  playClick();
                  setCauHienTai((c) => Math.max(0, c - 1));
                }}
                disabled={cauHienTai === 0}
                className="rounded-xl border border-ink/10 bg-panel px-4 py-2.5 font-mono text-xs font-semibold text-ink shadow-sm transition hover:bg-cream disabled:opacity-40"
              >
                ← Câu trước
              </button>

              {cauHienTai < TX3_COUNT - 1 ? (
                <button
                  onClick={() => {
                    playClick();
                    setCauHienTai((c) => Math.min(TX3_COUNT - 1, c + 1));
                  }}
                  className="rounded-xl bg-sea px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition hover:bg-sea-deep"
                >
                  Câu tiếp →
                </button>
              ) : (
                <button
                  onClick={() => setHoiXacNhanNop(true)}
                  className="rounded-xl bg-gradient-to-r from-sea to-coral px-5 py-2.5 font-mono text-xs font-bold text-white shadow transition hover:opacity-90"
                >
                  Hoàn thành & Nộp bài ✓
                </button>
              )}
            </div>
          </div>

          {/* Bảng điều hướng câu hỏi */}
          <div className="h-fit rounded-3xl border border-ink/10 bg-panel p-5 shadow-card md:sticky md:top-24">
            <h3 className="font-display text-sm font-bold text-ink">
              Phần I · TNKQ (1–{de.mc.length})
            </h3>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {de.mc.map((q, idx) => {
                const isDone = dapAnMc[idx] !== null;
                const isCurrent = cauHienTai === idx;
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      playClick();
                      setCauHienTai(idx);
                    }}
                    className={`flex h-9 items-center justify-center rounded-xl font-mono text-xs font-bold transition ${
                      isCurrent
                        ? "border-2 border-sea bg-sea text-white shadow-sm"
                        : isDone
                        ? "border border-leaf/40 bg-leaf/15 text-leaf-deep"
                        : "border border-ink/10 bg-cream text-ink-soft hover:border-sea/40"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <h3 className="mt-5 font-display text-sm font-bold text-ink">
              Phần II · Đúng/Sai ({de.mc.length + 1}–{TX3_COUNT})
            </h3>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {de.tf.map((q, tfIdx) => {
                const globalIdx = de.mc.length + tfIdx;
                const row = dapAnTf[tfIdx] ?? [];
                const answeredCount = row.filter((v) => v !== null).length;
                const isDone = answeredCount === 4;
                const isPartial = answeredCount > 0 && answeredCount < 4;
                const isCurrent = cauHienTai === globalIdx;
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      playClick();
                      setCauHienTai(globalIdx);
                    }}
                    className={`flex h-9 items-center justify-center rounded-xl font-mono text-xs font-bold transition ${
                      isCurrent
                        ? "border-2 border-coral bg-coral text-white shadow-sm"
                        : isDone
                        ? "border border-leaf/40 bg-leaf/15 text-leaf-deep"
                        : isPartial
                        ? "border border-amber-400 bg-amber-500/10 text-amber-300"
                        : "border border-ink/10 bg-cream text-ink-soft hover:border-coral/40"
                    }`}
                  >
                    {globalIdx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-1.5 border-t border-ink/5 pt-4 text-[11px] font-mono text-ink-soft">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-sea inline-block"></span> Đang chọn
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-leaf/25 border border-leaf/40 inline-block"></span> Đã làm đủ
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-amber-500/20 border border-amber-400 inline-block"></span> Đang dở (Đ/S)
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-cream border border-ink/10 inline-block"></span> Chưa làm
              </div>
            </div>
          </div>
        </div>

        {hoiXacNhanNop && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md animate-pop-in rounded-3xl bg-panel p-6 shadow-xl">
              <h3 className="font-display text-lg font-bold text-ink">
                Xác nhận nộp bài kiểm tra?
              </h3>
              <p className="mt-2 text-sm text-ink-soft">
                {soCauChuaLam > 0
                  ? `Em vẫn còn ${soCauChuaLam} câu chưa hoàn thành hết. Em có chắc muốn nộp bài ngay bây giờ không?`
                  : `Em đã hoàn thành tất cả ${TX3_COUNT} câu (${TX3_MC_COUNT} TNKQ + ${TX3_TF_COUNT} Đúng/Sai). Hãy bấm Nộp bài để chấm điểm và gửi lên bảng tính.`}
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setHoiXacNhanNop(false)}
                  className="rounded-xl border border-ink/10 px-4 py-2 font-mono text-xs font-semibold text-ink-soft hover:bg-cream"
                >
                  Quay lại làm tiếp
                </button>
                <button
                  onClick={() => nopBai(false)}
                  className="rounded-xl bg-gradient-to-r from-sea to-coral px-5 py-2 font-display text-xs font-bold text-white shadow"
                >
                  Nộp bài ngay
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // GIAI ĐOẠN 3: KẾT QUẢ VÀ XEM LẠI ĐÁP ÁN CHI TIẾT
  // =========================================================================
  if (!de) return null;
  const datDiemTot = ketQua.diem >= 8.0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Confetti trigger={datDiemTot} />

      <div className="overflow-hidden rounded-3xl border border-ink/10 bg-panel p-6 text-center shadow-card sm:p-8">
        <span className="inline-block rounded-full bg-leaf/15 px-3 py-1 font-mono text-xs font-bold text-leaf-deep">
          HOÀN THÀNH KIỂM TRA THƯỜNG XUYÊN 3
        </span>

        <div className="mt-4 flex flex-col items-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-sea/20 bg-gradient-to-br from-sea/10 to-coral/10">
            <div>
              <p className="font-display text-3xl font-extrabold text-ink">
                {lamTronDiem(ketQua.diem)}
              </p>
              <p className="font-mono text-[10px] font-bold uppercase text-ink-soft">
                Thang 10
              </p>
            </div>
          </div>

          <h2 className="mt-4 font-display text-xl font-bold text-ink sm:text-2xl">
            {hoTen} · Lớp {lop}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            TNKQ: <strong>{ketQua.mcCorrect}/{de.mc.length}</strong> ({lamTronDiem(ketQua.mcScore)}/7,00đ) · Đúng/Sai:{" "}
            <strong>{ketQua.tfCorrectStatements}/{de.tf.length * 4} ý</strong> ({lamTronDiem(ketQua.tfScore)}/3,00đ) · Thời gian:{" "}
            <strong>{thoiGianHoanThanh}</strong>
          </p>
        </div>

        <div className="mt-6 text-left">
          <NopBai
            baiId={TX3_ID}
            tenBai={TX3_TITLE}
            dang="Thường xuyên"
            diem={ketQua.diem}
            soCauDung={ketQua.soCauDung}
            tongSoCau={TX3_COUNT}
            diemChu={`${lamTronDiem(ketQua.diem)}/10`}
            autoSubmit={true}
          />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3 border-t border-ink/5 pt-6">
          <Link
            href="/"
            className="rounded-xl border border-ink/15 bg-panel px-5 py-2.5 font-display text-sm font-semibold text-ink shadow-sm transition hover:bg-cream"
          >
            ← Về trang chủ
          </Link>
        </div>
      </div>

      {/* ĐÁP ÁN CHI TIẾT PHẦN I: TNKQ */}
      <div className="mt-8 space-y-4">
        <h3 className="font-display text-lg font-bold text-ink">
          📋 Phần I · Chi tiết {de.mc.length} câu Trắc nghiệm khách quan
        </h3>

        {de.mc.map((q, idx) => {
          const chosenIdx = dapAnMc[idx];
          const isRight = chosenIdx === q.correctIndex;

          return (
            <div
              key={q.id}
              className={`rounded-3xl border bg-panel p-5 shadow-sm sm:p-6 ${
                isRight ? "border-leaf/40" : "border-berry/30"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/5 pb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold ${
                      isRight
                        ? "bg-leaf/15 text-leaf-deep"
                        : "bg-berry/15 text-berry"
                    }`}
                  >
                    Câu {idx + 1} · {isRight ? "Đúng (+0,58đ)" : "Sai (0đ)"}
                  </span>
                  <span className="font-mono text-[11px] text-ink-soft">
                    {q.lessonTitle}
                  </span>
                </div>
              </div>

              <p className="mt-3 font-display text-base font-semibold text-ink">
                {q.q}
              </p>

              {q.code && (
                <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100">
                  <code>{q.code}</code>
                </pre>
              )}

              <div className="mt-3 space-y-2">
                {q.shuffledOptions.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === q.correctIndex;
                  const isUserOpt = optIdx === chosenIdx;

                  let style = "border-ink/10 bg-cream/30 text-ink-soft";
                  if (isCorrectOpt) {
                    style =
                      "border-leaf-deep bg-leaf/10 text-leaf-deep font-semibold";
                  } else if (isUserOpt && !isCorrectOpt) {
                    style =
                      "border-berry bg-berry/10 text-berry font-semibold line-through";
                  }

                  return (
                    <div
                      key={optIdx}
                      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm ${style}`}
                    >
                      <span className="font-mono font-bold">
                        {OPTION_LABELS[optIdx]}.
                      </span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              {q.explain && (
                <div className="mt-3 rounded-xl bg-sea/[0.05] p-3 text-xs leading-relaxed text-ink-soft">
                  <strong className="text-sea-deep">💡 Giải thích:</strong>{" "}
                  {q.explain}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ĐÁP ÁN CHI TIẾT PHẦN II: TNĐS */}
      <div className="mt-10 space-y-4">
        <h3 className="font-display text-lg font-bold text-ink">
          📋 Phần II · Chi tiết {de.tf.length} câu Trắc nghiệm Đúng / Sai
        </h3>

        {de.tf.map((q, tfIdx) => {
          const chosenArr = dapAnTf[tfIdx] ?? [null, null, null, null];
          const score = ketQua.tfScores[tfIdx] ?? 0;

          return (
            <div
              key={q.id}
              className="rounded-3xl border border-ink/10 bg-panel p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/5 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-coral/15 px-2 py-0.5 font-mono text-xs font-bold text-coral">
                    Câu {tfIdx + 1} (Đ/S) · +{lamTronDiem(score)}đ
                  </span>
                  <span className="font-mono text-[11px] text-ink-soft">
                    {q.lessonTitle}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink">
                {q.context}
              </p>

              {q.code && (
                <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100">
                  <code>{q.code}</code>
                </pre>
              )}

              <div className="mt-4 space-y-2.5">
                {q.statements.map((stmt, sIdx) => {
                  const chosen = chosenArr[sIdx];
                  const isCorrect = chosen !== null && chosen === stmt.answer;
                  return (
                    <div
                      key={sIdx}
                      className={`rounded-2xl border p-3.5 text-sm ${
                        isCorrect
                          ? "border-leaf/40 bg-leaf/[0.05]"
                          : "border-berry/30 bg-berry/[0.04]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-ink">
                          <span className="mr-1 font-mono font-bold">
                            {STMT_LABELS[sIdx]})
                          </span>
                          {stmt.text}
                        </p>
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="text-ink-soft">
                            Chọn:{" "}
                            <strong>
                              {chosen === null ? "—" : chosen ? "Đúng" : "Sai"}
                            </strong>
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 font-bold ${
                              isCorrect
                                ? "bg-leaf/20 text-leaf-deep"
                                : "bg-berry/15 text-berry"
                            }`}
                          >
                            Đáp án: {stmt.answer ? "Đúng" : "Sai"}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                        <strong className="text-sea-deep">💡</strong>{" "}
                        {stmt.explain}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
