import type { ReactNode } from "react";

export interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}

/** Accessible surface container primitive styled via DESIGN.md tokens. */
export function Card({ title, subtitle, children }: CardProps) {
  return (
    <section className="ui-card">
      {(title || subtitle) && (
        <header style={{ marginBottom: "var(--space-4)" }}>
          {title && (
            <h2
              style={{
                margin: 0,
                fontSize: "1.125rem",
                fontWeight: 600,
                color: "var(--color-text)",
              }}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <p
              style={{
                margin: "var(--space-1) 0 0",
                fontSize: "0.875rem",
                color: "var(--color-text-muted)",
              }}
            >
              {subtitle}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
