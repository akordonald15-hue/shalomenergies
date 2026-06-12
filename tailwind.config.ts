import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A2342",
        gold: "#D98A24",
        graphite: "#1E293B",
        mist: "#F5F7FA"
      },
      boxShadow: {
        executive: "0 24px 70px rgba(10, 35, 66, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
