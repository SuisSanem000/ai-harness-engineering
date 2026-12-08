---
name: "ai-harness-frontend-design-system"
version: "1.0.0"
tokens:
  colors:
    --color-bg: "#f8fafc"
    --color-surface: "#ffffff"
    --color-surface-muted: "#f1f5f9"
    --color-border: "#cbd5e1"
    --color-text: "#0f172a"
    --color-text-muted: "#475569"
    --color-primary: "#4f46e5"
    --color-primary-hover: "#4338ca"
    --color-primary-text: "#ffffff"
    --color-success: "#15803d"
    --color-success-bg: "#dcfce7"
    --color-focus-ring: "#6366f1"
  typography:
    --font-sans: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"
    --font-mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
  spacing:
    --space-1: "0.25rem"
    --space-2: "0.5rem"
    --space-3: "0.75rem"
    --space-4: "1rem"
    --space-6: "1.5rem"
    --space-8: "2rem"
  radii:
    --radius-sm: "0.375rem"
    --radius-md: "0.5rem"
    --radius-lg: "0.75rem"
    --radius-full: "9999px"
  elevation:
    --shadow-sm: "0 1px 2px 0 rgb(15 23 42 / 0.06)"
    --shadow-md: "0 4px 12px -2px rgb(15 23 42 / 0.08)"
---

# DESIGN.md — Visual Identity & Design System

> Follows the `google-labs-code/design.md` specification. Machine-readable tokens in YAML front matter MUST stay 1:1 synced with `src/styles/tokens.css` (enforced by `npm run harness:check`).

## Overview
- **Aesthetic**: Crisp, high-clarity developer workbench. Calm slate surfaces paired with an indigo primary accent and semantic green confirmation states.
- **Target**: Modern React + TypeScript web applications prioritizing legibility, keyboard navigation, and zero visual noise.

## Colors
- **Surfaces**: `--color-bg` for the page canvas; `--color-surface` for elevated cards; `--color-surface-muted` for code/command strips and subtle hover fills.
- **Text**: `--color-text` for headings and primary copy (contrast > 15:1 on white); `--color-text-muted` for helper text and metadata (contrast > 7:1 on white).
- **Interactive**: `--color-primary` (`--color-primary-hover` on hover) with `--color-primary-text` for primary actions.
- **Semantic**: `--color-success` on `--color-success-bg` for verified or completed states.
- **Focus**: `--color-focus-ring` with a 2px offset outline on keyboard focus (`:focus-visible`).

## Typography
- **UI Font**: `--font-sans` across headings, controls, and body copy.
- **Code / Commands**: `--font-mono` for CLI commands, file paths, and token identifiers.
- **Scale**:
  - Page title (`h1`): `1.75rem` (28px), weight `700`, tight tracking `-0.02em`.
  - Section heading (`h2`): `1.125rem` (18px), weight `600`.
  - Body: `0.9375rem` (15px), line-height `1.5`.
  - Meta / badges: `0.8125rem` (13px), weight `500`.

## Layout
- Single centered container (`max-width: 56rem`), `1.5rem` horizontal padding, vertical rhythm using `--space-6` between major sections.
- Responsive single-column stack on mobile (`375px`) and two-column secondary cards where appropriate on desktop (`1280px`).

## Elevation & Depth
- Flat-first hierarchy: rely on `1px solid var(--color-border)` and `--shadow-sm` for cards. Reserve `--shadow-md` for primary interactive containers.

## Shapes
- Cards use `--radius-lg`; buttons and inputs use `--radius-md`; status pills and progress bars use `--radius-full`.

## Components
- **Button (`src/components/ui/Button.tsx`)**:
  - Variants: `primary` (solid indigo), `secondary` (surface with border), `ghost` (transparent with muted hover).
  - Sizes: `sm`, `md`.
  - Always defaults to `type="button"` unless explicitly overridden.
- **Card (`src/components/ui/Card.tsx`)**:
  - Surface container with `1px solid var(--color-border)`, `--radius-lg`, `--shadow-sm`, and `--space-6` internal padding.
- **Checklist (`src/features/harness-status/HarnessChecklist.tsx`)**:
  - Uses native `<input type="checkbox">` paired with `<label>` for full keyboard/screen-reader support, `Button` primitives for filters/reset, and an `aria-live="polite"` progress summary.

## Do's and Don'ts
- **Do**: Reference `var(--color-*)`, `var(--space-*)`, and `var(--radius-*)` tokens in CSS and inline styles.
- **Do**: Keep interactive contrast at WCAG AA (minimum 4.5:1 for normal text).
- **Don't**: Hardcode `#hex` colors inside `src/components/`, `src/features/`, or `src/App.tsx`.
- **Don't**: Render raw `<button>` tags inside `src/features/` — always compose `@/components/ui/Button`.
