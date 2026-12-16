# AI Agent Harness Template

## Table of Contents

- [Workspace Layout](#workspace-layout)
- [First-Time Setup](#first-time-setup)
- [New Chat / Resume](#new-chat--resume)
- [Session Hand-Off](#session-hand-off)
- [Activity Log](#activity-log)

---

## Workspace Layout

Copy this entire folder to bootstrap any new project with a standardized Google Antigravity AI agent harness:

```text
.
├── AGENTS.md                           # Core directives summary (@ai-assistant/doc/RULES.md)
├── .agents/rules/workspace-rules.md    # Always-on Antigravity rule
├── ai-assistant/
│   ├── doc/
│   │   ├── RULES.md                    # Canonical workspace rules
│   │   ├── PROJECT_STATE.md            # Living state & UNINITIALIZED_TEMPLATE flag
│   │   ├── LATEST_CHECKPOINT.md        # Fast resume checkpoint
│   │   ├── ENVIRONMENT.md              # Tooling & verification commands
│   │   └── 01-first-time-setup-and-workflows.md
│   └── logs/YYYY-MM-DD/<n>.md          # Sequential daily logs (1.md, 2.md, ...)
├── projects/                           # Isolated per-project workspaces
├── resources/                          # Strictly read-only user inputs
├── README.md                           # Human entry point & prompts
└── .gitignore                          # OS, secrets, caches, & github-clone ignores
```

Quick links: [`AGENTS.md`](AGENTS.md) | [`workspace-rules.md`](.agents/rules/workspace-rules.md) | [`RULES.md`](ai-assistant/doc/RULES.md) | [`PROJECT_STATE.md`](ai-assistant/doc/PROJECT_STATE.md) | [`LATEST_CHECKPOINT.md`](ai-assistant/doc/LATEST_CHECKPOINT.md) | [`ENVIRONMENT.md`](ai-assistant/doc/ENVIRONMENT.md) | [`01-first-time-setup-and-workflows.md`](ai-assistant/doc/01-first-time-setup-and-workflows.md) | [`projects/`](projects/) | [`resources/`](resources/)

---

## First-Time Setup

After copying this template to a new project folder, paste this prompt to initialize it and clear template logs:

```text
Read AGENTS.md, README.md, ai-assistant/doc/PROJECT_STATE.md, and ai-assistant/doc/LATEST_CHECKPOINT.md. This is a new project copied from the template: initialize it, clear ai-assistant/logs/, set Template Status to INITIALIZED, and ask for my project goal.
```

---

## New Chat / Resume

Start a fresh chat anytime with this prompt:

```text
Read README.md, ai-assistant/doc/PROJECT_STATE.md, ai-assistant/doc/LATEST_CHECKPOINT.md, and only the single most recent log in the latest ai-assistant/logs/YYYY-MM-DD/ folder, then continue with the next step.
```

---

## Session Hand-Off

Before switching chats mid-task, paste this prompt:

```text
Wrap up this session: update ai-assistant/doc/PROJECT_STATE.md, ai-assistant/doc/LATEST_CHECKPOINT.md, and README.md Activity Log, save the full summary to today's ai-assistant/logs/YYYY-MM-DD/<n>.md, commit locally without pushing, and reply only with the log link.
```

---

## Activity Log

- **2026-12-16:** Standardized whole repository as a copyable Antigravity AI agent harness template, removed nested template folder, migrated logs, and added `UNINITIALIZED_TEMPLATE` first-time initialization flag. See [daily log](ai-assistant/logs/2026-12-16/1.md).
- **2026-12-09:** Built and refined earlier template structure (adoption prompt, local-only Git, session handoff). See [migrated logs](ai-assistant/logs/2026-12-09/4.md).
