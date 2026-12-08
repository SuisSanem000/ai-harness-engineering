---
name: resource-ingestion
description: Procedure for distilling raw files in resources/ into clean updates across _agent/rules/, docs/, and .harness/ while keeping resources/ read-only.
---

# Skill: Resource Ingestion

Use this skill whenever executing [`ingest-resources.prompt.md`](../../prompts/ingest-resources.prompt.md).

## Table of Contents

- [Core Principles](#core-principles)
- [Step-by-Step Procedure](#step-by-step-procedure)

---

## Core Principles

- **Keep [`AGENTS.md`](../../AGENTS.md) Lean:** Keep it `<= 100` lines. Put universal behavior rules in [`core-ai-agent-rules.md`](../../../_agent/rules/core-ai-agent-rules.md), project rules in [`docs/rules.md`](../../../docs/rules.md), and step-by-step workflows in [`.harness/skills/`](../).
- **Single Source of Truth:** Store each rule or fact in one clear file; avoid duplicates.
- **Strictly Read-Only `resources/`:** Never create, edit, move, rename, or delete anything in [`resources/`](../../../resources/).
- **Follow Style Rules:** Use concise Upper-B2 English, a Table of Contents, clickable relative links, and `lowercase-with-dashes` filenames.

---

## Step-by-Step Procedure

1. Read [`docs/STATE.md`](../../../docs/STATE.md) and scan [`resources/`](../../../resources/) to identify new or updated files.
2. Read the new or changed resource files in full.
3. Route each extracted item to its canonical destination:
   - Universal behavior preference -> [`core-ai-agent-rules.md`](../../../_agent/rules/core-ai-agent-rules.md) (+ `Rule History` row)
   - Project domain rules, standards, or tools -> [`docs/rules.md`](../../../docs/rules.md)
   - Project profile summary -> [`AGENTS.md`](../../AGENTS.md)
   - Repeatable workflow -> [`.harness/skills/`](../) as `<kebab-case-name>/SKILL.md`
   - Milestone plan or deliverable spec -> [`docs/PLAN.md`](../../../docs/PLAN.md) or [`.harness/specs/`](../../specs/)
4. Check for contradictions with existing rules; if found, stop and ask the user.
5. Record the update in [`docs/STATE.md`](../../../docs/STATE.md) and run [`check-harness.sh`](../../scripts/check-harness.sh).
