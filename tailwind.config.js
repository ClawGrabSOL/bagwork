/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bag: {
          bg:      '#ffffff',
          surface: '#f5f7f5',
          card:    '#ffffff',
          border:  '#e4e8e4',
          border2: '#cdd5cd',
          hover:   '#f0f7f0',
          accent:  '#1acd33',
          accent2: '#16b82c',
          dark:    '#0f7a1e',
          muted:   '#9ca89c',
          dim:     '#4a5e4a',
          text:    '#111811',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
};
