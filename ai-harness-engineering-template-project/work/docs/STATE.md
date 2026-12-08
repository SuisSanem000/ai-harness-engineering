# Project State

Living status, version-control mode, and changelog for this project. All work and work docs live inside [`work/`](../).

## Table of Contents

- [Current Status](#current-status)
- [Checklist](#checklist)
- [Blockers & Next Step](#blockers--next-step)
- [Ingested Resources & Changelog](#ingested-resources--changelog)
- [Glossary](#glossary)

---

## Current Status

- **Status:** `Learning Phase (work/docs/learn-about-ai-harness-engineering/)`
- **Git Mode:** `local-only` *(options: `local-only` | `private-remote` | `public-deliverable`)*
- **Last Updated:** `2026-12-08`

---

## Checklist

- [ ] Add project notes, links, or specs into [`resources/`](../../resources/)
- [ ] Run [`resource-ingestion`](../../.harness/skills/resource-ingestion/SKILL.md) to populate [`work/docs/rules.md`](rules.md) and [`work/docs/PLAN.md`](PLAN.md)
- [ ] Keep all project deliverables and docs inside [`work/`](../) (leaving root harness files untouched)
- [ ] Run [`check-harness.sh`](../../.harness/scripts/check-harness.sh) after structure or rule changes

---

## Blockers & Next Step

- **Blockers:** None
- **Next Step:** Drop initial project files in [`resources/`](../../resources/) and tell your AI agent: `Read .harness/AGENTS.md and start this project.`

---

## Ingested Resources & Changelog

| Date | Resource(s) / Milestone | Files Updated | Summary |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | Universal rules injected | [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`STATE.md`](STATE.md), [`PLAN.md`](PLAN.md), [`rules.md`](rules.md) | Consolidated universal rules and single-source state tracking into template. |
| 2026-12-08 | Git & kebab-case rules | [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`.gitignore`](../../.gitignore), [`check-harness.sh`](../../.harness/scripts/check-harness.sh) | Reinforced atomic short-message commits, proper `.gitignore`, and `kebab-case` for all folders/files. |
| 2026-12-08 | Documented specs usage | [`AGENTS.md`](../../.harness/AGENTS.md), [`README.md`](../../README.md), [`PLAN.md`](PLAN.md) | Clarified when to use `PLAN.md` vs. copying `000-template-spec.md` into `work/docs/`. |
| 2026-12-08 | Learning guide added | [`ai-harness-engineering-guide.md`](learn-about-ai-harness-engineering/ai-harness-engineering-guide.md) | Explained `_agent/`, `.gemini/`, `.harness/`, MCP, and Antigravity vs. VS Code standards. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Rule controlling whether commits stay local (`local-only`), push to a private repo (`private-remote`), or push clean public files (`public-deliverable`). |
| **Ingest** | Read new files in [`resources/`](../../resources/) and turn useful facts or rules into structured updates inside [`work/docs/`](.). |
