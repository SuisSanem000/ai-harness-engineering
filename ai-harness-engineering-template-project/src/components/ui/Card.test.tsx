import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Card } from "./Card";

afterEach(cleanup);

describe("Card", () => {
  it("renders title, subtitle, and children", () => {
    render(
      <Card title="Design Tokens" subtitle="Synced with DESIGN.md">
        <p>Token body</p>
      </Card>,
    );

    expect(screen.getByRole("heading", { name: "Design Tokens" })).toBeInTheDocument();
    expect(screen.getByText("Synced with DESIGN.md")).toBeInTheDocument();
    expect(screen.getByText("Token body")).toBeInTheDocument();
  });
});
