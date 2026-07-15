import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // ── Paleta canónica EstudioWeb: Azul Pizarra + Blanco Roto ──
        bg: '#FEFDFB',
        surface: '#FFFFFF',
        'surface-soft': '#F5F3F0',
        text: '#2C3E50',
        muted: '#483C32',
        primary: '#2C3E50',
        'primary-strong': '#1A2A3A',
        'primary-soft': '#E8EDF2',
        secondary: '#483C32',
        'secondary-soft': '#F5F3F0',
        'secondary-strong': '#2E2218',
        cta: '#2C3E50',
        'cta-hover': '#1A2A3A',
        'cta-soft': '#E8EDF2',
        border: '#E5E0DA',
        'control-border': '#B8AFA5',
        // ── Alias heredados ──
        bone: '#FEFDFB',
        sand: '#F5F3F0',
        peach: '#E8EDF2',
        ink: '#2C3E50',
        pizarra: '#483C32',
        sage: '#483C32',
        mist: '#E5E0DA',
        petrol: '#1A2A3A',
        mint: '#F5F3F0',
        gold: '#E8EDF2',
        terracotta: {
          DEFAULT: '#2C3E50',
          hover: '#1A2A3A',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', ...defaultTheme.fontFamily.sans],
        display: ['Fraunces Variable', 'Fraunces', ...defaultTheme.fontFamily.serif],
      },
      borderRadius: {
        xl2: '14px',
      },
      boxShadow: {
        soft: '0 6px 24px rgba(30, 24, 20, .08)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
