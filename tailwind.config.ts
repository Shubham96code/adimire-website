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
        navy: {
          950: '#050B14',
          900: '#0A1628',
          800: '#0F172A',
          700: '#1E293B',
          600: '#334155',
        },
        electric: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
        // Remapped unified design tokens for full cross-component consistency
        brand: {
          dark: '#0A1628',
          secondary: '#0F172A',
          border: 'rgba(255, 255, 255, 0.1)',
          'border-light': 'rgba(10, 22, 40, 0.08)',
        },
        background: '#F8FAFC',
        surface: '#FFFFFF',
        accent: {
          orange: '#2563EB',
          'orange-hover': '#1D4ED8',
          amber: '#0EA5E9',
          'amber-hover': '#0284C7',
          peach: '#EFF6FF',
          subtle: 'rgba(37, 99, 235, 0.10)',
        },
        text: {
          primary: '#0A1628',
          secondary: '#475569',
          muted: '#64748B',
          light: '#F8FAFC',
          'light-muted': '#94A3B8',
        },
        'border-glass': 'rgba(10, 22, 40, 0.08)',
      },
      fontFamily: {
        sans: [
          'var(--font-sans)',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        display: [
          'var(--font-sans)',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        serif: [
          'var(--font-serif)',
          'Georgia',
          'serif',
        ],
        mono: [
          'var(--font-mono)',
          'ui-monospace',
          'SFMono-Regular',
          'monospace',
        ],
      },
      boxShadow: {
        'subtle-sm': '0 1px 3px 0 rgba(10, 22, 40, 0.05), 0 1px 2px -1px rgba(10, 22, 40, 0.03)',
        'subtle-md': '0 12px 32px -8px rgba(10, 22, 40, 0.07), 0 2px 4px 0 rgba(10, 22, 40, 0.02)',
        'subtle-lg': '0 24px 60px -12px rgba(10, 22, 40, 0.09), 0 4px 8px 0 rgba(10, 22, 40, 0.02)',
        'glass-sm': '0 4px 20px -4px rgba(10, 22, 40, 0.05)',
        'glass-md': '0 14px 36px -8px rgba(10, 22, 40, 0.08)',
        'glass-lg': '0 24px 48px -12px rgba(10, 22, 40, 0.12)',
        'glass-float': '0 20px 40px -10px rgba(10, 22, 40, 0.08), 0 1px 2px 0 rgba(255, 255, 255, 0.9) inset',
        'dark-float': '0 24px 48px -12px rgba(5, 11, 20, 0.55), 0 1px 1px 0 rgba(255, 255, 255, 0.08) inset',
        'orange-soft': '0 8px 24px -4px rgba(37, 99, 235, 0.28)',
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
