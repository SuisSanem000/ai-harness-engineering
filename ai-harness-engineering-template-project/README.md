# AI Harness Engineering — Universal Project Template

> **Harness Engineering in one line:** `Agent = Model + Harness`. Copy this template to bootstrap **any** project—software, writing, research, design, operations, or learning. The root harness is **rock-solid and locked**; all project work and work docs stay cleanly inside [`work/`](work/).

**Next Step:** Drop your initial notes or files into [`resources/`](resources/) and run [`ingest-resources-prompt.md`](.harness/prompts/ingest-resources-prompt.md).

## Table of Contents

- [How to Update This Project from Your Resources](#how-to-update-this-project-from-your-resources)
- [Project Map](#project-map)
- [Locked Harness vs. Project Work](#locked-harness-vs-project-work)
- [Quick Start](#quick-start)
- [Glossary](#glossary)

---

## How to Update This Project from Your Resources

1. **Drop your resources** (links, docs, notes, style guides, or references) into [`resources/`](resources/) (read-only for agents—see [`inbox.md`](resources/inbox.md)).
2. **Use the resource-ingestion prompt:** [`ingest-resources-prompt.md`](.harness/prompts/ingest-resources-prompt.md)
3. **Tell your AI agent** (copy-paste):

```text
I put new resources in resources/. Read .harness/prompts/ingest-resources-prompt.md and follow it to update the project rules, plans, and work docs.
```

The agent will distill your resources into [`work/docs/rules.md`](work/docs/rules.md) and [`work/docs/PLAN.md`](work/docs/PLAN.md), log the update in [`work/docs/STATE.md`](work/docs/STATE.md), and leave root harness files untouched.

---

## Project Map

```text
ai-harness-engineering-template-project/
├── README.md                                  # Locked: only .md file in root
├── .gitignore                                 # Locked: OS, editor, env, log, & cache ignores
├── .gemini/settings.json                      # Locked: context pointer for CLI agents
├── _agent/                                    # Locked: universal always-on agent rules
│   └── rules/core-ai-agent-rules.md
├── .harness/                                  # Locked: agent map, prompts, skills, & checks
│   ├── AGENTS.md
│   ├── prompts/ingest-resources-prompt.md
│   ├── skills/
│   ├── specs/
│   └── scripts/check-harness.sh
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

---

## Quick Start

1. **Copy this folder** when starting any new project.
2. **Add initial context** to [`resources/`](resources/) and run [`ingest-resources-prompt.md`](.harness/prompts/ingest-resources-prompt.md).
3. **Check harness hygiene** anytime with:

```bash
bash .harness/scripts/check-harness.sh
```

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The locked root folders, rules, prompts, skills, and checks around an AI model that keep work reliable. |
| **Git Mode** | Setting in [`work/docs/STATE.md`](work/docs/STATE.md) controlling whether commits stay local (`local-only`) or push to a remote. |
| **Spec** | A short plan describing what will be built and how it will be checked before starting large work. |
