/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1D3A',
          50: '#E8EDF4',
          100: '#C5D0E2',
          200: '#8FA2BF',
          300: '#5A749D',
          400: '#2F4A73',
          500: '#0B1D3A',
          600: '#091831',
          700: '#071326',
          800: '#050E1C',
          900: '#030912',
        },
        gold: {
          DEFAULT: '#E8A527',
          50: '#FEF7E8',
          100: '#FDE9BF',
          200: '#F5D07A',
          300: '#E8A527',
          400: '#D4941F',
          500: '#B87D15',
          600: '#9A6811',
          700: '#7C530D',
        },
        slate: {
          50: '#F8F9FA',
          100: '#F1F3F5',
          200: '#E9ECEF',
          300: '#DEE2E6',
          400: '#CED4DA',
          500: '#ADB5BD',
          600: '#6C757D',
          700: '#495057',
          800: '#343A40',
          900: '#212529',
        },
        blue: {
          DEFAULT: '#1a5276',
          light: '#2E86C1',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
