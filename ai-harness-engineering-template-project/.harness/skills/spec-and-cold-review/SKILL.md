---
name: spec-and-cold-review
description: Domain-agnostic Elephant-Goldfish workflow for drafting specifications and running stateless cold reviews before executing non-trivial work in workspace/.
---

# Skill: Spec & Cold Review

Use this skill before producing large or complex deliverables in [`workspace/`](../../../workspace/) so hidden assumptions are caught early.

## Table of Contents

- [Roles](#roles)
- [Procedure](#procedure)
- [Glossary](#glossary)

---

## Roles

- **Elephant (Context-Rich Drafter):** Uses the active conversation to write a clear spec in [`.harness/specs/`](../../specs/) from [`000-template.spec.md`](../../specs/000-template.spec.md). Creates zero final deliverables while drafting.
- **Goldfish (Stateless Reviewer):** A fresh session given **zero chat history**—only the spec file and [`docs/rules.md`](../../../docs/rules.md)—to review cold.
- **Human (Decision Maker):** Approves trade-offs before execution begins.

---

## Procedure

1. **Draft (Elephant):** Create `.harness/specs/<NNN>-<slug>.spec.md` covering Goal, Non-Goals, Deliverables, Acceptance Criteria, and Constraints.
2. **Cold Review (Goldfish):** Have a fresh context read only the spec and list every unclear requirement, hidden assumption, missing edge case, or conflict with [`docs/rules.md`](../../../docs/rules.md).
3. **Resolve & Approve:** Update the spec to answer every Goldfish finding and complete the checklist.
4. **Execute:** Build the deliverables inside [`workspace/`](../../../workspace/) strictly following the approved spec.
5. **Drift Check:** Compare final outputs in [`workspace/`](../../../workspace/) against the spec's Acceptance Criteria before marking done.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Elephant** | The drafting role that remembers the full chat history when writing the spec. |
| **Goldfish** | A fresh reviewer with no chat memory, used to test if the written spec stands on its own. |
| **Drift Check** | Final comparison between what was built and what the approved spec asked for. |
