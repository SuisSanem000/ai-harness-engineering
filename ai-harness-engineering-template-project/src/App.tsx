import { Card } from "@/components/ui/Card";
import { HarnessChecklist } from "@/features/harness-status/HarnessChecklist";

const TOKEN_SWATCHES = [
  { name: "--color-primary", label: "Primary Accent" },
  { name: "--color-surface", label: "Card Surface" },
  { name: "--color-surface-muted", label: "Muted Surface" },
  { name: "--color-success-bg", label: "Verified State" },
] as const;

/** Root application workbench showing the live frontend harness template. */
export function App() {
  return (
    <div style={{ maxWidth: "56rem", margin: "0 auto", padding: "var(--space-8) var(--space-6)" }}>
      <header style={{ marginBottom: "var(--space-6)" }}>
        <p
          style={{
            margin: "0 0 var(--space-2)",
            fontSize: "0.8125rem",
            fontWeight: 600,
            color: "var(--color-primary)",
            letterSpacing: "0.02em",
            textTransform: "uppercase",
          }}
        >
          Agent = Model + Harness
        </p>
        <h1
          style={{
            margin: 0,
            fontSize: "1.75rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Frontend AI Harness Engineering Template
        </h1>
        <p style={{ margin: "var(--space-2) 0 0", color: "var(--color-text-muted)" }}>
          React + TypeScript + Vite starter wired with <code>.harness/AGENTS.md</code>,{" "}
          <code>.harness/DESIGN.md</code>, skills, Elephant-Goldfish specs, deterministic checks,
          and <code>chrome-devtools</code> MCP.
        </p>
      </header>

      <main style={{ display: "grid", gap: "var(--space-6)" }}>
        <Card
          title="Verification Loop"
          subtitle="Single deterministic gate for humans and AI agents."
        >
          <p style={{ margin: 0, color: "var(--color-text-muted)" }}>
            Run <code>npm run verify</code> to execute TypeScript (<code>tsc --noEmit</code>),{" "}
            <code>biome check .</code>, harness invariants (<code>check-harness.mjs</code>), Vitest
            + Testing Library, and the Vite production build.
          </p>
        </Card>

        <HarnessChecklist />

        <Card
          title="Live Design Tokens"
          subtitle="Read directly from src/styles/tokens.css (synced with .harness/DESIGN.md)."
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(11rem, 1fr))",
              gap: "var(--space-3)",
            }}
          >
            {TOKEN_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  padding: "var(--space-3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-3)",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "1.75rem",
                    height: "1.75rem",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--color-border)",
                    backgroundColor: `var(${swatch.name})`,
                    flexShrink: 0,
                  }}
                />
                <span>
                  <span style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600 }}>
                    {swatch.label}
                  </span>
                  <code style={{ fontSize: "0.75rem" }}>{swatch.name}</code>
                </span>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
