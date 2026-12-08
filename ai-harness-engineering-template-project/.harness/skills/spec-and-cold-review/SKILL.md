---
name: spec-and-cold-review
description: Domain-agnostic Elephant-Goldfish workflow for drafting specifications and running stateless cold reviews before executing non-trivial work in workspace/.
---

# Skill: Spec & Cold Review (Elephant-Goldfish Pattern)

Use this skill before producing non-trivial deliverables (code, research reports, writing, plans, or systems) to eliminate silent assumption drift.

## Roles
- **Elephant (Context-Rich Drafter)**: Uses the active conversation to draft a standalone spec in `.harness/specs/<NNN>-<slug>.spec.md` using `.harness/specs/000-template.spec.md`. Produces zero final deliverables during drafting.
- **Goldfish (Stateless Reviewer)**: A fresh session or subagent given **zero conversation history**—only the spec file and `.harness/RULES.md`—to review cold.
- **Human (Decision Maker)**: Resolves open trade-offs and approves the spec before execution.

## Procedure
1. **Draft (Elephant)**: Write `.harness/specs/<NNN>-<slug>.spec.md` covering Goal, Non-Goals, Deliverables, Acceptance Criteria, and Constraints.
2. **Cold Review (Goldfish)**: Review the spec in an isolated context with the prompt: *"Read this spec cold. List every ambiguous requirement, unstated assumption, missing edge case, or conflict with `.harness/RULES.md`."*
3. **Resolve & Approve**: Update the spec to answer every Goldfish critique and check off the Goldfish Cold-Review Checklist.
4. **Execute**: Produce the deliverables inside `workspace/` strictly following the approved spec.
5. **Drift Check**: Compare the final deliverables in `workspace/` against the spec's Acceptance Criteria before marking done.
