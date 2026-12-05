import cloudflare from '@cloudflare/oxlint-config'
import type { OxlintConfig } from 'vite-plus/lint'

const lint: OxlintConfig = {
  ...cloudflare,
  jsPlugins: [...(cloudflare.jsPlugins ?? []), '@shadcn/lint'],
  rules: {
    ...cloudflare.rules,
    'jsx-a11y/label-has-associated-control': 'off',
    'shadcn/no-raw-colors': 'error',
    'shadcn/no-restyle': ['error', { allow: ['layout'] }],
    'shadcn/no-unknown-classes': 'error',
    'shadcn/no-arbitrary-values': 'warn',
    'shadcn/require-static-classes': 'warn',
  },
  overrides: [
    ...(cloudflare.overrides ?? []),
    {
      files: ['src/components/ui/**'],
      rules: {
        'shadcn/no-restyle': 'off',
        'shadcn/no-arbitrary-values': 'off',
        'shadcn/require-static-classes': 'off',
      },
    },
    {
      // The root element is defined by the application's index.html.
      files: ['src/main.tsx'],
      rules: { 'typescript/no-non-null-assertion': 'off' },
    },
    {
      // CLI diagnostics are intentionally written to the console.
      files: ['scripts/check-modern-web.mjs'],
      rules: { 'no-console': 'off' },
    },
  ],
}

export default lint
