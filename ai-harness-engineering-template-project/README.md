# AI Harness Engineering — Universal Project Template

> **Harness Engineering in one line:** `Agent = Model + Harness`. This is a domain-agnostic project starter for **any** kind of project—software, writing, research, design, operations, or learning—so AI agents work inside clear rules, reusable skills, and deterministic checks from day one.

---

## How to Update This Project from Your Resources

1. **Drop your resources** (links, docs, notes, style guides, domain rules, or references) into the [`resources/`](resources/) folder (see [`resources/INBOX.md`](resources/INBOX.md)).
2. **Run the resource-ingestion prompt template**: [`.harness/prompts/ingest-resources.prompt.md`](.harness/prompts/ingest-resources.prompt.md)
3. **Tell your AI agent** (copy-paste):

```text
I put new resources in resources/. Read .harness/prompts/ingest-resources.prompt.md and follow it to update the project rules, skills, and harness.
```

The agent will distill your resources into `.harness/RULES.md`, `.harness/AGENTS.md`, `.harness/skills/`, and `.harness/specs/`, log the update in `.harness/changelog.md`, and run the harness check.

---

## Project Map

```text
ai-harness-engineering-template-project/
├── README.md                                  # Only .md file in project root
├── resources/                                 # Drop links, docs, notes, & domain rules here
│   └── INBOX.md                               # Resource inbox instructions
├── workspace/                                 # Your actual project outputs live here
├── .gemini/settings.json                      # Context pointer for CLI agents
└── .harness/                                  # Agent governance & verification layer
    ├── AGENTS.md                              # Lean operating contract (<= 100 lines)
    ├── RULES.md                               # Living ruleset updated from resources/
    ├── changelog.md                           # Log of ingested resources & updated files
    ├── prompts/
    │   └── ingest-resources.prompt.md         # Prompt template to update harness from resources/
    ├── skills/                                # Reusable procedural workflows (SKILL.md)
    │   ├── resource-ingestion/SKILL.md
    │   └── spec-and-cold-review/SKILL.md
    ├── specs/                                 # Specs & cold-review checklists
    │   └── 000-template.spec.md
    └── scripts/
        └── check-harness.sh                   # Deterministic hygiene & structure gate
```

---

## Core Harness Concepts Built In

| Component | Purpose |
| :--- | :--- |
| [`.harness/AGENTS.md`](.harness/AGENTS.md) | Lean contract telling any AI agent the project profile, operating loop, and boundaries |
| [`.harness/RULES.md`](.harness/RULES.md) | Living ruleset for domain rules, quality standards, non-negotiables, and done criteria |
| [`.harness/prompts/ingest-resources.prompt.md`](.harness/prompts/ingest-resources.prompt.md) | Repeatable prompt to turn raw files in `resources/` into structured rules and skills |
| [`.harness/skills/spec-and-cold-review/SKILL.md`](.harness/skills/spec-and-cold-review/SKILL.md) | Elephant-Goldfish workflow: draft a spec, review it cold with zero chat bias, then execute in `workspace/` |
| [`.harness/scripts/check-harness.sh`](.harness/scripts/check-harness.sh) | Verifies root `.md` hygiene, required structure, lean `AGENTS.md`, and skill metadata |

---

## Quick Start (Starting Any New Project)

1. **Copy this template** for your new project.
2. **Add your initial context** (brief, links, rules, references) to [`resources/`](resources/) and run [`.harness/prompts/ingest-resources.prompt.md`](.harness/prompts/ingest-resources.prompt.md).
3. **Verify harness hygiene** anytime with:

```bash
bash .harness/scripts/check-harness.sh
```
