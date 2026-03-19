// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // 告诉 Tailwind 哪些文件使用了它的类名
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}