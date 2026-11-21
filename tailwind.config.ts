import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // World-Class Controlled Palette
        brand: {
          dark: '#111318',
          secondary: '#20242D',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-light': 'rgba(17, 19, 24, 0.08)',
        },
        background: '#F5F6F8',
        surface: '#FFFFFF',
        accent: {
          orange: '#FF9F43',
          'orange-hover': '#f08927',
          amber: '#E9B66B',
          'amber-hover': '#d9a250',
          peach: '#FFF5EB',
          subtle: 'rgba(255, 159, 67, 0.12)',
        },
        text: {
          primary: '#17191F',
          muted: '#777D87',
          light: '#F5F7FA',
          'light-muted': '#9CA3AF',
        },
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        display: [
          'Plus Jakarta Sans',
          'Inter',
          'Manrope',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'subtle-sm': '0 2px 8px -2px rgba(17, 19, 24, 0.04), 0 1px 2px 0 rgba(17, 19, 24, 0.02)',
        'subtle-md': '0 12px 32px -8px rgba(17, 19, 24, 0.06), 0 2px 4px 0 rgba(17, 19, 24, 0.02)',
        'subtle-lg': '0 24px 60px -12px rgba(17, 19, 24, 0.08), 0 4px 8px 0 rgba(17, 19, 24, 0.02)',
        'glass-float': '0 20px 40px -10px rgba(17, 19, 24, 0.07), 0 1px 2px 0 rgba(255, 255, 255, 0.9) inset',
        'dark-float': '0 24px 48px -12px rgba(0, 0, 0, 0.5), 0 1px 1px 0 rgba(255, 255, 255, 0.1) inset',
        'orange-soft': '0 8px 24px -4px rgba(255, 159, 67, 0.3)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
