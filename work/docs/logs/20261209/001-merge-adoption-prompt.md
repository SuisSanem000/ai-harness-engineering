# Merge Existing-Project Adoption Prompt into `.harness/AGENTS.md`

**Date:** 2026-12-09

## Table of Contents

- [What Was Compared & Merged](#what-was-compared--merged)
- [Where to Put It & What to Say](#where-to-put-it--what-to-say)
- [Verification & Commit](#verification--commit)
- [Glossary](#glossary)

---

## What Was Compared & Merged

| Before | Your Prompt Added | Merged Result |
| :--- | :--- | :--- |
| [`.harness/AGENTS.md`](../../../../ai-harness-engineering-template-project/.harness/AGENTS.md) only covered starting a **new empty project** (`Case A`: load rules, ingest `resources/`, draft `work/docs/PLAN.md`). | Full 5-step workflow for dropping `ai-harness-engineering-template-project/` inside an **existing project** without breaking runtime/build/test paths, merging `.gitignore`, adapting `check-harness.sh`, deleting the copied folder, and logging `001-harness-adoption.md`. | Both **Case A (New Project)** and **Case B (Existing Project)** now live together in [`.harness/AGENTS.md`](../../../../ai-harness-engineering-template-project/.harness/AGENTS.md) (72 lines total, under the 100-line limit). |
| [`README.md`](../../../../ai-harness-engineering-template-project/README.md) repeated what `.harness/AGENTS.md` does. | — | [`README.md`](../../../../ai-harness-engineering-template-project/README.md) now stays strictly a human start guide with the two one-line commands to give your agent. |

---

## Where to Put It & What to Say

Do **not** create a separate prompt file or `prompts/` folder—keeping everything in [`.harness/AGENTS.md`](../../../../ai-harness-engineering-template-project/.harness/AGENTS.md) avoids duplicate instructions and keeps `README.md` as the only `.md` file in root.

- **When you copy `ai-harness-engineering-template-project/` inside an existing project**, tell that project's AI agent:

```text
Read ai-harness-engineering-template-project/.harness/AGENTS.md and adopt this harness into the project.
```

- **When you copy the template contents to start a brand-new project**, tell the agent:

```text
Read .harness/AGENTS.md and start this project.
```

---

## Verification & Commit

- `bash .harness/scripts/check-harness.sh` → `[harness:check] All 8 generic harness invariants passed.`
- `wc -l .harness/AGENTS.md` → `72` lines (limit: 100).
- Relative markdown link check across `ai-harness-engineering-template-project/` → `Broken links: []`.
- Committed template changes locally on `main` as `b51c7b7` (`Merge existing-project adoption into AGENTS.md`).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **Harness** | The locked root folders, rules, skills, and checks around an AI model that keep work reliable. |
| **Existing-Project Adoption** | Copying `ai-harness-engineering-template-project/` into an already-working project and integrating the harness without breaking existing code, tests, or builds. |
