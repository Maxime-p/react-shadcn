import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite-plus'
import lint from './oxlint.config'

export default defineConfig({
  lint: { ...lint, options: { typeAware: true, typeCheck: true } },
  fmt: {
    singleQuote: true,
    semi: false,
    experimentalSortImports: { enabled: true, newlinesBetween: false },
  },
  run: {
    cache: { scripts: true },
  },
  staged: {
    '*': 'vp check --fix',
  },
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
    tailwindcss(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: {
        url: 'http://localhost/',
      },
    },
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
})
