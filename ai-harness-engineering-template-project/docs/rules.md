# Project Rules

Project-specific rules, domain facts, quality targets, and tools. Universal behavior rules live separately in [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md).

## Table of Contents

- [1. Domain & Scope Rules](#1-domain--scope-rules)
- [2. Quality & Style Additions](#2-quality--style-additions)
- [3. Project Constraints & Non-Negotiables](#3-project-constraints--non-negotiables)
- [4. Verification & Done Criteria](#4-verification--done-criteria)
- [5. Tooling & External Integrations](#5-tooling--external-integrations)
- [Glossary](#glossary)

---

## 1. Domain & Scope Rules

- *Placeholder:* Add domain terms, target audience, scope limits, or stack choices here (or drop files in [`resources/`](../resources/) and run [`ingest-resources.prompt.md`](../.harness/prompts/ingest-resources.prompt.md)).

---

## 2. Quality & Style Additions

- Inherit all defaults from [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md) (Upper-B2 English, Table of Contents, relative links, plain-English glossary).
- *Project-specific additions:* `<To be populated from resources/>`

---

## 3. Project Constraints & Non-Negotiables

- Follow workspace boundaries in [`core-ai-agent-rules.md`](../_agent/rules/core-ai-agent-rules.md) (`resources/` read-only, `lowercase-with-dashes` naming, no symlinks).
- *Project-specific additions:* `<To be populated from resources/>`

---

## 4. Verification & Done Criteria

- Run [`check-harness.sh`](../.harness/scripts/check-harness.sh) before finishing any structure or rule change.
- Verify deliverables in [`workspace/`](../workspace/) against the active [`PLAN.md`](PLAN.md) or spec in [`.harness/specs/`](../.harness/specs/).
- *Project-specific additions:* `<To be populated from resources/>`

---

## 5. Tooling & External Integrations

- *Optional placeholder:* List project CLIs, MCP servers, APIs, or external templates added from [`resources/`](../resources/).

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **MCP** | Model Context Protocol — a standard way to connect external tools (like browsers or databases) to an AI agent. |
| **Spec** | Short written plan describing what will be built and how it will be checked before work begins. |
