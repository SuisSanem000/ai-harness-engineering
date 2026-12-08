import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useState } from "react";

type FilterMode = "all" | "remaining" | "done";

interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
  done: boolean;
}

const INITIAL_ITEMS: readonly ChecklistItem[] = [
  {
    id: "agents",
    label: "Tailor .harness/AGENTS.md to your team stack",
    detail: "Point to state management, router, and component library rules.",
    done: false,
  },
  {
    id: "design",
    label: "Sync .harness/DESIGN.md with your design tokens",
    detail: "Keep YAML color tokens aligned 1:1 with src/styles/tokens.css.",
    done: false,
  },
  {
    id: "spec",
    label: "Draft and cold-review a feature spec first",
    detail: "Follow .harness/skills/elephant-goldfish-spec/SKILL.md before coding.",
    done: false,
  },
  {
    id: "verify",
    label: "Run npm run verify after every change",
    detail: "Enforces typecheck, Biome lint/a11y, harness invariants, tests, and build.",
    done: false,
  },
  {
    id: "devtools",
    label: "Give agents eyes with chrome-devtools MCP",
    detail: "Verify console, network, accessibility tree, and mobile/desktop viewports.",
    done: false,
  },
];

const FILTERS: readonly { id: FilterMode; label: string }[] = [
  { id: "all", label: "All" },
  { id: "remaining", label: "Remaining" },
  { id: "done", label: "Done" },
];

/** Interactive Day-1 frontend harness adoption checklist (Spec 001). */
export function HarnessChecklist() {
  const [items, setItems] = useState<ChecklistItem[]>(() =>
    INITIAL_ITEMS.map((item) => ({ ...item })),
  );
  const [filter, setFilter] = useState<FilterMode>("all");

  const completedCount = items.filter((item) => item.done).length;
  const visibleItems = items.filter((item) => {
    if (filter === "remaining") return !item.done;
    if (filter === "done") return item.done;
    return true;
  });

  function toggleItem(id: string) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  }

  function resetChecklist() {
    setItems(INITIAL_ITEMS.map((item) => ({ ...item })));
    setFilter("all");
  }

  return (
    <Card
      title="Day-1 Frontend Harness Checklist"
      subtitle="Demonstrates DESIGN.md tokens, UI primitive boundaries, and Testing Library a11y checks."
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-3)",
          marginBottom: "var(--space-4)",
        }}
      >
        <fieldset
          aria-label="Filter checklist items"
          style={{
            border: 0,
            margin: 0,
            padding: 0,
            display: "flex",
            gap: "var(--space-2)",
          }}
        >
          {FILTERS.map((entry) => (
            <Button
              key={entry.id}
              size="sm"
              variant={filter === entry.id ? "primary" : "secondary"}
              aria-pressed={filter === entry.id}
              onClick={() => setFilter(entry.id)}
            >
              {entry.label}
            </Button>
          ))}
        </fieldset>

        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <output
            aria-live="polite"
            style={{
              fontSize: "0.8125rem",
              fontWeight: 600,
              padding: "var(--space-1) var(--space-3)",
              borderRadius: "var(--radius-full)",
              backgroundColor:
                completedCount === items.length
                  ? "var(--color-success-bg)"
                  : "var(--color-surface-muted)",
              color:
                completedCount === items.length
                  ? "var(--color-success)"
                  : "var(--color-text-muted)",
            }}
          >
            {completedCount} of {items.length} complete
          </output>
          <Button size="sm" variant="ghost" onClick={resetChecklist}>
            Reset
          </Button>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <p
          style={{
            margin: 0,
            padding: "var(--space-4)",
            borderRadius: "var(--radius-md)",
            backgroundColor: "var(--color-surface-muted)",
            color: "var(--color-text-muted)",
          }}
        >
          No checklist items match this filter yet.
        </p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gap: "var(--space-2)",
          }}
        >
          {visibleItems.map((item) => {
            const inputId = `harness-item-${item.id}`;
            return (
              <li
                key={item.id}
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  padding: "var(--space-3) var(--space-4)",
                  backgroundColor: item.done
                    ? "var(--color-surface-muted)"
                    : "var(--color-surface)",
                }}
              >
                <label
                  htmlFor={inputId}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "var(--space-3)",
                    cursor: "pointer",
                  }}
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    className="ui-checkbox"
                    checked={item.done}
                    onChange={() => toggleItem(item.id)}
                    style={{ marginTop: "0.2rem", width: "1rem", height: "1rem" }}
                  />
                  <span>
                    <span
                      style={{
                        display: "block",
                        fontWeight: 500,
                        textDecoration: item.done ? "line-through" : "none",
                        color: item.done ? "var(--color-text-muted)" : "var(--color-text)",
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.8125rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {item.detail}
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
