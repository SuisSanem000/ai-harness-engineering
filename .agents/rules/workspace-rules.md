---
trigger: always_on
---

# Always-On Workspace Rules

Follow [`ai-assistant/doc/RULES.md`](../../ai-assistant/doc/RULES.md) on every turn:

- **Startup:** Read [`README.md`](../../README.md), [`PROJECT_STATE.md`](../../ai-assistant/doc/PROJECT_STATE.md), [`LATEST_CHECKPOINT.md`](../../ai-assistant/doc/LATEST_CHECKPOINT.md), and only the single most recent `.md` file in the latest `ai-assistant/logs/YYYY-MM-DD/` folder.
- **First-Time Init:** If `Template Status` in [`PROJECT_STATE.md`](../../ai-assistant/doc/PROJECT_STATE.md) is `UNINITIALIZED_TEMPLATE` and a new project is starting from this template, clear `ai-assistant/logs/` (keep `.gitkeep`) **only once**, set `Template Status` to `INITIALIZED`, reset the checkpoint and activity log, and start at `ai-assistant/logs/YYYY-MM-DD/1.md`. Once `INITIALIZED`, **never** clear or delete `ai-assistant/logs/`.
- **Daily Logs & Link-Only Chat:** Save every full detailed response to `ai-assistant/logs/YYYY-MM-DD/<n>.md`. Reply in chat ONLY with a single clickable link to that log file.
- **Boundaries:** Keep [`resources/`](../../resources/) strictly read-only (never edit or `git add`). Do not alter [`projects/`](../../projects/) during global state syncs unless asked.
- **Workflow & Git:** Plan first and wait for `"go"` before coding or building deliverables. Explicit user instructions override rules—if a request conflicts with a rule, ask first and proceed if approved. If no local Git repo exists, run `git init` and keep [`.gitignore`](../../.gitignore) updated for the project; if a Git repo exists, always commit locally. **Never** run `git push` (only the user pushes), and never print or commit secrets.
- **Markdown Style:** Start every created or updated `.md` file (except `AGENTS.md` and `.agents/rules/*.md`) with `## Table of Contents`, use clean relative clickable links, and write concisely in plain B2-level English.
