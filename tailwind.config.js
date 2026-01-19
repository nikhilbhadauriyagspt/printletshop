/** @type {import('tailwindcss').Config} */
export default {
  darkMode: false,
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Common text colors
    'text-red-500', 'text-blue-500', 'text-green-500', 'text-yellow-500',
    'text-purple-500', 'text-pink-500', 'text-gray-500', 'text-gray-700',
    // Common background colors
    'bg-red-100', 'bg-blue-100', 'bg-green-100', 'bg-yellow-100',
    'bg-purple-100', 'bg-pink-100', 'bg-gray-100', 'bg-white',
    // Common padding/margin
    'p-2', 'p-4', 'p-6', 'p-8', 'px-2', 'px-4', 'py-2', 'py-4',
    'm-2', 'm-4', 'mx-2', 'mx-4', 'my-2', 'my-4',
    // Common layout
    'flex', 'grid', 'block', 'inline-block', 'hidden',
    'flex-col', 'flex-row', 'items-center', 'justify-center',
    // Common borders
    'border', 'border-2', 'border-gray-300', 'rounded', 'rounded-lg',
    // Common widths
    'w-full', 'w-1/2', 'w-1/3', 'w-2/3',
    // Common font weights
    'font-bold', 'font-semibold', 'font-normal',
    // Common text sizes
    'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'brand-orange': '#dc2626', // Bold Crimson Red
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        accent: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
}
