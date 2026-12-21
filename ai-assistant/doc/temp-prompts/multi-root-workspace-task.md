# Multi-Root Workspace Task Prompts

## Table of Contents

- [When to Use](#when-to-use)
- [Prompt 1 — One-Time Setup for a Harness Project](#prompt-1--one-time-setup-for-a-harness-project)
- [Prompt 2 — Add a New Nested Repo to an Existing Harness](#prompt-2--add-a-new-nested-repo-to-an-existing-harness)

---

## When to Use

- Use these prompts to configure a multi-root `<folder-name>.code-workspace` file for standalone nested Git repositories inside `projects/`.
- Replace `<folder-name>` or `<repo-name>` with the actual folder or repository name before pasting.
- Open the generated `.code-workspace` file once in the IDE via **File → Open Workspace from File...** so each nested repo is recognized cleanly.

---

## Prompt 1 — One-Time Setup for a Harness Project

```text
Set up a multi-root .code-workspace file in the root of this harness repository named <folder-name>.code-workspace using relative paths only. Include the harness root (".") named "harness" and every nested standalone Git repository found inside projects/ (skip folders without .git/). Ensure root .gitignore ignores nested repos inside projects/ (projects/*/) while keeping projects/.gitkeep tracked. Validate the JSON, commit the harness changes locally without pushing, and reply only with the daily log link explaining that I just need to open the .code-workspace file once via File -> Open Workspace from File...
```

---

## Prompt 2 — Add a New Nested Repo to an Existing Harness

```text
Add the new nested repository projects/<repo-name>/ to the existing *.code-workspace file at the root of this harness (using a relative path and matching the existing naming style). Verify that projects/<repo-name>/ is ignored by the root .gitignore (via projects/*/ or an explicit entry) without modifying anything inside projects/<repo-name>/. Validate the .code-workspace JSON, update the harness docs if needed, commit the harness changes locally without pushing, and reply only with the daily log link.
```
