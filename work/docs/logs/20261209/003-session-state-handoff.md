# Session Context & State Handoff

**Date:** 2026-12-09

## Table of Contents

- [What Was Implemented](#what-was-implemented)
- [How to Hand Off to a New Chat](#how-to-hand-off-to-a-new-chat)
- [Verification & Commits](#verification--commits)
- [Glossary](#glossary)

---

## What Was Implemented

1. **Template (`ai-harness-engineering-template-project/`):**
   - [`core-ai-agent-rules.md`](../../../../ai-harness-engineering-template-project/_agent/rules/core-ai-agent-rules.md) *(Section 5)*: Added automatic **Session Context & State Handoff**—read [`work/docs/STATE.md`](../../../../ai-harness-engineering-template-project/work/docs/STATE.md), [`work/docs/PLAN.md`](../../../../ai-harness-engineering-template-project/work/docs/PLAN.md), and the latest log in [`work/docs/logs/`](../../../../ai-harness-engineering-template-project/work/docs/logs/) at the start of every new chat; automatically update `work/docs/STATE.md` (`<= 150` lines) after every completed task or when you say `"wrap up"`, `"handoff"`, or `"new chat"`.
   - [`work/docs/STATE.md`](../../../../ai-harness-engineering-template-project/work/docs/STATE.md): Structured with **Current Status**, **Completed Recently**, **Active Decisions & Constraints**, and **Next Immediate Step** (66 lines).
   - [`.harness/AGENTS.md`](../../../../ai-harness-engineering-template-project/.harness/AGENTS.md): Updated the Operating Loop to read `STATE.md`, `PLAN.md`, `rules.md`, and the latest log on startup, and to update `STATE.md` automatically at task end or on handoff keywords (72 lines, under the 100-line limit).
   - [`README.md`](../../../../ai-harness-engineering-template-project/README.md): Added **New Chat Handoff** to the TOC and body with exact one-line chat prompts.
2. **Outer Project (`ai-harness-engineering/`):**
   - [`core-ai-agent-rules.md`](../../../../_agent/rules/core-ai-agent-rules.md): Added Section 4 (**Session Context & State Handoff**).
   - [`work/docs/STATE.md`](../../STATE.md): Created living state file for the outer workspace (40 lines).

---

## How to Hand Off to a New Chat

- **Before switching chats:** After any finished task, the agent updates `work/docs/STATE.md` automatically. If you stop mid-task, just say `handoff` (or `wrap up` / `new chat`).
- **In the new chat:** Say:

```text
Read .harness/AGENTS.md, check work/docs/STATE.md, and continue with the next step.
```

---

## Verification & Commits

- `bash .harness/scripts/check-harness.sh` → `[harness:check] All 8 generic harness invariants passed.`
- Line counts: `.harness/AGENTS.md` (72 <= 100), template `work/docs/STATE.md` (66 <= 150), outer `work/docs/STATE.md` (40 <= 150).
- Relative markdown link check across `ai-harness-engineering-template-project/`, `_agent/`, and `work/` → `Broken links: []`.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Session Handoff** | Saving current status, recent changes, active constraints, and the next concrete step to `work/docs/STATE.md` so a fresh chat resumes cleanly without reading old chat history. |
