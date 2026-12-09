# AI Harness Engineering — Universal Project Template

> **Harness Engineering in one line:** `Agent = Model + Harness`. Copy this template to bootstrap **any** project—software, writing, research, design, operations, or learning. Root harness files stay **locked**; all project work and work docs live inside [`work/`](work/).

## Table of Contents

- [Where to Start](#where-to-start)
- [New Chat Handoff](#new-chat-handoff)
- [How to Update from Your Resources](#how-to-update-from-your-resources)
- [Project Map](#project-map)
- [Locked Harness vs. Project Work](#locked-harness-vs-project-work)
- [Glossary](#glossary)

---

## Where to Start

[`.harness/AGENTS.md`](.harness/AGENTS.md) is the **single AI entry point** for both new projects and existing-project adoption:

- **Starting a new project:** Copy the contents of this template as your project root, optionally drop notes/links into [`resources/`](resources/), and tell your AI agent:

```text
Read .harness/AGENTS.md and start this project.
```

- **Adopting into an existing project:** Copy `ai-harness-engineering-template-project/` inside your existing project folder and tell your AI agent:

```text
Read ai-harness-engineering-template-project/.harness/AGENTS.md and adopt this harness into the project.
```

---

## New Chat Handoff

Start a fresh chat after each feature or milestone without losing context:

- **Before switching chats:** The agent updates [`work/docs/STATE.md`](work/docs/STATE.md) automatically after every finished task. If you stop mid-task, just say: `handoff` (or `wrap up` / `new chat`).
- **In the new chat:** Tell the agent:

```text
Read .harness/AGENTS.md, check work/docs/STATE.md, and continue with the next step.
```

---

## How to Update from Your Resources

Whenever you add new links, docs, or rules into [`resources/`](resources/) (read-only—see [`inbox.md`](resources/inbox.md)), tell your AI agent:

```text
I put new resources in resources/. Follow .harness/skills/resource-ingestion/SKILL.md to update work/docs/.
```

The agent will update [`work/docs/rules.md`](work/docs/rules.md), [`work/docs/PLAN.md`](work/docs/PLAN.md), and [`work/docs/STATE.md`](work/docs/STATE.md), and run [`check-harness.sh`](.harness/scripts/check-harness.sh).

---

## Project Map

```text
ai-harness-engineering-template-project/
├── README.md                                  # Locked: only .md file in root (human start guide)
├── .gitignore                                 # Locked: OS, editor, env, log, & cache ignores
├── .gemini/settings.json                      # Locked: context pointer for CLI agents
├── _agent/                                    # Locked: universal always-on agent rules
│   └── rules/core-ai-agent-rules.md
├── .harness/                                  # Locked: AI entry point, skills, specs, & checks
│   ├── AGENTS.md                              # Single AI entry point (<= 100 lines)
│   ├── skills/
│   │   ├── resource-ingestion/SKILL.md        # Canonical workflow to ingest resources/
│   │   └── spec-and-cold-review/SKILL.md      # Spec & cold-review workflow
│   ├── specs/000-template-spec.md             # Locked spec template (copy into work/docs/ for complex work)
│   └── scripts/check-harness.sh               # 8 deterministic structure & hygiene checks
├── resources/                                 # Read-only inbox for user links, docs, & notes
│   └── inbox.md
└── work/                                      # All project work & work docs live here
    └── docs/
        ├── STATE.md                           # Living status, Git Mode, checklist, changelog
        ├── PLAN.md                            # Goal, scope, steps, and verification plan
        ├── rules.md                           # Project-specific domain rules & tools
        └── logs/                              # Saved full agent responses (YYYYMMDD/NNN-slug.md)
```

---

## Locked Harness vs. Project Work

| Layer | Canonical Location | Mutable During Projects? | Purpose |
| :--- | :--- | :--- | :--- |
| **Root Harness** | [`_agent/`](_agent/), [`.harness/`](.harness/), [`.gemini/`](.gemini/), [`README.md`](README.md), [`.gitignore`](.gitignore) | **No** *(locked unless explicitly requested or required by spec)* | Reusable foundation that stays intact across projects |
| **User Inputs** | [`resources/`](resources/) | **No** *(read-only for agents)* | Raw links, docs, and references added by you |
| **Project Work & Docs** | [`work/`](work/) and [`work/docs/`](work/docs/) | **Yes** | Everything your project produces: code, research, plans, state, rules, logs |

Verify harness hygiene anytime with `bash .harness/scripts/check-harness.sh`.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The locked root folders, rules, skills, and checks around an AI model that keep work reliable. |
| **Git Mode** | Setting in [`work/docs/STATE.md`](work/docs/STATE.md) controlling whether commits stay local (`local-only`) or push to a remote. |
| **Spec** | Detailed plan copied from [`000-template-spec.md`](.harness/specs/000-template-spec.md) into [`work/docs/`](work/docs/) for complex or multi-part work, cold-reviewed via [`spec-and-cold-review`](.harness/skills/spec-and-cold-review/SKILL.md) before execution. |
