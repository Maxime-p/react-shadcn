import { expect, test } from '@playwright/test'

test('renders the application and lets the user switch theme', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Hello, Shadcn!' })).toBeVisible()
  await page.getByRole('button', { name: 'Use dark theme' }).click()

  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.getByRole('button', { name: 'Use light theme' })).toBeVisible()
})

test.describe('with a dark system theme', () => {
  test.use({ colorScheme: 'dark' })

  test('applies the theme before the application script runs', async ({ page }) => {
    await page.route('**/src/main.tsx', (route) => route.abort())
    await page.goto('/')

    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('applies a stored override before the application script runs', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'light'))
    await page.route('**/src/main.tsx', (route) => route.abort())
    await page.goto('/')

    await expect(page.locator('html')).not.toHaveClass(/dark/)
  })
})
