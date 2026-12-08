# AGENTS.md — Universal Project Harness

`Agent = Model + Harness`. Follow these environment rules on every task.

## Project Profile
- **Project Name**: `<TBD — fill directly or via resource ingestion>`
- **Project Type / Domain**: `<Any: software | research | writing | design | operations | learning>`
- **Primary Goal**: `<TBD — what success looks like for this project>`

## Universal Operating Loop
1. **Load Rules**: Read `.harness/RULES.md` and any relevant `.harness/skills/*/SKILL.md`.
2. **Spec Before Execution**: For non-trivial deliverables, follow `.harness/skills/spec-and-cold-review/SKILL.md` and write a spec in `.harness/specs/`.
3. **Execute in `workspace/`**: Produce all project deliverables, drafts, code, or artifacts inside `workspace/`.
4. **Verify**: Check work against `.harness/RULES.md` acceptance criteria and run `bash .harness/scripts/check-harness.sh`.

## Workspace Boundaries
- `resources/`: User-supplied inputs (links, docs, notes, rules). Treat as read-only unless asked to archive.
- `.harness/`: Agent governance—`AGENTS.md`, `RULES.md`, `prompts/`, `skills/`, `specs/`, `changelog.md`, and `scripts/`.
- `workspace/`: All project outputs and working files.
- Root hygiene: Keep `README.md` as the **only** `.md` file in the project root.

## Resource Ingestion Trigger
When the user adds new files to `resources/` and asks to update the project, follow `.harness/prompts/ingest-resources.prompt.md`.
