# Resources Inbox

Drop any project inputs here—links, documentation, notes, style guides, domain references, or raw rules.

> **Read-Only Rule:** Agents must **never** edit, rename, move, or delete files inside this folder. See [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md).

## Table of Contents

- [How to Update the Project from Resources](#how-to-update-the-project-from-resources)
- [What Happens During Ingestion](#what-happens-during-ingestion)

---

## How to Update the Project from Resources

After adding or updating files here, tell your AI agent:

> I put new resources in `resources/`. Read `.harness/prompts/ingest-resources.prompt.md` and follow it to update the project rules, skills, and harness.

Prompt template link: [`ingest-resources.prompt.md`](../.harness/prompts/ingest-resources.prompt.md)

---

## What Happens During Ingestion

1. The agent compares files here against [`docs/STATE.md`](../docs/STATE.md) to find new or changed items.
2. Universal behavior rules route to [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md); project-specific rules route to [`docs/rules.md`](../docs/rules.md).
3. Repeatable workflows become skills in [`.harness/skills/`](../.harness/skills/), while deliverables stay in [`workspace/`](../workspace/).
4. Any conflicting rule is flagged to you before changes are saved.
