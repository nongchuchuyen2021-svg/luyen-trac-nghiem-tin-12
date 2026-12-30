"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Question, TFQuestion } from "@/lib/types";
import { saveAttempt, getLessonProgress } from "@/lib/progress";
import { scrollIntoViewIfNeeded } from "@/components/QuizClient";
import NopBai from "@/components/NopBai";
import {
  BO_DE_TOT_NGHIEP,
  MA_TRAN,
  TOM_TAT_MA_TRAN,
  taoDeTheoMa,
  taoDeThiThu,
  thongKeNganHangThiThu,
  diemMotCauD2,
  THOI_GIAN_GIAY,
  DIEM_MOI_CAU_D1,
  DIEM_TOI_DA_D1,
  DIEM_TOI_DA_D2,
  DIEM_TOI_DA,
  type DeThiThu,
  type MaTranId,
  type NhanCauD2,
} from "@/lib/thithu";

const KHOA_TIEN_DO = "thi-thu-764";
const OPTION_LABELS = ["A", "B", "C", "D"];
const Y_LABELS = ["a", "b", "c", "d"];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type CauD1DaTron = Question & { shuffledOptions: string[]; correctIndex: number };
type BoDeDangLam = {
  id: string;
  maDe: string;
  tenDe: string;
  d1: CauD1DaTron[];
  d2: TFQuestion[];
  matran: MaTranId;
  nhanD2: NhanCauD2[];
};

function tronDe(de: DeThiThu): BoDeDangLam {
  const d1 = de.d1.map((q) => {
    const order = shuffle([0, 1, 2, 3]);
    return {
      ...q,
      shuffledOptions: order.map((i) => q.options[i]),
      correctIndex: order.indexOf(q.answer),
    };
  });
  return { id: de.id, maDe: de.maDe, tenDe: de.tenDe, d1, d2: de.d2, matran: de.matran, nhanD2: de.nhanD2 };
}

// Số thập phân kiểu Việt Nam dùng dấu phẩy, không dùng dấu chấm.
function vn(n: number, chuSo = 1): string {
  return n.toFixed(chuSo).replace(".", ",");
}

