# Workspace Rules

## Table of Contents

- [1. Root and AI Assistant Layout](#1-root-and-ai-assistant-layout)
- [2. Startup, First-Time Template Init, and State Sync](#2-startup-first-time-template-init-and-state-sync)
- [3. Documentation, Naming, and Link Rules](#3-documentation-naming-and-link-rules)
- [4. Daily Logging and Link-Only Chat Rule](#4-daily-logging-and-link-only-chat-rule)
- [5. Workflow, Resources, and Git Rules](#5-workflow-resources-and-git-rules)

---

## 1. Root and AI Assistant Layout

- **Root contents:** [`AGENTS.md`](../../AGENTS.md), [`.agents/rules/workspace-rules.md`](../../.agents/rules/workspace-rules.md), [`ai-assistant/`](../), [`projects/`](../../projects/), [`resources/`](../../resources/), [`README.md`](../../README.md), and [`.gitignore`](../../.gitignore).
- **Strict `ai-assistant/` layout:** [`ai-assistant/`](../) contains ONLY two folders: [`doc/`](.) and [`logs/`](../logs/). Never place loose `.md` files in the `ai-assistant/` root.
- **Documentation folder (`ai-assistant/doc/`):** Holds [`RULES.md`](RULES.md), [`PROJECT_STATE.md`](PROJECT_STATE.md), [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md), [`ENVIRONMENT.md`](ENVIRONMENT.md), and ordered reference guides (`01-...md`, `02-...md`).
- **Logs folder (`ai-assistant/logs/`):** Holds daily folders `YYYY-MM-DD/` with sequentially numbered logs (`1.md`, `2.md`, ...).
- **Projects folder (`projects/`):** Holds isolated per-project workspaces.

---

## 2. Startup, First-Time Template Init, and State Sync

- **Startup read order:** On startup or resume, read [`README.md`](../../README.md), [`PROJECT_STATE.md`](PROJECT_STATE.md), [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md), and ONLY the single most recent `.md` file in the latest `ai-assistant/logs/YYYY-MM-DD/` folder.
- **First-time template initialization:** Check `Template Status` in [`PROJECT_STATE.md`](PROJECT_STATE.md). If it is `UNINITIALIZED_TEMPLATE` and you are starting a new project from this template:
  1. Delete all existing `YYYY-MM-DD/` folders inside [`ai-assistant/logs/`](../logs/) (keep `.gitkeep`) **only this once**.
  2. Set `Template Status` to `INITIALIZED` and fill in the new project name and goal in [`PROJECT_STATE.md`](PROJECT_STATE.md).
  3. Reset [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md) and the `Activity Log` in [`README.md`](../../README.md) for the new project.
  4. Write the first session log to `ai-assistant/logs/YYYY-MM-DD/1.md`.
  5. Commit the initialized state locally.
  *(Once `Template Status` is `INITIALIZED`, **never** clear, prune, or delete logs in [`ai-assistant/logs/`](../logs/) unless explicitly asked. When maintaining the template repository itself, keep `Template Status: UNINITIALIZED_TEMPLATE`.)*
- **State sync boundary:** Do not alter [`projects/`](../../projects/) during a global state sync unless explicitly instructed.
- **Keep `README.md` current:** Update [`README.md`](../../README.md) with a newest-first `Activity Log` (`YYYY-MM-DD`), a `New Chat / Resume` prompt, and a `Session Hand-Off` prompt.

---

## 3. Documentation, Naming, and Link Rules

- **Table of Contents:** Start every created or updated `.md` file (except [`AGENTS.md`](../../AGENTS.md) and [`.agents/rules/workspace-rules.md`](../../.agents/rules/workspace-rules.md)) with `## Table of Contents` using working, descriptive anchor links.
- **Relative links only inside `.md` files:** Format every link inside `.md` files as a clean relative clickable Markdown link. Never use local machine paths or raw unlinked paths.
- **Plain B2-level English:** Write concisely with short sentences and accurate facts.
- **File naming:** Use `lowercase-with-dashes` (`kebab-case`) for new folders and files, and `01-...md`, `02-...md` ordering inside `doc/` folders. Keep required uppercase entry points (`README.md`, `AGENTS.md`, `RULES.md`, `PROJECT_STATE.md`, `LATEST_CHECKPOINT.md`, `ENVIRONMENT.md`).

---

## 4. Daily Logging and Link-Only Chat Rule

- **Save every full response:** Write the complete detailed response to `ai-assistant/logs/YYYY-MM-DD/<n>.md` (`1.md`, `2.md`, ...).
- **Link-only chat reply:** Reply in chat ONLY with a single clickable link to that daily log file. Include no extra chat text or summaries unless the user explicitly asks for a direct chat answer.

---

## 5. Workflow, Resources, and Git Rules

- **`resources/` is strictly read-only:** Never create, edit, move, rename, delete, `git add`, or `git commit` anything inside [`resources/`](../../resources/).
- **Plan before acting:** Plan first and wait for `"go"` before writing implementation code or building deliverables. Make minimal edits, ask only non-technical questions, and never fabricate metrics or outputs.
- **User overrides & conflicts:** Explicit user instructions always override workspace rules. If a request conflicts with an existing rule or boundary, ask the user to confirm before acting; once approved, proceed.
- **Clone and nested-repo hygiene:** Keep `**/github-clone/`, `projects/**/github-clone/`, and `resources/**/github-clone/` in [`.gitignore`](../../.gitignore). Verify no nested `.git` directories exist inside [`projects/`](../../projects/).
- **Local-only Git (user pushes):**
  - If no local Git repo exists, initialize one (`git init`) and keep [`.gitignore`](../../.gitignore) updated properly based on the project's stack, secrets, logs, caches, and build outputs.
  - If a Git repo exists, always commit locally after each logical change with a clear, short message.
  - **Never** run `git push`—only the user pushes (unless explicitly asked). Never print or commit secrets.
