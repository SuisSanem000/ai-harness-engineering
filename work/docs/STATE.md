# Project State

Living status and session-handoff state for the outer `ai-harness-engineering` workspace (`<= 150` lines).

## Table of Contents

- [Current Status](#current-status)
- [Completed Recently](#completed-recently)
- [Active Decisions & Constraints](#active-decisions--constraints)
- [Next Immediate Step](#next-immediate-step)

---

## Current Status

- **Status:** `Active` — maintaining and refining `ai-harness-engineering-template-project/`
- **Git Mode:** `local-only` *(always commit locally; push only when explicitly asked)*
- **Last Updated:** `2026-12-09`

---

## Completed Recently

- Merged existing-project adoption prompt into [`ai-harness-engineering-template-project/.harness/AGENTS.md`](../../ai-harness-engineering-template-project/.harness/AGENTS.md) and simplified [`README.md`](../../ai-harness-engineering-template-project/README.md).
- Updated [`core-ai-agent-rules.md`](../../ai-harness-engineering-template-project/_agent/rules/core-ai-agent-rules.md) and [`.harness/AGENTS.md`](../../ai-harness-engineering-template-project/.harness/AGENTS.md) to always initialize a local Git repo and commit locally after every change.
- Added automatic Session Context & State Handoff across both the template (`_agent/rules/core-ai-agent-rules.md`, `.harness/AGENTS.md`, `work/docs/STATE.md`, `README.md`) and outer project (`_agent/rules/core-ai-agent-rules.md`, `work/docs/STATE.md`).

---

## Active Decisions & Constraints

- Keep [`ai-harness-engineering-template-project/`](../../ai-harness-engineering-template-project/) clean, self-contained, and copyable with `README.md` as the only `.md` file in its root.
- Keep [`resources/`](../../resources/) strictly read-only.
- Run `bash .harness/scripts/check-harness.sh` inside `ai-harness-engineering-template-project/` after any template change.

---

## Next Immediate Step

- Continue refining [`ai-harness-engineering-template-project/`](../../ai-harness-engineering-template-project/) as requested, or copy it into a target project and run `.harness/AGENTS.md`.
