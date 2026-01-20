import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 桌面优先设计：默认断点是桌面，移动端使用向下适配
      screens: {
        // Tailwind 默认是移动优先，但我们通过使用方式实现桌面优先
        // 在组件中：默认样式是桌面，使用 max-md: 或 sm: 向下适配移动端
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        // 企业品牌色（待定义，预留结构）
        brand: {
          primary: 'var(--color-brand-primary)',
          secondary: 'var(--color-brand-secondary)',
        },
      },
      fontFamily: {
        // 字体配置（待定义，预留结构）
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
