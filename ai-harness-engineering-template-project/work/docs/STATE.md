# Project State

Living status and session-handoff state for this project (keep concise and under 150 lines). All work and work docs live inside [`work/`](../).

## Table of Contents

- [Current Status](#current-status)
- [Completed Recently](#completed-recently)
- [Active Decisions & Constraints](#active-decisions--constraints)
- [Next Immediate Step](#next-immediate-step)
- [Checklist](#checklist)
- [Ingested Resources & Changelog](#ingested-resources--changelog)
- [Glossary](#glossary)

---

## Current Status

- **Status:** `Template Ready`
- **Git Mode:** `local-only` *(always commit locally; push to remote only when explicitly asked)*
- **Last Updated:** `YYYY-MM-DD`

---

## Completed Recently

- Clean starter template initialized (no project-specific changes yet).

---

## Active Decisions & Constraints

- Root harness ([`_agent/`](../../_agent/), [`.harness/`](../../.harness/), [`.gemini/`](../../.gemini/), [`README.md`](../../README.md), [`.gitignore`](../../.gitignore)) is **locked**.
- All project work and docs stay inside [`work/`](../); [`resources/`](../../resources/) is **read-only**.

---

## Next Immediate Step

- Copy this template to your project location, optionally add files to [`resources/`](../../resources/), and tell your AI agent: `Read .harness/AGENTS.md and start this project.`

---

## Checklist

- [ ] Initialize local Git repo (`git init` + initial commit) if not yet initialized
- [ ] Add project notes, links, or specs into [`resources/`](../../resources/) (optional)
- [ ] Draft [`PLAN.md`](PLAN.md) before starting work inside [`work/`](../)
- [ ] Run [`check-harness.sh`](../../.harness/scripts/check-harness.sh) after structure or rule changes

---

## Ingested Resources & Changelog

| Date | Resource(s) / Milestone | Files Updated | Summary |
| :--- | :--- | :--- | :--- |
| _YYYY-MM-DD_ | _None yet_ | — | Clean starter template ready for a new project. |

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Git Mode** | Rule controlling whether commits stay local (`local-only`) or push to a remote when explicitly asked. |
| **Ingest** | Read new files in [`resources/`](../../resources/) and turn useful facts or rules into structured updates inside [`work/docs/`](.). |
