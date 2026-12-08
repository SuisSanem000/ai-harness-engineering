# Learning About AI Harness Engineering

Notes explaining why this template is structured the way it is, what MCP is, and how these ideas map to **Google Antigravity IDE** and **VS Code extensions** (Claude, Copilot, etc.).

## Table of Contents

- [1. Why This Folder Structure Exists](#1-why-this-folder-structure-exists)
- [2. What Is MCP?](#2-what-is-mcp)
- [3. Is There a More Standard Way? (Antigravity vs. VS Code)](#3-is-there-a-more-standard-way-antigravity-vs-vs-code)
  - [A. Google Antigravity IDE](#a-google-antigravity-ide)
  - [B. VS Code with Extensions (Claude, Copilot, Cline)](#b-vs-code-with-extensions-claude-copilot-cline)
- [4. What Is Portable Across Everything](#4-what-is-portable-across-everything)
- [Glossary](#glossary)

---

## 1. Why This Folder Structure Exists

Each folder in this template has one clear job so project work never mixes with agent setup:

| Folder or File | Why It Exists |
| :--- | :--- |
| [`_agent/rules/core-ai-agent-rules.md`](../../../_agent/rules/core-ai-agent-rules.md) | Holds universal, always-on agent behavior rules (`trigger: always_on`) such as `kebab-case`, atomic commits, and read-only `resources/`. |
| [`.gemini/settings.json`](../../../.gemini/settings.json) | Config file for **Google Gemini CLI** (`google-gemini/gemini-cli`). Its `context.fileName` list tells Gemini CLI which files to auto-load at session start, and `mcpServers` registers MCP tools. |
| [`.harness/`](../../../.harness/AGENTS.md) | Our custom, locked home for harness engineering: [`AGENTS.md`](../../../.harness/AGENTS.md) (AI entry point), [`skills/`](../../../.harness/skills/) (repeatable workflows), [`specs/`](../../../.harness/specs/) (spec blueprint), and [`check-harness.sh`](../../../.harness/scripts/check-harness.sh) (automated gate). |
| [`resources/`](../../../resources/inbox.md) | Strictly read-only inbox where you drop links, notes, and references. |
| [`work/`](../../) and [`work/docs/`](../) | Everything for the actual project—code, research, learning notes, [`STATE.md`](../STATE.md), [`PLAN.md`](../PLAN.md), [`rules.md`](../rules.md), and [`logs/`](../logs/)—so the root harness stays untouched as the project grows. |
| [`README.md`](../../../README.md) | The only `.md` file in root, giving humans a quick start guide. |

---

## 2. What Is MCP?

**MCP (Model Context Protocol)** is an open standard that acts like **USB-C for AI agents**.

- **Without MCP:** Every AI tool needs custom code to talk to a browser, database, GitHub, or issue tracker.
- **With MCP:** A tool exposes its capabilities once as an **MCP server** (using standard JSON-RPC), and any **MCP client** (Antigravity, Gemini CLI, VS Code, Claude Code, Cursor) can call those tools safely.
- **Example:** `chrome-devtools-mcp` lets an AI agent inspect live browser DOM, console errors, network requests, and accessibility trees directly.

---

## 3. Is There a More Standard Way? (Antigravity vs. VS Code)

Our [`work/`](../../) vs. locked-harness split is an intentional design choice to keep your root clean (`README.md` only). Here is how it compares to native standards in each tool:

### A. Google Antigravity IDE

1. **Rules & Skills:** Antigravity natively discovers rules and skills in `.agent/` or `_agent/` (e.g., `_agent/rules/`, `.agent/skills/`) as well as global `~/.gemini/` customizations and Marketplace plugins.
2. **Entry Point:** Antigravity understands `AGENTS.md` and `SKILL.md` (`name:` + `description:` YAML frontmatter). Putting `AGENTS.md` inside [`.harness/AGENTS.md`](../../../.harness/AGENTS.md) keeps the project root clean, though telling the agent *"Read `.harness/AGENTS.md`"* on first run makes discovery explicit.
3. **MCP Config:** Antigravity manages MCP servers through its **Plugins / MCP manager** (and its own `mcp_config.json`), whereas [`.gemini/settings.json`](../../../.gemini/settings.json) is specifically for **Gemini CLI** in the terminal.

### B. VS Code with Extensions (Claude, Copilot, Cline)

Different VS Code extensions look for different standard filenames at the project root:

| VS Code Tool / Extension | Standard Rules / Entry File | Standard MCP Config File |
| :--- | :--- | :--- |
| **GitHub Copilot** | `.github/copilot-instructions.md` (and `AGENTS.md` at root) | `.vscode/mcp.json` |
| **Claude Code** | `CLAUDE.md` at root and `.claude/rules/` | `.mcp.json` at root |
| **Cline / Roo Code** | `.clinerules` or `.roo/rules/` | Extension MCP settings / `.roo/mcp.json` |

**Clean trick for VS Code later:** You do **not** need to duplicate your rules. When using a VS Code extension, add a 2-line adapter file (such as `CLAUDE.md` or `.github/copilot-instructions.md`) that simply says:

> `Read .harness/AGENTS.md and _agent/rules/core-ai-agent-rules.md before starting.`

---

## 4. What Is Portable Across Everything

These 4 pieces of your template work in **both** Antigravity and VS Code with zero lock-in:

1. **`AGENTS.md`**: Emerging cross-tool standard for AI project instructions.
2. **`SKILL.md` format**: YAML `name` + `description` + markdown steps works across Antigravity, Gemini CLI, and Claude Code.
3. **MCP servers**: The same MCP server works in Antigravity, Gemini CLI, `.vscode/mcp.json`, and `.mcp.json`.
4. **Deterministic checks ([`check-harness.sh`](../../../.harness/scripts/check-harness.sh))**: Pure shell scripts and linters enforce your rules regardless of which AI model or IDE you use.

---

## Glossary

| Term | Plain-English Meaning |
| :--- | :--- |
| **MCP** | Model Context Protocol — open standard connecting AI agents to external tools and data sources. |
| **Adapter File** | A tiny 2-line file (like `CLAUDE.md` or `.github/copilot-instructions.md`) that points a specific tool to your main harness. |
| **Gemini CLI** | Google's terminal-based AI coding agent, configured via `.gemini/settings.json`. |
