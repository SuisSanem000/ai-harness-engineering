---
name: elephant-goldfish-spec
description: Spec-driven development workflow inspired by google/elephant-goldfish-model to prevent conversational bias and silent assumption drift before coding.
---

# Skill: Elephant-Goldfish Spec & Review Workflow

Use this skill for non-trivial features, multi-file refactors, or new UI flows instead of jumping straight into code.

## Roles
- **Elephant (Context-Rich Drafter)**: Uses the active brainstorming session to draft a standalone spec in `.harness/specs/<NNN>-<slug>.spec.md`. Writes **zero code** during drafting.
- **Goldfish (Stateless Reviewer)**: A fresh subagent or clean session given **zero chat history**—only the spec file and referenced source files—to review cold.
- **Human (Architect)**: Approves trade-offs before implementation starts.

## Procedure
1. **Draft (Elephant)**: Create `.harness/specs/<NNN>-<slug>.spec.md` with:
   - Goal & Non-Goals
   - Exact File-Level Plan (files to create/modify)
   - Acceptance Criteria & Edge Cases
   - Accessibility & Design Token Requirements (referencing `.harness/DESIGN.md`)
2. **Cold Review (Goldfish)**: Hand only the spec path and existing relevant files to a fresh context with the prompt: *"Read this spec cold. List every ambiguous requirement, unstated assumption, missing error/empty state, or design-token gap."*
3. **Resolve & Approve**: Update the spec to answer every Goldfish finding and record the review checklist inside the spec.
4. **Implement**: Build the feature strictly following the approved spec and run `npm run verify`.
5. **Drift Check**: Compare `git diff` against the spec's File-Level Plan and Acceptance Criteria to confirm zero unintended scope or design drift.
