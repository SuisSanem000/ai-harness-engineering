# AGENTS.md — Universal Project Harness

`Agent = Model + Harness`. Follow this map and keep it under 100 lines.

## Table of Contents

- [Project Profile](#project-profile)
- [Rule & Doc Map](#rule--doc-map)
- [Operating Loop](#operating-loop)
- [Glossary](#glossary)

---

## Project Profile

- **Project Name:** `<TBD — fill directly or via resource ingestion>`
- **Project Type / Domain:** `<Any: software | research | writing | design | operations | learning>`
- **Primary Goal:** `<TBD — what success looks like>`

---

## Rule & Doc Map

| Area | Canonical File or Folder | Purpose |
| :--- | :--- | :--- |
| Always-on rules | [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md) | Universal rules (logging, Upper-B2 style, honesty, `resources/` read-only, Git) |
| Project rules | [`docs/rules.md`](../docs/rules.md) | Project-specific domain rules, standards, constraints, tools |
| Living state | [`docs/STATE.md`](../docs/STATE.md) | Current status, `Git Mode`, checklist, blockers, ingestion log |
| Active plan | [`docs/PLAN.md`](../docs/PLAN.md) | Goal, scope, ordered steps, and verification before major work |
| Response logs | [`docs/logs/`](../docs/logs/) | Full saved responses (`YYYYMMDD/NNN-short-slug.md`) |
| User inputs | [`resources/`](../resources/) | Read-only inbox for user links, docs, and references |
| Ingestion prompt | [`ingest-resources.prompt.md`](prompts/ingest-resources.prompt.md) | Prompt to turn [`resources/`](../resources/) into harness updates |
| Skills & specs | [`skills/`](skills/), [`specs/`](specs/) | Repeatable procedures and cold-reviewed specs |
| Deliverables | [`workspace/`](../workspace/) | All project outputs (code, docs, reports, designs) |
| Root entry point | [`README.md`](../README.md) | Only `.md` file allowed in project root |

---

## Operating Loop

1. **Load rules & state:** Read [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`docs/STATE.md`](../docs/STATE.md), and [`docs/rules.md`](../docs/rules.md).
2. **Plan before acting:** For major work, update [`docs/PLAN.md`](../docs/PLAN.md) (or draft a spec using [`spec-and-cold-review`](skills/spec-and-cold-review/SKILL.md)) and wait for approval.
3. **Execute & verify:** Build outputs in [`workspace/`](../workspace/), check all links and acceptance criteria, and run [`check-harness.sh`](scripts/check-harness.sh).
4. **Update state & log:** Update [`docs/STATE.md`](../docs/STATE.md), save full response to [`docs/logs/`](../docs/logs/), and reply in chat with the `file://` link when logging applies.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The folders, rules, prompts, skills, and checks around an AI model that keep its work consistent. |
| **Cold Review** | Having a fresh AI session with zero chat history review a plan or spec to catch hidden assumptions. |
