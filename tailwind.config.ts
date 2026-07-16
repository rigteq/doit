import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'doit-red': '#D32F2F',
        'doit-yellow': '#FFB300',
        'doit-blue': '#0b1120',
        'bg-primary': '#0b1120',
        'bg-secondary': '#12182b',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        'serif-elegant': ['var(--font-playfair)', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
