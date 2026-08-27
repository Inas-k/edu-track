import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { pink: { 50: "#FFF2F7", 100: "#FFE4EF", 500: "#F63384", 600: "#D91B68" } } } },
  plugins: [],
} satisfies Config;
