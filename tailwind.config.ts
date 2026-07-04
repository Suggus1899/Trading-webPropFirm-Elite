import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        primaryHover: 'var(--primary-hover)',
        bgMain: 'var(--bg-main)',
        bgGlass: 'var(--bg-glass)',
        bgGlassHover: 'var(--bg-glass-hover)',
        textMain: 'var(--text-main)',
        textMuted: 'var(--text-muted)',
        borderGlass: 'var(--border-glass)',
        borderGlassHover: 'var(--border-glass-hover)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
