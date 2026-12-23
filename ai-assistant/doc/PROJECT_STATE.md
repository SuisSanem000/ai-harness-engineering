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
- **Last Updated:** `2026-12-23`

---

## Completed Recently

- Added the automatic multi-root `.code-workspace` sync rule for nested Git repos in `resources/` to [`AGENTS.md`](../../AGENTS.md) and [`RULES.md`](RULES.md).
- Added the clear language and skimmable bullet style rule for all `.md` files to [`AGENTS.md`](../../AGENTS.md) and [`RULES.md`](RULES.md).
- Added nested Git repository support (`projects/.gitkeep`, `.gitignore` rules, `AGENTS.md`/`RULES.md` guidance) and multi-root `.code-workspace` prompts in [`multi-root-workspace-task.md`](temp-prompts/multi-root-workspace-task.md).

- Moved `temp-prompts/` into [`ai-assistant/doc/temp-prompts/`](temp-prompts/), restored `ai-assistant/` to `doc/` and `logs/` only, and added rule to list saved tasks in [`README.md`](../../README.md) with a TOC.
- Added [`ai-assistant/doc/temp-prompts/add-rule-task.md`](temp-prompts/add-rule-task.md) for standalone reuse across projects and added a `How to Use Rules and Tasks` guide to [`README.md`](../../README.md).
- Added the concise, short-summary, bullet-point writing rule to [`AGENTS.md`](../../AGENTS.md) and [`RULES.md`](RULES.md), and added the reusable `Add Rule Task` prompt to [`README.md`](../../README.md).
- Aligned workspace for 100% native Google Antigravity IDE compatibility: updated [`AGENTS.md`](../../AGENTS.md) to inline `@[Workspace Rules](ai-assistant/doc/RULES.md)`, removed all stale `.agents/` references, reconciled [`RULES.md`](RULES.md) defaults, created [`.gitignore`](../../.gitignore) and [`ai-assistant/logs/`](../logs/), updated [`README.md`](../../README.md) with `Chat Pick-Up & Hand-Off Prompts`, fixed all relative links, and initialized local Git.
- Reinforced the one-time log-clearing guard (`UNINITIALIZED_TEMPLATE` → `INITIALIZED`, then never clear logs), clarified local-only Git (`git init` + `.gitignore` + always commit, user pushes), and added the User Overrides & Conflicts rule.
- Upgraded repository root to the standardized Antigravity AI agent harness layout ([`AGENTS.md`](../../AGENTS.md), [`ai-assistant/`](../), [`README.md`](../../README.md), and [`.gitignore`](../../.gitignore)).
- Removed earlier nested template folders and added the `UNINITIALIZED_TEMPLATE` first-time initialization protocol.

---

## Active Decisions and Constraints

- Keep `Template Status` as `UNINITIALIZED_TEMPLATE` while maintaining this template repository.
- Keep `resources/` strictly read-only and excluded from `git add` and `git commit`.
- Do not create deprecated `.agents/` folders; keep always-on rules in [`AGENTS.md`](../../AGENTS.md) and [`RULES.md`](RULES.md).
- Keep [`ai-assistant/`](../) limited to `doc/` and `logs/` with zero loose `.md` files in its root; store reusable task prompts in [`ai-assistant/doc/temp-prompts/`](temp-prompts/).
- Leave AI edits inside `projects/**/github-clone/` uncommitted for `git diff` review.

---

## Next Immediate Step

- Copy this repository to start a new project and run the **First-Time Setup** prompt in [`README.md`](../../README.md), or request further template refinements.
