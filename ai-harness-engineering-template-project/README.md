# AI Harness Engineering — Frontend Project Template

> **Harness Engineering in one line:** `Agent = Model + Harness`. Instead of repeating prompts when an AI coding agent drifts, you engineer the **environment**—guardrails, design tokens, specs, skills, and deterministic feedback loops—so both humans and agents ship clean, accessible frontend code on the first pass.

---

## Quick Start

```bash
npm install
npm run dev      # Start Vite dev server (http://localhost:5173)
npm run verify   # Run typecheck + Biome lint/a11y + harness invariants + Vitest + build
```

---

## Project Map

```text
ai-harness-engineering-template-project/
├── README.md                          # Only .md file in project root (human entry point)
├── package.json                       # Scripts: dev, build, typecheck, lint, harness:check, verify
├── tsconfig.json                      # Strict TypeScript config
├── biome.json                         # Fast formatting, linting, and accessibility rules
├── vitest.config.ts                   # Jsdom + Testing Library runner
├── .mcp.json                          # Chrome DevTools MCP server config
├── .gemini/settings.json              # Gemini CLI context + MCP config
├── .harness/                          # All AI agent harness files live here
│   ├── AGENTS.md                      # Lean agent contract & architecture boundaries
│   ├── DESIGN.md                      # YAML tokens + visual/UI rules (synced 1:1 with tokens.css)
│   ├── skills/                        # Reusable agent procedures (SKILL.md format)
│   │   ├── frontend-component/SKILL.md
│   │   ├── chrome-devtools-verify/SKILL.md
│   │   └── elephant-goldfish-spec/SKILL.md
│   ├── specs/                         # Spec-driven plans & cold-review checklists
│   │   └── 001-harness-checklist.spec.md
│   ├── scripts/
│   │   └── check-harness.mjs          # Deterministic invariant checker with agent-fix hints
│   └── hooks/
│       └── verify-after-edit.sh       # Post-edit / pre-commit verification hook
└── src/
    ├── styles/tokens.css              # CSS custom properties synced with .harness/DESIGN.md
    ├── components/ui/                 # Design-system primitives (Button, Card + colocated tests)
    ├── features/harness-status/       # Domain feature (HarnessChecklist + colocated tests)
    └── App.tsx                        # Live workbench demonstrating the harness
```

---

## The 5 Harness Pillars Included

| Pillar | Where It Lives | Inspired By | What It Prevents |
| :--- | :--- | :--- | :--- |
| **1. Feedforward Contract** | `.harness/AGENTS.md` | `google/styleguide` & `google-gemini/gemini-cli` | Context bloat, inconsistent state patterns, boundary violations |
| **2. Machine + Human Design Spec** | `.harness/DESIGN.md` ↔ `src/styles/tokens.css` | `google-labs-code/design.md` | UI/color drift, hardcoded `#hex` literals, contrast bugs |
| **3. Procedural Skills** | `.harness/skills/*/SKILL.md` | `google/skills` | Ad-hoc component creation; encodes repeatable team workflows |
| **4. Spec & Cold Review** | `.harness/specs/` + `elephant-goldfish-spec` | `google/elephant-goldfish-model` | Conversational assumption drift—fresh "Goldfish" review catches gaps before code |
| **5. Deterministic Gates & Browser Eyes** | `.harness/scripts/check-harness.mjs`, `biome.json`, `.mcp.json` | `ChromeDevTools/chrome-devtools-mcp` | Silent regressions; verifies DOM, a11y tree, console, and build automatically |

### What `npm run harness:check` Enforces
1. **Token Sync**: Every `--color-*` token in `.harness/DESIGN.md` matches `src/styles/tokens.css` 1:1.
2. **UI Primitive Boundary**: `src/features/` cannot render raw `<button>` tags—must use `@/components/ui/Button`.
3. **No Hardcoded Hex Colors**: Components and features must use `var(--color-*)` tokens.
4. **Test Colocation**: Every component in `src/components/ui/` and `src/features/` has a colocated `*.test.tsx`.
5. **Root Hygiene**: `README.md` stays the sole `.md` file at project root.

---

## Day-1 Playbook (Using This in Your New Role)

1. **Adapt `.harness/AGENTS.md`**: Swap in your team's router, data-fetching library (e.g., TanStack Query), and UI kit (e.g., shadcn/radix). Keep it under 100 lines.
2. **Import Your Brand into `.harness/DESIGN.md`**: Replace the YAML color/typography tokens and sync `src/styles/tokens.css`.
3. **Spec Non-Trivial Features First**: Use `.harness/skills/elephant-goldfish-spec/SKILL.md` to write a short spec in `.harness/specs/` and review it in a fresh agent session before writing code.
4. **Gate Every Agent Task with `npm run verify`**: Make `verify` (or `.harness/hooks/verify-after-edit.sh`) the non-negotiable completion bar.
5. **Inspect Rendered UI with Chrome DevTools MCP**: Connect Gemini CLI, Cursor, or Claude Code to `.mcp.json` and run `.harness/skills/chrome-devtools-verify/SKILL.md` to catch layout, console, and accessibility issues.

---

## Extending with AI/ML Links

When your frontend connects to AI backends or client-side ML, the remaining ecosystem tools plug cleanly into this harness:
- **Structured AI Backend / Agents**: Use `google/adk-python` + `google/langextract` + `google-gemini/cookbook` behind typed API contracts documented in `.harness/specs/`.
- **On-Device Browser Vision/Audio**: Wrap `google-ai-edge/mediapipe` inside a dedicated `src/features/<ai-feature>/` module with strict UI primitive boundaries and browser MCP verification.
