@ai-assistant/doc/RULES.md

# AGENTS.md — Core Directives Summary

- **Startup / Resume:** Read [`README.md`](README.md), [`ai-assistant/doc/PROJECT_STATE.md`](ai-assistant/doc/PROJECT_STATE.md), [`ai-assistant/doc/LATEST_CHECKPOINT.md`](ai-assistant/doc/LATEST_CHECKPOINT.md), and ONLY the single most recent `.md` file in the latest `ai-assistant/logs/YYYY-MM-DD/` folder.
- **First-Time Template Initialization:** Check `Template Status` in [`ai-assistant/doc/PROJECT_STATE.md`](ai-assistant/doc/PROJECT_STATE.md). If it is `UNINITIALIZED_TEMPLATE` and you are starting a new project from this template, clear [`ai-assistant/logs/`](ai-assistant/logs/) (keep `.gitkeep`) **only once**, set `Template Status` to `INITIALIZED`, reset the checkpoint and activity log, and start fresh at `ai-assistant/logs/YYYY-MM-DD/1.md`. Once `INITIALIZED`, **never** delete or clean up `ai-assistant/logs/`.
- **Workspace Boundaries:** [`ai-assistant/`](ai-assistant/) contains ONLY `doc/` and `logs/`. Keep all project work inside [`projects/`](projects/). Keep [`resources/`](resources/) strictly read-only (never edit or `git add` anything inside it). Do not alter [`projects/`](projects/) during a global state sync unless asked.
- **Daily Logging & Chat:** Save every full detailed response to `ai-assistant/logs/YYYY-MM-DD/<n>.md` (`1.md`, `2.md`, ...). Reply in chat ONLY with a single clickable link to that daily log file.
- **Workflow & Git:** Plan first and wait for `"go"` before writing implementation code or deliverables. If no local Git repo exists, run `git init` and keep [`.gitignore`](.gitignore) updated for the project's details; if a Git repo exists, always commit locally after each logical change. **Never** run `git push` (only the user pushes), and never print or commit secrets.
