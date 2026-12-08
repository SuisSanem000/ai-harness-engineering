#!/usr/bin/env bash
set -euo pipefail

ROOT="$(pwd)"
ERRORS=0

report_error() {
  local check="$1"
  local msg="$2"
  local fix="$3"
  echo "  x [$check] $msg" >&2
  echo "    Fix: $fix" >&2
  ERRORS=$((ERRORS + 1))
}

# 1. Root Hygiene: README.md must be the only .md file in project root
if [ ! -f "$ROOT/README.md" ]; then
  report_error "root-hygiene" "Missing README.md in project root." "Create README.md in project root."
fi

for md_file in "$ROOT"/*.md "$ROOT"/*.MD; do
  [ -e "$md_file" ] || continue
  base="$(basename "$md_file")"
  if [ "$base" != "README.md" ]; then
    report_error "root-hygiene" "Disallowed root markdown file: $base" "Move $base into .harness/ or resources/ so README.md is the only .md file in project root."
  fi
done

# 2. Required Structure
required_files=(
  ".harness/AGENTS.md"
  ".harness/RULES.md"
  ".harness/prompts/ingest-resources.prompt.md"
  ".harness/changelog.md"
)
for req in "${required_files[@]}"; do
  if [ ! -f "$ROOT/$req" ]; then
    report_error "structure" "Missing required file: $req" "Restore $req."
  fi
done

required_dirs=("resources" "workspace" ".harness/skills" ".harness/specs")
for req_dir in "${required_dirs[@]}"; do
  if [ ! -d "$ROOT/$req_dir" ]; then
    report_error "structure" "Missing required directory: $req_dir" "Create directory $req_dir."
  fi
done

# 3. Lean Context: .harness/AGENTS.md <= 100 lines
if [ -f "$ROOT/.harness/AGENTS.md" ]; then
  line_count="$(wc -l < "$ROOT/.harness/AGENTS.md" | tr -d ' ')"
  if [ "$line_count" -gt 100 ]; then
    report_error "lean-context" ".harness/AGENTS.md has $line_count lines (limit: 100)." "Move detailed rules to .harness/RULES.md and procedures to .harness/skills/."
  fi
fi

# 4. Skill Frontmatter: each skill dir in .harness/skills/*/ has SKILL.md with name: and description:
if [ -d "$ROOT/.harness/skills" ]; then
  for skill_dir in "$ROOT/.harness/skills"/*; do
    [ -d "$skill_dir" ] || continue
    skill_md="$skill_dir/SKILL.md"
    skill_name="$(basename "$skill_dir")"
    if [ ! -f "$skill_md" ]; then
      report_error "skills" "Missing SKILL.md in .harness/skills/$skill_name/" "Create .harness/skills/$skill_name/SKILL.md with name: and description: YAML frontmatter."
      continue
    fi
    if ! grep -q '^name:' "$skill_md" || ! grep -q '^description:' "$skill_md"; then
      report_error "skills" ".harness/skills/$skill_name/SKILL.md is missing YAML 'name:' or 'description:' frontmatter." "Add '---', 'name:', 'description:', '---' at top of $skill_md."
    fi
  done
fi

if [ "$ERRORS" -gt 0 ]; then
  echo "" >&2
  echo "[harness:check] FAILED ($ERRORS violation(s))." >&2
  exit 1
fi

echo "[harness:check] All 4 generic harness invariants passed."
