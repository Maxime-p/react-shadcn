import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vite-plus/test'

let prefersDarkScheme = false

// jsdom has no matchMedia; tests set the system color scheme through this helper.
export function setSystemColorScheme(scheme: 'light' | 'dark') {
  prefersDarkScheme = scheme === 'dark'
}

vi.stubGlobal('matchMedia', (query: string) => ({
  matches: query === '(prefers-color-scheme: dark)' && prefersDarkScheme,
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
}))

afterEach(() => {
  cleanup()
  prefersDarkScheme = false
  document.documentElement.classList.remove('dark')
  localStorage.clear()
})
