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

- **Status:** `Template Ready`
- **Git Mode:** `local-only` *(options: `local-only` | `private-remote` | `public-deliverable`)*
- **Last Updated:** `2026-12-08`

---

## Checklist

- [ ] Add project notes, links, or specs into [`resources/`](../../resources/)
- [ ] Run [`ingest-resources-prompt.md`](../../.harness/prompts/ingest-resources-prompt.md) to populate [`work/docs/rules.md`](rules.md) and [`work/docs/PLAN.md`](PLAN.md)
- [ ] Keep all project deliverables and docs inside [`work/`](../) (leaving root harness files untouched)
- [ ] Run [`check-harness.sh`](../../.harness/scripts/check-harness.sh) after structure or rule changes

---

## Blockers & Next Step

- **Blockers:** None
- **Next Step:** Drop initial project files in [`resources/`](../../resources/) and run [`ingest-resources-prompt.md`](../../.harness/prompts/ingest-resources-prompt.md).

---

## Ingested Resources & Changelog

| Date | Resource(s) / Milestone | Files Updated | Summary |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | Universal rules injected | [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`STATE.md`](STATE.md), [`PLAN.md`](PLAN.md), [`rules.md`](rules.md) | Consolidated universal rules and single-source state tracking into template. |
| 2026-12-08 | Git & kebab-case rules | [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`.gitignore`](../../.gitignore), [`check-harness.sh`](../../.harness/scripts/check-harness.sh) | Reinforced atomic short-message commits, proper `.gitignore`, and `kebab-case` for all folders/files. |
| 2026-12-08 | Locked root harness & `work/` split | [`work/`](../), [`work/docs/`](.), [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md), [`AGENTS.md`](../../.harness/AGENTS.md) | Isolated all project work and work docs inside `work/` and locked root harness files unless explicitly requested. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Rule controlling whether commits stay local (`local-only`), push to a private repo (`private-remote`), or push clean public files (`public-deliverable`). |
| **Ingest** | Read new files in [`resources/`](../../resources/) and turn useful facts or rules into structured updates inside [`work/docs/`](.). |
