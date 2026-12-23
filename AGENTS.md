@[Workspace Rules](ai-assistant/doc/RULES.md)

# AGENTS.md — Core Directives Summary

- **Startup / Resume:** Read [`README.md`](README.md), [`ai-assistant/doc/PROJECT_STATE.md`](ai-assistant/doc/PROJECT_STATE.md), [`ai-assistant/doc/LATEST_CHECKPOINT.md`](ai-assistant/doc/LATEST_CHECKPOINT.md), and ONLY the single most recent `.md` file in the latest `ai-assistant/logs/YYYY-MM-DD/` folder.
- **First-Time Template Initialization:** Check `Template Status` in [`ai-assistant/doc/PROJECT_STATE.md`](ai-assistant/doc/PROJECT_STATE.md). If it is `UNINITIALIZED_TEMPLATE` and you are starting a new project from this template, clear [`ai-assistant/logs/`](ai-assistant/logs/) (keep `.gitkeep`) **only once**, set `Template Status` to `INITIALIZED`, reset the checkpoint and activity log, and start fresh at `ai-assistant/logs/YYYY-MM-DD/1.md`. Once `INITIALIZED`, **never** delete or clean up `ai-assistant/logs/`.
- **Workspace Boundaries:** [`ai-assistant/`](ai-assistant/) contains ONLY `doc/` and `logs/`. Store standalone reusable task prompts inside [`ai-assistant/doc/temp-prompts/`](ai-assistant/doc/temp-prompts/). Do not create deprecated `.agents/`. Keep all project work inside `projects/`. Keep `resources/` strictly read-only (never create, edit, move, rename, delete, `git add`, or `git commit` anything inside it). Do not alter `projects/` during a global state sync unless asked.
- **Documentation & Links:** Start every created or updated `.md` file (except `AGENTS.md`) with `## Table of Contents` using descriptive anchor links. Whenever asked to keep a task or prompt in mind, save it in [`ai-assistant/doc/temp-prompts/`](ai-assistant/doc/temp-prompts/) and list it in [`README.md`](README.md) under `## Table of Contents` so any user can find it. Use clean relative clickable Markdown links only (never `file:///Users/...` or raw unlinked addresses). Write concisely, clearly, and accurately in short summaries, using bullet points whenever possible in plain-English files (such as logs).
- **Clear language & skimmable bullet style (all `.md` files):**
  - Write every `.md` file in clear, simple, easy-to-understand English—avoid hard words unless truly necessary.
  - When a difficult word is necessary, add a simple synonym in parentheses right after it, but do not overdo it (at most 1–3 difficult words per `.md` file).
  - Format every `.md` file concisely using categorized bullet lists (not wordy paragraphs) so the user can skim quickly and decide next steps.
- **Daily Logging & Chat:** Save every full detailed response (changes, decisions, outputs, next steps) to `ai-assistant/logs/YYYY-MM-DD/<n>.md` (`1.md`, `2.md`, ...). Reply in chat ONLY with a single clickable link to that daily log file.
- **Workflow & Git:** Plan first and wait for `"go"` before writing implementation code or deliverables. Explicit user instructions always override rules—if a request conflicts with a rule, ask before acting and proceed if approved. Keep `projects/*` (with `!projects/.gitkeep`), `**/github-clone/`, `projects/**/github-clone/`, and `resources/**/github-clone/` in [`.gitignore`](.gitignore), and leave AI edits inside `projects/**/github-clone/` UNCOMMITTED for `git diff` review. If no local Git repo exists, run `git init`; if one exists, commit changes locally right after making them with a clear short message. **Never** run `git push` unless explicitly asked, and never print or commit secrets.

## Nested Git Repositories (`projects/`)

- **Workspace layout:**
  - [`AGENTS.md`](AGENTS.md) — Harness rules and instructions (read first).
  - [`README.md`](README.md) — Workspace overview.
  - [`ai-assistant/`](ai-assistant/) — Harness state, logs, memory, and workflow artifacts.
  - [`projects/`](projects/) — Contains one or more standalone GitHub repositories, each with its own independent `.git/` history and remote.
- **Strict repository separation:**
  - Keep the harness repo and every repo inside `projects/<repo-name>/` completely separate.
  - Never commit or push `projects/<repo-name>/` source files to the harness repo.
  - Never place harness files (`AGENTS.md`, `ai-assistant/` logs, notes, or state) inside `projects/<repo-name>/`.
- **Git command discipline:**
  - Run all project-related Git operations (`status`, branches, commits, pulls, pushes, PRs) **only** from inside `projects/<repo-name>/`.
  - Before any state-changing Git command (commit, branch, push, reset, rebase), verify the target repo with `pwd` and `git remote -v`.
- **Startup order:** Read [`AGENTS.md`](AGENTS.md) and relevant files in [`ai-assistant/`](ai-assistant/) first, then inspect the target repository inside [`projects/`](projects/).
- **Multi-root workspace file (`.code-workspace`):**
  - When working with nested standalone Git repos inside `projects/`, maintain a root `<folder-name>.code-workspace` file using relative paths only.
  - Include the harness root (`"."`) named `"harness"` and every nested standalone Git repo inside `projects/` (skip folders without `.git/`).
  - Validate the `.code-workspace` JSON after creation or updates, keep nested repos ignored in root [`.gitignore`](.gitignore) (keeping `projects/.gitkeep` tracked), and do not modify files inside `projects/<repo-name>/`.
  - Reusable prompts: [`multi-root-workspace-task.md`](ai-assistant/doc/temp-prompts/multi-root-workspace-task.md).
- **Multi-root workspace sync for nested Git repos in `resources/` (automatic):**
  - Maintain a single `<project-name>.code-workspace` file at the repo root with `"folders": [{ "name": "<parent-repo-name>", "path": "." }]` plus each nested Git repo in `resources/` as a sibling root folder, and Git/SCM settings (`git.autoRepositoryDetection`, `git.detectSubmodules`, `git.detectWorktrees`, `git.openRepositoryInParentFolders: "always"`, `git.repositoryScanMaxDepth: 5`, `git.ignoredRepositories: []`, `git.scanRepositories: []`, `scm.alwaysShowRepositories: true`, `scm.repositories.visible: 10`).
  - Keep `resources/` strictly read-only (never edit inside it). Full exact JSON template: [`RULES.md`](ai-assistant/doc/RULES.md).
