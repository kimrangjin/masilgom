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
        serif: ['Paperlogy', '"Noto Sans KR"', 'sans-serif'],
        sans:  ['Paperlogy', '"Noto Sans KR"', 'sans-serif'],
      },
      colors: {
        // 브랜드 그린
        green: {
          DEFAULT: '#24493a',
          deep:    '#183328',
          light:   '#2f5e4b',
        },
        // 배경/테두리
        cream:  '#fff8ec',
        border: '#eadcc2',
        // 포인트 앰버
        amber: {
          DEFAULT: '#f2b866',
          dark:    '#e8a33d',
        },
        // 카카오 노랑
        kakao: {
          DEFAULT: '#fee500',
          light:   '#fee9a8',
          text:    '#191600',
        },
        // 텍스트
        'text-main': '#183328',
        'text-sub':  '#4d5f55',
        // 기타
        card: '#ffffff',
        muted: '#8a9e96',
      },
      maxWidth: {
        container: '1200px',
      },
      borderRadius: {
        card: '24px',
        btn:  '999px',
      },
      boxShadow: {
        card: '0 2px 12px 0 rgba(24,51,40,0.07)',
        'card-hover': '0 8px 32px 0 rgba(24,51,40,0.13)',
      },
    },
  },
  plugins: [],
};
export default config;
