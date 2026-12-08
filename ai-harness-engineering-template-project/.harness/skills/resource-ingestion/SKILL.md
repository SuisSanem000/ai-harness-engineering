---
name: resource-ingestion
description: Single canonical workflow for distilling raw files in resources/ into clean updates inside work/docs/ while keeping resources/ read-only and root harness files locked.
---

# Skill: Resource Ingestion

Use this skill whenever new or updated files are placed in [`resources/`](../../../resources/).

## Table of Contents

- [Core Principles](#core-principles)
- [Step-by-Step Procedure](#step-by-step-procedure)
- [Target Routing Map](#target-routing-map)

---

## Core Principles

- **Keep Root Harness Untouched:** Do not edit [`_agent/`](../../../_agent/), [`.harness/`](../../), [`.gemini/`](../../../.gemini/), [`README.md`](../../../README.md), or [`.gitignore`](../../../.gitignore) unless explicitly asked by the user or an approved spec.
- **Route Project Knowledge to `work/docs/`:** Put project domain rules in [`work/docs/rules.md`](../../../work/docs/rules.md), plans in [`work/docs/PLAN.md`](../../../work/docs/PLAN.md), and state/logs in [`work/docs/STATE.md`](../../../work/docs/STATE.md).
- **Single Source of Truth:** Store each rule or fact in one clear file; avoid duplicates.
- **Strictly Read-Only `resources/`:** Never create, edit, move, rename, or delete anything in [`resources/`](../../../resources/).
- **Follow Style Rules:** Use concise Upper-B2 English, a Table of Contents, clickable relative links, and `kebab-case` filenames.

---

## Step-by-Step Procedure

1. Read [`work/docs/STATE.md`](../../../work/docs/STATE.md) and scan [`resources/`](../../../resources/) (skipping boilerplate in [`inbox.md`](../../../resources/inbox.md)) to find new or updated files.
2. Read the new or changed resource files in full and extract concrete rules, domain facts, workflows, constraints, tools, and done criteria.
3. Route each extracted item using the [Target Routing Map](#target-routing-map) below.
4. If a new resource contradicts an existing rule in [`core-ai-agent-rules.md`](../../../_agent/rules/core-ai-agent-rules.md) or [`work/docs/rules.md`](../../../work/docs/rules.md), list the conflict clearly and ask the user before overwriting.
5. Record the update in **Ingested Resources & Changelog** in [`work/docs/STATE.md`](../../../work/docs/STATE.md), run [`check-harness.sh`](../../scripts/check-harness.sh), and summarize what changed.

---

## Target Routing Map

| What Was Found in `resources/` | Where to Put It |
| :--- | :--- |
| Project-specific rules, domain facts, tools | [`work/docs/rules.md`](../../../work/docs/rules.md) |
| Concrete project goals, milestones, or plans | [`work/docs/PLAN.md`](../../../work/docs/PLAN.md) |
| Detailed deliverable specs | [`work/docs/`](../../../work/docs/) (using [`000-template-spec.md`](../../specs/000-template-spec.md)) |
| Project status & ingestion log | [`work/docs/STATE.md`](../../../work/docs/STATE.md) |
| Universal harness changes *(only if explicitly requested)* | [`core-ai-agent-rules.md`](../../../_agent/rules/core-ai-agent-rules.md) or [`.harness/skills/`](../) |
