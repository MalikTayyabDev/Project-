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
        'custom-yellow':'#FED700',
      }
    },
  },  
  daisyui: {
    themes: [
      {
        'onn-mart': {
          primary: "#EF5B00",
          secondary: "#000000",
          accent: "#DC2626",
          neutral: "#FFFFFF",
          'base-100': "#000000",
          info: "#F97316",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#B91C1C",
        },
      },
    ],
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms"), require("daisyui")],
};
export default config;
