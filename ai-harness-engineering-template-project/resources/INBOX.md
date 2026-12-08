# Resources Inbox

Drop any project inputs here—links, documentation, notes, style guides, domain references, meeting transcripts, or raw rules (`.md`, `.txt`, `.json`, etc.).

## How to Apply New Resources to This Project

After adding or updating files in `resources/`, tell your AI agent:

> I put new resources in `resources/`. Read `.harness/prompts/ingest-resources.prompt.md` and follow it to update the project rules, skills, and harness.

The agent will:
1. Inspect new or updated files in `resources/` against `.harness/changelog.md`.
2. Distill actionable rules, conventions, workflows, and constraints into `.harness/RULES.md`, `.harness/AGENTS.md`, `.harness/skills/`, and `.harness/specs/`.
3. Flag any conflicting rules before overwriting.
4. Log the update in `.harness/changelog.md` and run `bash .harness/scripts/check-harness.sh`.
