"use client";

// Nền động: hạt sáng và ký hiệu Tin học trôi chậm, nối nhau bằng đường mờ —
// cùng kiểu với web Toán 12.
//
// Khác bản Toán ở ba điểm để máy phòng thực hành và điện thoại yếu vẫn mượt:
// chạy tối đa 30 khung hình/giây, dừng khi tab bị ẩn, không dùng shadowBlur.
// Tắt hẳn ở trang làm bài (học sinh cần tập trung) và khi máy bật chế độ
// giảm chuyển động.

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const KY_HIEU = ["</>", "{ }", "HTML", "CSS", "AI", "01", "<a>", "#id", ".class", "IP", "TCP", "<p>", "&&", "10", "<table>", "λ"];
const MAU = ["6,182,212", "139,92,246", "16,185,129", "245,158,11", "99,102,241"];
const TAT_O = ["/kiem-tra", "/thi-thu"];

type Hat = { x: number; y: number; vx: number; vy: number; co: number; mo: number; mau: string; chu?: string; goc: number; vg: number };

export default function NenDong() {
  const ref = useRef<HTMLCanvasElement>(null);
  const duongDan = usePathname() ?? "";
  const tat = TAT_O.some((d) => duongDan.startsWith(d));

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (tat || !canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hat: Hat[] = [];
    let w = 0;
    let h = 0;
    let id = 0;
    let truoc = 0;
    const chuot = { x: -1000, y: -1000 };

    function taoHat() {
      const n = Math.min(45, Math.floor((w * h) / 22000));
      hat = Array.from({ length: n }, () => {
        const laChu = Math.random() < 0.45;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          co: laChu ? 12 + Math.random() * 7 : 1 + Math.random() * 2,
          mo: 0.12 + Math.random() * 0.33,
          mau: MAU[Math.floor(Math.random() * MAU.length)],
          chu: laChu ? KY_HIEU[Math.floor(Math.random() * KY_HIEU.length)] : undefined,
          goc: (Math.random() - 0.5) * 1.2,
          vg: (Math.random() - 0.5) * 0.01,
        };
      });
    }

    function doiCo() {
      const rongCu = w;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Trên điện thoại, thanh địa chỉ ẩn/hiện làm đổi chiều cao liên tục —
      // chỉ rải lại hạt khi chiều rộng thật sự đổi.
      if (w !== rongCu) taoHat();
    }

    function ve(t: number) {
      id = requestAnimationFrame(ve);
      if (t - truoc < 32) return;
      truoc = t;
      ctx!.clearRect(0, 0, w, h);

      ctx!.lineWidth = 0.6;
      for (let i = 0; i < hat.length; i++) {
        for (let j = i + 1; j < hat.length; j++) {
          const d = Math.hypot(hat[i].x - hat[j].x, hat[i].y - hat[j].y);
          if (d > 130) continue;
          ctx!.strokeStyle = `rgba(6,182,212,${(1 - d / 130) * 0.16})`;
          ctx!.beginPath();
          ctx!.moveTo(hat[i].x, hat[i].y);
          ctx!.lineTo(hat[j].x, hat[j].y);
          ctx!.stroke();
        }
      }

      ctx!.textAlign = "center";
      ctx!.textBaseline = "middle";
      for (const p of hat) {
        p.x += p.vx;
        p.y += p.vy;
        p.goc += p.vg;
        if (p.x < -30) p.x = w + 30;
        if (p.x > w + 30) p.x = -30;
        if (p.y < -30) p.y = h + 30;
        if (p.y > h + 30) p.y = -30;

        // Hạt né con trỏ chuột
        const dx = p.x - chuot.x;
        const dy = p.y - chuot.y;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < 100) {
          p.x += (dx / d) * (1 - d / 100) * 3;
          p.y += (dy / d) * (1 - d / 100) * 3;
        }

        ctx!.fillStyle = `rgba(${p.mau},${p.mo})`;
        if (p.chu) {
          ctx!.save();
          ctx!.translate(p.x, p.y);
          ctx!.rotate(p.goc);
          ctx!.font = `600 ${p.co}px ui-monospace, monospace`;
          ctx!.fillText(p.chu, 0, 0);
          ctx!.restore();
        } else {
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.co, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
    }

    const diChuot = (e: MouseEvent) => {
      chuot.x = e.clientX;
      chuot.y = e.clientY;
    };
    const anHien = () => {
      cancelAnimationFrame(id);
      if (!document.hidden) id = requestAnimationFrame(ve);
    };

    doiCo();
    anHien();
    window.addEventListener("resize", doiCo);
    window.addEventListener("mousemove", diChuot);
    document.addEventListener("visibilitychange", anHien);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", doiCo);
      window.removeEventListener("mousemove", diChuot);
      document.removeEventListener("visibilitychange", anHien);
    };
  }, [tat]);

  if (tat) return null;
  return <canvas ref={ref} className="nen-dong h-full w-full" aria-hidden="true" />;
}
