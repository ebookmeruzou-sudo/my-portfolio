/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        accent: '#1d4ed8'
      }
    }
  },
  plugins: []
}
