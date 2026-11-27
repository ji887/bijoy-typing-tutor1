import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        bengali: {
          primary: "#10b981", // Emerald green for bangladesh theme & crisp typing feel
          accent: "#059669",
          mistake: "#ef4444",
          highlight: "#f59e0b",
        }
      },
      fontFamily: {
        bengali: ["var(--font-siliguri)", "var(--font-noto-bengali)", "sans-serif"],
        sans: ["var(--font-siliguri)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        drop: {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(100vh)' }
        }
      },
      animation: {
        cursor: 'blink 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
export default config;
