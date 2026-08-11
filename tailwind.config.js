/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#05070a',
          900: '#0a0e14',
          850: '#0f141c',
          800: '#141a24',
          700: '#1c2430',
          600: '#2a3441',
        },
        accent: {
          DEFAULT: '#22d3ee',
          dim: '#0e7490',
        },
        warn: '#f59e0b',
        danger: '#f43f5e',
        ok: '#34d399',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
