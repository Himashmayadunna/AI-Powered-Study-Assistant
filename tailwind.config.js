/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff6b4a',
        accent: '#d65b45',
      },
      fontSize: {
        xs: '0.72rem',
        sm: '0.88rem',
        base: '1rem',
        lg: '1.15rem',
        xl: '1.45rem',
        '2xl': '1.9rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}
