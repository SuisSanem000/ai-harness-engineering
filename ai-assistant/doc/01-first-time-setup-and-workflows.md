# First-Time Setup and Workflows

## Table of Contents

- [1. First-Time Project Initialization](#1-first-time-project-initialization)
- [2. Resource Ingestion Workflow](#2-resource-ingestion-workflow)
- [3. Spec and Cold-Review Workflow](#3-spec-and-cold-review-workflow)

---

## 1. First-Time Project Initialization

When starting a new project copied from this template, check `Template Status` in [`PROJECT_STATE.md`](PROJECT_STATE.md). If it is `UNINITIALIZED_TEMPLATE`:

1. **Clear template logs (once only):** Delete all `YYYY-MM-DD/` folders inside [`ai-assistant/logs/`](../logs/), keeping `.gitkeep`. Once `Template Status` is `INITIALIZED`, **never** clear or delete [`ai-assistant/logs/`](../logs/) again.
2. **Initialize state:** Set `Template Status` to `INITIALIZED` and fill in the new project name and goal in [`PROJECT_STATE.md`](PROJECT_STATE.md).
3. **Reset handoff docs:** Update [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md) and clear old entries in the `Activity Log` of [`README.md`](../../README.md).
4. **Create first log:** Save the initialization response in `ai-assistant/logs/YYYY-MM-DD/1.md`.
5. **Commit locally:** Initialize local Git (`git init`) if missing, then commit locally without pushing.

---

## 2. Resource Ingestion Workflow

When the user adds new files inside [`resources/`](../../resources/):

1. Read the new files in [`resources/`](../../resources/) without creating, editing, moving, deleting, or staging anything inside [`resources/`](../../resources/).
2. Extract project rules, domain facts, constraints, or goals.
3. Route universal workspace rules to [`RULES.md`](RULES.md) (only if explicitly requested) and project-specific deliverables or notes to [`projects/`](../../projects/).
4. Update [`PROJECT_STATE.md`](PROJECT_STATE.md) and [`LATEST_CHECKPOINT.md`](LATEST_CHECKPOINT.md), and log the summary in today's daily log.

---

## 3. Spec and Cold-Review Workflow

For large or complex deliverables inside [`projects/`](../../projects/):

1. **Draft a spec:** Write a clear spec covering Goal, Non-Goals, Deliverables, Acceptance Criteria, and Constraints before writing code or final outputs.
2. **Cold review:** Review the spec in a fresh session with zero chat history to catch hidden assumptions or missing edge cases.
3. **Wait for `"go"`:** Present the plan/spec and wait for `"go"` from the user before building inside [`projects/`](../../projects/).
4. **Verify:** Check every acceptance criterion directly against the final output without fabricating results.
