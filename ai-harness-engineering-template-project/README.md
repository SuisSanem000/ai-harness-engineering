# AI Harness Engineering — Universal Project Template

> **Harness Engineering in one line:** `Agent = Model + Harness`. Copy this template to bootstrap **any** project—software, writing, research, design, operations, or learning—with clear rules, living state, and repeatable checks.

**Next Step:** Drop your initial notes or files into [`resources/`](resources/) and run [`ingest-resources.prompt.md`](.harness/prompts/ingest-resources.prompt.md).

## Table of Contents

- [How to Update This Project from Your Resources](#how-to-update-this-project-from-your-resources)
- [Project Map](#project-map)
- [How Universal Rules & Project Rules Split](#how-universal-rules--project-rules-split)
- [Quick Start](#quick-start)
- [Glossary](#glossary)

---

## How to Update This Project from Your Resources

1. **Drop your resources** (links, docs, notes, style guides, or references) into [`resources/`](resources/) (read-only for agents—see [`inbox.md`](resources/inbox.md)).
2. **Use the resource-ingestion prompt:** [`ingest-resources.prompt.md`](.harness/prompts/ingest-resources.prompt.md)
3. **Tell your AI agent** (copy-paste):

```text
I put new resources in resources/. Read .harness/prompts/ingest-resources.prompt.md and follow it to update the project rules, skills, and harness.
```

The agent will distill your resources into [`docs/rules.md`](docs/rules.md), [`_agent/rules/core-ai-agent-rules.md`](_agent/rules/core-ai-agent-rules.md), [`.harness/skills/`](.harness/skills/), or [`docs/PLAN.md`](docs/PLAN.md), update [`docs/STATE.md`](docs/STATE.md), and run [`check-harness.sh`](.harness/scripts/check-harness.sh).

---

## Project Map

```text
ai-harness-engineering-template-project/
├── README.md                                  # Only .md file in root (overview & entry point)
├── _agent/
│   └── rules/core-ai-agent-rules.md           # Always-on universal agent rules (topic-agnostic)
├── docs/
│   ├── STATE.md                               # Living status, Git Mode, checklist, changelog
│   ├── PLAN.md                                # Goal, scope, steps, and verification plan
│   ├── rules.md                               # Project-specific domain rules & tools
│   └── logs/                                  # Saved full agent responses (YYYYMMDD/NNN-slug.md)
├── resources/                                 # Read-only inbox for user links, docs, & notes
│   └── inbox.md                               # Instructions for using resources/
├── workspace/                                 # Your actual project deliverables live here
├── .gemini/settings.json                      # Context pointer for CLI agents
└── .harness/                                  # Agent map, prompts, skills, specs, & checks
    ├── AGENTS.md                              # Lean project map (<= 100 lines)
    ├── prompts/ingest-resources.prompt.md     # Prompt to ingest resources/ into harness updates
    ├── skills/                                # Repeatable workflows (SKILL.md)
    ├── specs/                                 # Detailed specs & cold-review checklists
    └── scripts/check-harness.sh               # 7 deterministic structure & hygiene checks
```

---

## How Universal Rules & Project Rules Split

| Layer | Canonical Location | Purpose |
| :--- | :--- | :--- |
| **Universal Agent Rules** | [`core-ai-agent-rules.md`](_agent/rules/core-ai-agent-rules.md) | Topic-agnostic behavior (logging, Upper-B2 style, relative links, honesty, `resources/` read-only, Git) |
| **Project Rules** | [`docs/rules.md`](docs/rules.md) | Domain rules, quality additions, constraints, and tools for this specific project |
| **Living State & Plan** | [`docs/STATE.md`](docs/STATE.md), [`docs/PLAN.md`](docs/PLAN.md) | Current status, `Git Mode`, active plan, and resource ingestion log |
| **Harness Map & Checks** | [`AGENTS.md`](.harness/AGENTS.md), [`check-harness.sh`](.harness/scripts/check-harness.sh) | Lean navigation map (`<= 100` lines), reusable skills, and automated checks |

---

## Quick Start

1. **Copy this folder** when starting any new project.
2. **Add initial context** to [`resources/`](resources/) and run [`ingest-resources.prompt.md`](.harness/prompts/ingest-resources.prompt.md).
3. **Check harness hygiene** anytime with:

```bash
bash .harness/scripts/check-harness.sh
```

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The folders, rules, prompts, skills, and checks around an AI model that keep work reliable. |
| **Git Mode** | Setting in [`docs/STATE.md`](docs/STATE.md) controlling whether commits stay local (`local-only`) or push to a remote. |
| **Spec** | A short plan in [`.harness/specs/`](.harness/specs/) reviewed before starting large work. |
