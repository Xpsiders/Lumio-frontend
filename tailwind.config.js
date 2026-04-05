/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // dark mode colors
        dark: {
          bg: '#0f1117',
          surface: '#161b27',
          border: '#1e2535',
          text: '#c8d3e6',
          muted: '#8892a4',
          accent: '#7eb8f7',
        }
      }
    },
  },
  plugins: [],
}