# Prompt Template: Ingest New Resources & Update Project Harness

Use this prompt whenever new or updated files are placed in `resources/`.

---

Read all files inside `resources/` (skipping boilerplate instructions in `resources/INBOX.md`), inspect `.harness/changelog.md` to see what has already been ingested, and update the project harness cleanly by following `.harness/skills/resource-ingestion/SKILL.md`:

1. **Identify Delta**: List which files or sections in `resources/` are new or changed since the last entry in `.harness/changelog.md`.
2. **Distill Actionable Signal**: Extract concrete rules, domain facts, conventions, workflows, constraints, tooling requirements, and success criteria. Discard fluff or generic commentary.
3. **Update Harness Files**:
   - **`.harness/AGENTS.md`**: Update only high-level `Project Profile` fields or directory pointers if needed (keep strictly `<= 100` lines).
   - **`.harness/RULES.md`**: Add or refine domain rules, quality/style standards, non-negotiable constraints, verification criteria, and tooling integrations.
   - **`.harness/skills/<skill-name>/SKILL.md`**: Create or update reusable procedural skills for any repeatable workflow introduced by the resources (include YAML frontmatter with `name:` and `description:`).
   - **`.harness/specs/`**: Draft or update a spec using `.harness/specs/000-template.spec.md` only if the resources define concrete deliverables or milestones.
4. **Detect Conflicts**: If a new resource contradicts an existing rule in `.harness/RULES.md` or `.harness/AGENTS.md`, list the conflict clearly and ask me before overwriting.
5. **Log & Verify**:
   - Append a row to `.harness/changelog.md` recording today's date, the ingested resource filenames, and the harness files updated.
   - Run `bash .harness/scripts/check-harness.sh` and ensure all checks pass.
6. **Report**: Summarize what was extracted, what files changed, and any open questions or conflicts.
