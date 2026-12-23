# AI Agent Harness Template

## Table of Contents

- [How to Use Rules and Tasks](#how-to-use-rules-and-tasks)
- [Chat Pick-Up & Hand-Off Prompts](#chat-pick-up--hand-off-prompts)
- [Workspace Layout](#workspace-layout)
- [Activity Log](#activity-log)

---

## How to Use Rules and Tasks

- **Always-On Rules:** [`AGENTS.md`](AGENTS.md) inlines [`ai-assistant/doc/RULES.md`](ai-assistant/doc/RULES.md) automatically in every Antigravity chat.
- **First-Time Setup:** Run when bootstrapping a new project from this template (`UNINITIALIZED_TEMPLATE` → `INITIALIZED`).
- **New Chat / Resume:** Run at the start of a new chat to load state, checkpoint, and only the latest daily log.
- **Session Hand-Off:** Run before switching chats to sync state, log the session, and commit locally.
- **Add Rule Task ([`add-rule-task.md`](ai-assistant/doc/temp-prompts/add-rule-task.md)):** Use to add a new rule to [`AGENTS.md`](AGENTS.md) and [`RULES.md`](ai-assistant/doc/RULES.md), sync docs, log, and commit locally. Store each standalone prompt in its own file inside [`ai-assistant/doc/temp-prompts/`](ai-assistant/doc/temp-prompts/).
- **Multi-Root Workspace Task ([`multi-root-workspace-task.md`](ai-assistant/doc/temp-prompts/multi-root-workspace-task.md)):** Use to create a root `<folder-name>.code-workspace` file for nested standalone Git repos inside `projects/` or register a newly cloned nested repo in an existing `.code-workspace`.

---

## Chat Pick-Up & Hand-Off Prompts

### First-Time Setup

After copying this template to a new project folder, paste this prompt to initialize it and clear template logs:

```text
Read AGENTS.md, README.md, ai-assistant/doc/PROJECT_STATE.md, and ai-assistant/doc/LATEST_CHECKPOINT.md. This is a new project copied from the template: initialize it, clear ai-assistant/logs/ (keep .gitkeep), set Template Status to INITIALIZED, and ask for my project goal.
```

### New Chat / Resume

Start a fresh chat anytime with this prompt:

```text
Read README.md, ai-assistant/doc/PROJECT_STATE.md, ai-assistant/doc/LATEST_CHECKPOINT.md, and only the single most recent .md file in the latest ai-assistant/logs/YYYY-MM-DD/ folder, then continue with the next step.
```

### Session Hand-Off

Before switching chats mid-task, paste this prompt:

```text
Wrap up this session: update ai-assistant/doc/PROJECT_STATE.md, ai-assistant/doc/LATEST_CHECKPOINT.md, and README.md Activity Log, save the full summary to today's ai-assistant/logs/YYYY-MM-DD/<n>.md, commit locally without pushing, and reply only with the log link.
```

### Add Rule Task

Standalone prompt file: [`ai-assistant/doc/temp-prompts/add-rule-task.md`](ai-assistant/doc/temp-prompts/add-rule-task.md) (copy into any project using this template).

```text
Go do add rule task: read AGENTS.md and ai-assistant/doc/RULES.md, add this rule to both with zero rule loss, update README.md, ai-assistant/doc/PROJECT_STATE.md, and ai-assistant/doc/LATEST_CHECKPOINT.md if needed, save a concise bullet-point summary to today's next ai-assistant/logs/YYYY-MM-DD/<n>.md, commit locally with a concise accurate message without pushing, and reply only with the log link. Rule: <describe rule here>
```

### Multi-Root Workspace Prompts (Nested Repos in `projects/`)

Standalone prompt file: [`ai-assistant/doc/temp-prompts/multi-root-workspace-task.md`](ai-assistant/doc/temp-prompts/multi-root-workspace-task.md).

#### Prompt 1 — One-Time Setup for a Harness Project

```text
Set up a multi-root .code-workspace file in the root of this harness repository named <folder-name>.code-workspace using relative paths only. Include the harness root (".") named "harness" and every nested standalone Git repository found inside projects/ (skip folders without .git/). Ensure root .gitignore ignores nested repos inside projects/ (projects/*/) while keeping projects/.gitkeep tracked. Validate the JSON, commit the harness changes locally without pushing, and reply only with the daily log link explaining that I just need to open the .code-workspace file once via File -> Open Workspace from File...
```

#### Prompt 2 — Add a New Nested Repo to an Existing Harness

```text
Add the new nested repository projects/<repo-name>/ to the existing *.code-workspace file at the root of this harness (using a relative path and matching the existing naming style). Verify that projects/<repo-name>/ is ignored by the root .gitignore (via projects/*/ or an explicit entry) without modifying anything inside projects/<repo-name>/. Validate the .code-workspace JSON, update the harness docs if needed, commit the harness changes locally without pushing, and reply only with the daily log link.
```

---

## Workspace Layout

Copy this entire folder to bootstrap any new project with a standardized Google Antigravity AI agent harness:

```text
.
├── AGENTS.md                           # Always-on rule (@[Workspace Rules](ai-assistant/doc/RULES.md))
├── ai-assistant/
│   ├── doc/
│   │   ├── RULES.md                    # Canonical workspace rules
│   │   ├── PROJECT_STATE.md            # Living state & UNINITIALIZED_TEMPLATE flag
│   │   ├── LATEST_CHECKPOINT.md        # Fast resume checkpoint
│   │   ├── ENVIRONMENT.md              # Tooling & verification commands
│   │   └── temp-prompts/               # Standalone reusable task prompts
│   │       ├── add-rule-task.md        # Reusable Add Rule Task prompt
│   │       └── multi-root-workspace-task.md # Multi-root .code-workspace prompts
│   └── logs/YYYY-MM-DD/<n>.md          # Sequential daily logs (1.md, 2.md, ...)
├── projects/                           # Standalone nested GitHub repos (gitignored except .gitkeep)
│   └── .gitkeep                        # Keeps empty projects/ directory tracked in template
├── resources/                          # Strictly read-only user inputs (added per project)
├── README.md                           # Human entry point & prompts
└── .gitignore                          # OS, secrets, caches, & github-clone ignores
```

> **Note:** External GitHub repositories are cloned directly into `projects/` and are gitignored by the harness repo (only `projects/.gitkeep` is tracked).

Quick links: [`AGENTS.md`](AGENTS.md) | [`RULES.md`](ai-assistant/doc/RULES.md) | [`PROJECT_STATE.md`](ai-assistant/doc/PROJECT_STATE.md) | [`LATEST_CHECKPOINT.md`](ai-assistant/doc/LATEST_CHECKPOINT.md) | [`ENVIRONMENT.md`](ai-assistant/doc/ENVIRONMENT.md) | [`temp-prompts/`](ai-assistant/doc/temp-prompts/) | [`ai-assistant/logs/`](ai-assistant/logs/) | [`.gitignore`](.gitignore)

---

## Activity Log

- **2026-12-23:** Added the automatic multi-root `.code-workspace` sync rule for nested Git repos in `resources/` to `AGENTS.md` and `RULES.md`. See [daily log](ai-assistant/logs/2026-12-23/2.md).
- **2026-12-23:** Added the clear language and skimmable bullet style rule for all `.md` files to `AGENTS.md` and `RULES.md`. See [daily log](ai-assistant/logs/2026-12-23/1.md).
- **2026-12-21:** Added multi-root `.code-workspace` rule to `AGENTS.md` and `RULES.md`, saved [`multi-root-workspace-task.md`](ai-assistant/doc/temp-prompts/multi-root-workspace-task.md), and listed both prompts in `README.md`. See [daily log](ai-assistant/logs/2026-12-21/11.md).
- **2026-12-21:** Added `projects/.gitkeep`, updated `.gitignore` to ignore `projects/*` except `.gitkeep`, added `Nested Git Repositories (projects/)` section to `AGENTS.md` (and updated `RULES.md`), and noted nested repos in `README.md`. See [daily log](ai-assistant/logs/2026-12-21/9.md).

- **2026-12-21:** Moved `temp-prompts/` into [`ai-assistant/doc/temp-prompts/`](ai-assistant/doc/temp-prompts/), restored `ai-assistant/` to `doc/` and `logs/` only, and added rule to list all saved tasks in `README.md` with a TOC. See [daily log](ai-assistant/logs/2026-12-21/6.md).
- **2026-12-21:** Added [`ai-assistant/doc/temp-prompts/add-rule-task.md`](ai-assistant/doc/temp-prompts/add-rule-task.md) and documented how to use rules and tasks in `README.md`. See [daily log](ai-assistant/logs/2026-12-21/5.md).
- **2026-12-21:** Added concise bullet-point writing rule to `AGENTS.md` and `RULES.md`, and added the `Add Rule Task` prompt to `README.md`. See [daily log](ai-assistant/logs/2026-12-21/4.md).
- **2026-12-21:** Aligned workspace with native Google Antigravity IDE conventions: updated `AGENTS.md` to inline `@[Workspace Rules](ai-assistant/doc/RULES.md)`, removed stale `.agents/` references, reconciled `RULES.md` defaults, created `.gitignore` and `ai-assistant/logs/`, reorganized `README.md` with `Chat Pick-Up & Hand-Off Prompts`, fixed all relative links, and initialized local Git. See [daily log](ai-assistant/logs/2026-12-21/1.md).
- **2026-12-19:** Reinforced one-time log-clearing guard, local-only Git rules, and User Overrides & Conflicts rule; saved session hand-off.
- **2026-12-16:** Standardized whole repository as a copyable Antigravity AI agent harness template, removed nested template folder, migrated logs, and added `UNINITIALIZED_TEMPLATE` first-time initialization flag.
- **2026-12-09:** Built and refined earlier template structure (adoption prompt, local-only Git, session handoff).
