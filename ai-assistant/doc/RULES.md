# Workspace Rules

## Table of Contents

- [1. Root and AI Assistant Layout](#1-root-and-ai-assistant-layout)
- [2. Startup, First-Time Template Init, and State Sync](#2-startup-first-time-template-init-and-state-sync)
- [3. Documentation, Naming, and Link Rules](#3-documentation-naming-and-link-rules)
- [4. Daily Logging and Link-Only Chat Rule](#4-daily-logging-and-link-only-chat-rule)
- [5. Workflow, Resources, and Git Rules](#5-workflow-resources-and-git-rules)

---

## 1. Root and AI Assistant Layout

- **Root contents:** [`AGENTS.md`](../../AGENTS.md), [`ai-assistant/`](../), [`README.md`](../../README.md), and [`.gitignore`](../../.gitignore), alongside `projects/` and `resources/` when present.
- **No deprecated `.agents/` folder:** The `.agents/` folder is deprecated in Google Antigravity IDE. Do not create or recreate `.agents/` or `.agents/rules/workspace-rules.md`; keep always-on rules in [`AGENTS.md`](../../AGENTS.md) and [`RULES.md`](RULES.md).
- **Strict `ai-assistant/` layout:** [`ai-assistant/`](../) contains ONLY two folders: [`doc/`](.) and [`logs/`](../logs/). Never place loose `.md` files in the `ai-assistant/` root.
- **Documentation folder (`ai-assistant/doc/`):** Holds [`RULES.md`](RULES.md), [`PROJECT_STATE.md`](PROJECT_STATE.md), [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md), [`ENVIRONMENT.md`](ENVIRONMENT.md), ordered reference guides (`01-...md`, `02-...md`), and [`temp-prompts/`](temp-prompts/) for standalone reusable task prompts.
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
- **State sync boundary:** Do not alter `projects/` during a global state sync unless explicitly instructed.
- **Keep `README.md` current:** Update [`README.md`](../../README.md) with a `## Table of Contents`, a `How to Use Rules and Tasks` section (linking every saved task/prompt in [`temp-prompts/`](temp-prompts/) so any user can find it), `Chat Pick-Up & Hand-Off Prompts`, and a newest-first `Activity Log` (`YYYY-MM-DD`).

---

## 3. Documentation, Naming, and Link Rules

- **Table of Contents:** Start every created or updated `.md` file (except [`AGENTS.md`](../../AGENTS.md)) with `## Table of Contents` using working, descriptive anchor links.
- **Relative links only inside `.md` files:** Format every link inside `.md` files as a clean relative clickable Markdown link. Never use `file:///Users/...` absolute paths or raw unlinked addresses inside `.md` files.
- **Plain, concise, bullet-point English:** Write concisely, clearly, and accurately using short, summarized sentences. Use bullet points whenever possible in any file with plain English (especially daily log files).
- **Clear language & skimmable bullet style (all `.md` files):**
  - Write every `.md` file in clear, simple, easy-to-understand English—avoid hard words unless truly necessary.
  - When a difficult word is necessary, add a simple synonym in parentheses right after it, but do not overdo it (at most 1–3 difficult words per `.md` file).
  - Format every `.md` file concisely using categorized bullet lists (not wordy paragraphs) so the user can skim quickly and decide next steps.
- **File naming:** Use `lowercase-with-dashes` (`kebab-case`) for new folders and files, and `01-...md`, `02-...md` ordering inside `doc/` folders. Keep required uppercase entry points (`README.md`, `AGENTS.md`, `RULES.md`, `PROJECT_STATE.md`, `LATEST_CHECKPOINT.md`, `ENVIRONMENT.md`).

---

## 4. Daily Logging and Link-Only Chat Rule

- **Save every full response:** Write the complete detailed response (changes, decisions, outputs, next steps) to `ai-assistant/logs/YYYY-MM-DD/<n>.md` (`1.md`, `2.md`, ...).
- **Link-only chat reply:** Reply in chat ONLY with a single clickable link to that daily log file. Include no extra chat text or summaries unless the user explicitly asks for a direct chat answer.

---

## 5. Workflow, Resources, and Git Rules

- **`resources/` is strictly read-only:** Never create, edit, move, rename, delete, `git add`, or `git commit` anything inside `resources/`.
- **Plan before acting:** Plan first and wait for `"go"` before writing implementation code or building deliverables. Make minimal edits, ask only non-technical questions, and never fabricate metrics or outputs.
- **User overrides & conflicts:** Explicit user instructions always override workspace rules. If a request conflicts with an existing rule or boundary, ask the user to confirm before acting; once approved, proceed.
- **Clone and nested-repo hygiene:** Exclude `projects/*` (with `!projects/.gitkeep`), `**/github-clone/`, `projects/**/github-clone/`, and `resources/**/github-clone/` in [`.gitignore`](../../.gitignore). Keep standalone nested Git repos inside `projects/<repo-name>/` completely separate from the harness repo, and **leave AI edits inside `projects/**/github-clone/` UNCOMMITTED for `git diff` review**.
- **Multi-root workspace file (`.code-workspace`):** For multi-nested repos inside `projects/`, maintain a root `<folder-name>.code-workspace` file with relative paths only (harness root `"."` named `"harness"`, plus every nested folder containing `.git/`). Validate JSON after edits, verify root [`.gitignore`](../../.gitignore) ignores nested repos while keeping `projects/.gitkeep` tracked, and never alter files inside `projects/<repo-name>/` during workspace registration. See [`multi-root-workspace-task.md`](temp-prompts/multi-root-workspace-task.md).
- **Multi-root workspace sync for nested Git repos in `resources/` (automatic):**
  - Maintain a single `<project-name>.code-workspace` file at the repository root using this exact structure so every Git repository inside `resources/` appears as a sibling root folder in the Explorer AND gets its own separate Git / Source Control panel (commits, diffs, branches, status):
    ```json
    {
      "folders": [
        {
          "name": "<parent-repo-name>",
          "path": "."
        }
      ],
      "settings": {
        "git.autoRepositoryDetection": true,
        "git.detectSubmodules": true,
        "git.detectWorktrees": true,
        "git.openRepositoryInParentFolders": "always",
        "git.repositoryScanMaxDepth": 5,
        "git.ignoredRepositories": [],
        "git.scanRepositories": [],
        "scm.alwaysShowRepositories": true,
        "scm.repositories.visible": 10
      }
    }
    ```
  - Keep `resources/` strictly read-only—never create, edit, move, rename, delete, `git add`, or `git commit` anything inside it.
- **Local-only Git (user pushes):**
  - If no local Git repo exists, initialize one (`git init`) and keep [`.gitignore`](../../.gitignore) updated properly based on the project's stack, secrets, logs, caches, and build outputs.
  - If a Git repo exists, always commit your changes locally right after making them with a proper, clear, short commit message.
  - **Never** run `git push`—only the user pushes (unless explicitly asked). Never print or commit secrets.
