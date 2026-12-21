# Environment

## Table of Contents

- [Target Agent and IDE](#target-agent-and-ide)
- [Version Control](#version-control)
- [Verification Commands](#verification-commands)
- [Project-Specific Tooling](#project-specific-tooling)

---

## Target Agent and IDE

- **IDE / Agent:** Google Antigravity
- **Auto-loaded rules:** [`AGENTS.md`](../../AGENTS.md) (`@[Workspace Rules](ai-assistant/doc/RULES.md)`). Deprecated `.agents/` is not used.

---

## Version Control

- **Default Git mode:** `local-only` (initialize local Git if missing; commit after each logical change; never run `git push` unless explicitly asked).
- **Clone exclusions:** `**/github-clone/`, `projects/**/github-clone/`, and `resources/**/github-clone/` are ignored in [`.gitignore`](../../.gitignore). Leave AI edits inside `projects/**/github-clone/` uncommitted for `git diff` review.

---

## Verification Commands

- **Check for nested `.git` in `projects/`:** `find projects -name .git` (expected: empty output; only when `projects/` exists).
- **Check `resources/` is untouched:** `git status -- resources/` (expected: empty output).
- **Check `.DS_Store` is untracked:** `git ls-files .DS_Store` (expected: empty output).

---

## Project-Specific Tooling

| Project (`projects/<name>/`) | Runtime / Tools | Verification Command |
| :--- | :--- | :--- |
| _None yet_ | _Add tools when creating a project_ | _Add test/build command_ |
