
import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: '#111827', accent: '#10B981', light: '#F3F4F6' } },
      borderRadius: { '2xl': '1.25rem' }
    }
  },
  plugins: []
}
export default config
