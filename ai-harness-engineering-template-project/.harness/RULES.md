# RULES.md — Living Project Ruleset

> Updated automatically via `.harness/prompts/ingest-resources.prompt.md` or edited directly by the project owner. Every rule here is binding on AI agents working in this project.

## 1. Domain & Scope Rules
- _Placeholder_: Add domain terminology, target audience, scope boundaries, or tech/tool choices here (or drop reference files in `resources/` and run the ingestion prompt).

## 2. Quality & Style Standards
- **Clarity & Grounding**: State only verified facts, sources, or observed outputs; mark assumptions explicitly.
- **Consistency**: Follow existing structure, naming, and formatting conventions inside `workspace/` and `.harness/`.
- **Conciseness**: Keep specifications, documentation, and deliverables scannable and free of filler.
- _Project-specific additions_: `<To be populated from resources/>`

## 3. Constraints & Non-Negotiables (Do Not Do)
- Do not modify or delete user files in `resources/` unless explicitly instructed.
- Do not create `.md` files in the project root other than `README.md`.
- Do not bloat `.harness/AGENTS.md` (must stay ≤ 100 lines); place detailed workflows in `.harness/skills/` and detailed rules here.
- _Project-specific additions_: `<To be populated from resources/>`

## 4. Verification & Done Criteria
- Run `bash .harness/scripts/check-harness.sh` before reporting completion on any harness or structure change.
- For non-trivial deliverables, verify outputs against the active spec in `.harness/specs/`.
- _Project-specific additions_: `<To be populated from resources/>`

## 5. Tooling & External Integrations
- _Optional placeholder_: Document project-specific CLIs, MCP servers, APIs, or templates added from `resources/`.
