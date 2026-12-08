# Project State

Living status, version-control mode, and changelog for this project.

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

- [ ] Add project notes, links, or specs into [`resources/`](../resources/)
- [ ] Run [`.harness/prompts/ingest-resources.prompt.md`](../.harness/prompts/ingest-resources.prompt.md) to populate [`docs/rules.md`](rules.md) and [`.harness/AGENTS.md`](../.harness/AGENTS.md)
- [ ] Update [`docs/PLAN.md`](PLAN.md) before starting major work
- [ ] Produce deliverables inside [`workspace/`](../workspace/)
- [ ] Run [`.harness/scripts/check-harness.sh`](../.harness/scripts/check-harness.sh) after structure or rule changes

---

## Blockers & Next Step

- **Blockers:** None
- **Next Step:** Drop initial project files in [`resources/`](../resources/) and run [`.harness/prompts/ingest-resources.prompt.md`](../.harness/prompts/ingest-resources.prompt.md).

---

## Ingested Resources & Changelog

| Date | Resource(s) / Milestone | Files Updated | Summary |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | Universal rules injected | [`_agent/rules/core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`docs/STATE.md`](STATE.md), [`docs/PLAN.md`](PLAN.md), [`docs/rules.md`](rules.md) | Consolidated universal rules and single-source state tracking into template. |
| 2026-12-08 | Git & kebab-case rules | [`_agent/rules/core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`.gitignore`](../.gitignore), [`check-harness.sh`](../.harness/scripts/check-harness.sh) | Reinforced atomic short-message commits, proper `.gitignore`, and `kebab-case` for all folders/files. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Rule controlling whether commits stay local (`local-only`), push to a private repo (`private-remote`), or push clean public files (`public-deliverable`). |
| **Ingest** | Read new files in [`resources/`](../resources/) and turn useful facts or rules into structured files in `.harness/` and `docs/`. |
