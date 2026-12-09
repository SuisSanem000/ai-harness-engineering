# AGENTS.md — AI Entry Point & Universal Project Harness

`Agent = Model + Harness`. **Start here** on every new project. Root harness files are **locked**—keep all project work and docs inside [`work/`](../work/).

## Table of Contents

- [First-Run Bootstrap (Start Any Project)](#first-run-bootstrap-start-any-project)
- [Locked Harness vs. Project Work](#locked-harness-vs-project-work)
- [Rule & Doc Map](#rule--doc-map)
- [Operating Loop](#operating-loop)
- [Glossary](#glossary)

---

## First-Run Bootstrap (Start Any Project)

### Case A — New Project (template is already the project root)

1. **Load rules & init local Git:** Read [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`work/docs/STATE.md`](../work/docs/STATE.md), and [`work/docs/rules.md`](../work/docs/rules.md). If `.git/` is missing, initialize a local Git repo (`git init`) and make an initial commit; always commit locally after every change and push only when explicitly asked.
2. **Check `resources/`:** If [`resources/`](../resources/) contains files besides [`inbox.md`](../resources/inbox.md), run [`resource-ingestion`](skills/resource-ingestion/SKILL.md) first.
3. **Plan in `work/docs/PLAN.md`:** Ask the user for their project goal/scope (if not yet given), draft [`work/docs/PLAN.md`](../work/docs/PLAN.md), and wait for approval before building inside [`work/`](../work/).

### Case B — Existing Project (`ai-harness-engineering-template-project/` copied inside an existing project)

1. **Study first:** Read the existing project and every file inside `ai-harness-engineering-template-project/` before editing.
2. **Adopt generic harness first:** Copy `_agent/`, `.harness/`, `.gemini/`, `resources/`, `work/docs/`, `.gitignore`, and `README.md` to the project root, keeping universal harness priority (`README.md` only `.md` in root, `.harness/AGENTS.md` <= 100 lines, locked `_agent/rules/core-ai-agent-rules.md`, single-source docs in `work/docs/`).
3. **Adapt without breaking integrity:** Keep all existing runtime, source, test, build, CI, and deploy paths working 100% (map tool-required root folders in `work/docs/rules.md` and exclude harness/logs from build contexts if needed). Merge `.gitignore` cleanly, adapt [`check-harness.sh`](scripts/check-harness.sh) only for tool-required filenames/ignores, and consolidate duplicate docs into `work/docs/` matching universal rules (`kebab-case`, Upper-B2 English, TOC, relative links, Glossary).
4. **Clean up:** Delete `ai-harness-engineering-template-project/` once copied and adapted.
5. **Verify & log:** Run `bash .harness/scripts/check-harness.sh`, check all `.md` relative links, run the project's build/typecheck/tests, simulate adding a feature to catch rule contradictions, commit locally per `Git Mode`, and save the report to `work/docs/logs/YYYYMMDD/001-harness-adoption.md`.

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

1. Read [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md), [`work/docs/STATE.md`](../work/docs/STATE.md), [`work/docs/PLAN.md`](../work/docs/PLAN.md), [`work/docs/rules.md`](../work/docs/rules.md), and the latest log in [`work/docs/logs/`](../work/docs/logs/).
2. **Plan or Spec before acting:**
   - Use [`work/docs/PLAN.md`](../work/docs/PLAN.md) for the overall milestone plan.
   - For **complex or multi-part deliverables**, copy [`000-template-spec.md`](specs/000-template-spec.md) into [`work/docs/`](../work/docs/) as `NNN-<slug>-spec.md` and run a cold review via [`spec-and-cold-review`](skills/spec-and-cold-review/SKILL.md) before executing.
3. Build outputs inside [`work/`](../work/), verify all links and acceptance criteria, and run [`check-harness.sh`](scripts/check-harness.sh).
4. Automatically update [`work/docs/STATE.md`](../work/docs/STATE.md) after every completed task (or on `"wrap up"`, `"handoff"`, `"new chat"`), save full response to [`work/docs/logs/`](../work/docs/logs/), and reply in chat with the `file://` link when logging applies.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The locked root folders, rules, skills, and checks around an AI model that keep work reliable. |
| **Cold Review** | Having a fresh AI session with zero chat history review a plan or spec to catch hidden assumptions. |
