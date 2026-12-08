# AGENTS.md — AI Entry Point & Universal Project Harness

`Agent = Model + Harness`. **Start here** on every new project. Root harness files are **locked**—keep all project work and docs inside [`work/`](../work/).

## Table of Contents

- [First-Run Bootstrap (Start Any New Project)](#first-run-bootstrap-start-any-new-project)
- [Locked Harness vs. Project Work](#locked-harness-vs-project-work)
- [Rule & Doc Map](#rule--doc-map)
- [Operating Loop](#operating-loop)
- [Glossary](#glossary)

---

## First-Run Bootstrap (Start Any New Project)

When the user says *"Read `.harness/AGENTS.md` and start this project"*:

1. **Load rules & state:** Read [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`work/docs/STATE.md`](../work/docs/STATE.md), and [`work/docs/rules.md`](../work/docs/rules.md).
2. **Check `resources/`:** If [`resources/`](../resources/) contains files besides [`inbox.md`](../resources/inbox.md), run [`resource-ingestion`](skills/resource-ingestion/SKILL.md) first.
3. **Plan in `work/docs/PLAN.md`:** Ask the user for their project goal/scope (if not yet given), draft [`work/docs/PLAN.md`](../work/docs/PLAN.md), and wait for approval before building inside [`work/`](../work/).

---

## Locked Harness vs. Project Work

- **Locked Root Harness:** [`_agent/`](../_agent/), [`.harness/`](.), [`.gemini/`](../.gemini/), [`README.md`](../README.md), and [`.gitignore`](../.gitignore) must stay **untouched** as projects grow, unless the user explicitly asks or an approved spec requires a harness update.
- **Project Work Folder:** Everything for the active project—code, research, writing, plans, state, rules, and logs—lives inside [`work/`](../work/).

---

## Rule & Doc Map

| Area | Canonical File or Folder | Purpose |
| :--- | :--- | :--- |
| Always-on rules *(locked)* | [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md) | Universal rules (logging, Upper-B2 style, honesty, `kebab-case`, Git) |
| Project rules | [`work/docs/rules.md`](../work/docs/rules.md) | Project-specific domain rules, standards, constraints, tools |
| Living state | [`work/docs/STATE.md`](../work/docs/STATE.md) | Current status, `Git Mode`, checklist, blockers, ingestion log |
| Active plan | [`work/docs/PLAN.md`](../work/docs/PLAN.md) | Goal, scope, ordered steps, and verification before major work |
| Response logs | [`work/docs/logs/`](../work/docs/logs/) | Full saved responses (`YYYYMMDD/NNN-short-slug.md`) |
| Project outputs | [`work/`](../work/) | All deliverables (code, research, writing, designs) |
| User inputs *(read-only)* | [`resources/`](../resources/) | Read-only inbox for user links, docs, and references |
| Skills & specs *(locked)* | [`skills/`](skills/), [`specs/`](specs/) | Canonical workflows ([`resource-ingestion`](skills/resource-ingestion/SKILL.md), [`spec-and-cold-review`](skills/spec-and-cold-review/SKILL.md)) and [`000-template-spec.md`](specs/000-template-spec.md) |
| Root entry point *(locked)* | [`README.md`](../README.md) | Only `.md` file allowed in project root |

---

## Operating Loop

1. Read [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`work/docs/STATE.md`](../work/docs/STATE.md), and [`work/docs/rules.md`](../work/docs/rules.md).
2. **Plan or Spec before acting:**
   - Use [`work/docs/PLAN.md`](../work/docs/PLAN.md) for the overall milestone plan.
   - For **complex or multi-part deliverables**, copy [`000-template-spec.md`](specs/000-template-spec.md) into [`work/docs/`](../work/docs/) as `NNN-<slug>-spec.md` and run a cold review via [`spec-and-cold-review`](skills/spec-and-cold-review/SKILL.md) before executing.
3. Build outputs inside [`work/`](../work/), verify all links and acceptance criteria, and run [`check-harness.sh`](scripts/check-harness.sh).
4. Update [`work/docs/STATE.md`](../work/docs/STATE.md), save full response to [`work/docs/logs/`](../work/docs/logs/), and reply in chat with the `file://` link when logging applies.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The locked root folders, rules, skills, and checks around an AI model that keep work reliable. |
| **Cold Review** | Having a fresh AI session with zero chat history review a plan or spec to catch hidden assumptions. |
