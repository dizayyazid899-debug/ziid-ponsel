/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        ziidTheme: {
          "primary": "#4f46e5",       // Indigo
          "secondary": "#0f766e",     // Teal
          "accent": "#db2777",        // Pink
          "neutral": "#1e293b",       // Slate 800
          "base-100": "#ffffff",      // White
          "base-200": "#f8fafc",      // Slate 50
          "base-300": "#e2e8f0",      // Slate 200
          "base-content": "#0f172a",  // Slate 900
          "info": "#0ea5e9",
          "success": "#10b981",
          "warning": "#f59e0b",
          "error": "#ef4444",
        },
        ziidDark: {
          "primary": "#6366f1",       // Indigo 500
          "secondary": "#14b8a6",     // Teal 500
          "accent": "#ec4899",        // Pink 500
          "neutral": "#0f172a",       // Slate 900
          "base-100": "#0b0f19",      // Premium Dark background
          "base-200": "#111827",      // Dark Slate
          "base-300": "#1f2937",      // Medium Slate
          "base-content": "#f3f4f6",  // Light Gray text
          "info": "#38bdf8",
          "success": "#34d399",
          "warning": "#fbbf24",
          "error": "#f87171",
        }
      },
      "light",
      "dark",
    ],
  },
}
