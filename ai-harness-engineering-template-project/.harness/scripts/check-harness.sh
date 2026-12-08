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
    report_error "root-hygiene" "Disallowed root markdown file: $base" "Move $base into work/docs/, .harness/, or resources/ so README.md is the only .md file in project root."
  fi
done

# 2. Required Structure & Clean Separation (work/ vs root harness)
required_files=(
  "_agent/rules/core-ai-agent-rules.md"
  ".harness/AGENTS.md"
  ".harness/skills/resource-ingestion/SKILL.md"
  "work/docs/STATE.md"
  "work/docs/PLAN.md"
  "work/docs/rules.md"
)
for req in "${required_files[@]}"; do
  if [ ! -f "$ROOT/$req" ]; then
    report_error "structure" "Missing required file: $req" "Restore $req."
  fi
done

required_dirs=("resources" "work" "work/docs" "work/docs/logs" ".harness/skills" ".harness/specs" "_agent/rules")
for req_dir in "${required_dirs[@]}"; do
  if [ ! -d "$ROOT/$req_dir" ]; then
    report_error "structure" "Missing required directory: $req_dir" "Create directory $req_dir."
  fi
done

for legacy_dir in "docs" "workspace"; do
  if [ -d "$ROOT/$legacy_dir" ]; then
    report_error "structure" "Stale root directory '$legacy_dir/' found." "All project work and work docs belong inside work/ (work/docs/)."
  fi
done

# 3. Lean Context: .harness/AGENTS.md <= 100 lines
if [ -f "$ROOT/.harness/AGENTS.md" ]; then
  line_count="$(wc -l < "$ROOT/.harness/AGENTS.md" | tr -d ' ')"
  if [ "$line_count" -gt 100 ]; then
    report_error "lean-context" ".harness/AGENTS.md has $line_count lines (limit: 100)." "Move universal rules to _agent/rules/, project rules to work/docs/rules.md, and workflows to .harness/skills/."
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

# 5. Naming (kebab-case / lowercase-with-dashes): all folders and files
while IFS= read -r item_path; do
  [ "$item_path" = "$ROOT" ] && continue
  base="$(basename "$item_path")"
  case "$base" in
    .git|.gitignore|.gitkeep|.gemini|.harness|_agent|README.md|STATE.md|PLAN.md|AGENTS.md|SKILL.md)
      continue
      ;;
  esac
  if ! echo "$base" | grep -Eq '^[a-z0-9-]+(\.[a-z0-9]+)?$'; then
    rel_path="${item_path#"$ROOT"/}"
    report_error "naming" "Non-kebab-case name: $rel_path" "Rename to strict kebab-case (lowercase-with-dashes and at most one .ext, e.g. my-file-prompt.md)."
  fi
done < <(find "$ROOT" -maxdepth 5 -not -path '*/.git*' 2>/dev/null)

# 6. No Local Machine Paths: catch /Users/<name>/ or /home/<name>/ inside .md files
while IFS= read -r md_path; do
  if grep -Eq '(/Users/|/home/)[a-zA-Z0-9_-]+/' "$md_path"; then
    rel_path="${md_path#"$ROOT"/}"
    report_error "privacy-links" "Local machine path detected in $rel_path" "Replace absolute machine paths with relative markdown links."
  fi
done < <(find "$ROOT" -maxdepth 5 -type f -name '*.md' 2>/dev/null)

# 7. No Symlinks anywhere in template
while IFS= read -r symlink_path; do
  rel_path="${symlink_path#"$ROOT"/}"
  report_error "no-symlinks" "Symlink detected: $rel_path" "Remove symlink $rel_path; never create folder shortcuts or symlinks."
done < <(find "$ROOT" -type l 2>/dev/null)

# 8. Proper .gitignore
if [ ! -f "$ROOT/.gitignore" ]; then
  report_error "gitignore" "Missing .gitignore in project root." "Create a proper .gitignore covering OS, editor, env, log, and cache files."
else
  for pattern in ".DS_Store" ".env" "*.log"; do
    if ! grep -Fq "$pattern" "$ROOT/.gitignore"; then
      report_error "gitignore" ".gitignore is missing '$pattern'." "Add '$pattern' to .gitignore."
    fi
  done
fi

if [ "$ERRORS" -gt 0 ]; then
  echo "" >&2
  echo "[harness:check] FAILED ($ERRORS violation(s))." >&2
  exit 1
fi

echo "[harness:check] All 8 generic harness invariants passed."
