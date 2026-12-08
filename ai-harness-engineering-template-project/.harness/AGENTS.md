# AGENTS.md — Frontend Agent Harness

`Agent = Model + Harness`. Follow these environment rules before editing or reporting completion.

## Operating Loop
1. **Plan / Spec**: For multi-file features, follow `.harness/skills/elephant-goldfish-spec/SKILL.md` and read `.harness/specs/`.
2. **Design**: Read `.harness/DESIGN.md` before building or styling UI. Never invent hex colors or spacing outside tokens.
3. **Implement**: Respect folder boundaries and TypeScript/Google style rules below.
4. **Verify**: Run `npm run verify` (`typecheck` + `lint` + `harness:check` + `test` + `build`). Never report done if any check fails.
5. **Visual Check**: For UI changes, follow `.harness/skills/chrome-devtools-verify/SKILL.md` using `chrome-devtools` MCP.

## Architecture & Boundaries
- `src/components/ui/`: Pure, accessible design-system primitives (`Button`, `Card`). **Only** directory permitted to render raw `<button>` elements.
- `src/features/<feature>/`: Domain components with colocated `*.test.tsx` tests. Must import primitives from `@/components/ui/*`.
- `src/styles/tokens.css`: CSS custom properties synced 1:1 with `.harness/DESIGN.md`.
- `.harness/skills/`: Reusable procedural instructions (`SKILL.md`).
- Root hygiene: Keep `README.md` as the **only** `.md` file in the project root.

## Engineering Rules (Google Styleguide + React)
- **Strict TypeScript**: Zero `any`, zero `@ts-ignore`, explicit return types on exported functions, narrow prop interfaces.
- **No Raw Hex Colors**: Use `var(--color-*)` tokens in components and features; never hardcode `#hex` values in `src/components/`, `src/features/`, or `src/App.tsx`.
- **Accessibility First**: Semantic landmarks (`<header>`, `<main>`), explicit button `type`, visible focus rings, `aria-live` for dynamic status updates.
- **React Discipline**: Never derive state with `useEffect`; compute derived values during render.
- **Tests**: Test behavior via accessible roles (`getByRole`, `getByLabelText`) with Testing Library, never implementation details.
