import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Giao diện nền tối, cùng phong cách web Toán 12 (cyan + tím).
      // Một tên màu có thể mang hai sắc: làm CHỮ thì sáng để đọc rõ trên nền
      // tối, làm NỀN (có chữ trắng đè lên) thì đậm. Vì vậy textColor và
      // backgroundColor được khai báo riêng bên dưới.
      colors: {
        void: "#080D1A", // nền trang
        panel: "#0F172A", // nền thẻ
        "panel-2": "#1A2540", // nền phụ trong thẻ
        code: "#050914", // nền khối mã
        ink: "#F1F5F9", // chữ chính
        "ink-soft": "#A9B8CC", // chữ phụ
        cream: "#131D33", // nền phụ
        sea: "#06B6D4", // màu chủ đạo (viền, vòng sáng)
        "sea-deep": "#22D3EE",
        coral: "#8B5CF6", // màu nhấn, cặp với sea trong các dải chuyển màu
        leaf: "#10B981", // trả lời đúng
        "leaf-deep": "#34D399",
        gold: "#F59E0B", // sao, thành tích
        "gold-deep": "#FBBF24",
        berry: "#F43F5E", // trả lời sai
      },
      textColor: {
        sea: "#22D3EE",
        "sea-deep": "#67E8F9",
        coral: "#C4B5FD",
        leaf: "#34D399",
        "leaf-deep": "#6EE7B7",
        gold: "#FBBF24",
        "gold-deep": "#FCD34D",
        berry: "#FB7185",
      },
      backgroundColor: {
        sea: "#0E7490",
        "sea-deep": "#155E75",
        coral: "#7C3AED",
        leaf: "#047857",
        "leaf-deep": "#065F46",
        berry: "#BE123C",
      },
      borderColor: {
        DEFAULT: "rgba(241,245,249,0.14)", // viền không ghi màu
      },
      gradientColorStops: {
        sea: "#0E7490",
        "sea-deep": "#155E75",
        coral: "#7C3AED",
        leaf: "#047857",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(0,0,0,0.5), 0 2px 6px -1px rgba(0,0,0,0.3)",
        "card-hover": "0 0 25px -3px rgba(6,182,212,0.35), 0 0 10px -2px rgba(6,182,212,0.2)",
        "glow-violet": "0 0 25px -3px rgba(139,92,246,0.4), 0 0 10px -2px rgba(139,92,246,0.25)",
        "glow-amber": "0 0 25px -3px rgba(245,158,11,0.35), 0 0 10px -2px rgba(245,158,11,0.2)",
      },
      keyframes: {
        "pop-in": {
          "0%": { opacity: "0", transform: "translateY(10px) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 4s ease-in-out infinite",
        "pop-in": "pop-in 0.25s ease-out both",
        wiggle: "wiggle 0.3s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
