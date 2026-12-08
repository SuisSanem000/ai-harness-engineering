---
name: resource-ingestion
description: Procedure for distilling raw files in resources/ into clean updates inside work/docs/ while keeping resources/ read-only and root harness files locked.
---

# Skill: Resource Ingestion

Use this skill whenever executing [`ingest-resources-prompt.md`](../../prompts/ingest-resources-prompt.md).

## Table of Contents

- [Core Principles](#core-principles)
- [Step-by-Step Procedure](#step-by-step-procedure)

---

## Core Principles

- **Keep Root Harness Untouched:** Do not edit [`_agent/`](../../../_agent/), [`.harness/`](../../), [`.gemini/`](../../../.gemini/), [`README.md`](../../../README.md), or [`.gitignore`](../../../.gitignore) unless explicitly asked by the user or an approved spec.
- **Route Project Knowledge to `work/docs/`:** Put project domain rules in [`work/docs/rules.md`](../../../work/docs/rules.md), plans in [`work/docs/PLAN.md`](../../../work/docs/PLAN.md), and state/logs in [`work/docs/STATE.md`](../../../work/docs/STATE.md).
- **Single Source of Truth:** Store each rule or fact in one clear file; avoid duplicates.
- **Strictly Read-Only `resources/`:** Never create, edit, move, rename, or delete anything in [`resources/`](../../../resources/).
- **Follow Style Rules:** Use concise Upper-B2 English, a Table of Contents, clickable relative links, and `kebab-case` filenames.

---

## Step-by-Step Procedure

1. Read [`work/docs/STATE.md`](../../../work/docs/STATE.md) and scan [`resources/`](../../../resources/) to identify new or updated files.
2. Read the new or changed resource files in full.
3. Route each extracted item into [`work/docs/`](../../../work/docs/):
   - Project domain rules, standards, or tools -> [`work/docs/rules.md`](../../../work/docs/rules.md)
   - Milestone plan or deliverable spec -> [`work/docs/PLAN.md`](../../../work/docs/PLAN.md) or a spec in [`work/docs/`](../../../work/docs/)
   - Only if explicitly requested by the user -> [`core-ai-agent-rules.md`](../../../_agent/rules/core-ai-agent-rules.md) or [`.harness/skills/`](../)
4. Check for contradictions with existing rules; if found, stop and ask the user.
5. Record the update in [`work/docs/STATE.md`](../../../work/docs/STATE.md) and run [`check-harness.sh`](../../scripts/check-harness.sh).
