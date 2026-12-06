# Agent guidelines

<!-- template-only:start -->

## Template maintenance — remove when adopting this template

Before maintaining this repository as a reusable template or turning it into a project, read [docs/template-maintenance.md](docs/template-maintenance.md).

<!-- template-only:end -->

## Working approach

- Read the code you change, its callers, and the related configuration first. Follow existing conventions and leave unrelated changes untouched.
- Reuse first: existing components, hooks, utilities, platform APIs, and installed dependencies come before new code or a new dependency.
- Choose the smallest complete solution (YAGNI): add abstractions, options, and dependencies only for a current need. Prefer a little duplication to coupling unrelated behavior.
- Fix root causes, update every affected caller, and delete code the change makes obsolete. Keep unrelated refactoring for a separate change.

## Code and UI

- Keep rendering pure and derive values during render. Handle user actions in event handlers; use effects only to synchronize with external systems, and clean them up.
- React Compiler is enabled: add `useMemo`, `useCallback`, or `memo` only for a measured problem or an integration constraint, and state which.
- Model meaningful states in TypeScript types. Parse untrusted input (network, storage, URL) where it enters and trust it afterwards; prefer checked types to assertions and `any`.
- Build UI from the shadcn/Base UI primitives in `src/components/ui`. Reusable visual variants belong in the primitive; call sites add layout classes only.
- Global design decisions are tokens in `src/index.css`, which also holds the Tailwind configuration. Use the semantic tokens for colors.
- Keep semantic HTML, accessible names, keyboard interaction, focus, and reduced-motion support intact. Render loading, empty, error, and success states wherever the data can reach them.
- Every `VITE_`-prefixed variable ships to the browser: keep secrets out of those variables and out of client code. Surface actionable errors to the user or the caller.

## Web platform guidance

- Before writing HTML, CSS, or client-side JavaScript, search the modern-web-guidance skill and apply what fits, adapted to React, Tailwind, and the existing components. If the skill is missing, install it as described in [README.md](README.md#modern-web-guidance).
- No browser targets are documented yet: follow the skill's compatibility defaults and fallbacks.
- `pnpm web:check` scans a subset of the guidance and can flag legitimate fallbacks: judge each finding in context.

## Definition of done

- Run the checks that match the change:
  - Documentation only: `pnpm format:check`.
  - Application code: `pnpm check` (format, lint, types, unit tests, `web:check`, and `knip`) and `pnpm build`.
  - UI changes: also `pnpm test:e2e`, and inspect the flow in a browser across viewport sizes, both themes, keyboard, and focus. Browser tests cover desktop Chromium only.
  - Structural React changes: also `pnpm run doctor` (`pnpm doctor` is pnpm's own diagnostic command).
- Run one file with `pnpm exec vp test src/path/to/file.test.tsx` or `pnpm test:e2e e2e/path.spec.ts`. Run static checks alone with `pnpm exec vp check --continue-on-error` (add `--fix` to apply fixes); without the flag it stops at the first failing check.
- The pre-commit hook runs `vp check --fix` on staged files.
- Add behavior tests for meaningful new logic and bug fixes: assert what a user observes, including failure cases.
- Resolve `knip` findings by deleting the dead code. Keep an unused export only when it is intended shared API, marked with a `/** @public */` comment that gives the reason.
- Investigate every failing check and warning. Relax a check only with a stated reason and impact.
- Before finishing, review the diff for unintended changes, then report what changed, which checks ran, and what remains unverified.
