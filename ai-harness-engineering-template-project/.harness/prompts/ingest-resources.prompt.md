# Prompt Template: Ingest New Resources & Update Project Harness

Use this prompt whenever new or updated files are placed in [`resources/`](../../resources/).

## Table of Contents

- [Prompt Instructions](#prompt-instructions)
- [Target Routing Map](#target-routing-map)

---

## Prompt Instructions

Read all files inside [`resources/`](../../resources/) (skipping boilerplate in [`inbox.md`](../../resources/inbox.md)), inspect [`docs/STATE.md`](../../docs/STATE.md) to see what was already ingested, and update the project harness by following [`resource-ingestion`](../skills/resource-ingestion/SKILL.md):

1. **Identify Delta:** List which files or sections in [`resources/`](../../resources/) are new or changed since the last entry in [`docs/STATE.md`](../../docs/STATE.md).
2. **Distill Actionable Signal:** Extract concrete rules, domain facts, conventions, workflows, constraints, tools, and done criteria. Skip filler.
3. **Update the Right Files:** Follow the [Target Routing Map](#target-routing-map) below and all style rules in [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) (Upper-B2 English, Table of Contents, relative links, `lowercase-with-dashes`).
4. **Detect Conflicts:** If a new resource contradicts an existing rule in [`core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) or [`docs/rules.md`](../../docs/rules.md), list the conflict clearly and ask me before overwriting.
5. **Leave `resources/` Untouched:** Never edit, move, rename, or delete any file inside [`resources/`](../../resources/).
6. **Log & Verify:**
   - Add an entry to **Ingested Resources & Changelog** in [`docs/STATE.md`](../../docs/STATE.md) and update status / next step if needed.
   - Run `bash .harness/scripts/check-harness.sh` and confirm all checks pass.
7. **Report:** Summarize what changed, which files were updated, and any open questions or conflicts.

---

## Target Routing Map

| What Was Found in `resources/` | Where to Put It |
| :--- | :--- |
| Universal, topic-agnostic agent rules | [`_agent/rules/core-ai-agent-rules.md`](../../_agent/rules/core-ai-agent-rules.md) (+ `Rule History` row) |
| Project-specific rules, domain facts, tools | [`docs/rules.md`](../../docs/rules.md) |
| High-level project profile or top-level pointers | [`.harness/AGENTS.md`](../AGENTS.md) (keep `<= 100` lines) |
| Repeatable multi-step workflows | [`.harness/skills/`](../skills/) as `<skill-name>/SKILL.md` |
| Concrete project goals, milestones, or deliverables | [`docs/PLAN.md`](../../docs/PLAN.md) or [`.harness/specs/`](../specs/) (from [`000-template.spec.md`](../specs/000-template.spec.md)) |
