# Prompt Template: Ingest New Resources & Update Project Work Docs

Use this prompt whenever new or updated files are placed in [`resources/`](../../resources/). Root harness files stay **untouched** unless the resource explicitly asks to change the harness.

## Table of Contents

- [Prompt Instructions](#prompt-instructions)
- [Target Routing Map](#target-routing-map)

---

## Prompt Instructions

Read all files inside [`resources/`](../../resources/) (skipping boilerplate in [`inbox.md`](../../resources/inbox.md)), inspect [`work/docs/STATE.md`](../../work/docs/STATE.md) to see what was already ingested, and update the project by following [`resource-ingestion`](../skills/resource-ingestion/SKILL.md):

1. **Identify Delta:** List which files or sections in [`resources/`](../../resources/) are new or changed since the last entry in [`work/docs/STATE.md`](../../work/docs/STATE.md).
2. **Distill Actionable Signal:** Extract concrete rules, domain facts, conventions, workflows, constraints, tools, and done criteria. Skip filler.
3. **Update `work/docs/` (Keep Root Harness Untouched):** Route project rules, plans, and deliverables into [`work/docs/`](../../work/docs/) and [`work/`](../../work/). Follow all style rules in [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) (Upper-B2 English, Table of Contents, relative links, `kebab-case`).
4. **Detect Conflicts:** If a new resource contradicts an existing rule in [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) or [`work/docs/rules.md`](../../work/docs/rules.md), list the conflict clearly and ask me before overwriting.
5. **Leave `resources/` & Root Harness Untouched:** Never edit, move, rename, or delete files in [`resources/`](../../resources/), and do not modify [`_agent/`](../../_agent/), [`.harness/`](../), [`.gemini/`](../../.gemini/), [`README.md`](../../README.md), or [`.gitignore`](../../.gitignore) unless explicitly instructed.
6. **Log & Verify:**
   - Add an entry to **Ingested Resources & Changelog** in [`work/docs/STATE.md`](../../work/docs/STATE.md) and update status / next step if needed.
   - Run `bash .harness/scripts/check-harness.sh` and confirm all checks pass.
7. **Report:** Summarize what changed, which files were updated, and any open questions or conflicts.

---

## Target Routing Map

| What Was Found in `resources/` | Where to Put It |
| :--- | :--- |
| Project-specific rules, domain facts, tools | [`work/docs/rules.md`](../../work/docs/rules.md) |
| Concrete project goals, milestones, or plans | [`work/docs/PLAN.md`](../../work/docs/PLAN.md) |
| Detailed deliverable specs | [`work/docs/`](../../work/docs/) (using [`000-template.spec.md`](../specs/000-template.spec.md)) |
| Project status & ingestion log | [`work/docs/STATE.md`](../../work/docs/STATE.md) |
| Universal harness changes *(only if explicitly requested)* | [`_agent/rules/core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) or [`.harness/skills/`](../skills/) |
