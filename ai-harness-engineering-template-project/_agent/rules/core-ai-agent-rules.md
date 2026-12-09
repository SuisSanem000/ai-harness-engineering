---
trigger: always_on
---

# Universal Agent Rules

Always-on behavior rules for any project, regardless of topic.

## Table of Contents

- [1. Response Logging and Link-Only Chat](#1-response-logging-and-link-only-chat)
- [2. Communication and Documentation Style](#2-communication-and-documentation-style)
- [3. Planning, Honesty, and Verification](#3-planning-honesty-and-verification)
- [4. Workspace Boundaries and Naming](#4-workspace-boundaries-and-naming)
- [5. Living State and Self-Updating Rules](#5-living-state-and-self-updating-rules)
- [6. Version Control (Always Local Git)](#6-version-control-always-local-git)
- [Rule History](#rule-history)

---

## 1. Response Logging and Link-Only Chat

- **Save every full response to a log file:** Write the complete response to [`work/docs/logs/`](../../work/docs/logs/)`YYYYMMDD/NNN-short-slug.md` (create folders automatically if missing).
  - Use a 3-digit sequential counter per day (`001`, `002`, `003`, ...).
  - Do **not** repeat the date or time in the filename (the `YYYYMMDD/` folder already stores the date).
  - Example: `work/docs/logs/20261208/001-initial-plan.md`.
- **Reply in chat with ONLY the link:** In chat, send **only** a clickable `file://` link to that log file—never duplicate the response body in chat.
- **Direct chat exception:** Only write the answer directly in chat when the user explicitly asks to reply in chat.

---

## 2. Communication and Documentation Style

- **Concise Upper-B2 English:** Write all docs and logs in clear, simple Upper-B2 English. Use short sentences, categorized bullet lists, and summary tables. Avoid fluff and unnecessary hard words (keep exact names or domain terms when needed).
- **Table of Contents:** Place a clickable Table of Contents near the top of every markdown file.
- **Clickable links everywhere:**
  - Inside `.md` files, every referenced file or folder must be a working **relative** markdown link (never bare path text and never local machine paths like `/Users/...`).
  - In chat replies, use clickable `file://` links.
  - Whenever files move or rename, immediately update all affected links.
- **Plain-English glossary:** When introducing unfamiliar terms or acronyms in a document, add a short plain-English glossary table at the bottom of that file.
- **Direct answers:** When asked a direct factual question or word meaning, answer immediately in plain words with zero preamble.

---

## 3. Planning, Honesty, and Verification

- **Study first, plan first, act on approval:**
  - Read existing [`work/`](../../work/) files, [`work/docs/STATE.md`](../../work/docs/STATE.md) (if present), and [`resources/`](../../resources/) (read-only) before proposing changes.
  - Before major work or restructuring, write or update [`work/docs/PLAN.md`](../../work/docs/PLAN.md) (goal, scope/non-goals, ordered steps, verification) and wait for user approval.
- **Never guess:** If information is not found in the workspace or sources, state clearly that it was not found instead of guessing.
- **Verify directly before claiming done:** Never claim a task is complete based on assumptions. Check that all requested deliverables exist, match the goal, and have working links (and verify any documented steps or examples actually work).
- **Minimal, surgical changes:** Make targeted edits rather than rewriting working files from scratch unless approved. Do not add unrequested files or extra complexity.

---

## 4. Workspace Boundaries and Naming

- **Root harness is locked (rock-solid):** **NEVER** edit, move, rename, or delete anything inside [`_agent/`](../), [`.harness/`](../../.harness/), [`.gemini/`](../../.gemini/), [`README.md`](../../README.md), or [`.gitignore`](../../.gitignore) unless the user explicitly asks for a harness change or an approved project spec explicitly requires it.
- **All project work stays in `work/`:** Keep all project outputs, code, research, notes, and project docs ([`work/docs/`](../../work/docs/)) strictly inside [`work/`](../../work/).
- **`resources/` is strictly read-only:** **NEVER** create, edit, move, rename, or delete anything inside [`resources/`](../../resources/). If a file from [`resources/`](../../resources/) is needed for work, copy it to [`work/`](../../work/) and leave [`resources/`](../../resources/) untouched.
- **Naming (`kebab-case` / `lowercase-with-dashes`):** Always use strict `kebab-case` (`lowercase-with-dashes` with at most one `.ext`, e.g., `ingest-resources-prompt.md`, never multi-dot suffixes like `.prompt.md` or `.spec.md`) for **all** folders and files all the time.
  - Exceptions: standard uppercase entry points (`README.md`, `STATE.md`, `PLAN.md`, `AGENTS.md`, `SKILL.md`) and names strictly required by external tools or the user.
- **Simple, flat, single-source structure:**
  - Store each piece of information in **one** clear canonical place; remove duplicates when reorganizing.
  - **Never** create folder shortcuts, aliases, or symlinks.
- **Clean deliverables and privacy:** Never leak secrets, personal credentials, or local machine paths (`/Users/...`) into docs or shareable outputs. Keep external/public deliverables inside [`work/`](../../work/) fully decoupled from private folders ([`resources/`](../../resources/), [`work/docs/logs/`](../../work/docs/logs/), [`_agent/`](../)).

---

## 5. Living State and Self-Updating Rules

- **Update `work/docs/STATE.md` automatically (Session Handoff):** Update [`work/docs/STATE.md`](../../work/docs/STATE.md) at the end of every completed task, milestone, or code change, and whenever the user says `"wrap up"`, `"handoff"`, or `"new chat"`—do not wait to be asked. Keep it concise and factual (`<= 150` lines) with **Current Status**, **Completed Recently** (with exact file paths), **Active Decisions & Constraints**, and **Next Immediate Step**.
- **New chat startup:** At the start of every new conversation, read [`work/docs/STATE.md`](../../work/docs/STATE.md), [`work/docs/PLAN.md`](../../work/docs/PLAN.md), and the latest log file in [`work/docs/logs/`](../../work/docs/logs/) before taking action or proposing changes.
- **Self-updating rules (explicitly approved):** Only when the user explicitly adds, changes, or corrects a general agent preference, update this file (or the relevant file in [`_agent/rules/`](.)) and add a row to [Rule History](#rule-history).
- **Keep `_agent/` topic-agnostic:** Put only universal agent behavior rules in [`_agent/rules/`](.). Store all project-specific facts, context, and domain rules in [`work/docs/`](../../work/docs/) so root harness files stay untouched across projects.

---

## 6. Version Control (Always Local Git)

- **Always initialize a local Git repository:** If `.git/` does not exist in the project root, run `git init` (with [`.gitignore`](../../.gitignore) in place) and create an initial commit right away.
- **Always commit locally after every change:** Commit after **each** logical change with a clear, short commit message describing what changed and why. Never bundle unrelated edits.
- **Only push when explicitly asked:** Keep all commits local (`local-only` by default). **Only** push to GitHub (or any remote) when the user explicitly asks you to push; otherwise keep it local, even if a remote is configured.
- **Proper `.gitignore` and repository hygiene:** Keep [`.gitignore`](../../.gitignore) complete for OS files (`.DS_Store`, `Thumbs.db`), editors, secrets/env files (`.env*`), logs/temp files, and build/dependency caches. Never commit secrets or nested `.git/` folders.

---

## Rule History

| Date | Change |
| :--- | :--- |
| 2026-12-08 | Initial consolidated universal rules extracted from past projects (topic-agnostic, `trigger: always_on`), with relative workspace links wired for this template. |
| 2026-12-08 | Reinforced: commit after each change with short clear message, maintain a proper `.gitignore`, and enforce `kebab-case` for all folders and files all the time. |
| 2026-12-08 | Locked root harness (`_agent/`, `.harness/`, `.gemini/`, `README.md`, `.gitignore`) and moved all project work and docs (`STATE.md`, `PLAN.md`, `rules.md`, `logs/`) inside `work/`. |
| 2026-12-08 | Clarified strict single-extension `kebab-case` for all folders and files (no multi-dot suffixes like `.prompt.md` or `.spec.md`). |
| 2026-12-09 | Required always initializing a local Git repo if missing, always committing locally after every change with a short message, and only pushing to GitHub/remotes when explicitly asked. |
| 2026-12-09 | Added automatic Session Context & State Handoff (`<= 150` lines in `work/docs/STATE.md`, new-chat startup read order, and `"wrap up"` / `"handoff"` / `"new chat"` triggers). |