function dinhDangGio(giay: number): string {
  const m = Math.floor(giay / 60);
  const s = giay % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function ThiThuClient() {
  const [giaiDoan, setGiaiDoan] = useState<"gioi-thieu" | "dang-lam" | "da-nop">("gioi-thieu");
  const [de, setDe] = useState<BoDeDangLam | null>(null);
  const [dapAnD1, setDapAnD1] = useState<(number | null)[]>([]);
  const [dapAnD2, setDapAnD2] = useState<(boolean | null)[][]>([]);
  const [cauHienTai, setCauHienTai] = useState(0);
  const [giayConLai, setGiayConLai] = useState(THOI_GIAN_GIAY);
  const [hoiXacNhanNop, setHoiXacNhanNop] = useState(false);
  const [kyLuc, setKyLuc] = useState<number | null>(null);
  const [tienDoDe, setTienDoDe] = useState<Record<string, { best: number; attempts: number }>>({});
  const cauHoiRef = useRef<HTMLDivElement>(null);

  const thongKeNganHang = useMemo(() => thongKeNganHangThiThu(), []);

  function taiLaiTienDo() {
    setKyLuc(getLessonProgress(KHOA_TIEN_DO)?.best ?? null);
    const map: Record<string, { best: number; attempts: number }> = {};
    for (const item of BO_DE_TOT_NGHIEP) {
      const p = getLessonProgress(`${KHOA_TIEN_DO}:${item.id}`);
      if (p) map[item.id] = { best: p.best, attempts: p.attempts };
    }
    setTienDoDe(map);
  }

  useEffect(() => {
    taiLaiTienDo();
  }, []);

  // Đồng hồ đếm ngược — hết giờ thì tự nộp bài, không cần bấm.
  useEffect(() => {
    if (giaiDoan !== "dang-lam") return;
    const id = setInterval(() => {
      setGiayConLai((g) => {
        if (g <= 1) {
          clearInterval(id);
          return 0;
        }
        return g - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [giaiDoan]);

  useEffect(() => {
    if (giaiDoan === "dang-lam" && giayConLai === 0) nopBai();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [giayConLai, giaiDoan]);

  useEffect(() => {
    scrollIntoViewIfNeeded(cauHoiRef.current);
  }, [cauHienTai]);

  function batDau(deId?: string) {
    const bo = tronDe(deId && deId !== "ngau-nhien" ? taoDeTheoMa(deId) : taoDeThiThu());
    setDe(bo);
    setDapAnD1(bo.d1.map(() => null));
    setDapAnD2(bo.d2.map(() => [null, null, null, null]));
    setCauHienTai(0);
    setGiayConLai(THOI_GIAN_GIAY);
    setHoiXacNhanNop(false);
    setGiaiDoan("dang-lam");
    window.scrollTo({ top: 0 });
  }

  const tongSoCau = de ? de.d1.length + de.d2.length : 0;
  const soCauChuaLam = useMemo(() => {
    if (!de) return 0;
    const thieuD1 = dapAnD1.filter((a) => a === null).length;
    const thieuD2 = dapAnD2.filter((y) => y.some((a) => a === null)).length;
    return thieuD1 + thieuD2;
  }, [de, dapAnD1, dapAnD2]);

  function chonD1(cauIndex: number, phuongAn: number) {
    setDapAnD1((prev) => prev.map((a, i) => (i === cauIndex ? phuongAn : a)));
  }

  function chonD2(cauIndex: number, yIndex: number, giaTri: boolean) {
    setDapAnD2((prev) =>
      prev.map((cau, i) => (i === cauIndex ? cau.map((a, j) => (j === yIndex ? giaTri : a)) : cau)),
    );
  }

  function nopBai() {
    if (!de) return;
    const soCauDungD1 = de.d1.filter((q, i) => dapAnD1[i] === q.correctIndex).length;
    const diemD1 = soCauDungD1 * DIEM_MOI_CAU_D1;
    const diemD2 = de.d2.reduce((tong, q, i) => {
      const soYDung = q.statements.filter((st, j) => dapAnD2[i][j] === st.answer).length;
      return tong + diemMotCauD2(soYDung);
    }, 0);
    const diemTong = diemD1 + diemD2;
    const phanTram = Math.round((diemTong / DIEM_TOI_DA) * 100);
    saveAttempt(KHOA_TIEN_DO, phanTram);
    if (de.id && de.id !== "ngau-nhien") {
      saveAttempt(`${KHOA_TIEN_DO}:${de.id}`, phanTram);
    }
    taiLaiTienDo();
    setGiaiDoan("da-nop");
    window.scrollTo({ top: 0 });
  }

  function bamNop() {
    if (soCauChuaLam > 0 && !hoiXacNhanNop) {
      setHoiXacNhanNop(true);
      return;
    }
    nopBai();
  }

  // ───────────────────────── Màn giới thiệu & Chọn đề ─────────────────────────
  if (giaiDoan === "gioi-thieu") {
    const soDeDaLam = Object.keys(tienDoDe).length;
    const badgeMaTran = (matran: MaTranId) =>
      matran === "2026"
        ? "bg-coral/15 text-coral border-coral/25"
        : "bg-sea/15 text-sea-deep border-sea/25";

    return (
      <main className="playground min-h-screen pb-16">
        <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
          <Link
            href="/"
            className="rounded-full border border-ink/10 bg-panel px-3 py-1.5 font-mono text-xs text-ink-soft transition hover:border-sea/40 hover:text-sea-deep"
          >
            ← Trang chủ
          </Link>

          {/* Khối tổng quan ma trận QĐ 764 */}
          <div className="mt-6 rounded-2xl border border-ink/5 bg-panel p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-sea/10 px-3 py-1 font-mono text-xs font-semibold text-sea-deep">
                  🎯 BỘ {BO_DE_TOT_NGHIEP.length} ĐỀ THEO CẤU TRÚC QĐ 764/QĐ-BGDĐT
                </p>
                <h1 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Phòng Thi Thử Tốt Nghiệp THPT — Tin học 12
                </h1>
                <p className="mt-1 font-mono text-xs text-ink-soft/90">
                  Định hướng Tin học ứng dụng (ICT) · 50 phút · Ngân hàng {thongKeNganHang.tongMcq} câu trắc nghiệm & {thongKeNganHang.tongTf} câu Đúng/Sai
                </p>
              </div>
              <div className="rounded-xl border border-leaf/25 bg-leaf/[0.06] px-4 py-2.5 text-right">
                <p className="font-mono text-[11px] text-ink-soft">Tiến độ luyện đề</p>
                <p className="font-display text-lg font-bold text-leaf-deep">
                  {soDeDaLam}/{BO_DE_TOT_NGHIEP.length} đề
                </p>
                {kyLuc !== null && (
                  <p className="font-mono text-[11px] text-ink-soft">🏆 Cao nhất: {vn(kyLuc / 10, 1)}đ</p>
                )}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-sea/20 bg-sea/[0.05] p-4">
                <p className="font-display text-sm font-semibold text-sea-deep">
                  Phần I · {vn(DIEM_TOI_DA_D1)} điểm (24 câu × 0,25đ)
                </p>
                <div className="mt-1 space-y-1.5 font-mono text-xs leading-relaxed text-ink-soft/90">
                  {TOM_TAT_MA_TRAN.map((m) => (
                    <p key={m.id}>
                      <span className="font-semibold text-ink-soft">{m.ten}:</span> {m.d1}
                    </p>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-coral/20 bg-coral/[0.05] p-4">
                <p className="font-display text-sm font-semibold text-coral">
                  Phần II · {vn(DIEM_TOI_DA_D2)} điểm (4 câu Đúng/Sai — 16 ý)
                </p>
                <div className="mt-1 space-y-1.5 font-mono text-xs leading-relaxed text-ink-soft/90">
                  {TOM_TAT_MA_TRAN.map((m) => (
                    <p key={m.id}>
                      <span className="font-semibold text-ink-soft">{m.ten}:</span> {m.d2}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft/80">
              Cấu trúc cố định theo QĐ 764/QĐ-BGDĐT (50 phút, thang điểm, số phiếu tô). Tỉ lệ chủ đề giữa các
              năm có thay đổi nên hệ thống có hai ma trận tham chiếu, xây dựng từ đề thi chính thức năm 2025
              và năm 2026; đề thật mỗi năm có thể khác đôi chút.
            </p>

            {/* Nút trộn đề ngẫu nhiên vô hạn */}
            <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-coral/35 bg-gradient-to-r from-sea/[0.06] to-coral/[0.08] p-4 sm:flex-row">
              <div>
                <p className="font-display text-base font-bold text-ink">
                  🎲 Trộn đề ngẫu nhiên mới (Không giới hạn số đề)
                </p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  Tự động rút 24 câu Phần I + 4 câu Phần II từ toàn bộ ngân hàng câu hỏi, theo ngẫu nhiên Mẫu 2025 hoặc Mẫu 2026.
                </p>
              </div>
              <button
                onClick={() => batDau("ngau-nhien")}
                className="w-full shrink-0 rounded-full bg-gradient-to-r from-sea to-coral px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:opacity-90 sm:w-auto"
              >
                Tạo đề ngẫu nhiên 🚀
              </button>
            </div>
          </div>

          {/* Danh sách 10 Đề cố định có mã đề */}
          <section className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">
                  📚 Bộ 10 Đề Thi Thử Tốt Nghiệp Cố Định (Không trùng Phần II)
                </h2>
                <p className="mt-0.5 text-xs text-ink-soft">
                  Mỗi đề có mã đề riêng, lưu kỉ lục riêng và bấm giờ 50 phút chuẩn phòng thi thật.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              {BO_DE_TOT_NGHIEP.map((item) => {
                const td = tienDoDe[item.id];
                const diemCaoNhat = td ? (td.best / 10) : null;
                return (
                  <div
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-ink/10 bg-panel p-4 shadow-card transition hover:-translate-y-0.5 hover:border-sea/40 hover:shadow-card-hover"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-bold text-ink group-hover:text-sea-deep">
                            {item.ten}
                          </span>
                          <span className="rounded-md bg-ink/[0.06] px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-soft">
                            Mã {item.maDe}
                          </span>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${badgeMaTran(item.matran)}`}
                        >
                          {MA_TRAN[item.matran].nhan}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink-soft">{item.moTa}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-ink/5 pt-3">
                      <div className="font-mono text-xs">
                        {diemCaoNhat !== null ? (
                          <span className="font-semibold text-leaf-deep">
                            ⭐ Cao nhất: {vn(diemCaoNhat, 1)}đ ({td.attempts} lần)
                          </span>
                        ) : (
                          <span className="text-ink-soft/80">⏱️ 50 phút · Chưa làm</span>
                        )}
                      </div>
                      <button
                        onClick={() => batDau(item.id)}
                        className="rounded-full bg-sea px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-sea-deep"
                      >
                        {td ? "Làm lại →" : "Làm đề →"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    );
  }

  // ───────────────────────── Màn kết quả ─────────────────────────
  if (giaiDoan === "da-nop" && de) {
    const soCauDungD1 = de.d1.filter((q, i) => dapAnD1[i] === q.correctIndex).length;
    const diemD1 = soCauDungD1 * DIEM_MOI_CAU_D1;
    const diemD2CacCau = de.d2.map((q, i) => {
      const soYDung = q.statements.filter((st, j) => dapAnD2[i][j] === st.answer).length;
      return { soYDung, diem: diemMotCauD2(soYDung) };
    });
    const diemD2 = diemD2CacCau.reduce((s, x) => s + x.diem, 0);
    const diemTong = diemD1 + diemD2;
    const phanTram = Math.round((diemTong / DIEM_TOI_DA) * 100);
    const emoji = diemTong >= 8 ? "🎉" : diemTong >= 5 ? "💪" : "📖";

    return (
      <main className="playground min-h-screen pb-16">
        <div className="mx-auto max-w-2xl px-5 pt-12 sm:px-8">
          <div className="animate-pop-in rounded-2xl border border-ink/5 bg-panel p-8 text-center shadow-card">
            <p className="text-6xl">{emoji}</p>
            <p className="mt-2 font-mono text-xs font-semibold text-sea-deep">{de.tenDe}</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink">
              {vn(diemTong, 2)} / {vn(DIEM_TOI_DA)} điểm
            </h1>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-sea/5 p-3.5">
                <p className="font-display text-sm font-semibold text-sea-deep">
                  Phần I: {vn(diemD1, 2)}/{vn(DIEM_TOI_DA_D1)}đ
                </p>
                <p className="mt-0.5 text-xs text-ink-soft">Đúng {soCauDungD1}/{de.d1.length} câu</p>
              </div>
              <div className="rounded-xl bg-coral/5 p-3.5">
                <p className="font-display text-sm font-semibold text-coral">
                  Phần II: {vn(diemD2, 2)}/{vn(DIEM_TOI_DA_D2)}đ
                </p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {diemD2CacCau.map((x) => `${x.soYDung}/4 ý`).join(" · ")}
                </p>
              </div>
            </div>
            {kyLuc !== null && (
              <p className="mt-3 font-mono text-sm text-ink-soft">🏆 Kỉ lục: {kyLuc}%</p>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => batDau(de.id)}
                className="rounded-full bg-gradient-to-r from-sea to-coral px-5 py-2.5 text-sm font-medium text-white shadow-card transition hover:opacity-90"
              >
                {de.id === "ngau-nhien" ? "Tạo đề ngẫu nhiên mới" : "Làm lại đề này"}
              </button>
              {(() => {
                const idx = BO_DE_TOT_NGHIEP.findIndex((d) => d.id === de.id);
                const nextDe = idx >= 0 && idx < BO_DE_TOT_NGHIEP.length - 1 ? BO_DE_TOT_NGHIEP[idx + 1] : null;
                return nextDe ? (
                  <button
                    onClick={() => batDau(nextDe.id)}
                    className="rounded-full bg-sea px-5 py-2.5 text-sm font-medium text-white shadow-card transition hover:bg-sea-deep"
                  >
                    Làm {nextDe.ten} →
                  </button>
                ) : null;
              })()}
              <button
                onClick={() => setGiaiDoan("gioi-thieu")}
                className="rounded-full border border-ink/10 bg-panel px-5 py-2.5 text-sm font-medium text-ink-soft transition hover:border-sea/40 hover:text-sea-deep"
              >
                📚 Danh sách 10 đề
              </button>
            </div>
          </div>

          <NopBai
            baiId={de.id === "ngau-nhien" ? "thi-thu" : `thi-thu-${de.id}`}
            tenBai={`Thi thử tốt nghiệp — ${de.tenDe}`}
            dang="Thi thử"
            diem={phanTram}
            soCauDung={soCauDungD1 + diemD2CacCau.reduce((s, x) => s + x.soYDung, 0)}
            tongSoCau={de.d1.length + de.d2.length * 4}
            diemChu={`${vn(diemTong, 2)}/10đ (${phanTram}%)`}
          />

          <section className="mt-8">
            <h2 className="font-display text-lg font-semibold text-ink">
              📋 Xem lại toàn bộ {tongSoCau} câu
            </h2>

            <div className="mt-3 space-y-3">
              <p className="font-mono text-xs font-semibold text-ink-soft">PHẦN I — Trắc nghiệm</p>
              {de.d1.map((q, i) => {
                const dung = dapAnD1[i] === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 shadow-card ${
                      dung ? "border-leaf/20 bg-panel" : "border-berry/20 bg-panel"
                    }`}
                  >
                    <p className="text-sm font-medium text-ink">
                      Câu {i + 1}. {q.q}
                    </p>
                    {q.code && q.code !== "?" && (
                      <pre className="mt-2 overflow-x-auto rounded-lg border border-ink/10 bg-code p-3 font-mono text-xs leading-relaxed text-green-300">
                        {q.code}
                      </pre>
                    )}
                    <p className={`mt-2 text-sm ${dung ? "text-leaf-deep" : "text-berry"}`}>
                      {dung ? "✔ Em chọn đúng" : "✕ Em chưa chọn đúng"} — đáp án:{" "}
                      {q.shuffledOptions[q.correctIndex]}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{q.explain}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 space-y-3">
              <p className="font-mono text-xs font-semibold text-ink-soft">PHẦN II — Đúng/Sai</p>
              {de.d2.map((q, i) => (
                <div key={q.id} className="rounded-xl border border-ink/5 bg-panel p-4 shadow-card">
                  <p className="whitespace-pre-wrap text-sm text-ink">{q.context}</p>
                  <p className="mt-2 text-sm font-medium text-sea-deep">
                    Được {diemD2CacCau[i].diem.toString().replace(".", ",")} điểm (
                    {diemD2CacCau[i].soYDung}/4 ý đúng)
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {q.statements.map((st, j) => {
                      const dung = dapAnD2[i][j] === st.answer;
                      return (
                        <li key={j} className="text-sm">
                          <span className={dung ? "text-leaf-deep" : "text-berry"}>
                            {Y_LABELS[j]}) {dung ? "✔" : "✕"}
                          </span>{" "}
                          <span className="text-ink">{st.text}</span>
                          <span className="block pl-5 text-xs text-ink-soft">
                            Đáp án: {st.answer ? "Đúng" : "Sai"} — {st.explain}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  // ───────────────────────── Màn đang làm bài ─────────────────────────
  if (!de) return null;
  const laD1 = cauHienTai < de.d1.length;
  const chiSoD2 = cauHienTai - de.d1.length;
  const gapNguy = giayConLai <= 300; // còn dưới 5 phút

  return (
    <main className="playground min-h-screen pb-24">
      <div className="sticky top-0 z-20 border-b border-ink/5 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-3 py-2 sm:px-8 sm:py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <p
              className={`shrink-0 font-mono text-base font-bold tabular-nums sm:text-lg ${
                gapNguy ? "animate-wiggle text-berry" : "text-sea-deep"
              }`}
            >
              ⏱️ {dinhDangGio(giayConLai)}
            </p>
            <span className="truncate font-mono text-xs text-ink-soft/90 hidden sm:inline">
              · {de.tenDe}
            </span>
          </div>
          <button
            onClick={bamNop}
            className="shrink-0 rounded-full bg-gradient-to-r from-sea to-coral px-3 py-1 text-xs font-medium text-white shadow-card transition hover:opacity-90 sm:px-4 sm:py-1.5 sm:text-sm"
          >
            Nộp bài
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-3 pt-2.5 sm:px-8 sm:pt-5">
        {/* Bảng điều hướng câu hỏi gọn gàng theo chuẩn Phần I (12 cột x 2 hàng) & Phần II (4 ô) */}
        <div className="rounded-2xl border border-ink/10 bg-panel/90 p-3 shadow-card">
          <div className="flex items-center justify-between gap-2 pb-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-sea-deep">
              Phần I · Trắc nghiệm (24 câu)
            </span>
            <span className="font-mono text-[11px] text-ink-soft/90">
              {soCauChuaLam > 0 ? `Còn ${soCauChuaLam} câu chưa làm` : "✔ Đã làm đủ 28 câu"}
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
            {de.d1.map((_, i) => {
              const daLam = dapAnD1[i] !== null;
              const dangXem = cauHienTai === i;
              return (
                <button
                  key={i}
                  onClick={() => setCauHienTai(i)}
                  className={`flex h-8 items-center justify-center rounded-lg font-mono text-xs font-semibold transition ${
                    dangXem
                      ? "bg-sea text-white ring-2 ring-sea/30"
                      : daLam
                        ? "bg-leaf/20 text-leaf-deep hover:bg-leaf/30"
                        : "bg-ink/[0.06] text-ink-soft hover:bg-ink/10"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 border-t border-ink/5 pt-2.5">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-coral">
                Phần II · Đúng / Sai (4 câu — đúng số phiếu tô thật)
              </span>
              <span className="font-mono text-[10px] text-ink-soft/90">
                Thi thật: bỏ Câu 3–4 (CS), tô Câu 5–6 (ICT)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {de.d2.map((_, i) => {
                const daLam = dapAnD2[i]?.every((a) => a !== null);
                const idx = de.d1.length + i;
                const dangXem = cauHienTai === idx;
                const nhan = de.nhanD2[i];
                return (
                  <button
                    key={`d2-${i}`}
                    onClick={() => setCauHienTai(idx)}
                    className={`flex h-9 items-center justify-center rounded-lg font-mono text-xs font-semibold transition ${
                      dangXem
                        ? "bg-coral text-white ring-2 ring-coral/30"
                        : daLam
                          ? "bg-leaf/20 text-leaf-deep hover:bg-leaf/30"
                          : "bg-ink/[0.06] text-ink-soft hover:bg-ink/10"
                    }`}
                  >
                    {nhan ? `${nhan.ngan} (${nhan.nhom === "Phần chung" ? "Chung" : "ICT"})` : `ĐS ${i + 1}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Câu hỏi hiện tại */}
        <div ref={cauHoiRef} key={cauHienTai} className="mt-4 animate-pop-in sm:mt-5">
          {laD1 ? (
            <>
              <div className="rounded-2xl border border-ink/5 bg-panel p-3.5 shadow-card sm:p-6">
                <p className="font-mono text-[11px] text-ink-soft/80 sm:text-xs">
                  Phần I · Câu {cauHienTai + 1}/{de.d1.length}
                </p>
                <p className="mt-1 text-xs font-medium leading-snug text-ink sm:mt-1.5 sm:text-base sm:leading-relaxed">
                  {de.d1[cauHienTai].q}
                </p>
                {de.d1[cauHienTai].code && de.d1[cauHienTai].code !== "?" && (
                  <pre className="mt-2.5 overflow-x-auto rounded-lg border border-ink/10 bg-code p-2.5 font-mono text-xs leading-snug text-green-300 sm:mt-3 sm:p-3.5 sm:text-sm sm:leading-relaxed">
                    {de.d1[cauHienTai].code}
                  </pre>
                )}
              </div>
              <div className="mt-2.5 space-y-1.5 sm:mt-4 sm:space-y-2.5">
                {de.d1[cauHienTai].shuffledOptions.map((option, i) => {
                  const daChon = dapAnD1[cauHienTai] === i;
                  return (
                    <button
                      key={i}
                      onClick={() => chonD1(cauHienTai, i)}
                      className={`flex w-full items-start gap-2.5 rounded-xl border-2 px-3 py-2 text-left transition sm:gap-3 sm:px-4 sm:py-3 ${
                        daChon
                          ? "border-sea bg-sea/10"
                          : "border-ink/10 bg-panel hover:border-sea/50 hover:bg-sea/5"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold sm:h-6 sm:w-6 sm:text-xs ${
                          daChon ? "bg-sea text-white" : "bg-ink/5 text-ink-soft"
                        }`}
                      >
                        {OPTION_LABELS[i]}
                      </span>
                      <span className="whitespace-pre-wrap font-mono text-xs leading-snug text-ink sm:text-[13px] sm:leading-relaxed md:text-sm">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-ink/5 bg-panel p-3.5 shadow-card sm:p-6">
                <p className="font-mono text-[11px] font-semibold text-coral sm:text-xs">
                  Phần II · {de.nhanD2[chiSoD2]?.ten ?? `Câu Đúng/Sai ${chiSoD2 + 1}/${de.d2.length}`}
                </p>
                <p className="mt-1 whitespace-pre-wrap text-xs leading-snug text-ink sm:mt-1.5 sm:text-[15px] sm:leading-relaxed">
                  {de.d2[chiSoD2].context}
                </p>
                {de.d2[chiSoD2].code && (
                  <pre className="mt-2.5 overflow-x-auto rounded-lg border border-ink/10 bg-code p-2.5 font-mono text-xs leading-snug text-green-300 sm:mt-3 sm:p-3.5 sm:text-sm sm:leading-relaxed">
                    {de.d2[chiSoD2].code}
                  </pre>
                )}
              </div>
              <div className="mt-2.5 space-y-2 sm:mt-4 sm:space-y-3">
                {de.d2[chiSoD2].statements.map((st, j) => {
                  const chosen = dapAnD2[chiSoD2]?.[j] ?? null;
                  return (
                    <div key={j} className="rounded-xl border-2 border-ink/10 bg-panel p-2.5 sm:p-4">
                      <div className="flex items-start gap-2 sm:gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/5 font-mono text-[11px] font-semibold text-ink-soft sm:h-6 sm:w-6 sm:text-xs">
                          {Y_LABELS[j]}
                        </span>
                        <p className="min-w-0 flex-1 text-xs leading-snug text-ink sm:text-sm sm:leading-relaxed">{st.text}</p>
                      </div>
                      <div className="mt-2 flex items-center gap-2 pl-7 sm:mt-2.5 sm:pl-9">
                        <button
                          onClick={() => chonD2(chiSoD2, j, true)}
                          className={`rounded-full border-2 px-3 py-1 text-xs font-semibold transition sm:px-4 ${
                            chosen === true
                              ? "border-sea bg-sea text-white"
                              : "border-ink/15 bg-panel text-ink-soft hover:border-sea/50"
                          }`}
                        >
                          Đúng
                        </button>
                        <button
                          onClick={() => chonD2(chiSoD2, j, false)}
                          className={`rounded-full border-2 px-3 py-1 text-xs font-semibold transition sm:px-4 ${
                            chosen === false
                              ? "border-coral bg-coral text-white"
                              : "border-ink/15 bg-panel text-ink-soft hover:border-coral/50"
                          }`}
                        >
                          Sai
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

          <div className="mt-4 flex items-center justify-between gap-2 sm:mt-5 sm:gap-3">
            <button
              onClick={() => setCauHienTai((c) => Math.max(0, c - 1))}
              disabled={cauHienTai === 0}
              className="rounded-full border border-ink/10 bg-panel px-3 py-1.5 text-xs font-medium text-ink-soft transition hover:border-sea/40 disabled:opacity-30 sm:px-4 sm:py-2 sm:text-sm"
            >
              ← Câu trước
            </button>
            <button
              onClick={() => setCauHienTai((c) => Math.min(tongSoCau - 1, c + 1))}
              disabled={cauHienTai === tongSoCau - 1}
              className="rounded-full border border-ink/10 bg-panel px-3 py-1.5 text-xs font-medium text-ink-soft transition hover:border-sea/40 disabled:opacity-30 sm:px-4 sm:py-2 sm:text-sm"
            >
              Câu sau →
            </button>
          </div>
      </div>

      {/* Hộp xác nhận khi nộp mà còn thiếu câu */}
      {hoiXacNhanNop && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/70 p-5 sm:items-center">
          <div className="w-full max-w-sm animate-pop-in rounded-2xl bg-panel p-5 text-center shadow-card-hover">
            <p className="text-3xl">🤔</p>
            <p className="mt-2 font-display text-base font-semibold text-ink">
              Còn {soCauChuaLam} câu chưa làm
            </p>
            <p className="mt-1 text-sm text-ink-soft">Em chắc chắn muốn nộp bài luôn chứ?</p>
            <div className="mt-4 flex gap-2.5">
              <button
                onClick={() => setHoiXacNhanNop(false)}
                className="flex-1 rounded-full border border-ink/10 bg-panel px-4 py-2.5 text-sm font-medium text-ink-soft"
              >
                Làm tiếp
              </button>
              <button
                onClick={nopBai}
                className="flex-1 rounded-full bg-gradient-to-r from-sea to-coral px-4 py-2.5 text-sm font-medium text-white"
              >
                Nộp luôn
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
