import type { Metadata, Viewport } from "next";
import { Baloo_2, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import NenDong from "@/components/NenDong";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080D1A",
};

const display = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ôn luyện Tin học 12 — THPT Na Rì",
  description:
    "Web ôn luyện Tin học 12 (định hướng Tin học ứng dụng, bám sát Chương trình GDPT 2018) của Trường THPT Na Rì, tỉnh Thái Nguyên — học liệu tự biên soạn, lý thuyết tự học có hình minh hoạ, luyện trắc nghiệm tự chấm, xem giải thích, theo dõi tiến độ theo từng bài.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body text-ink antialiased`}
      >
        <NenDong />
        {children}
      </body>
    </html>
  );
}
