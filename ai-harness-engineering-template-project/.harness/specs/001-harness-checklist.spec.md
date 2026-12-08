# Spec 001: Day-1 Frontend Harness Adoption Checklist

## Goal
Provide an interactive, accessible checklist inside the starter app so a frontend engineer can track setup and harness adoption steps on Day 1 while demonstrating all harness rules in action.

## Non-Goals
- No backend persistence or `localStorage` sync in v1 (keeps state deterministic and easy to reset).
- No third-party state library (React `useState` is sufficient for a single-component widget).

## File-Level Plan
- `src/components/ui/Button.tsx` (+ `Button.test.tsx`): Reusable button primitive (`primary`, `secondary`, `ghost`; `sm`, `md`).
- `src/components/ui/Card.tsx` (+ `Card.test.tsx`): Reusable surface container primitive.
- `src/features/harness-status/HarnessChecklist.tsx` (+ `HarnessChecklist.test.tsx`): Feature UI consuming `Button` and `Card`.

## Acceptance Criteria
1. Renders a list of 5 concrete Day-1 harness tasks with checkboxes and short descriptions.
2. Users can toggle any item on/off via mouse or keyboard (`Space`).
3. Users can filter items by `All`, `Remaining`, and `Done` using `@/components/ui/Button`.
4. Displays live progress (`X of Y complete`) in an `aria-live="polite"` region.
5. Clicking `Reset` restores initial checklist state.
6. Empty filter state (e.g., `Done` when 0 items are checked) shows a clear, helpful message.

## Accessibility & Design Compliance
- Uses CSS custom properties from `.harness/DESIGN.md` / `src/styles/tokens.css` (zero hardcoded hex colors).
- Zero raw `<button>` elements inside `src/features/`.
- Checkboxes paired with explicit `<label>` elements.

## Goldfish Cold-Review Checklist
- [x] **Empty filter state specified?** Yes — Criterion 6 defines the empty state for `Done` / `Remaining`.
- [x] **Initial state deterministic for tests?** Yes — starts with 2 starter items checked or 0 checked; spec standardizes on 0 checked initially for predictable first-run and test assertions.
- [x] **Button primitive boundary enforced?** Yes — filter tabs and reset use `@/components/ui/Button`.
