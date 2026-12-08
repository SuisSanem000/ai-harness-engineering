---
name: frontend-component
description: Step-by-step procedure for creating or updating an accessible, design-system-compliant React component and its colocated test.
---

# Skill: Frontend Component Authoring

Use this skill whenever adding or modifying a UI component in `src/components/ui/` or `src/features/`.

## Procedure
1. **Check Design Tokens**: Read `.harness/DESIGN.md` to confirm existing color, spacing, radius, and typography tokens. If a new token is required, add it to both `.harness/DESIGN.md` YAML front matter and `src/styles/tokens.css`.
2. **Choose the Right Layer**:
   - Reusable generic primitive (button, badge, input, modal) -> `src/components/ui/<Name>.tsx`.
   - Product/domain feature -> `src/features/<feature>/<Name>.tsx` (must import primitives from `@/components/ui/*`, never raw `<button>`).
3. **Implement with Strict Hygiene**:
   - Define explicit TypeScript props interface (no `any`).
   - Use semantic HTML (`<section>`, `<button type="button">`, `<label>`) and keyboard-accessible focus states.
   - Reference CSS custom properties (`var(--color-*)`, `var(--space-*)`), never hardcoded `#hex` values.
4. **Colocate Accessibility-First Tests**:
   - Create `<Name>.test.tsx` in the same directory.
   - Query elements via `screen.getByRole`, `screen.getByLabelText`, or `screen.getByText` and simulate user input with `@testing-library/user-event`.
5. **Verify Deterministically**:
   - Run `npm run verify` and fix any TypeScript, Biome, harness invariant, test, or build failure before finishing.
