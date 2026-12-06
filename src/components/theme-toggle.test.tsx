import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vite-plus/test'
import { setSystemColorScheme } from '@/test/setup'
import { ThemeToggle } from './theme-toggle'

describe('ThemeToggle', () => {
  it('follows the system theme without storing it', () => {
    setSystemColorScheme('dark')
    render(<ThemeToggle />)

    expect(screen.getByRole('button', { name: 'Use light theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBeNull()
  })

  it('stores an override and clears it when returning to the system theme', () => {
    setSystemColorScheme('dark')
    render(<ThemeToggle />)

    fireEvent.click(screen.getByRole('button', { name: 'Use light theme' }))
    expect(document.documentElement).not.toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('light')

    fireEvent.click(screen.getByRole('button', { name: 'Use dark theme' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBeNull()
  })

  it('follows an override changed in another tab', () => {
    render(<ThemeToggle />)

    localStorage.setItem('theme', 'dark')
    fireEvent(window, new StorageEvent('storage', { key: 'theme' }))
    expect(document.documentElement).toHaveClass('dark')

    localStorage.removeItem('theme')
    fireEvent(window, new StorageEvent('storage', { key: 'theme' }))
    expect(screen.getByRole('button', { name: 'Use dark theme' })).toBeVisible()
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('applies a stored override over the system theme', () => {
    setSystemColorScheme('dark')
    localStorage.setItem('theme', 'light')
    render(<ThemeToggle />)

    expect(screen.getByRole('button', { name: 'Use dark theme' })).toBeVisible()
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
