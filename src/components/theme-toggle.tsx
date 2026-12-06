import { useEffect, useState, useSyncExternalStore } from 'react'
import { Button } from '@/components/ui/button'

type Theme = 'light' | 'dark'

// Keep the key and query in sync with the inline script in index.html.
const themeStorageKey = 'theme'
const darkSchemeQuery = '(prefers-color-scheme: dark)'

function readStoredTheme(): Theme | null {
  try {
    const storedTheme = window.localStorage.getItem(themeStorageKey)
    return storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : null
  } catch {
    return null
  }
}

function writeStoredTheme(theme: Theme | null) {
  try {
    if (theme) {
      window.localStorage.setItem(themeStorageKey, theme)
    } else {
      window.localStorage.removeItem(themeStorageKey)
    }
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}

function subscribeToSystemTheme(onChange: () => void) {
  const query = window.matchMedia(darkSchemeQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function getSystemTheme(): Theme {
  return window.matchMedia(darkSchemeQuery).matches ? 'dark' : 'light'
}

function ThemeToggle() {
  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme)
  // null follows the system theme; only an override of it is stored.
  const [storedTheme, setStoredTheme] = useState(readStoredTheme)
  const theme = storedTheme ?? systemTheme
  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    // Storage events fire only in other tabs, keeping every open tab on the same override.
    function syncStoredTheme(event: StorageEvent) {
      if (event.key === themeStorageKey || event.key === null) {
        setStoredTheme(readStoredTheme())
      }
    }
    window.addEventListener('storage', syncStoredTheme)
    return () => window.removeEventListener('storage', syncStoredTheme)
  }, [])

  function toggleTheme() {
    const nextTheme: Theme = isDark ? 'light' : 'dark'
    const nextStoredTheme = nextTheme === systemTheme ? null : nextTheme
    writeStoredTheme(nextStoredTheme)
    setStoredTheme(nextStoredTheme)
  }

  return (
    <Button
      aria-label={isDark ? 'Use light theme' : 'Use dark theme'}
      aria-pressed={isDark}
      onClick={toggleTheme}
      size="sm"
      variant="outline"
    >
      {isDark ? 'Light' : 'Dark'}
    </Button>
  )
}

export { ThemeToggle }
