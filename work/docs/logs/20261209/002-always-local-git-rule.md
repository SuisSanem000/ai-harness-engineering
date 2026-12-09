# Always Initialize Local Git & Commit After Every Change

**Date:** 2026-12-09

## Table of Contents

- [Summary of Changes](#summary-of-changes)
- [Verification & Commit](#verification--commit)

---

## Summary of Changes

- Updated [Section 6 of `core-ai-agent-rules.md`](../../../../ai-harness-engineering-template-project/_agent/rules/core-ai-agent-rules.md#6-version-control-always-local-git) in the template:
  - **Always initialize a local Git repository** (`git init` with `.gitignore` in place + initial commit) if `.git/` does not exist.
  - **Always commit locally after every logical change** with a clear, short commit message.
  - **Only push to GitHub/remotes when explicitly asked** by the user; otherwise keep all commits local (`local-only` by default).
  - Added a matching entry to [Rule History](../../../../ai-harness-engineering-template-project/_agent/rules/core-ai-agent-rules.md#rule-history).
- Updated [Case A Step 1 of `.harness/AGENTS.md`](../../../../ai-harness-engineering-template-project/.harness/AGENTS.md#case-a--new-project-template-is-already-the-project-root) so new projects initialize `.git/` and commit locally from the first step.

---

## Verification & Commit

- `bash .harness/scripts/check-harness.sh` → `[harness:check] All 8 generic harness invariants passed.`
- `wc -l .harness/AGENTS.md` → `72` lines (limit: 100).
- Committed template changes locally on `main` (`Require always-init local Git and commit-on-change`).
