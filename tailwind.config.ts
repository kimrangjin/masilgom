import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Gowun Batang', 'serif'],
        sans: ['Pretendard', 'Nanum Gothic', 'sans-serif'],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        bg: '#F7F4EC',
        green: { DEFAULT: '#315B48', dark: '#264a38' },
        gold: { DEFAULT: '#D99B50', dark: '#b8803d' },
        'text-main': '#34443B',
        card: '#FFFFFF',
        secondary: '#E8EDE6',
      },
    },
  },
  plugins: [],
};
export default config;
