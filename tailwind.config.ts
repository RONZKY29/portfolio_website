import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F6F3EC", // warm paper
        surface: "#FFFFFF",
        paper2: "#ECE7D9", // secondary surfaces & lines
        ink: "#0B0D12",
        navy: "#0F172A",
        muted: "#6B6558",
        accent: "#2447FF", // FSG blue
        "accent-light": "#4663FF",
        "blue-soft": "#8FA6FF",
        "blue-tint": "#E8EDFF",
        lime: "#D6FF3F",
        good: "#16A34A",
        bad: "#DC2626",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        grotesk: ["'Space Grotesk'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
