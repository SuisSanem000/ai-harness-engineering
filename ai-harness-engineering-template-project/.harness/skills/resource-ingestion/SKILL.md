---
name: resource-ingestion
description: Procedure for distilling raw files in resources/ into lean, structured updates across AGENTS.md, RULES.md, skills/, specs/, and changelog.md.
---

# Skill: Resource Ingestion

Use this skill whenever executing `.harness/prompts/ingest-resources.prompt.md`.

## Principles
- **Keep `AGENTS.md` Lean**: `AGENTS.md` is a compact map (<= 100 lines). Put detailed rules in `.harness/RULES.md` and step-by-step procedures in `.harness/skills/<name>/SKILL.md`.
- **Actionable Over Descriptive**: Convert prose into testable rules, explicit checklists, or clear "Do / Do Not" constraints.
- **Preserve History**: Never delete prior rules silently; update in place or surface conflicts to the user.
- **Leave `resources/` Intact**: Treat `resources/` as the user's raw source folder; do not edit or delete source files unless requested.

## Procedure
1. Read `.harness/changelog.md` and scan `resources/` to find new or updated files.
2. Read the new/updated resources in full.
3. Map extracted insights to the right destination:
   - Identity / scope / top-level pointers -> `.harness/AGENTS.md`
   - Rules / standards / constraints / done criteria / tools -> `.harness/RULES.md`
   - Repeatable multi-step workflows -> `.harness/skills/<kebab-case-name>/SKILL.md`
   - Concrete deliverables or plans -> `.harness/specs/<NNN>-<slug>.spec.md`
4. Verify no rule contradictions exist; if any do, stop and ask the user.
5. Update `.harness/changelog.md` and run `bash .harness/scripts/check-harness.sh`.
