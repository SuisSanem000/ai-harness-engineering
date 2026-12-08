---
trigger: always_on
---

# Project Agent Rules

Always-on behavior rules for this repository.

## Table of Contents

- [1. Git Commits and Proper `.gitignore`](#1-git-commits-and-proper-gitignore)
- [2. Naming (`kebab-case`) and Workspace Boundaries](#2-naming-kebab-case-and-workspace-boundaries)
- [3. Honesty, Verification, and Minimal Changes](#3-honesty-verification-and-minimal-changes)
- [Rule History](#rule-history)

---

## 1. Git Commits and Proper `.gitignore`

- **Commit after each change:** Make an atomic local commit after every logical change with a clear, short commit message. Never bundle unrelated edits.
- **Proper `.gitignore`:** Keep [`.gitignore`](../../.gitignore) complete and current (OS files like `.DS_Store`, editors, `.env*` secrets, logs, temp files, and dependency/build caches). Never commit secrets or nested `.git/` folders.

---

## 2. Naming (`kebab-case`) and Workspace Boundaries

- **Kebab-case all the time:** Use strict `kebab-case` (`lowercase-with-dashes` with at most one `.ext`, e.g., `ingest-resources-prompt.md`, never multi-dot suffixes like `.prompt.md` or `.spec.md`) for **all** folders and files all the time.
  - Exceptions: standard uppercase entry points (`README.md`, `STATE.md`, `PLAN.md`, `AGENTS.md`, `SKILL.md`) and names strictly required by external tools or the user.
- **`resources/` is strictly read-only:** Never create, edit, move, rename, or delete anything inside [`resources/`](../../resources/).
- **Template project sync:** Keep [`ai-harness-engineering-template-project/`](../../ai-harness-engineering-template-project/) self-contained with [`README.md`](../../ai-harness-engineering-template-project/README.md) as the only `.md` file in its root.

---

## 3. Honesty, Verification, and Minimal Changes

- **Never guess:** State clearly when something is not found in the workspace or sources.
- **Verify directly:** Run [`.harness/scripts/check-harness.sh`](../../ai-harness-engineering-template-project/.harness/scripts/check-harness.sh) after any template change and verify all deliverables directly before reporting done.

---

## Rule History

| Date | Change |
| :--- | :--- |
| 2026-12-08 | Added always-on rules for atomic short-message commits, proper `.gitignore`, and strict `kebab-case` folder/file naming. |
| 2026-12-08 | Clarified strict single-extension `kebab-case` (no multi-dot suffixes like `.prompt.md` or `.spec.md`). |
