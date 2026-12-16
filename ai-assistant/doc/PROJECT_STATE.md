# Project State

## Table of Contents

- [Template Initialization Flag](#template-initialization-flag)
- [Current Status](#current-status)
- [Completed Recently](#completed-recently)
- [Active Decisions and Constraints](#active-decisions-and-constraints)
- [Next Immediate Step](#next-immediate-step)

---

## Template Initialization Flag

- **Template Status:** `UNINITIALIZED_TEMPLATE`
- **Rule:** When starting a new project from this template (`UNINITIALIZED_TEMPLATE`), clear [`ai-assistant/logs/`](../logs/) (keep `.gitkeep`) **only once**, change `Template Status` to `INITIALIZED`, reset [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md) and [`README.md`](../../README.md), and log `1.md` for the new project. Once `INITIALIZED`, **never** clear or delete [`ai-assistant/logs/`](../logs/).

---

## Current Status

- **Project Name:** AI Agent Harness Template
- **Status:** Template Ready
- **Git Mode:** `local-only` (commit locally after changes; push only when explicitly asked)
- **Last Updated:** `2026-12-16`

---

## Completed Recently

- Upgraded repository root to the standardized Antigravity AI agent harness layout ([`AGENTS.md`](../../AGENTS.md), [`.agents/rules/workspace-rules.md`](../../.agents/rules/workspace-rules.md), [`ai-assistant/`](../), [`projects/`](../../projects/), [`resources/`](../../resources/), [`README.md`](../../README.md), [`.gitignore`](../../.gitignore)).
- Removed the nested `ai-harness-engineering-template-project/`, `_agent/`, and `work/` folders so the entire repository is directly copyable.
- Migrated prior logs into [`ai-assistant/logs/2026-12-09/`](../logs/2026-12-09/4.md) and added the `UNINITIALIZED_TEMPLATE` first-time initialization protocol.

---

## Active Decisions and Constraints

- Keep `Template Status` as `UNINITIALIZED_TEMPLATE` while maintaining this template repository.
- Keep [`resources/`](../../resources/) strictly read-only and excluded from `git add` and `git commit`.
- Keep [`ai-assistant/`](../) limited to `doc/` and `logs/` with zero loose `.md` files in its root.

---

## Next Immediate Step

- Copy this repository to start a new project and run the First-Time Setup prompt in [`README.md`](../../README.md), or request further template refinements.
