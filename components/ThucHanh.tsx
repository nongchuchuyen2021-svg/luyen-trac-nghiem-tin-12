"use client";

// Phòng thực hành: học sinh gõ mã, chạy và được chấm ngay trên trình duyệt.
// Bài tập nằm ở data/thuc-hanh.ts; thêm bài thì sửa tệp đó.
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Ma from "@/components/Ma";
import { BAI_TAP, CAU_HINH } from "@/data/thuc-hanh";
import KhungChay, { type KetQuaCham } from "@/components/KhungChay";

const KEY = "thuc-hanh:v1";
type Luu = { ma: Record<string, string>; xong: Record<string, true>; nhap: Record<string, string> };

function docLuu(): Luu {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return { ma: d.ma ?? {}, xong: d.xong ?? {}, nhap: d.nhap ?? {} };
  } catch {
    return { ma: {}, xong: {}, nhap: {} };
  }
}

export default function ThucHanh() {
  const [luu, setLuu] = useState<Luu>({ ma: {}, xong: {}, nhap: {} });
  const [sanSang, setSanSang] = useState(false);
  const [id, setId] = useState(BAI_TAP[0].id);
  const [soLanSai, setSoLanSai] = useState(0);
  const [moGoiY, setMoGoiY] = useState(false);
  const [moGiai, setMoGiai] = useState(false);
  const [cham, setCham] = useState<KetQuaCham | null>(null);
  const o = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setLuu(docLuu());
    const bai = new URLSearchParams(window.location.search).get("bai");
    const dau = BAI_TAP.find((b) => b.bai === bai);
    if (dau) setId(dau.id);
    setSanSang(true);
  }, []);

  useEffect(() => {
    if (!sanSang) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(luu));
    } catch {
      /* không lưu được thì vẫn làm bài bình thường */
    }
  }, [luu, sanSang]);

  const viTri = BAI_TAP.findIndex((b) => b.id === id);
  const b = BAI_TAP[viTri];
  const ma = luu.ma[id] ?? b.mau;
  const nhap = luu.nhap[id] ?? b.nhap ?? "";
  const nhom = useMemo(() => {
    const m = new Map<string, typeof BAI_TAP>();
    BAI_TAP.forEach((x) => m.set(x.nhom, [...(m.get(x.nhom) ?? []), x]));
    return Array.from(m);
  }, []);
  const soXong = BAI_TAP.filter((x) => luu.xong[x.id]).length;

  function chon(moi: string) {
    setId(moi);
    setSoLanSai(0);
    setMoGoiY(false);
    setMoGiai(false);
    setCham(null);
  }
  const suaMa = (v: string) => setLuu((l) => ({ ...l, ma: { ...l.ma, [id]: v } }));

  function nhanCham(kq: KetQuaCham) {
    setCham(kq);
    if (kq.dat) setLuu((l) => ({ ...l, xong: { ...l.xong, [id]: true } }));
    else setSoLanSai((n) => n + 1);
  }

  // Phím Tab thụt đầu dòng thay vì nhảy khỏi ô; nhấn Esc rồi Tab để rời ô.
  const thoat = useRef(false);
  function phim(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Escape") {
      thoat.current = true;
      return;
    }
    if (e.key === "Tab" && !e.shiftKey && !thoat.current) {
      e.preventDefault();
      const t = e.currentTarget;
      const { selectionStart: a, selectionEnd: z } = t;
      const them = CAU_HINH.thut;
      suaMa(ma.slice(0, a) + them + ma.slice(z));
      requestAnimationFrame(() => o.current?.setSelectionRange(a + them.length, a + them.length));
    }
    if (e.key !== "Tab") thoat.current = false;
  }

  const nut = "rounded-full border border-ink/15 bg-panel px-4 py-2 text-sm font-medium text-ink-soft transition hover:border-cyan-400/60 hover:text-ink";

  return (
    <main className="min-h-screen pb-16">
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-8">
        <Link href="/" className="rounded-full border border-ink/10 bg-panel px-3 py-1.5 font-mono text-xs text-ink-soft transition hover:text-ink">
          ← Trang chủ
        </Link>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">{CAU_HINH.tieuDe}</h1>
        <p className="mt-1 text-ink-soft">{CAU_HINH.moTa}</p>
        <p className="mt-2 font-mono text-sm text-ink-soft">
          Đã làm đúng {soXong}/{BAI_TAP.length} bài. Bài làm được lưu trên máy của em.
        </p>

        <label className="mt-5 block">
          <span className="text-sm font-semibold text-ink">Chọn bài tập</span>
          <select
            value={id}
            onChange={(e) => chon(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-ink/20 bg-panel px-3 py-3 text-base text-ink outline-none focus:border-cyan-400"
          >
            {nhom.map(([ten, ds]) => (
              <optgroup key={ten} label={ten}>
                {ds.map((x) => (
                  <option key={x.id} value={x.id}>
                    {luu.xong[x.id] ? "✓ " : ""}
                    {x.ten}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>

        <section className="mt-5 rounded-2xl border border-ink/10 bg-panel p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold text-ink">{b.ten}</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-soft">
            <Ma text={b.de} />
          </p>
        </section>

        <label htmlFor="o-ma" className="mt-5 block text-sm font-semibold text-ink">
          Mã của em
        </label>
        <textarea
          id="o-ma"
          ref={o}
          value={ma}
          onChange={(e) => suaMa(e.target.value)}
          onKeyDown={phim}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          rows={Math.min(22, Math.max(9, ma.split("\n").length + 2))}
          className="mt-1.5 w-full resize-y rounded-xl border border-ink/20 bg-code p-4 font-mono text-base leading-relaxed text-green-300 outline-none focus:border-cyan-400 sm:text-sm"
          style={{ tabSize: 4 }}
        />

        <KhungChay
          key={id}
          bai={b}
          ma={ma}
          nhap={nhap}
          onNhap={(v) => setLuu((l) => ({ ...l, nhap: { ...l.nhap, [id]: v } }))}
          onCham={nhanCham}
        />

        <div aria-live="polite">
          {cham && (
            <div className={`mt-4 rounded-2xl border-2 p-4 ${cham.dat ? "border-emerald-500/60 bg-emerald-500/10" : "border-rose-500/60 bg-rose-500/10"}`}>
              <p className={`font-display font-semibold ${cham.dat ? "text-emerald-300" : "text-rose-300"}`}>
                {cham.dat ? "✓ Đúng rồi!" : "Chưa đúng"}
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-ink">
                {cham.chiTiet.map((c, i) => (
                  <li key={i} className="whitespace-pre-wrap">{c}</li>
                ))}
              </ul>
              {cham.dat && viTri + 1 < BAI_TAP.length && (
                <button onClick={() => chon(BAI_TAP[viTri + 1].id)} className={`mt-3 ${nut}`}>
                  Bài tiếp theo →
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button className={nut} aria-expanded={moGoiY} onClick={() => setMoGoiY((x) => !x)}>
            {moGoiY ? "Ẩn gợi ý" : "Xem gợi ý"}
          </button>
          {soLanSai >= 2 || luu.xong[id] ? (
            <button className={nut} aria-expanded={moGiai} onClick={() => setMoGiai((x) => !x)}>
              {moGiai ? "Ẩn lời giải" : "Xem lời giải mẫu"}
            </button>
          ) : (
            <span className="self-center text-sm text-ink-soft">Lời giải mẫu mở sau 2 lần chấm chưa đúng.</span>
          )}
          <button
            className={nut}
            onClick={() => {
              if (window.confirm("Bỏ phần em đã gõ và lấy lại mã ban đầu?")) {
                suaMa(b.mau);
                setCham(null);
              }
            }}
          >
            Lấy lại mã ban đầu
          </button>
        </div>
        {moGoiY && (
          <p className="mt-3 whitespace-pre-line rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-sm leading-relaxed text-ink">
            <Ma text={b.goiY} />
          </p>
        )}
        {moGiai && (
          <pre className="mt-3 overflow-x-auto rounded-xl border border-ink/15 bg-code p-4 font-mono text-sm leading-relaxed text-green-300">
            {b.loiGiai}
          </pre>
        )}
      </div>
    </main>
  );
}
