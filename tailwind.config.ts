import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        bg: '#F7F4EC',
        green: { DEFAULT: '#315B45', dark: '#264a38' },
        orange: { DEFAULT: '#D98B48', dark: '#c47a3a' },
        'text-main': '#292C27',
        card: '#FFFFFF',
      },
    },
  },
  plugins: [],
};
export default config;
